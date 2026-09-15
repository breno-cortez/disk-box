/* Diskbox — comportamento compartilhado do protótipo */

document.addEventListener("DOMContentLoaded", () => {
  paintCovers();
  renderAlbumGrids();
  renderFeed();
  renderAsideTrending();
  renderAsideLists();
  wireRatingWidgets();
  wireTabs();
  wireExploreFilters();
  wireMobileNav();
});

function paintCovers() {
  document.querySelectorAll("[data-cover]").forEach((el, i) => {
    const albumId = el.getAttribute("data-cover");
    const album = diskboxGetAlbum(albumId);
    if (!album) return;
    el.style.background = diskboxCoverStyle(album.hue, i);
  });
}

function renderAlbumGrids() {
  document.querySelectorAll("[data-album-grid]").forEach(grid => {
    const limit = parseInt(grid.getAttribute("data-limit") || "12", 10);
    const list = DISKBOX_ALBUMS.slice(0, limit);
    grid.innerHTML = list.map((a, i) => albumCardHTML(a, i)).join("");
  });
}

function albumCardHTML(a, i) {
  return `
    <a class="album-card" href="album.html?id=${a.id}">
      <div class="album-cover" style="background:${diskboxCoverStyle(a.hue, i)}"><div class="spine"></div></div>
      <div class="album-meta">
        <div class="t">${a.title}</div>
        <div class="a">${a.artist} · ${a.year}</div>
        <div class="r">${diskboxStars(a.rating)} ${a.rating.toFixed(1)}</div>
      </div>
    </a>`;
}

function renderFeed() {
  const feedEl = document.querySelector("[data-feed]");
  if (!feedEl) return;
  feedEl.innerHTML = DISKBOX_FEED.map(item => {
    const album = diskboxGetAlbum(item.albumId);
    return `
      <article class="review-card">
        <div class="review-cover" style="background:${diskboxCoverStyle(album.hue, 1)}"></div>
        <div>
          <div class="review-head">
            <span class="avatar" style="width:22px;height:22px;font-size:0.6rem;">${item.user[0]}</span>
            <span class="user">${item.user}</span>
            <span class="handle">@${item.handle}</span>
            <span class="stars">${diskboxStars(item.rating)}</span>
            <span class="time">· ${item.time}</span>
          </div>
          <div class="review-album">avaliou <strong>${album.title}</strong>, de ${album.artist}</div>
          <p class="review-text">${item.text}</p>
        </div>
      </article>`;
  }).join("");
}

function renderAsideTrending() {
  const el = document.querySelector("[data-trending]");
  if (!el) return;
  const list = [...DISKBOX_ALBUMS].sort((a, b) => b.ratingsCount - a.ratingsCount).slice(0, 4);
  el.innerHTML = list.map((a, i) => `
    <div class="mini-album-row">
      <div class="mini-cover" style="background:${diskboxCoverStyle(a.hue, i)}"></div>
      <div>
        <div class="t">${a.title}</div>
        <div class="a">${a.artist}</div>
      </div>
    </div>`).join("");
}

function renderAsideLists() {
  const el = document.querySelector("[data-lists]");
  if (!el) return;
  el.innerHTML = DISKBOX_LISTS.map(l => `
    <div class="list-row">
      ${l.title}
      <div class="count">${l.count} álbuns</div>
    </div>`).join("");
}

function wireRatingWidgets() {
  document.querySelectorAll(".rate-widget").forEach(widget => {
    const buttons = [...widget.querySelectorAll("button")];
    let selected = 0;

    function paint(upTo) {
      buttons.forEach(b => {
        const v = parseInt(b.getAttribute("data-value"), 10);
        b.classList.toggle("preview", v <= upTo && upTo !== selected);
        b.classList.toggle("on", v <= selected);
      });
    }

    buttons.forEach(btn => {
      const value = parseInt(btn.getAttribute("data-value"), 10);
      btn.addEventListener("mouseenter", () => paint(value));
      btn.addEventListener("click", () => { selected = value; paint(value); });
    });
    widget.addEventListener("mouseleave", () => paint(selected));
  });
}

function wireTabs() {
  document.querySelectorAll(".tabs").forEach(tabGroup => {
    const buttons = [...tabGroup.querySelectorAll("button")];
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.getAttribute("data-tab-target");
        const panels = document.querySelectorAll("[data-tab-panel]");
        panels.forEach(p => {
          p.style.display = p.getAttribute("data-tab-panel") === target ? "" : "none";
        });
      });
    });
  });
}

