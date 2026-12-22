# -*- coding: utf-8 -*-
"""
Tranca o site do Ambário no GitHub Pages: cifra os arquivos e pede uma senha para abrir.

    python trancar_site.py trancar <pasta com o site aberto> <pasta do repositório>
    python trancar_site.py abrir   <pasta do repositório>    <pasta nova, para o site aberto>

O GitHub Pages não tem senha: tudo que está no repositório pode ser baixado. Por isso o conteúdo vai cifrado
(AES-256-GCM, um arquivo por vez) para a pasta cofre/, com nomes que não dizem nada. A senha, por PBKDF2-SHA256 com
600 mil voltas, abre o cadeado.json, que guarda a chave sorteada dos arquivos. O navegador faz a mesma conta
(ferramentas/tranca/index.html e sw.js).

"trancar" num repositório já trancado mantém a chave e a senha (pede a de agora) e só regrava o que mudou. Com
--senha-nova sorteia tudo de novo. A senha é digitada na janela, ou vem na variável AMBARIO_SENHA.
Precisa de:  python -m pip install cryptography
"""
import base64
import getpass
import hashlib
import hmac
import json
import os
import shutil
import sys
import unicodedata
from pathlib import Path

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.hkdf import HKDF

VOLTAS = 600_000
MINIMO = 10
# o que continua aberto no repositório: não fala do acervo
ABERTOS = ("ferramentas/", "backend/")
FORA = (".git", ".nojekyll", "README.md", "cadeado.json", "sw.js", "cofre")

b64 = lambda b: base64.b64encode(b).decode("ascii")          # noqa: E731
de64 = base64.b64decode


class Cofre:
    """As chaves tiradas da chave mestra (iguais às do sw.js e do js/cofre.js)."""

    def __init__(self, mestra: bytes):
        self.mestra = mestra
        self.aes = AESGCM(self._derivar(b"ambario arquivos"))
        self.nomes = self._derivar(b"ambario nomes")

    def _derivar(self, info: bytes) -> bytes:
        return HKDF(algorithm=hashes.SHA256(), length=32, salt=b"", info=info).derive(self.mestra)

    def nome(self, caminho: str) -> str:
        return "cofre/" + hmac.new(self.nomes, caminho.encode("utf-8"), hashlib.sha256).hexdigest()[:40] + ".bin"

    def fechar(self, caminho: str, dados: bytes) -> bytes:
        iv = os.urandom(12)
        return iv + self.aes.encrypt(iv, dados, caminho.encode("utf-8"))

    def abrir(self, caminho: str, dados: bytes) -> bytes:
        return self.aes.decrypt(dados[:12], dados[12:], caminho.encode("utf-8"))


def _da_senha(senha: str, sal: bytes, voltas: int) -> AESGCM:
    return AESGCM(hashlib.pbkdf2_hmac("sha256", unicodedata.normalize("NFC", senha).encode("utf-8"), sal, voltas, 32))


def novo_cadeado(senha: str) -> tuple[dict, Cofre]:
    """Sorteia a chave dos arquivos e a guarda com a senha."""
    if len(senha) < MINIMO:
        raise SystemExit(f"A senha precisa de pelo menos {MINIMO} caracteres.")
    mestra, sal, iv = os.urandom(32), os.urandom(16), os.urandom(12)
    return {"v": 1, "id": b64(os.urandom(9)), "versao": b64(os.urandom(9)), "voltas": VOLTAS, "sal": b64(sal), "iv": b64(iv),
            "chave": b64(_da_senha(senha, sal, VOLTAS).encrypt(iv, mestra, None))}, Cofre(mestra)


def abrir_cadeado(cadeado: dict, senha: str) -> Cofre:
    try:
        return Cofre(_da_senha(senha, de64(cadeado["sal"]), cadeado["voltas"]).decrypt(de64(cadeado["iv"]), de64(cadeado["chave"]), None))
    except InvalidTag:
        raise SystemExit("Senha errada.") from None


def pedir_senha(texto: str) -> str:
    return os.environ.get("AMBARIO_SENHA") or getpass.getpass(texto + " (não aparece ao digitar): ")


def arquivos(pasta: Path) -> list[str]:
    todos = [p.relative_to(pasta).as_posix() for p in sorted(pasta.rglob("*")) if p.is_file()]
    return [c for c in todos if c.split("/")[0] not in FORA]


