# Diskbox — Protótipo do site

Protótipo navegável do site do Diskbox, construído a partir dos documentos do
projeto (pitch, plano de negócios e personas) e da identidade visual real da
marca (logo, paleta bordô/creme/dourado extraída da apresentação).

## Como rodar

Não precisa instalar nada. É só abrir o arquivo `index.html` no navegador
(duplo clique, ou clique direito → Abrir com → seu navegador).

Se preferir rodar por um servidor local (opcional, evita qualquer bloqueio
de arquivo local em alguns navegadores):

```bash
cd diskbox
python3 -m http.server 8000
# depois acesse http://localhost:8000 no navegador
```

## Páginas incluídas

- `index.html` — página inicial (apresentação do produto, features, preço)
- `feed.html` — feed de atividade, como se você já estivesse logado
- `album.html?id=<slug>` — página de um álbum (veja os slugs em `assets/data.js`)
- `perfil.html` — perfil/diário de um usuário
- `explorar.html` — catálogo com busca e filtro por gênero

Navegue pelo menu do topo para ir de uma página a outra — tudo está
interligado.

## O que é interativo

- Busca e filtro por gênero na página **Explorar**
- Widget de avaliação por estrelas na página de **Álbum** (passe o mouse e
  clique)
- Abas **Diário / Favoritos / Listas** no **Perfil**
- Menu responsivo em telas menores

## Sobre os dados

Este é um protótipo **visual**, sem backend: os álbuns, artistas, avaliações
e reviews são fictícios (gerados em `assets/data.js`) e as capas são geradas
em CSS a partir de gradientes — nenhuma arte de capa real foi usada, para não
depender de direitos de imagem de terceiros. Pra virar produto de verdade,
essa camada de dados seria substituída por uma API real.

## Estrutura

```
diskbox/
├── index.html
├── feed.html
├── album.html
├── perfil.html
├── explorar.html
├── assets/
│   ├── style.css     — identidade visual e layout
│   ├── data.js        — catálogo fictício de álbuns/reviews
│   ├── app.js          — renderização e interações
│   └── logo.svg          — logo recriado a partir da apresentação
└── README.md
```
