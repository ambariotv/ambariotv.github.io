/*
 * Ambário — dados do acervo (vídeos, artistas, discografias, acervos e fontes).
 *
 * O jeito fácil de mexer aqui é pela área do curador: endereço do site + #admin.
 * Ela lê este arquivo, aplica a sua alteração e salva de volta no GitHub, com as capas.
 *
 * Se for editar à mão, mantenha o formato JSON: aspas duplas, sem vírgula sobrando
 * no fim das listas e sem comentários dentro do bloco. Campos principais:
 *   videos[]  : id, artist, song, ver, title, kind, date, program, channel, director, status,
 *               capa, fit, duration, file {video, mobile, ia, mirrors}, live, audio[], credits, source,
 *               description, note, src[], refs[], added, added_by
 *   artists[] : id, name, alt[], country, origin, years, members[], intro, src[], releases[]
 *               (releases[]: id, type, title, year, date, label, format, note, partial, src[], tracks[])
 *   acervos[] : id, name, roles[], since, city, bio, links[], avatar
 *   sources   : { id: { t: título, u: link } } (usadas por id nos campos src)
 */
window.AMB_DATA = {
  "updated": "2026-11-28",
  "rev": 122,
  "sources": {
    "wp-metro": {
      "t": "Metrô (band) — Wikipédia em inglês",
      "u": "https://en.wikipedia.org/wiki/Metr%C3%B4_(band)"
    },
    "wp-olhar": { "t": "Olhar (álbum) — Wikipédia em inglês", "u": "https://en.wikipedia.org/wiki/Olhar" },
    "wp-beat": {
      "t": "Beat Acelerado — Wikipédia em inglês",
      "u": "https://en.wikipedia.org/wiki/Beat_Acelerado"
    },
    "wp-titi": {
      "t": "Ti Ti Ti (canção) — Wikipédia em inglês",
      "u": "https://en.wikipedia.org/wiki/Ti_Ti_Ti_(song)"
    },
    "wp-tudo": {
      "t": "Tudo Pode Mudar — Wikipédia em inglês",
      "u": "https://en.wikipedia.org/wiki/Tudo_Pode_Mudar"
    },
    "wp-mao": {
      "t": "A Mão de Mao — Wikipédia em inglês",
      "u": "https://en.wikipedia.org/wiki/A_M%C3%A3o_de_Mao"
    },
    "wp-dejavu": {
      "t": "Déjà-Vu (álbum do Metrô) — Wikipédia em inglês",
      "u": "https://en.wikipedia.org/wiki/D%C3%A9j%C3%A0-Vu_(Metr%C3%B4_album)"
    },
    "wp-gota": {
      "t": "A Gota Suspensa (álbum) — Wikipédia em inglês",
      "u": "https://en.wikipedia.org/wiki/A_Gota_Suspensa"
    },
    "mb-mao": {
      "t": "A Mão de Mao — MusicBrainz",
      "u": "https://musicbrainz.org/release/50963e61-f7c7-4c2f-8a94-39863dcec9f3"
    },
    "imdb-tudo": {
      "t": "Metrô: Tudo Pode Mudar (1985), videoclipe — IMDb",
      "u": "https://www.imdb.com/title/tt39390027/"
    },
    "vagalume-metro": { "t": "Metrô — página do artista (Vagalume)", "u": "https://www.vagalume.com.br/metro/" },
    "vagalume-dejavu": {
      "t": "Metrô — Déjà Vu e biografia (Vagalume)",
      "u": "https://www.vagalume.com.br/metro/discografia/deja-vu.html"
    },
    "g1-olhar-2016": {
      "t": "Mauro Ferreira, “Com atraso, mas bônus, Metrô lança edição de 30 anos do álbum Olhar” — G1, 24/07/2016",
      "u": "https://g1.globo.com/musica/blog/mauro-ferreira/post/com-atraso-mas-bonus-metro-lanca-edicao-de-30-anos-do-album-olhar.html"
    },
    "rs-olhar-2016": {
      "t": "Paulo Cavalcanti, “Banda icônica dos anos 1980, Metrô se apresenta em São Paulo e relança disco clássico” — Rolling Stone Brasil",
      "u": "https://rollingstone.com.br/noticia/banda-iconica-dos-anos-1980-metro-se-apresenta-em-sao-paulo-e-relanca-disco-classico/"
    },
    "uai-2015": {
      "t": "Daniel Seabra, “Banda Metrô, sucesso nos anos 1980, anuncia retorno” — UAI, 18/08/2015",
      "u": "https://www.uai.com.br/app/noticia/musica/2015/08/18/noticias-musica,170755/amp.html"
    },
    "curador": { "t": "Informação do curador", "u": "" },
    "wp-legiao": {
      "t": "Legião Urbana — Wikipédia em inglês",
      "u": "https://en.wikipedia.org/wiki/Legi%C3%A3o_Urbana"
    },
    "wp-legiao-album": {
      "t": "Legião Urbana (álbum de 1985) — Wikipédia em inglês",
      "u": "https://en.wikipedia.org/wiki/Legi%C3%A3o_Urbana_(album)"
    },
    "cm-legiao-2025": {
      "t": "Affonso Nunes, “A Legião Urbana e o disco icônico que quase não nasceu” — Correio da Manhã, jun/2025",
      "u": "https://www.correiodamanha.com.br/cultura/musica/2025/06/204507-a-legiao-urbana-e-o-super-disco-que-quase-nao-nasceu.html"
    },
    "bj-legiao": {
      "t": "Sobre o livro “Será!”, de José Emílio Rondeau, produtor do primeiro disco da Legião Urbana — Brazil Journal",
      "u": "https://braziljournal.com/tiz8"
    },
    "imdb-sera": {
      "t": "Legião Urbana: Será (1985), videoclipe — IMDb",
      "u": "https://www.imdb.com/title/tt12885656/"
    },
    "em-plebe-2025": {
      "t": "“Sexta do rock oitentista em BH com Plebe Rude e Guilherme Isnard” — Estado de Minas, mai/2025",
      "u": "https://www.em.com.br/cultura/2025/05/7146938-sexta-do-rock-oitentista-em-bh-com-plebe-rude-e-guilherme-isnard.html"
    },
    "cm-plebe-2026": {
      "t": "Sobre os 40 anos de “O Concreto Já Rachou” — Correio da Manhã, 27/02/2026 (PDF)",
      "u": "https://digital.correiodamanha.com.br/jornalcorreiodamanha/2026/02/27/17497b/pdf/2702-2caderno11.pdf"
    },
    "nb-plebe-2026": {
      "t": "“Plebe Rude: Álbum clássico ‘O Concreto Já Rachou’ ganha reedição histórica de 40 anos” — Nova Brasil FM, 10/07/2026",
      "u": "https://novabrasilfm.com.br/musica/plebe-rude-album-classico-o-concreto-ja-rachou-ganha-reedicao-historica-de-40-anos"
    },
    "bb-plebe-2026": {
      "t": "“Plebe Rude toca ‘O Concreto Já Rachou’ na íntegra no C6 no Rock” — Billboard Brasil",
      "u": "https://billboard.com.br/plebe-rude-o-concreto-ja-rachou-c6-no-rock/"
    },
    "imdb-ate-quando": {
      "t": "Plebe Rude: Até Quando Esperar, videoclipe — IMDb",
      "u": "https://www.imdb.com/title/tt24675466/"
    },
    "wp-rpm": { "t": "RPM (banda) — Wikipédia em inglês", "u": "https://en.wikipedia.org/wiki/RPM_(band)" },
    "gs-rpm": { "t": "RPM — Guia da Semana", "u": "https://www.guiadasemana.com.br/arte/noticia/rpm" },
    "agora-rpm-2026": {
      "t": "“Rádio Pirata: 40 anos do disco que marcou gerações” — Agora RN",
      "u": "https://agorarn.com.br/cultura/radio-pirata-40-anos-do-disco-que-marcou-geracoes/"
    },
    "bb-rpm-2026": {
      "t": "“No C6 Rock, Paulo Ricardo recria ‘Rádio Pirata Ao Vivo’, clássico do RPM” — Billboard Brasil",
      "u": "https://billboard.com.br/paulo-ricardo-radio-pirata-c6-no-rock-rpm/"
    },
    "cif-rpm": {
      "t": "RPM — discografia (Charts in France)",
      "u": "https://www.chartsinfrance.net/RPM/albums-singles.html"
    },
    "discogs-rpm-lp": {
      "t": "RPM — Revoluções por Minuto (reedição em CD) — Discogs",
      "u": "https://www.discogs.com/release/14723813"
    },
    "wp-malaria": { "t": "Malaria! — Wikipédia em inglês", "u": "https://en.wikipedia.org/wiki/Malaria!" },
    "tapemag-malaria": {
      "t": "Malaria! — Beat the Distance (Tapemag)",
      "u": "https://tape-mag.com/Beat_The_Distance+Malaria!+RELEASES-1-1-24290-8.html"
    },
    "dm-malaria": {
      "t": "“Malaria!: Early 80s all-female new wave group from Berlin” — Dangerous Minds",
      "u": "https://dangerousminds.net/comments/malaria_early_80s_all_female_new_wave_group_from_berlin_that_you_should_kno"
    },
    "ddb-joe-1985": {
      "t": "Joe Euthanazia — Tudo Pode Mudar (RCA, 1985) — Discografia Brasileira",
      "u": "https://discografia.discosdobrasil.com.br/discos/tudo-pode-mudar"
    },
    "letras-joe": {
      "t": "Joe Euthanázia — discografia (Letras)",
      "u": "https://www.letras.mus.br/joe-eutanasia/discografia/"
    },
    "scribd-rock-gaucho": {
      "t": "“100 maiores discos e álbuns do rock gaúcho” (Scribd)",
      "u": "https://www.scribd.com/document/763947887/100-maiores-discos-e-albuns-do-rock-gaucho"
    },
    "wp-virginie": {
      "t": "Virginie Boutaud — Wikipédia em inglês",
      "u": "https://en.wikipedia.org/wiki/Virginie_Boutaud"
    },
    "imdb-rock-estrela": {
      "t": "Rock Estrela (1986), filme de Lael Rodrigues — IMDb",
      "u": "https://www.imdb.com/title/tt0235715/"
    },
    "filmow-rock-estrela": { "t": "Rock Estrela — Filmow", "u": "https://filmow.com/rock-estrela-t23539/" }
  },
  "acervos": [
    {
      "id": "moguell",
      "name": "Miguel Lins",
      "roles": ["curadoria", "captura", "audio", "sincronizacao", "restauracao"],
      "since": "2026-11",
      "city": "Brasil",
      "bio": "Arquivista e curador do Ambário. Sincroniza o áudio dos discos com os vídeos usando o EternalDub, ferramenta própria de código aberto.",
      "bio_en": "Archivist and curator of Ambário. Syncs record audio to the videos using EternalDub, his own open-source tool.",
      "links": [
        { "t": "moguell.neocities.org", "u": "https://moguell.neocities.org/" },
        { "t": "EternalDub no GitHub", "u": "https://github.com/Moguel0818/EternalDub" }
      ],
      "avatar": "media/acervos/moguell.jpg?v=mw62mrrc"
    }
  ],
  "artists": [
    {
      "id": "metro",
      "name": "Metrô",
      "photo": "media/artistas/metro.jpg?v=mwk5988e",
      "alt": ["A Gota Suspensa (1978–1984)"],
      "country": "BR",
      "origin": "São Paulo, SP",
      "years": "1978–1988 · 2002–2004 · 2014 · 2015–",
      "members": [
        { "name": "Virginie Boutaud", "role": "voz", "years": "1978–1986, 2002–2004, 2014, 2015–" },
        { "name": "Alec Haiat", "role": "guitarra", "years": "1978–1988, 2014, 2015–" },
        {
          "name": "Yann Laouenan",
          "role": "teclados",
          "years": "1978–1988, 2002–2003, 2014, 2015–"
        },
        { "name": "Xavier Leblanc", "role": "baixo", "years": "1978–1988, 2002, 2014, 2015–" },
        { "name": "Dany Roland", "role": "bateria", "years": "1978–1987, 2002–2004, 2014, 2015–" },
        { "name": "Pedro Parq (Pedro d’Orey)", "role": "voz", "years": "1986–1988" },
        { "name": "Marcel Zimberg", "role": "sax", "years": "1978–1984" },
        { "name": "Edmundo Carneiro", "role": "bateria", "years": "1987–1988" },
        { "name": "André Fonseca", "role": "guitarra", "years": "2002–2004" },
        { "name": "Donatinho", "role": "teclados", "years": "2003–2004" },
        { "name": "Pedro Albuquerque", "role": "baixo", "years": "2002–2004" }
      ],
      "intro": "Banda paulistana formada em 1978 por amigos do Lycée Pasteur, primeiro com o nome A Gota Suspensa. Virou Metrô em 1984, estreou pela Epic com o compacto “Beat Acelerado” e estourou com o LP Olhar (1985), de “Tudo Pode Mudar”, “Ti Ti Ti” (abertura da novela da Globo) e “Johnny Love” (do filme Rock Estrela). Virginie Boutaud saiu em 1986; com Pedro Parq nos vocais veio A Mão de Mao (1987), e a banda parou em 1988. Voltou para gravar Déjà-Vu (2002) e se reuniu de novo a partir de 2014.",
      "intro_en": "São Paulo band formed in 1978 by friends from the Lycée Pasteur, first under the name A Gota Suspensa. It became Metrô in 1984, debuted on Epic with the single “Beat Acelerado” and broke through with the LP Olhar (1985), featuring “Tudo Pode Mudar”, “Ti Ti Ti” (theme of the Globo telenovela) and “Johnny Love” (from the film Rock Estrela). Virginie Boutaud left in 1986; with Pedro Parq on vocals came A Mão de Mao (1987), and the band split in 1988. It came back to record Déjà-Vu (2002) and reunited again from 2014 on.",
      "src": ["wp-metro", "vagalume-metro"],
      "gallery": [
        { "img": "media/artistas/galeria/metro-mwikf4rjqa6.jpg" },
        { "img": "media/artistas/galeria/metro-mwikf4rjtvh.jpg" },
        { "img": "media/artistas/galeria/metro-mwikf4rjafk.jpg" },
        { "img": "media/artistas/galeria/metro-mwikf4rjf52.jpg" },
        { "img": "media/artistas/galeria/metro-mwikf4rjyij.jpg" }
      ],
      "releases": [
        {
          "id": "olhar-30-anos-2016",
          "type": "cd",
          "title": "Olhar — edição de 30 anos",
          "year": 2016,
          "date": "2016-08-05",
          "label": "Warner Music",
          "format": "CD (reedição com bônus)",
          "partial": true,
          "note": "As faixas 1 a 12 são o LP de 1985, remasterizado. Abaixo, só as faixas-bônus. A gravadora é a Warner segundo a Wikipédia; a Rolling Stone Brasil fala em Sony Music.",
          "src": ["wp-olhar", "g1-olhar-2016", "rs-olhar-2016"],
          "tracks": [
            {
              "n": "13",
              "t": "Beat Acelerado (versão original de 1984)",
              "song": "beat-acelerado",
              "ver": "1984",
              "len": "3:46"
            },
            {
              "n": "14",
              "t": "Ti Ti Ti (Dance Mix)",
              "song": "ti-ti-ti",
              "ver": "dance-mix",
              "len": "4:27"
            },
            {
              "n": "15",
              "t": "Johnny Love (versão alternativa)",
              "song": "johnny-love",
              "ver": "alternativa",
              "feat": "Léo Jaime",
              "len": "4:39"
            },
            {
              "n": "19",
              "t": "Sândalo de Dândi (ao vivo em Jaú, 19/10/1985)",
              "song": "sandalo-de-dandi",
              "ver": "ao-vivo-jau-1985",
              "len": "8:42"
            },
            {
              "n": "23",
              "t": "Stabilo (ao vivo em Tupã, 18/10/1985)",
              "song": "stabilo",
              "ver": "ao-vivo-tupa-1985",
              "len": "3:18"
            }
          ]
        },
        {
          "id": "olhar-2016",
          "type": "cd",
          "title": "Olhar",
          "year": 2016,
          "label": "Sony Music (88875181312)",
          "format": "CD, Album, Reissue, Remastered",
          "partial": true,
          "src": [{ "t": "Discogs — Metrô – Olhar", "u": "https://www.discogs.com/release/8954714" }],
          "tracks": [
            {
              "n": "1-15",
              "t": "Johnny Love (Versão Trilha Sonora Do Filme Rock Estrela)",
              "song": "johnny-love"
            }
          ],
          "discogs": 8954714
        },
        {
          "id": "olhar-1995",
          "type": "cd",
          "title": "Olhar",
          "year": 1995,
          "label": "Epic (866.091/2-479136)",
          "format": "CD, Album, Reissue",
          "partial": true,
          "src": [{ "t": "Discogs — Metrô – Olhar", "u": "https://www.discogs.com/release/3869832" }],
          "tracks": [
            { "n": "10", "t": "Stabilo", "song": "stabilo" },
            { "n": "4", "t": "Sândalo De Dândi", "song": "sandalo-de-dandi" },
            { "n": "12", "t": "Ti Ti Ti", "song": "ti-ti-ti" }
          ],
          "discogs": 3869832
        },
        {
          "id": "beat-acelerado-1984",
          "type": "single",
          "title": "Beat Acelerado",
          "year": 1984,
          "label": "CBS (51052)",
          "format": "Vinyl, 12\", 33 ⅓ RPM, Promo",
          "partial": true,
          "src": [
            {
              "t": "Discogs — Metrô – Beat Acelerado",
              "u": "https://www.discogs.com/release/2078373"
            }
          ],
          "tracks": [{ "n": "A", "t": "Beat Acelerado", "song": "beat-acelerado", "len": "3:50" }],
          "discogs": 2078373
        }
      ]
    },
    {
      "id": "joe-euthanazia",
      "name": "Joe Euthanazia",
      "photo": "media/artistas/joe-euthanazia.jpg?v=mw8ry0zm",
      "alt": ["Joe Euthanázia", "Joe"],
      "country": "BR",
      "origin": "Rio Grande do Sul",
      "intro": "Cantor e compositor gaúcho. Depois de dois compactos simples (1983 e 1984), lançou em 1985 o LP Tudo Pode Mudar, pela RCA, com produção de Gutti. Também escreveu para o Metrô: é coautor de “Johnny Love” e de “Tudo Pode Mudar”, que a banda gravou no LP Olhar (1985). Em 1989 saiu o álbum Joe, com vocais de Virginie Boutaud, do Metrô, em duas faixas.",
      "intro_en": "Singer-songwriter from Rio Grande do Sul. After two singles (1983 and 1984), he released the LP Tudo Pode Mudar on RCA in 1985, produced by Gutti. He also wrote for Metrô: he co-wrote “Johnny Love” and “Tudo Pode Mudar”, which the band recorded on the LP Olhar (1985). In 1989 came the album Joe, with Metrô's Virginie Boutaud on vocals in two tracks.",
      "src": ["scribd-rock-gaucho", "ddb-joe-1985", "letras-joe", "wp-tudo", "wp-virginie"],
      "gallery": [
        { "img": "media/artistas/galeria/joe-euthanazia-mwlckxpb7pe.jpg" },
        { "img": "media/artistas/galeria/joe-euthanazia-mwlckxpb6h0.jpg" },
        { "img": "media/artistas/galeria/joe-euthanazia-mwlcosg35av.jpg" }
      ],
      "releases": [
        {
          "id": "me-leva-pra-casa-1984",
          "type": "compacto",
          "title": "Me Leva pra Casa",
          "year": 1984,
          "format": "Compacto simples",
          "partial": true,
          "note": "Gravadora ainda não confirmada.",
          "src": [
            "scribd-rock-gaucho",
            "letras-joe",
            {
              "t": "Discogs — Joe – Me Leva Pra Casa",
              "u": "https://www.discogs.com/release/9069789"
            }
          ],
          "tracks": [{ "n": "A", "t": "Me Leva pra Casa", "song": "me-leva-pra-casa" }],
          "discogs": 9069789
        },
        {
          "id": "tudo-pode-mudar-1985",
          "type": "lp",
          "title": "Tudo Pode Mudar",
          "year": 1985,
          "label": "RCA",
          "format": "LP",
          "partial": true,
          "note": "Produção de Gutti; arranjos de Joe Euthanazia. Lado A: faixas 1 a 5; lado B: 6 a 10.",
          "src": [
            "ddb-joe-1985",
            "scribd-rock-gaucho",
            "letras-joe",
            {
              "t": "Discogs — Joe – Tudo Pode Mudar",
              "u": "https://www.discogs.com/release/7502690"
            }
          ],
          "tracks": [
            {
              "n": "3",
              "t": "Febre Tropical",
              "song": "febre-tropical",
              "len": "2:44",
              "w": "Tavinho Paes, Gastão Lamounier, Orlando Vianna"
            },
            { "n": "9", "t": "Brigitte", "song": "brigitte", "w": "Tavinho Paes, Orlando Vianna" },
            { "n": "B4", "t": "Brigitte", "song": "brigitte", "w": "Joe, Tavinho Paes" },
            {
              "n": "A3",
              "t": "Febre Tropical",
              "song": "febre-tropical",
              "w": "Gastão Lamounier, Joe, Tavinho Paes"
            }
          ],
          "discogs": 7502690
        },
        {
          "id": "um-sonho-a-mais-nacional-1985",
          "type": "coletanea",
          "title": "Um Sonho A Mais (Nacional)",
          "year": 1985,
          "label": "Som Livre (403.6319)",
          "format": "Vinyl, LP, Compilation",
          "partial": true,
          "src": [
            {
              "t": "Discogs — Various – Um Sonho A Mais (Nacional)",
              "u": "https://www.discogs.com/release/2226122"
            }
          ],
          "tracks": [
            {
              "n": "A5",
              "t": "Me Leva Pra Casa",
              "song": "me-leva-pra-casa",
              "len": "3:43",
              "w": "Gastão Lamounier, Joe"
            }
          ],
          "discogs": 2226122
        }
      ]
    },
    {
      "id": "legiao-urbana",
      "name": "Legião Urbana",
      "photo": "media/artistas/legiao-urbana.jpg?v=mwjkm4sa",
      "country": "BR",
      "origin": "Brasília, DF",
      "years": "1982–1996",
      "members": [
        { "name": "Renato Russo", "role": "voz" },
        { "name": "Dado Villa-Lobos", "role": "guitarra" },
        { "name": "Marcelo Bonfá", "role": "bateria" },
        { "name": "Renato Rocha", "role": "baixo" }
      ],
      "intro": "Banda de Brasília liderada por Renato Russo.",
      "intro_en": "Band from Brasília led by Renato Russo.",
      "src": ["wp-legiao", "wp-legiao-album", "cm-legiao-2025"],
      "gallery": [
        { "img": "media/artistas/galeria/legiao-urbana-mwld3zpmv1q.jpg" },
        { "img": "media/artistas/galeria/legiao-urbana-mwld3zpmm42.jpg" },
        { "img": "media/artistas/galeria/legiao-urbana-mwld3zpm2r5.jpg" }
      ],
      "releases": [
        {
          "id": "legiao-urbana-1985",
          "type": "lp",
          "title": "Legião Urbana",
          "year": 1985,
          "label": "EMI-Odeon",
          "format": "LP",
          "partial": true,
          "note": "Produção de José Emílio Rondeau; letras de Renato Russo. Saiu em janeiro de 1985 segundo a Wikipédia e o Correio da Manhã; o livro “Será!”, do produtor, fala em 15 de fevereiro.",
          "src": [
            "wp-legiao-album",
            "cm-legiao-2025",
            "bj-legiao",
            {
              "t": "Discogs — Legião Urbana – Legião Urbana",
              "u": "https://www.discogs.com/release/2240720"
            }
          ],
          "tracks": [
            { "n": "A1", "t": "Será", "song": "sera", "len": "2:30" },
            { "n": "6", "t": "Geração Coca-Cola", "song": "geracao-coca-cola", "len": "2:22" }
          ],
          "discogs": 2240720
        },
        {
          "id": "legiao-urbana-1988",
          "type": "cd",
          "title": "Legião Urbana",
          "year": 1988,
          "label": "EMI (364 748209 2)",
          "format": "CD, Album, Reissue",
          "partial": true,
          "src": [
            {
              "t": "Discogs — Legião Urbana – Legião Urbana",
              "u": "https://www.discogs.com/release/8763623"
            }
          ],
          "tracks": [{ "n": "6", "t": "Geração Coca-Cola", "song": "geracao-coca-cola", "len": "2:20" }],
          "discogs": 8763623
        }
      ]
    },
    {
      "id": "plebe-rude",
      "name": "Plebe Rude",
      "photo": "media/artistas/plebe-rude.jpg?v=mwecpqzy",
      "country": "BR",
      "origin": "Brasília, DF",
      "years": "1981–",
      "intro": "Banda de Brasília, da mesma cena da Legião Urbana. Herbert Vianna, dos Paralamas do Sucesso, produziu o primeiro disco, o mini-LP O Concreto Já Rachou, de sete faixas, que vendeu mais de 250 mil cópias. “Até Quando Esperar” abre o disco e virou a música mais conhecida da banda.",
      "intro_en": "Brasília band from the same scene as Legião Urbana. Herbert Vianna, of Paralamas do Sucesso, produced their first record, the seven-track mini-LP O Concreto Já Rachou, which sold more than 250,000 copies. “Até Quando Esperar” opens the record and became the band's best-known song.",
      "src": ["em-plebe-2025", "bb-plebe-2026", "nb-plebe-2026"],
      "releases": [
        {
          "id": "o-concreto-ja-rachou-1985",
          "type": "lp",
          "title": "O Concreto Já Rachou",
          "year": 1985,
          "label": "EMI",
          "format": "Mini-LP",
          "partial": true,
          "note": "Produção de Herbert Vianna. As fontes divergem sobre a data: nos últimos dias de 1985 (Estado de Minas) ou em fevereiro de 1986 (Correio da Manhã). A divisão dos lados segue a reedição em vinil de 2026.",
          "src": ["em-plebe-2025", "cm-plebe-2026", "nb-plebe-2026", "bb-plebe-2026"],
          "tracks": [{ "n": "A1", "t": "Até Quando Esperar", "song": "ate-quando-esperar" }]
        },
        {
          "id": "brasilia-2012",
          "type": "coletanea",
          "title": "Brasília",
          "year": 2012,
          "label": "EMI (327518 2)",
          "format": "CD, Compilation",
          "partial": true,
          "src": [
            {
              "t": "Discogs — Plebe Rude – Brasília",
              "u": "https://www.discogs.com/release/4357073"
            }
          ],
          "tracks": [
            {
              "n": "1",
              "t": "Até Quando Esperar",
              "song": "ate-quando-esperar",
              "len": "4:28",
              "w": "André X, Gutje, Philippe"
            }
          ],
          "discogs": 4357073
        }
      ]
    },
    {
      "id": "rpm",
      "name": "RPM",
      "photo": "media/artistas/rpm.jpg?v=mwk5apm7",
      "alt": ["Revoluções por Minuto"],
      "country": "BR",
      "origin": "São Paulo, SP",
      "members": [
        { "name": "Paulo Ricardo", "role": "voz e baixo" },
        { "name": "Luiz Schiavon", "role": "teclados" },
        { "name": "Fernando Deluqui", "role": "guitarra" },
        { "name": "Paulo P. A. Pagni", "role": "bateria" }
      ],
      "intro": "Banda paulistana de Paulo Ricardo e Luiz Schiavon. Estreou em 1984 com um compacto de “Louras Geladas” e “Revoluções por Minuto” e lançou o LP Revoluções por Minuto em 1985. O disco ao vivo Rádio Pirata (1986), gravado no Anhembi, em São Paulo, trouxe as inéditas “Alvorada Voraz” e “Naja”. A formação acima é a dos anos 1980.",
      "intro_en": "São Paulo band led by Paulo Ricardo and Luiz Schiavon. It debuted in 1984 with a single of “Louras Geladas” and “Revoluções por Minuto” and released the LP Revoluções por Minuto in 1985. The live album Rádio Pirata (1986), recorded at the Anhembi in São Paulo, brought the new songs “Alvorada Voraz” and “Naja”. The lineup above is the 1980s one.",
      "src": ["gs-rpm", "wp-rpm", "agora-rpm-2026", "bb-rpm-2026"],
      "releases": [
        {
          "id": "radio-pirata-ao-vivo-1986",
          "type": "lp",
          "title": "Rádio Pirata ao Vivo",
          "year": 1986,
          "label": "Epic (CBS)",
          "format": "LP",
          "partial": true,
          "note": "Gravado ao vivo em 26 e 27 de maio de 1986 no Palácio das Convenções do Anhembi, em São Paulo; chegou às lojas cerca de dois meses depois.",
          "src": [
            "agora-rpm-2026",
            "bb-rpm-2026",
            "cif-rpm",
            {
              "t": "Discogs — RPM – Rádio Pirata Ao Vivo",
              "u": "https://www.discogs.com/release/1463393"
            }
          ],
          "tracks": [
            {
              "n": "A2",
              "t": "Alvorada Voraz",
              "song": "alvorada-voraz",
              "len": "3:40",
              "note": "inédita"
            }
          ],
          "discogs": 1463393
        }
      ]
    },
    {
      "id": "malaria",
      "name": "Malaria!",
      "photo": "media/artistas/malaria.jpg?v=mwhspwnm",
      "country": "DE",
      "origin": "Berlim Ocidental",
      "years": "1981–1993",
      "members": [
        { "name": "Bettina Köster", "role": "voz e saxofone" },
        { "name": "Gudrun Gut" },
        { "name": "Manon P. Duursma", "role": "teclados" },
        { "name": "Christine Hahn", "role": "bateria" },
        { "name": "Susanne Kuhnke" }
      ],
      "intro": "Grupo só de mulheres de Berlim Ocidental, formado em 1981 por Bettina Köster e Gudrun Gut.",
      "intro_en": "All-female group from West Berlin, formed in 1981 by Bettina Köster and Gudrun Gut.",
      "src": ["wp-malaria", "tapemag-malaria", "dm-malaria"],
      "gallery": [
        { "img": "media/artistas/galeria/malaria-mwld2iowxru.jpg" },
        { "img": "media/artistas/galeria/malaria-mwld2iowcj0.jpg" },
        { "img": "media/artistas/galeria/malaria-mwld2iow34f.jpg" }
      ],
      "releases": [
        {
          "id": "beat-the-distance-1984",
          "type": "single",
          "title": "Beat the Distance",
          "year": 1984,
          "label": "Rebel Records",
          "format": "Maxi-single 12\"",
          "partial": true,
          "note": "Também traz “Jealousy” (ao vivo em Washington), “Meeting Place” e “Thrash Me” (Hansa Studio), “Lone Some” (ao vivo em Berlim, 1982) e “Tod” (ao vivo no Berlin Atonal, 1982).",
          "src": ["tapemag-malaria"],
          "tracks": [
            {
              "n": "A1",
              "t": "You You",
              "song": "you-you",
              "note": "gravada em Nova York, ago/1983"
            }
          ]
        },
        {
          "id": "compiled-1991",
          "type": "coletanea",
          "title": "Compiled",
          "year": 1991,
          "date": "1991-09-13",
          "label": "Moabit Musik (MOABIT 006)",
          "format": "CD, Compilation",
          "partial": true,
          "src": [{ "t": "Discogs — Malaria! – Compiled", "u": "https://www.discogs.com/release/350875" }],
          "tracks": [{ "n": "7", "t": "You You", "song": "you-you", "len": "4:25" }],
          "discogs": 350875
        }
      ]
    },
    {
      "id": "camisa-de-venus",
      "name": "Camisa de Vênus",
      "photo": "media/artistas/camisa-de-venus.jpg?v=mw972ubk",
      "country": "BR",
      "origin": "Salvador",
      "releases": [
        {
          "id": "tijolo-na-vidraca-2001",
          "type": "coletanea",
          "title": "Tijolo Na Vidraça",
          "year": 2001,
          "label": "Som Livre (0145-2)",
          "format": "3×CD, Compilation",
          "src": [
            {
              "t": "Discogs — Marcelo Nova – Tijolo Na Vidraça",
              "u": "https://www.discogs.com/release/8821064"
            }
          ],
          "tracks": [{ "n": "2-4", "t": "Simca Chambord", "song": "simca-chambord", "year": 1986 }],
          "discogs": 8821064,
          "partial": true
        }
      ]
    },
    {
      "id": "eletrodomesticos",
      "name": "Eletrodomésticos",
      "photo": "media/artistas/eletrodomesticos.jpg?v=mwejtpit",
      "country": "BR",
      "origin": "Rio de Janeiro",
      "gallery": [
        { "img": "media/artistas/galeria/eletrodomesticos-mwlcv9yra10.jpg" },
        { "img": "media/artistas/galeria/eletrodomesticos-mwlcv9yrin8.jpg" }
      ],
      "releases": [
        {
          "id": "overdoze-1986",
          "type": "coletanea",
          "title": "Overdoze",
          "year": 1986,
          "label": "Som Livre (530.023)",
          "format": "Vinyl, LP, Compilation",
          "partial": true,
          "src": [{ "t": "Discogs — Various – Overdoze", "u": "https://www.discogs.com/release/1348063" }],
          "tracks": [{ "n": "A4", "t": "Choveu No Meu Chip", "song": "choveu-no-meu-chip" }],
          "discogs": 1348063
        }
      ]
    },
    {
      "id": "kid-abelha",
      "name": "Kid Abelha",
      "photo": "media/artistas/kid-abelha.jpg?v=mwhuvyzu",
      "country": "BR",
      "origin": "Rio de Janeiro",
      "gallery": [
        { "img": "media/artistas/galeria/kid-abelha-mwlcxwgwc6m.jpg" },
        { "img": "media/artistas/galeria/kid-abelha-mwlcxwgwkl1.jpg" },
        { "img": "media/artistas/galeria/kid-abelha-mwlcxwgw8we.jpg" }
      ],
      "releases": [
        {
          "id": "amor-com-amor-se-paga-nacional-1984",
          "type": "coletanea",
          "title": "Amor Com Amor Se Paga - Nacional",
          "year": 1984,
          "date": "1984-03",
          "label": "Opus/Columbia (412.070)",
          "format": "Vinyl, LP, Compilation",
          "partial": true,
          "src": [
            {
              "t": "Discogs — Various – Amor Com Amor Se Paga - Nacional",
              "u": "https://www.discogs.com/release/1382976"
            }
          ],
          "tracks": [{ "n": "A2", "t": "Por Que Não Eu?", "song": "por-que-nao-eu" }],
          "discogs": 1382976
        },
        {
          "id": "seu-espiao-2001",
          "type": "cd",
          "title": "Seu Espião",
          "year": 2001,
          "label": "Wea Music (092740480-2)",
          "format": "CD, Album, Reissue, Remastered",
          "partial": true,
          "src": [
            {
              "t": "Discogs — Kid Abelha – Seu Espião",
              "u": "https://www.discogs.com/release/19941889"
            }
          ],
          "tracks": [{ "n": "2", "t": "Nada Tanto Assim", "song": "nada-tanto-assim", "len": "3:51" }],
          "discogs": 19941889
        }
      ]
    },
    {
      "id": "fanzine",
      "name": "Fanzine",
      "photo": "media/artistas/fanzine.jpg?v=mwhvpvh4",
      "country": "BR",
      "origin": "Porto Alegre",
      "releases": [
        {
          "id": "zona-mortal-1986",
          "type": "coletanea",
          "title": "Zona Mortal",
          "year": 1986,
          "label": "Vortex",
          "format": "Cassette, Album, Compilation",
          "partial": true,
          "src": [
            {
              "t": "Discogs — Various – Zona Mortal",
              "u": "https://www.discogs.com/release/9073250"
            }
          ],
          "tracks": [{ "n": "A1", "t": "Boy Do Subterrâneo", "song": "boy-do-subterraneo" }],
          "discogs": 9073250
        }
      ]
    },
    {
      "id": "the-dickies",
      "name": "The Dickies",
      "photo": "media/artistas/the-dickies.jpg?v=mwkuw8zo",
      "country": "US",
      "origin": "Los Angeles",
      "releases": [
        {
          "id": "killer-klowns-from-outer-space-1988",
          "type": "single",
          "title": "Killer Klowns From Outer Space",
          "year": 1988,
          "label": "Enigma (D1-73322)",
          "format": "Vinyl, 12\", Mini-Album",
          "partial": true,
          "src": [
            {
              "t": "Discogs — The Dickies – Killer Klowns From Outer Space",
              "u": "https://www.discogs.com/release/1191499"
            }
          ],
          "tracks": [{ "n": "A1", "t": "Killer Klowns", "song": "killer-klowns", "len": "4:33" }],
          "discogs": 1191499
        }
      ]
    },
    {
      "id": "til-tuesday",
      "name": "'Til Tuesday",
      "photo": "media/artistas/til-tuesday.jpg?v=mwp86rbr",
      "country": "US",
      "origin": "Boston",
      "gallery": [
        { "img": "media/artistas/galeria/til-tuesday-mwp86rbr3ux.jpg" },
        { "img": "media/artistas/galeria/til-tuesday-mwp86rbrpua.jpg" },
        { "img": "media/artistas/galeria/til-tuesday-mwp86rbry47.jpg" },
        { "img": "media/artistas/galeria/til-tuesday-mwp86rbsh8i.jpg" },
        { "img": "media/artistas/galeria/til-tuesday-mwp86rbs512.jpg" }
      ],
      "releases": [
        {
          "id": "welcome-home-1986",
          "type": "lp",
          "title": "Welcome Home",
          "year": 1986,
          "label": "Epic (144.906)",
          "format": "Vinyl, LP, Album",
          "partial": true,
          "src": [
            {
              "t": "Discogs — 'Til Tuesday – Welcome Home",
              "u": "https://www.discogs.com/release/11167282"
            }
          ],
          "tracks": [{ "n": "A2", "t": "Coming Up Close", "song": "coming-up-close" }],
          "discogs": 11167282
        }
      ]
    },
    {
      "id": "gonzaguinha",
      "name": "Gonzaguinha",
      "photo": "media/artistas/gonzaguinha.jpg?v=mwr55une",
      "country": "BR",
      "origin": "Rio de Janeiro",
      "releases": [
        {
          "id": "as-melhores-da-manchete-fm-1984",
          "type": "coletanea",
          "title": "As Melhores da Manchete FM",
          "year": 1984,
          "label": "EMI (31C 064 260348)",
          "format": "Vinyl, LP, Compilation",
          "partial": true,
          "src": [
            {
              "t": "Discogs — Various – As Melhores da Manchete FM",
              "u": "https://www.discogs.com/release/12698105"
            }
          ],
          "tracks": [{ "n": "B1", "t": "Lindo Lago Do Amor", "song": "lindo-lago-do-amor" }],
          "discogs": 12698105
        }
      ]
    },
    {
      "id": "rita-lee",
      "name": "Rita Lee",
      "photo": "media/artistas/rita-lee.jpg?v=mwsahiv4",
      "country": "BR",
      "origin": "São Paulo",
      "releases": [
        {
          "id": "saude-1981",
          "type": "lp",
          "title": "Saúde",
          "year": 1981,
          "label": "Som Livre (403.6243)",
          "format": "Vinyl, LP, Album, Stereo",
          "partial": true,
          "src": [
            {
              "t": "Discogs — Rita Lee & Roberto – Saúde",
              "u": "https://www.discogs.com/release/1892641"
            }
          ],
          "tracks": [{ "n": "B2", "t": "Atlântida", "song": "atlantida" }],
          "discogs": 1892641
        }
      ]
    },
    {
      "id": "naoko-isamu",
      "name": "Naoko Isamu",
      "photo": "media/artistas/naoko-isamu.jpg?v=mwtb8s25",
      "country": "JP",
      "origin": "Urawa",
      "releases": [
        {
          "id": "2004",
          "type": "coletanea",
          "title": "コンプリート・ベスト",
          "year": 2004,
          "date": "2004-07-22",
          "label": "Vivid Sound (VSCD3738-9)",
          "format": "2×CD, Album, Compilation",
          "partial": true,
          "src": [
            {
              "t": "Discogs — Naoko Isamu – コンプリート・ベスト",
              "u": "https://www.discogs.com/release/26653433"
            }
          ],
          "tracks": [{ "n": "2-3", "t": "さよならは落ち込まないで", "song": "さよならは落ち込まないで" }],
          "discogs": 26653433
        }
      ]
    }
  ],
  "videos": [
    {
      "id": "metro-beat-acelerado-clipe-1984",
      "artist": "metro",
      "song": "beat-acelerado",
      "ver": "1984",
      "title": "Beat Acelerado",
      "kind": "clipe",
      "date": "1984",
      "status": "no-acervo",
      "capa": "media/capas/metro-beat-acelerado-clipe-1984.jpg?v=mwjud687",
      "fit": "cover",
      "duration": 229,
      "file": {
        "video": "https://archive.org/download/ambario-metro-beat-acelerado-1984/metro-beat-acelerado-1984.mp4",
        "mobile": "https://archive.org/download/ambario-metro-beat-acelerado-1984/metro-beat-acelerado-1984_celular.mp4",
        "ia": "ambario-metro-beat-acelerado-1984"
      },
      "audio": [
        {
          "id": "principal",
          "short": "DISCO",
          "label": "Single Beat Acelerado (CBS, 1984)",
          "kind": "compacto",
          "release": "beat-acelerado-1984",
          "by": "soulseek_user",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "tv",
          "url": "https://archive.org/download/ambario-metro-beat-acelerado-1984/metro-beat-acelerado-1984-fita.m4a"
        }
      ],
      "music": { "status": "streaming", "qobuz": "https://open.qobuz.com/track/33951340" },
      "credits": { "sync": "Miguel Lins", "tape": "Virginie Boutaud" },
      "source": {
        "medium": "VHS",
        "from": "Reprise no canal Multishow (a logo do canal aparece no canto da tela)",
        "aired": "1984",
        "url": "https://youtu.be/XhRQsqWMVLc?si=t5RvkpZCrwY0CXSF"
      },
      "description": "E esse Beat só Acelerado",
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "legiao-urbana-sera-clipe-1985",
      "artist": "legiao-urbana",
      "song": "sera",
      "title": "Será",
      "kind": "clipe",
      "date": "1985",
      "status": "no-acervo",
      "capa": "media/capas/legiao-urbana-sera-clipe-1985.jpg",
      "duration": 157,
      "file": {
        "video": "https://archive.org/download/ambario-legiao-urbana-sera-1985/legiao-urbana-sera-1985.mp4",
        "mobile": "https://archive.org/download/ambario-legiao-urbana-sera-1985/legiao-urbana-sera-1985_celular.mp4",
        "ia": "ambario-legiao-urbana-sera-1985"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "LP Legião Urbana (EMI, 1985)",
          "kind": "cd",
          "release": "legiao-urbana-1985",
          "by": "Miguel Lins",
          "note": "faixa A1",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "tv",
          "url": "https://archive.org/download/ambario-legiao-urbana-sera-1985/legiao-urbana-sera-1985-fita.m4a"
        }
      ],
      "music": { "status": "streaming", "qobuz": "https://open.qobuz.com/track/4916917" },
      "credits": { "sync": "Miguel Lins", "tape": "Legião Urbana" },
      "source": {
        "medium": "VHS",
        "aired": "1985",
        "url": "https://youtu.be/hZg1r7BOXVA?si=5lVDCD1Gdlg8RO-R"
      },
      "description": "Primeiro videoclipe da Legião Urbana. Foi gravado de 25 a 27 de maio de 1985 na boate Rose Bom Bom, em São Paulo, com direção de Toniko Melo: a banda toca num cenário pequeno e anda pela cidade à noite.",
      "description_en": "Legião Urbana's first music video. It was shot from May 25 to 27, 1985, at the Rose Bom Bom nightclub in São Paulo, directed by Toniko Melo: the band plays on a small set and walks around the city at night.",
      "src": ["wp-legiao-album", "imdb-sera"],
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "joe-euthanazia-me-leva-pra-casa-1985",
      "artist": "joe-euthanazia",
      "song": "me-leva-pra-casa",
      "title": "Me Leva Pra Casa",
      "kind": "tv",
      "date": "1984",
      "program": "Programa Vamos Nessa",
      "channel": "SBT",
      "status": "no-acervo",
      "capa": "media/capas/joe-euthanazia-me-leva-pra-casa-1985.jpg?v=mwk564md",
      "fit": "cover",
      "duration": 213,
      "file": {
        "video": "https://archive.org/download/ambario-joe-euthanazia-me-leva-pra-casa-1985/joe-euthanazia-me-leva-pra-casa-1985.mp4",
        "mobile": "https://archive.org/download/ambario-joe-euthanazia-me-leva-pra-casa-1985/joe-euthanazia-me-leva-pra-casa-1985_celular.mp4",
        "ia": "ambario-joe-euthanazia-me-leva-pra-casa-1985"
      },
      "audio": [
        {
          "id": "principal",
          "short": "LP",
          "label": "Coletânea Um Sonho A Mais (Nacional) (Som Livre, 1985)",
          "kind": "lp",
          "release": "um-sonho-a-mais-nacional-1985",
          "by": "Luiz Alberto Gomes (bugrim)",
          "note": "faixa A5",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-joe-euthanazia-me-leva-pra-casa-1985/joe-euthanazia-me-leva-pra-casa-1985-fita.m4a"
        }
      ],
      "credits": { "sync": "Miguel Lins", "tape": "MofoTV" },
      "source": {
        "medium": "VHS",
        "from": "Cópia com a marca d’água “MofoTV”",
        "aired": "1985",
        "url": "https://youtu.be/4xLov6E79Rg?si=YeyEIr6SVPCzRsOn"
      },
      "description": "Me leva",
      "description_en": "Take me",
      "src": ["scribd-rock-gaucho"],
      "refs": [
        {
          "t": "Cópia de referência (YouTube)",
          "u": "https://youtu.be/ra8My-11KOo?si=UV9DIntkO8efEpaY"
        }
      ],
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "rpm-alvorada-voraz-1986",
      "artist": "rpm",
      "song": "alvorada-voraz",
      "title": "Alvorada Voraz",
      "kind": "clipe",
      "date": "1986",
      "status": "no-acervo",
      "capa": "media/capas/rpm-alvorada-voraz-1986.jpg",
      "duration": 222,
      "file": {
        "video": "https://archive.org/download/ambario-rpm-alvorada-voraz-1986/rpm-alvorada-voraz-1986.mp4",
        "ia": "ambario-rpm-alvorada-voraz-1986"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "LP Rádio Pirata Ao Vivo (Epic, 1986)",
          "kind": "cd",
          "release": "radio-pirata-ao-vivo-1986",
          "note": "faixa A2",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "tv",
          "url": "https://archive.org/download/ambario-rpm-alvorada-voraz-1986/rpm-alvorada-voraz-1986-fita.m4a"
        }
      ],
      "music": { "status": "streaming", "qobuz": "https://open.qobuz.com/album/0888880422637" },
      "credits": { "sync": "Miguel Lins", "tape": "Paulo Ricardo" },
      "source": { "medium": "Cópia digital", "url": "https://youtu.be/rEZU3CdM1DI?si=-BkwSpUYbNSRevRX" },
      "description": "Clipe de “Alvorada Voraz”, uma das inéditas do disco ao vivo Rádio Pirata (1986). Mistura cenas do show, imagens aéreas e closes da banda.",
      "description_en": "Video for “Alvorada Voraz”, one of the new songs on the live album Rádio Pirata (1986). It mixes concert footage, aerial shots and close-ups of the band.",
      "src": ["agora-rpm-2026"],
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "metro-ti-ti-ti-clipe-1985",
      "artist": "metro",
      "song": "ti-ti-ti",
      "title": "Ti Ti Ti",
      "kind": "clipe",
      "date": "1985",
      "status": "no-acervo",
      "capa": "media/capas/metro-ti-ti-ti-clipe-1985.jpg?v=mwjlwdu4",
      "fit": "cover",
      "duration": 179,
      "file": {
        "video": "https://archive.org/download/ambario-metro-ti-ti-ti-1985/metro-ti-ti-ti-1985.mp4",
        "ia": "ambario-metro-ti-ti-ti-1985"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "CD Olhar (Epic, 1995)",
          "kind": "cd",
          "release": "olhar-1995",
          "by": "Miguel Lins",
          "note": "faixa 12",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "tv",
          "url": "https://archive.org/download/ambario-metro-ti-ti-ti-1985/metro-ti-ti-ti-1985-fita.m4a"
        }
      ],
      "music": { "status": "streaming", "qobuz": "https://open.qobuz.com/track/10136539" },
      "credits": { "sync": "Miguel Lins", "tape": "ƉȐ. ȐѲȻҜ" },
      "source": {
        "medium": "Cópia digital",
        "notes": "O arquivo é 16:9 com a imagem 4:3 no meio (bordas pretas nas laterais); o player corta as bordas.",
        "url": "https://youtu.be/Kv-OIISUWGQ?si=X4EOWvECGQvilDnh"
      },
      "description": "Videoclipe de 1985 da música de Rita Lee e Roberto de Carvalho que abria a novela Ti Ti Ti, da Rede Globo.",
      "description_en": "1985 music video for the Rita Lee and Roberto de Carvalho song that opened the Rede Globo telenovela Ti Ti Ti.",
      "src": ["wp-titi"],
      "refs": [
        {
          "t": "Cópia citada pela Wikipédia (YouTube)",
          "u": "https://www.youtube.com/watch?v=19v0AF2eiFc"
        }
      ],
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "joe-euthanazia-febre-tropical-1985",
      "artist": "joe-euthanazia",
      "song": "febre-tropical",
      "title": "Febre Tropical",
      "kind": "tv",
      "date": "1985",
      "status": "no-acervo",
      "capa": "media/capas/joe-euthanazia-febre-tropical-1985.jpg",
      "duration": 164,
      "file": {
        "video": "https://archive.org/download/ambario-joe-euthanazia-febre-tropical-1985/joe-euthanazia-febre-tropical-1985.mp4",
        "ia": "ambario-joe-euthanazia-febre-tropical-1985"
      },
      "audio": [
        {
          "id": "principal",
          "short": "LP",
          "label": "LP Tudo Pode Mudar (RCA Victor, 1985)",
          "kind": "lp",
          "release": "tudo-pode-mudar-1985",
          "by": "vinilcdbrasil",
          "note": "faixa A3",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "tv",
          "url": "https://archive.org/download/ambario-joe-euthanazia-febre-tropical-1985/joe-euthanazia-febre-tropical-1985-fita.m4a"
        }
      ],
      "credits": { "sync": "Miguel Lins", "tape": "XREYNATO" },
      "source": {
        "medium": "Cópia digital",
        "from": "Cópia com marcas d’água de colecionador (“Rei dos Arquivos Raros”, “Renato 1980”, “Nacionais Anos 80’s”)",
        "url": "https://youtu.be/51AGAP5mJnk?si=VBU6-1ZwJcTmgOSC"
      },
      "description": "Joe Euthanazia e banda tocam “Febre Tropical”, do LP Tudo Pode Mudar (RCA, 1985), num palco de TV.",
      "description_en": "Joe Euthanazia and his band play “Febre Tropical”, from the LP Tudo Pode Mudar (RCA, 1985), on a TV stage.",
      "src": ["ddb-joe-1985"],
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "legiao-urbana-geracao-coca-cola-som-maior-1985",
      "artist": "legiao-urbana",
      "song": "geracao-coca-cola",
      "title": "Geração Coca-Cola",
      "kind": "tv",
      "date": "1985",
      "status": "no-acervo",
      "capa": "media/capas/legiao-urbana-geracao-coca-cola-som-maior-1985.jpg?v=mwjrok2s",
      "fit": "fill",
      "duration": 139,
      "file": {
        "video": "https://archive.org/download/ambario-legiao-urbana-geracao-coca-cola-1985/legiao-urbana-geracao-coca-cola-1985.mp4",
        "ia": "ambario-legiao-urbana-geracao-coca-cola-1985"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "CD Legião Urbana (EMI, 1988)",
          "kind": "cd",
          "release": "legiao-urbana-1988",
          "by": "Miguel Lins",
          "note": "faixa 6",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "tv",
          "url": "https://archive.org/download/ambario-legiao-urbana-geracao-coca-cola-1985/legiao-urbana-geracao-coca-cola-1985-fita.m4a"
        }
      ],
      "credits": { "sync": "Miguel Lins", "tape": "Canal CMB" },
      "source": { "medium": "Cópia digital", "url": "https://youtu.be/VbrbDJYXQLU?si=EyqG4O4cndr2u-pJ" },
      "description": "A Legião Urbana toca “Geração Coca-Cola”, do primeiro disco, num programa de TV com plateia. O nome do programa vem do título da cópia; a emissora ainda não foi confirmada.",
      "description_en": "Legião Urbana plays “Geração Coca-Cola”, from their first album, on a TV show with a studio audience. The show's name comes from the title of the copy; the channel has not been confirmed yet.",
      "src": ["wp-legiao-album"],
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "metro-johnny-love-rock-estrela-1986",
      "artist": "metro",
      "song": "johnny-love",
      "ver": "alternativa",
      "title": "Johnny Love",
      "kind": "filme",
      "date": "1986",
      "program": "Rock Estrela",
      "status": "no-acervo",
      "capa": "media/capas/metro-johnny-love-rock-estrela-1986.jpg?v=mwk5878z",
      "fit": "cover",
      "duration": 217,
      "file": {
        "video": "https://archive.org/download/ambario-metro-johnny-love-1986/metro-jhonny-love-1986.mp4",
        "mobile": "https://archive.org/download/ambario-metro-johnny-love-1986/metro-jhonny-love-1986_celular.mp4",
        "ia": "ambario-metro-johnny-love-1986"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "CD Olhar (Sony Music, 2016)",
          "kind": "cd",
          "release": "olhar-2016",
          "by": "Miguel Lins",
          "note": "faixa 1-15",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "tv",
          "url": "https://archive.org/download/ambario-metro-johnny-love-1986/metro-jhonny-love-1986-fita.m4a"
        }
      ],
      "credits": { "sync": "Miguel Lins", "tape": "MDTV" },
      "source": { "medium": "Cópia digital", "from": "Cópia do filme" },
      "description": "Cena do filme Rock Estrela, de Lael Rodrigues, com o Metrô no palco tocando “Johnny Love”. A versão da trilha do filme, com Léo Jaime, saiu como faixa-bônus da edição de 30 anos do LP Olhar (2016).",
      "description_en": "Scene from the film Rock Estrela, by Lael Rodrigues, with Metrô on stage playing “Johnny Love”. The version of the film's soundtrack, with Léo Jaime, was released as a bonus track on the 30th anniversary edition of the LP Olhar (2016).",
      "src": ["wp-metro", "imdb-rock-estrela", "filmow-rock-estrela"],
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "joe-euthanazia-brigitte-1985",
      "artist": "joe-euthanazia",
      "song": "brigitte",
      "title": "Brigitte",
      "kind": "tv",
      "date": "1985",
      "status": "no-acervo",
      "capa": "media/capas/joe-euthanazia-brigitte-1985.jpg",
      "duration": 59,
      "file": {
        "video": "https://archive.org/download/ambario-joe-euthanazia-brigitte-1985/joe-euthanazia-brigitte-1985.mp4",
        "ia": "ambario-joe-euthanazia-brigitte-1985"
      },
      "audio": [
        {
          "id": "principal",
          "short": "LP",
          "label": "LP Tudo Pode Mudar (RCA Victor, 1985)",
          "kind": "lp",
          "release": "tudo-pode-mudar-1985",
          "note": "faixa B4",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "tv",
          "url": "https://archive.org/download/ambario-joe-euthanazia-brigitte-1985/joe-euthanazia-brigitte-1985-fita.m4a"
        }
      ],
      "credits": { "sync": "moguell", "tape": "Virginie Boutaud" },
      "source": { "medium": "Cópia digital", "aired": "1985" },
      "description": "Joe Euthanazia canta “Brigitte”, do LP Tudo Pode Mudar (RCA, 1985), num palco de TV.",
      "description_en": "Joe Euthanazia sings “Brigitte”, from the LP Tudo Pode Mudar (RCA, 1985), on a TV stage.",
      "src": ["ddb-joe-1985"],
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "metro-sandalo-de-dandi-raul-gil",
      "artist": "metro",
      "song": "sandalo-de-dandi",
      "title": "Sândalo De Dândi",
      "kind": "tv",
      "date": "1985",
      "program": "Programa Raul Gil",
      "status": "no-acervo",
      "capa": "media/capas/metro-sandalo-de-dandi-raul-gil.jpg?v=mweapzl2",
      "fit": "cover",
      "duration": 224,
      "file": {
        "video": "https://archive.org/download/ambario-metro-sandalo-de-dandi-1985/metro-sandalo-de-dandi-1985.mp4",
        "ia": "ambario-metro-sandalo-de-dandi-1985"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "CD Olhar (Epic, 1995)",
          "kind": "cd",
          "release": "olhar-1995",
          "by": "Miguel Lins",
          "note": "faixa 4",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "tv",
          "url": "https://archive.org/download/ambario-metro-sandalo-de-dandi-1985/metro-sandalo-de-dandi-1985-fita.m4a"
        }
      ],
      "credits": { "sync": "Miguel Lins", "tape": "Virginie Boutaud" },
      "source": { "medium": "Cópia digital", "aired": "1985" },
      "description": "O Metrô em “Sândalo de Dândi”, lado B do compacto Beat Acelerado, com cenas gravadas na praia, na exibição do Programa Raul Gil. A data exata ainda não foi confirmada (1984 ou 1985).",
      "description_en": "Metrô performing “Sândalo de Dândi”, the B-side of the Beat Acelerado single, with scenes shot on the beach, as aired on Programa Raul Gil. The exact date has not been confirmed (1984 or 1985).",
      "src": [
        {
          "t": "youtube.com",
          "u": "https://www.youtube.com/watch?v=X6X_voYZnrY&list=RDX6X_voYZnrY&start_radio=1"
        },
        "vagalume-metro",
        "wp-beat"
      ],
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "metro-stabilo-rock-estrela-1986",
      "artist": "metro",
      "song": "stabilo",
      "title": "Stabilo",
      "kind": "filme",
      "date": "1985",
      "program": "Rock Estrela",
      "status": "no-acervo",
      "capa": "media/capas/metro-stabilo-rock-estrela-1986.jpg?v=mwk57jo8",
      "fit": "cover",
      "duration": 54,
      "file": {
        "video": "https://archive.org/download/ambario-metro-stabilo-1986/metro-stabilo-1986.mp4",
        "ia": "ambario-metro-stabilo-1986"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "CD Olhar (Epic, 1995)",
          "kind": "cd",
          "release": "olhar-1995",
          "by": "Miguel Lins",
          "note": "faixa 10",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "tv",
          "url": "https://archive.org/download/ambario-metro-stabilo-1986/metro-stabilo-1986-fita.m4a"
        }
      ],
      "credits": { "sync": "Miguel Lins", "tape": "MDTV" },
      "source": {
        "medium": "Cópia digital",
        "from": "Cópia do filme (o arquivo traz o título “MEMORIADATV.COM”)",
        "aired": "1986"
      },
      "description": "Outra cena de Rock Estrela com o Metrô no palco, desta vez com “Stabilo”, do Olhar (1985).",
      "description_en": "Another scene from Rock Estrela with Metrô on stage, this time with “Stabilo”, from Olhar (1985).",
      "src": ["imdb-rock-estrela", "filmow-rock-estrela"],
      "added": "2026-11-07",
      "added_by": "moguell"
    },
    {
      "id": "camisa-de-venus-simca-chambord-1986-clipe-1986",
      "artist": "camisa-de-venus",
      "song": "simca-chambord",
      "title": "Simca Chambord",
      "kind": "clipe",
      "date": "1986",
      "status": "no-acervo",
      "capa": "media/capas/camisa-de-venus-simca-chambord-1986-clipe-1986.jpg?v=mw95zb48",
      "duration": 240,
      "file": {
        "video": "https://archive.org/download/ambario-camisa-de-venus-simca-chambord-1986/camisa-de-venus-simca-chambord-1986.mp4",
        "ia": "ambario-camisa-de-venus-simca-chambord-1986"
      },
      "audio": [
        {
          "id": "principal",
          "short": "DISCO",
          "label": "Compilation Tijolo Na Vidraça (Som Livre, 2001)",
          "kind": "lp",
          "release": "tijolo-na-vidraca-2001",
          "by": "Daniel Skiter",
          "note": "faixa 2-4",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-camisa-de-venus-simca-chambord-1986/camisa-de-venus-simca-chambord-1986-fita.m4a"
        }
      ],
      "credits": { "tape": "Canal CMB", "sync": "Miguel Lins" },
      "source": { "aired": "1986", "url": "https://youtu.be/VDstqyg-l6Q?si=gUECr_N6EvJXtCRg" },
      "description": "Videoclipe de \"Simca Chambord\", de Camisa de Vênus (1986)",
      "description_en": "Music video for “Simca Chambord” by Camisa de Vênus (1986).",
      "added": "2026-11-09",
      "added_by": "moguell"
    },
    {
      "id": "plebe-rude-ate-quando-esperar-clipe-1985",
      "artist": "plebe-rude",
      "song": "ate-quando-esperar",
      "title": "Até Quando Esperar",
      "kind": "clipe",
      "date": "1985",
      "status": "no-acervo",
      "capa": "media/capas/plebe-rude-ate-quando-esperar-clipe-1985.jpg?v=mwk56s6n",
      "duration": 268,
      "file": {
        "video": "https://archive.org/download/ambario-plebe-rude-ate-quando-esperar-1985/plebe-rude-ate-quando-esperar-1985.mp4",
        "ia": "ambario-plebe-rude-ate-quando-esperar-1985"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "Coletânea Brasília (EMI, 2012)",
          "kind": "cd",
          "release": "brasilia-2012",
          "note": "faixa 1",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-plebe-rude-ate-quando-esperar-1985/plebe-rude-ate-quando-esperar-1985-fita.m4a"
        }
      ],
      "credits": { "sync": "Miguel Lins", "tape": "Plebe Rude" },
      "source": { "aired": "1985" },
      "description": "Videoclipe da faixa que abre O Concreto Já Rachou: a banda toca num cenário pequeno que imita um lugar abandonado.",
      "description_en": "Video clip for the opening track O Concreto Já Rachou: the band plays in a small setting that imitates an abandoned place.",
      "src": [{ "t": "youtu.be", "u": "https://youtu.be/4FqhorPvSEQ?si=iM0r-qBf8QMLLk9z" }],
      "added": "2026-11-12",
      "added_by": "moguell"
    },
    {
      "id": "eletrodomesticos-choveu-no-meu-chip-clipe-1985",
      "artist": "eletrodomesticos",
      "song": "choveu-no-meu-chip",
      "title": "Choveu No Meu Chip",
      "kind": "tv",
      "date": "1985",
      "channel": "TV Manchete",
      "status": "no-acervo",
      "capa": "media/capas/eletrodomesticos-choveu-no-meu-chip-clipe-1985.jpg?v=mwejxdqu",
      "duration": 201,
      "file": {
        "video": "https://archive.org/download/ambario-eletrodomesticos-choveu-no-meu-chip-1985/eletrodomesticos-choveu-no-meu-chip-1985.mp4",
        "ia": "ambario-eletrodomesticos-choveu-no-meu-chip-1985"
      },
      "audio": [
        {
          "id": "principal",
          "short": "DISCO",
          "label": "Coletânea Overdoze (Som Livre, 1986)",
          "kind": "lp",
          "release": "overdoze-1986",
          "by": "boanoite",
          "note": "faixa A4",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-eletrodomesticos-choveu-no-meu-chip-1985/eletrodomesticos-choveu-no-meu-chip-1985-fita.m4a"
        }
      ],
      "credits": { "tape": "XREYNATO", "sync": "moguell" },
      "source": { "from": "TV Aberta", "aired": "1985" },
      "description": "Esse clipe é um registro tão bom. Pena que foi poluido visualmente pela pessoa que o compartilhou :(",
      "description_en": "This clip is such a good record. Too bad it was visually polluted by the person who shared it :(",
      "src": [
        { "t": "youtu.be", "u": "https://youtu.be/S9TvxWoGGEc?si=f_22XohakyrKUt1o" },
        { "t": "lumyx.net", "u": "https://lumyx.net/musica/2015/12/17/choveu-no-meu-chip/" }
      ],
      "added": "2026-11-13",
      "added_by": "moguell"
    },
    {
      "id": "malaria-you-you-clipe-1983",
      "artist": "malaria",
      "song": "you-you",
      "title": "You, You",
      "kind": "clipe",
      "date": "1983",
      "status": "no-acervo",
      "capa": "media/capas/malaria-you-you-clipe-1983.jpg?v=mwh9wdco",
      "duration": 274,
      "file": {
        "video": "https://archive.org/download/ambario-malaria-you-you-1983/malaria-you-you-1983.mp4",
        "ia": "ambario-malaria-you-you-1983"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "Coletânea Compiled (Moabit Musik, 1991)",
          "kind": "cd",
          "release": "compiled-1991",
          "by": "Miguel Lins",
          "note": "faixa 7",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-malaria-you-you-1983/malaria-you-you-1983-fita.m4a"
        }
      ],
      "credits": { "tape": "Videowave Music Videos", "sync": "Miguel Lins" },
      "source": { "medium": "VHS", "aired": "1983" },
      "description": "Música Post-Punk",
      "description_en": "Post-Punk Music",
      "src": [{ "t": "youtu.be", "u": "https://youtu.be/QhWwub58ucE?si=O-Xg5TmEQFnYWxH0" }],
      "added": "2026-11-15",
      "added_by": "moguell"
    },
    {
      "id": "kid-abelha-por-que-nao-eu-clipe-1984",
      "artist": "kid-abelha",
      "song": "por-que-nao-eu",
      "title": "Por Que Não Eu?",
      "kind": "clipe",
      "date": "1984",
      "status": "no-acervo",
      "capa": "media/capas/kid-abelha-por-que-nao-eu-clipe-1984.jpg?v=mwjntrue",
      "duration": 151,
      "file": {
        "video": "https://archive.org/download/ambario-kid-abelha-por-que-nao-eu-1984/kid-abelha-por-que-nao-eu-1984.mp4",
        "ia": "ambario-kid-abelha-por-que-nao-eu-1984"
      },
      "audio": [
        {
          "id": "principal",
          "short": "DISCO",
          "label": "Por Que Não Eu",
          "kind": "lp",
          "release": "amor-com-amor-se-paga-nacional-1984",
          "by": "boanoite",
          "note": "faixa A2",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-kid-abelha-por-que-nao-eu-1984/kid-abelha-por-que-nao-eu-1984-fita.m4a"
        }
      ],
      "credits": { "tape": "Musica Paixão", "sync": "Miguel Lins" },
      "source": { "medium": "VHS", "aired": "1984" },
      "description": "Por Que Não Eu? Nunca é comigo...",
      "description_en": "Why Not Me? It's never with me...",
      "src": [{ "t": "youtu.be", "u": "https://youtu.be/V9iOYiArnjE?si=HS555WW7oN4hpEd6" }],
      "added": "2026-11-15",
      "added_by": "moguell"
    },
    {
      "id": "fanzine-boy-do-subterraneo-clipe-1985",
      "artist": "fanzine",
      "song": "boy-do-subterraneo",
      "title": "Boy Do Subterrâneo",
      "kind": "clipe",
      "date": "1985",
      "status": "no-acervo",
      "capa": "media/capas/fanzine-boy-do-subterraneo-clipe-1985.jpg?v=mwhvntq5",
      "duration": 197,
      "file": {
        "video": "https://archive.org/download/ambario-fanzine-boy-do-subterraneo-1985/fanzine-boy-do-subterraneo-1985.mp4",
        "ia": "ambario-fanzine-boy-do-subterraneo-1985"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CASSETE",
          "label": "Boy do Subterrâneo",
          "kind": "fita",
          "release": "zona-mortal-1986",
          "by": "Relicário do Rock Gaúcho",
          "note": "faixa A1",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-fanzine-boy-do-subterraneo-1985/fanzine-boy-do-subterraneo-1985-fita.m4a"
        }
      ],
      "credits": { "tape": "Samarone Silveira", "sync": "Miguel Lins" },
      "source": { "medium": "VHS", "aired": "1985" },
      "description": "Essa é do \"subterrâneo\" mesmo.",
      "description_en": "This is from the \"underground\".",
      "src": [{ "t": "youtu.be", "u": "https://youtu.be/3PN56DLkiLg?si=CEXHMMX98kgAm1Pz" }],
      "added": "2026-11-15",
      "added_by": "moguell"
    },
    {
      "id": "kid-abelha-nada-tanto-assim-clipe-1984",
      "artist": "kid-abelha",
      "song": "nada-tanto-assim",
      "title": "Nada Tanto Assim",
      "kind": "clipe",
      "date": "1984",
      "status": "no-acervo",
      "capa": "media/capas/kid-abelha-nada-tanto-assim-clipe-1984.jpg?v=mwktz9ie",
      "duration": 222,
      "file": {
        "video": "https://archive.org/download/ambario-kid-abelha-nada-tanto-assim-1984/kid-abelha-nada-tanto-assim-1984.mp4",
        "ia": "ambario-kid-abelha-nada-tanto-assim-1984"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "CD Seu Espião (Wea Music, 2001)",
          "kind": "cd",
          "by": "Miguel Lins",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-kid-abelha-nada-tanto-assim-1984/kid-abelha-nada-tanto-assim-1984-fita.m4a"
        }
      ],
      "music": { "status": "streaming", "qobuz": "https://open.qobuz.com/track/2622794" },
      "credits": { "tape": "Musicalidade", "sync": "Miguel Lins" },
      "source": {
        "medium": "VHS",
        "aired": "1984",
        "url": "https://youtu.be/VnXicN5EpKk?si=LaojswuwqOU6f2xw"
      },
      "description": "Eu tenho pressa e tanta coisa me interessa...",
      "description_en": "I'm in a hurry and so many things interest me...",
      "added": "2026-11-17",
      "added_by": "moguell"
    },
    {
      "id": "the-dickies-killer-klowns-clipe-1988",
      "artist": "the-dickies",
      "song": "killer-klowns",
      "title": "Killer Klowns",
      "kind": "clipe",
      "date": "1988",
      "status": "no-acervo",
      "capa": "media/capas/the-dickies-killer-klowns-clipe-1988.jpg?v=mwkutm0k",
      "duration": 265,
      "file": {
        "video": "https://archive.org/download/ambario-the-dickies-killer-klowns-1988/the-dickies-killer-klowns-1988.mp4",
        "ia": "ambario-the-dickies-killer-klowns-1988"
      },
      "audio": [
        {
          "id": "principal",
          "short": "DISCO",
          "label": "Single Killer Klowns From Outer Space (Enigma, 1988)",
          "kind": "compacto",
          "release": "killer-klowns-from-outer-space-1988",
          "by": "soulseek_user",
          "note": "faixa A1",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-the-dickies-killer-klowns-1988/the-dickies-killer-klowns-1988-fita.m4a"
        }
      ],
      "music": { "status": "streaming", "qobuz": "https://open.qobuz.com/track/11475822" },
      "credits": { "tape": "Thom CD-ROM", "sync": "Miguel Lins" },
      "source": {
        "medium": "VHS",
        "aired": "1988",
        "url": "https://youtu.be/7CzLdg0PpLI?si=7uAe8lOX3JERe-Fs"
      },
      "description": "Melhor filme do mundo",
      "description_en": "Best film in the world",
      "added": "2026-11-17",
      "added_by": "moguell"
    },
    {
      "id": "til-tuesday-coming-up-close-tv-1987",
      "artist": "til-tuesday",
      "song": "coming-up-close",
      "title": "Coming Up Close",
      "kind": "tv",
      "date": "1987",
      "status": "no-acervo",
      "capa": "media/capas/til-tuesday-coming-up-close-tv-1987.jpg?v=mwp8296l",
      "duration": 277,
      "file": {
        "video": "https://archive.org/download/ambario-til-tuesday-coming-up-close-1986/til-tuesday-coming-up-close-1986.mp4",
        "mobile": "https://archive.org/download/ambario-til-tuesday-coming-up-close-1986/til-tuesday-coming-up-close-1986_celular.mp4",
        "ia": "ambario-til-tuesday-coming-up-close-1986"
      },
      "audio": [
        {
          "id": "principal",
          "short": "LP",
          "label": "LP Welcome Home (Epic, 1986)",
          "kind": "lp",
          "release": "welcome-home-1986",
          "by": "Miguel Lins",
          "note": "faixa A2",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-til-tuesday-coming-up-close-1986/til-tuesday-coming-up-close-1986-fita.m4a"
        }
      ],
      "music": { "status": "streaming", "qobuz": "https://open.qobuz.com/track/34807" },
      "credits": { "tape": "DiscoBar80", "sync": "Miguel Lins" },
      "source": { "medium": "VHS", "url": "https://youtu.be/eBNl-wxe2Jo?si=pd8WF4wHB0QVZois" },
      "description": "Tá aí uma banda que todo mundo deveria conhecer. São fantásticos",
      "description_en": "There's a band that everyone should know. They are fantastic",
      "added": "2026-11-20",
      "added_by": "moguell"
    },
    {
      "id": "gonzaguinha-lindo-lago-do-amor-clipe-1984",
      "artist": "gonzaguinha",
      "song": "lindo-lago-do-amor",
      "title": "Lindo Lago Do Amor",
      "kind": "clipe",
      "date": "1984",
      "status": "no-acervo",
      "capa": "media/capas/gonzaguinha-lindo-lago-do-amor-clipe-1984.jpg?v=mwr546cy",
      "fit": "cover",
      "duration": 281,
      "file": {
        "video": "https://archive.org/download/ambario-gonzaguinha-lindo-lago-do-amor-1984/gonzaguinha-lindo-lago-do-amor-1984.mp4",
        "mobile": "https://archive.org/download/ambario-gonzaguinha-lindo-lago-do-amor-1984/gonzaguinha-lindo-lago-do-amor-1984_celular.mp4",
        "ia": "ambario-gonzaguinha-lindo-lago-do-amor-1984"
      },
      "audio": [
        {
          "id": "principal",
          "short": "LP",
          "label": "Coletânea As Melhores da Manchete FM (EMI, 1984)",
          "kind": "lp",
          "release": "as-melhores-da-manchete-fm-1984",
          "by": "bugrim",
          "note": "faixa B1",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-gonzaguinha-lindo-lago-do-amor-1984/gonzaguinha-lindo-lago-do-amor-1984-fita.m4a"
        }
      ],
      "music": { "status": "streaming", "qobuz": "https://open.qobuz.com/track/101994542" },
      "credits": { "tape": "Música Paixão + Gilberto", "sync": "Miguel Lins" },
      "source": {
        "medium": "VHS",
        "urls": [
          "https://youtu.be/NkfAnGkcDhM?si=XzqIWPhXMz3QiEZr",
          "https://youtu.be/GDAKvNZag8M?si=MYokquzmsR3IPnY6"
        ]
      },
      "description": "Onde fica esse lago? Me pergunto",
      "description_en": "Where is this lake? I wonder",
      "added": "2026-11-21",
      "added_by": "moguell"
    },
    {
      "id": "rita-lee-atlantida-clipe-1981",
      "artist": "rita-lee",
      "song": "atlantida",
      "title": "Atlântida",
      "kind": "clipe",
      "date": "1981",
      "status": "no-acervo",
      "capa": "media/capas/rita-lee-atlantida-clipe-1981.jpg?v=mwsaf235",
      "duration": 198,
      "file": {
        "video": "https://archive.org/download/ambario-rita-lee-atlantida-1981/rita-lee-atlantida-1981.mp4",
        "mobile": "https://archive.org/download/ambario-rita-lee-atlantida-1981/rita-lee-atlantida-1981_celular.mp4",
        "ia": "ambario-rita-lee-atlantida-1981"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "LP Saúde (Som Livre, 1981)",
          "kind": "cd",
          "release": "saude-1981",
          "by": "Miguel Lins",
          "note": "faixa B2",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-rita-lee-atlantida-1981/rita-lee-atlantida-1981-fita.m4a"
        }
      ],
      "music": { "status": "streaming", "qobuz": "https://open.qobuz.com/track/26924297" },
      "credits": { "tape": "Rita Lee", "sync": "Miguel Lins" },
      "source": {
        "medium": "VHS",
        "aired": "1981",
        "url": "https://youtu.be/6PTd5Z6LpxY?si=Ew9dm4pLuBKrjAPZ"
      },
      "description": "Chuá! Chuá!",
      "description_en": "Chuah! Chuah!",
      "added": "2026-11-22",
      "added_by": "moguell"
    },
    {
      "id": "rita-lee-saude-clipe-1981",
      "artist": "rita-lee",
      "song": "saude",
      "title": "Saúde (Ao vivo, 1981)",
      "kind": "clipe",
      "live": true,
      "date": "1981",
      "status": "no-acervo",
      "capa": "media/capas/rita-lee-saude-clipe-1981.jpg?v=mwscth7l",
      "duration": 301,
      "file": {
        "video": "https://archive.org/download/ambario-rita-lee-saude-1981-ao-vivo/rita-lee-saude-1981-ao-vivo.mp4",
        "mobile": "https://archive.org/download/ambario-rita-lee-saude-1981-ao-vivo/rita-lee-saude-1981-ao-vivo_celular.mp4",
        "ia": "ambario-rita-lee-saude-1981-ao-vivo"
      },
      "audio": [
        {
          "id": "principal",
          "short": "AO VIVO",
          "label": "Som original da gravação",
          "embedded": true
        }
      ],
      "credits": { "tape": "Videoteca do Jota" },
      "source": { "medium": "VHS", "aired": "1981", "url": "https://www.youtube.com/watch?v=qJgWsn0ooNk" },
      "description": "Saúde é tudo.",
      "description_en": "Health is everything.",
      "added": "2026-11-22",
      "added_by": "moguell"
    },
    {
      "id": "naoko-isamu-tv-1987",
      "artist": "naoko-isamu",
      "song": "さよならは落ち込まないで",
      "title": "さよならは落ち込まないで",
      "kind": "tv",
      "date": "1987",
      "status": "na-fila",
      "capa": "media/capas/naoko-isamu-tv-1987.jpg?v=mwtb6b3m",
      "fit": "cover",
      "duration": 114,
      "file": {
        "video": "https://archive.org/download/ambario-naoko-isamu-1987/naoko-isamu-1987.mp4",
        "mobile": "https://archive.org/download/ambario-naoko-isamu-1987/naoko-isamu-1987_celular.mp4",
        "ia": "ambario-naoko-isamu-1987"
      },
      "audio": [
        {
          "id": "principal",
          "short": "CD",
          "label": "Coletânea コンプリート・ベスト (Vivid Sound, 2004)",
          "kind": "cd",
          "by": "Soulseek_User",
          "note": "faixa 2-3",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-naoko-isamu-1987/naoko-isamu-1987-fita.m4a"
        }
      ],
      "credits": { "tape": "Mystical Seameadow Eskimo Fox", "sync": "Miguel Lins" },
      "source": {
        "medium": "VHS",
        "aired": "1987",
        "url": "https://youtu.be/ee7kC0KlM-U?si=yhMNBXkDCNb5AvnZ"
      },
      "description": "Videoclipe de \"さよならは落ち込まないで\", de Naoko Isamu (1987). Gravado da TV em fita VHS. ARQUIVOS • .mkv — arquivo de preservação: vídeo + 2 faixas de áudio 1. Áudio do disco (MP3, fonte: CD) 2. Som original da gravação da TV (Opus) • .mp4 — vídeo + áudio do disco (para assistir) • _celular.mp4 — versão menor, para assistir em celulares • -fita.m4a — som original da gravação da TV CRÉDITOS Fonte da fita: Mystical Seameadow Eskimo Fox Fonte de áudio melhor: Soulseek_User Sincronização do áudio (EternalDub): Miguel Lins Parte do Ambário — acervo de videoclipes brasileiros. Assista em: https://ambariotv.g",
      "description_en": "Music video for \"さよならは落ち込まないで\", by Naoko Isamu (1987). Recorded from TV on VHS tape. FILE best audio: Soulseek_User Audio synchronization (EternalDub): Miguel Lins Parte do Ambário — collection of Brazilian music videos. Watch at: https://ambariotv.g",
      "added": "2026-11-23",
      "added_by": "moguell"
    },
    {
      "id": "rpm-louras-geladas-ao-vivo-1986",
      "artist": "rpm",
      "song": "louras-geladas",
      "title": "Louras Geladas",
      "kind": "ao-vivo",
      "live": true,
      "date": "1986",
      "status": "no-acervo",
      "capa": "media/capas/rpm-louras-geladas-ao-vivo-1986.jpg?v=mwtpf4a9",
      "duration": 175,
      "file": {
        "video": "https://archive.org/download/ambario-rpm-louras-geladas-1986-ao-vivo/rpm-louras-geladas-1986-ao-vivo.mp4",
        "mobile": "https://archive.org/download/ambario-rpm-louras-geladas-1986-ao-vivo/rpm-louras-geladas-1986-ao-vivo_celular.mp4",
        "ia": "ambario-rpm-louras-geladas-1986-ao-vivo"
      },
      "audio": [
        {
          "id": "principal",
          "short": "AO VIVO",
          "label": "Som original da gravação",
          "embedded": true
        }
      ],
      "credits": { "tape": "RPMVEVO" },
      "source": {
        "medium": "VHS",
        "aired": "1986",
        "url": "https://youtu.be/Jh7WdQ0Erzg?si=kUpPMvcrvpaFCK6b"
      },
      "description": "Nem todas são iguais",
      "description_en": "Not all are the same",
      "added": "2026-11-23",
      "added_by": "moguell"
    },
    {
      "id": "kid-abelha-alice-nao-me-escreva-aquela-carta-de-amor-tv-1984",
      "artist": "kid-abelha",
      "song": "alice-nao-me-escreva-aquela-carta-de-amor",
      "title": "Alice (Não Me Escreva Aquela Carta De Amor)",
      "kind": "tv",
      "date": "1984",
      "status": "no-acervo",
      "capa": "media/capas/kid-abelha-alice-nao-me-escreva-aquela-carta-de-amor-tv-1984.jpg?v=mx0dag8a",
      "duration": 186,
      "file": {
        "video": "https://archive.org/download/ambario-kid-abelha-alice-nao-escreva-aquela-carta-de-amor-1984/kid-abelha-alice-nao-escreva-aquela-carta-de-amor-1984.mp4",
        "mobile": "https://archive.org/download/ambario-kid-abelha-alice-nao-escreva-aquela-carta-de-amor-1984/kid-abelha-alice-nao-escreva-aquela-carta-de-amor-1984_celular.mp4",
        "ia": "ambario-kid-abelha-alice-nao-escreva-aquela-carta-de-amor-1984"
      },
      "audio": [
        {
          "id": "principal",
          "short": "LP",
          "label": "Coletânea Cassino Do Chacrinha Especial (Som Livre, 1985)",
          "kind": "lp",
          "by": "Luiz Alberto Gomes (bugrim)",
          "note": "faixa B2",
          "embedded": true
        },
        {
          "id": "original",
          "short": "GRAVAÇÃO",
          "label": "Som original da gravação",
          "kind": "vhs",
          "url": "https://archive.org/download/ambario-kid-abelha-alice-nao-escreva-aquela-carta-de-amor-1984/kid-abelha-alice-nao-escreva-aquela-carta-de-amor-1984-fita.m4a"
        }
      ],
      "music": { "status": "streaming", "qobuz": "https://open.qobuz.com/track/2622795" },
      "credits": { "tape": "Nacionais Anos 80 + RorschachFR", "sync": "Miguel Lins" },
      "source": {
        "medium": "VHS",
        "aired": "1984",
        "urls": [
          "https://youtu.be/QXCjB76bi6E?si=f9MHQspZlV8xEW6v",
          "https://youtu.be/x1UoeYzniaE?si=IfeKJULCTlhzFJ8S"
        ]
      },
      "description": "Imagina se Alice escrevesse aquela carta...",
      "description_en": "Imagine if Alice wrote that letter...",
      "added": "2026-11-28",
      "added_by": "moguell"
    }
  ]
};