function wireExploreFilters() {
  const chips = document.querySelectorAll("[data-genre-chip]");
  const grid = document.querySelector("[data-explore-grid]");
  const searchInput = document.querySelector("[data-explore-search]");
  if (!grid) return;

  function apply() {
    const activeChip = document.querySelector("[data-genre-chip].active");
    const genre = activeChip ? activeChip.getAttribute("data-genre-chip") : "Tudo";
    const term = (searchInput && searchInput.value || "").trim().toLowerCase();
    const filtered = DISKBOX_ALBUMS.filter(a => {
      const matchesGenre = genre === "Tudo" || a.genre === genre;
      const matchesTerm = !term || a.title.toLowerCase().includes(term) || a.artist.toLowerCase().includes(term);
      return matchesGenre && matchesTerm;
    });
    grid.innerHTML = filtered.length
      ? filtered.map((a, i) => albumCardHTML(a, i)).join("")
      : `<div class="empty-state" style="grid-column:1/-1"><h3>Nada por aqui</h3><p>Tente outro gênero ou termo de busca.</p></div>`;
  }

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      apply();
    });
  });
  if (searchInput) searchInput.addEventListener("input", apply);
  apply();
}

function wireMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => nav.classList.toggle("open"));
}

/* Renderiza a página de álbum individual a partir do parâmetro ?id= */
function renderAlbumPage() {
  const params = new URLSearchParams(location.search);
  const album = diskboxGetAlbum(params.get("id")) || DISKBOX_ALBUMS[0];

  document.title = `${album.title} — Diskbox`;
  document.querySelectorAll("[data-field='cover']").forEach(el => {
    el.style.background = diskboxCoverStyle(album.hue, 0);
  });
  document.querySelectorAll("[data-field='title']").forEach(el => el.textContent = album.title);
  document.querySelectorAll("[data-field='artist']").forEach(el => el.textContent = album.artist);
  document.querySelectorAll("[data-field='year-genre']").forEach(el => el.textContent = `${album.year} · ${album.genre}`);
  document.querySelectorAll("[data-field='genre']").forEach(el => el.textContent = album.genre);
  document.querySelectorAll("[data-field='rating']").forEach(el => el.textContent = album.rating.toFixed(1));
  document.querySelectorAll("[data-field='stars']").forEach(el => el.textContent = diskboxStars(album.rating));
  document.querySelectorAll("[data-field='count']").forEach(el => el.textContent = `${album.ratingsCount.toLocaleString('pt-BR')} avaliações`);

  const trackEl = document.querySelector("[data-tracklist]");
  if (trackEl) {
    trackEl.innerHTML = album.tracks.map(t => `
      <div class="track-row">
        <span class="n">${String(t.n).padStart(2, "0")}</span>
        <span class="title">${t.title}</span>
        <span class="stars">${diskboxStars(t.rating)}</span>
        <span class="dur">${t.dur}</span>
      </div>`).join("");
  }

  const distEl = document.querySelector("[data-distribution]");
  if (distEl) {
    // distribuição sintética centrada na nota média real do álbum,
    // então um disco com média alta mostra o pico perto de 5 estrelas.
    const steps = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];
    const sigma = 0.65;
    const weights = steps.map(s => Math.exp(-((s - album.rating) ** 2) / (2 * sigma * sigma)));
    const total = weights.reduce((a, b) => a + b, 0);
    const pcts = weights.map(w => (w / total) * 100);
    distEl.innerHTML = steps.map((s, i) => `
      <div class="dist-row">
        <span>${s}</span>
        <span class="dist-bar-track"><span class="dist-bar-fill" style="width:${(pcts[i] * 2.2).toFixed(1)}%"></span></span>
        <span>${pcts[i].toFixed(1)}%</span>
      </div>`).reverse().join("");
  }

  const relatedEl = document.querySelector("[data-related]");
  if (relatedEl) {
    const related = DISKBOX_ALBUMS.filter(a => a.genre === album.genre && a.id !== album.id).slice(0, 4);
    const fallback = DISKBOX_ALBUMS.filter(a => a.id !== album.id).slice(0, 4);
    const list = related.length ? related : fallback;
    relatedEl.innerHTML = list.map((a, i) => `
      <div class="mini-album-row">
        <a href="album.html?id=${a.id}" class="mini-cover" style="background:${diskboxCoverStyle(a.hue, i)}"></a>
        <div>
          <a href="album.html?id=${a.id}" class="t">${a.title}</a>
          <div class="a">${a.artist}</div>
        </div>
      </div>`).join("");
  }
}
