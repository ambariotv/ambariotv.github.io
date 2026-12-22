/*
 * Ambário — abre os arquivos trancados do site.
 *
 * No repositório, tudo do acervo fica cifrado (AES-256-GCM) na pasta cofre/, com nomes que não dizem nada.
 * Depois da senha certa, o index.html guarda a chave neste navegador e este arquivo passa a responder os pedidos
 * da página com o conteúdo já aberto. Sem a chave, o navegador só recebe a tela da senha.
 */
'use strict';
const TIPOS = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json',
  svg: 'image/svg+xml', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', woff2: 'font/woff2',
  mp4: 'video/mp4', m4a: 'audio/mp4', txt: 'text/plain; charset=utf-8', md: 'text/plain; charset=utf-8', bat: 'text/plain; charset=utf-8',
  ps1: 'text/plain; charset=utf-8', gs: 'text/plain; charset=utf-8' };

function banco() {
  return new Promise((ok, falha) => {
    const p = indexedDB.open('ambario-cofre', 1);
    p.onupgradeneeded = () => p.result.createObjectStore('chaves');
    p.onsuccess = () => ok(p.result);
    p.onerror = () => falha(p.error);
  });
}
async function gaveta(modo, fazer) {
  const b = await banco();
  try {
    return await new Promise((ok, falha) => {
      const t = b.transaction('chaves', modo), p = fazer(t.objectStore('chaves'));
      t.oncomplete = () => ok(p.result);
      t.onerror = t.onabort = () => falha(t.error);
    });
  } finally { b.close(); }
}
const esquecer = () => gaveta('readwrite', (g) => g.delete('atual'));
async function lerChave() {
  const c = await gaveta('readonly', (g) => g.get('atual')).catch(() => null);
  if (!c) return null;
  if (c.ate && Date.now() > c.ate) { await esquecer(); return null; }
  return c;
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (/^\/(sw\.js|cadeado\.json|cofre\/)/.test(url.pathname)) return;
  e.respondWith(responder(e.request, url));
});

async function responder(pedido, url) {
  const c = await lerChave();
  if (!c) return fetch(pedido);
  let caminho = decodeURIComponent(url.pathname.slice(1)) || 'index.html';
  if (caminho.endsWith('/')) caminho += 'index.html';
  if (pedido.mode === 'navigate') {
    if (url.searchParams.has('trancar')) { await esquecer(); return Response.redirect('/', 302); }
    // a senha mudou desde a última vez: pede de novo (sem internet, segue com a chave que já tem)
    try {
      const j = await (await fetch('/cadeado.json', { cache: 'no-cache' })).json();
      if (j.versao !== c.versao) { await esquecer(); return fetch(pedido); }
    } catch (er) { /* sem conexão */ }
  }
  const mac = await crypto.subtle.sign('HMAC', c.nomes, new TextEncoder().encode(caminho));
  const nome = [...new Uint8Array(mac)].slice(0, 20).map((x) => x.toString(16).padStart(2, '0')).join('');
  const cache = ['no-store', 'reload', 'no-cache'].includes(pedido.cache) ? pedido.cache : 'default';
  const r = await fetch('/cofre/' + nome + '.bin' + url.search, { cache });
  if (!r.ok) return caminho === 'index.html' ? r : fetch(pedido);
  let bytes;
  try {
    const f = new Uint8Array(await r.arrayBuffer());
    bytes = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: f.subarray(0, 12), additionalData: new TextEncoder().encode(caminho) }, c.aes, f.subarray(12));
  } catch (er) {
    if (pedido.mode === 'navigate') { await esquecer(); return fetch(pedido); }
    return new Response('', { status: 500 });
  }
  const cab = { 'Content-Type': TIPOS[caminho.split('.').pop().toLowerCase()] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' };
  const faixa = /^bytes=(\d*)-(\d*)$/.exec(pedido.headers.get('range') || '');
  if (faixa && (faixa[1] || faixa[2])) {
    const tam = bytes.byteLength;
    const ini = faixa[1] ? Number(faixa[1]) : Math.max(0, tam - Number(faixa[2]));
    const fim = faixa[1] && faixa[2] ? Math.min(Number(faixa[2]), tam - 1) : tam - 1;
    if (ini > fim) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + tam } });
    cab['Content-Range'] = 'bytes ' + ini + '-' + fim + '/' + tam;
    return new Response(bytes.slice(ini, fim + 1), { status: 206, headers: cab });
  }
  return new Response(bytes, { headers: cab });
}