def trancar(aberto: Path, repo: Path, senha_nova: bool = False) -> None:
    tranca = aberto / "ferramentas" / "tranca"
    arq = repo / "cadeado.json"
    if arq.is_file() and not senha_nova:
        cadeado = json.loads(arq.read_text(encoding="utf-8"))
        cofre = abrir_cadeado(cadeado, pedir_senha("Senha do site"))
    else:
        cadeado, cofre = novo_cadeado(pedir_senha("Senha nova do site"))
    indice = {}
    (repo / "cofre").mkdir(exist_ok=True)
    for caminho in arquivos(aberto):
        dados = (aberto / caminho).read_bytes()
        destino = repo / caminho
        if caminho.startswith(ABERTOS):
            if aberto.resolve() != repo.resolve():
                destino.parent.mkdir(parents=True, exist_ok=True)
                destino.write_bytes(dados)
            continue
        fechado = repo / cofre.nome(caminho)
        indice[fechado.name] = caminho
        if fechado.is_file():
            try:
                if cofre.abrir(caminho, fechado.read_bytes()) == dados:
                    continue
            except InvalidTag:
                pass
        fechado.write_bytes(cofre.fechar(caminho, dados))
        assert cofre.abrir(caminho, fechado.read_bytes()) == dados, caminho
    # a lista dos caminhos também vai trancada, para dar para abrir tudo de volta
    lista = json.dumps(sorted(indice.values()), ensure_ascii=False).encode("utf-8")
    fechado = repo / cofre.nome("indice.json")
    indice[fechado.name] = "indice.json"
    if not fechado.is_file() or fechado.stat().st_size == 0 or _tentar(cofre, "indice.json", fechado) != lista:
        fechado.write_bytes(cofre.fechar("indice.json", lista))
    for velho in (repo / "cofre").glob("*.bin"):
        if velho.name not in indice:
            velho.unlink()
    # tira do repositório o que ficou aberto
    for caminho in arquivos(repo):
        if not caminho.startswith(ABERTOS):
            (repo / caminho).unlink()
    for pasta in sorted((p for p in repo.rglob("*") if p.is_dir() and ".git" not in p.parts), reverse=True):
        if not any(pasta.iterdir()):
            pasta.rmdir()
    shutil.copyfile(tranca / "index.html", repo / "index.html")
    shutil.copyfile(tranca / "sw.js", repo / "sw.js")
    shutil.copyfile(aberto / "README.md", repo / "README.md")
    (repo / ".nojekyll").write_bytes(b"")
    arq.write_text(json.dumps(cadeado, indent=1) + "\n", encoding="utf-8", newline="\n")
    print(f"Trancado: {len(indice)} arquivos em cofre/.")


def _tentar(cofre: Cofre, caminho: str, arquivo: Path):
    try:
        return cofre.abrir(caminho, arquivo.read_bytes())
    except InvalidTag:
        return None


def abrir(repo: Path, destino: Path) -> None:
    """Refaz o site aberto. Imagens incluídas depois pela área do curador são achadas pelos dados do acervo."""
    cofre = abrir_cadeado(json.loads((repo / "cadeado.json").read_text(encoding="utf-8")), pedir_senha("Senha do site"))
    if destino.exists() and any(destino.iterdir()):
        raise SystemExit("A pasta de destino precisa estar vazia.")
    caminhos = set(json.loads(cofre.abrir("indice.json", (repo / cofre.nome("indice.json")).read_bytes())))
    import re
    dados = cofre.abrir("data/acervo.js", (repo / cofre.nome("data/acervo.js")).read_bytes()).decode("utf-8")
    caminhos |= set(re.findall(r'"(media/[^"?#]+)', dados))
    achados = set()
    for caminho in sorted(caminhos):
        fechado = repo / cofre.nome(caminho)
        if fechado.is_file():
            alvo = destino / caminho
            alvo.parent.mkdir(parents=True, exist_ok=True)
            alvo.write_bytes(cofre.abrir(caminho, fechado.read_bytes()))
            achados.add(fechado.name)
    for pasta in ABERTOS:
        if (repo / pasta).is_dir():
            shutil.copytree(repo / pasta, destino / pasta, dirs_exist_ok=True)
    shutil.copyfile(repo / "README.md", destino / "README.md")
    sobra = {p.name for p in (repo / "cofre").glob("*.bin")} - achados - {cofre.nome("indice.json").split("/")[1]}
    print(f"Aberto: {len(achados)} arquivos em {destino}." + (f" Não reconhecidos: {len(sobra)}." if sobra else ""))


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 3 or args[0] not in ("trancar", "abrir"):
        raise SystemExit(__doc__)
    if args[0] == "trancar":
        trancar(Path(args[1]), Path(args[2]), "--senha-nova" in sys.argv)
    else:
        abrir(Path(args[1]), Path(args[2]))
