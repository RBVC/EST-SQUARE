/* ==========================================================================
   EST SQUARE - Interactive Application Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const pageViews = document.querySelectorAll(".page-view");
  const navButtons = document.querySelectorAll("[data-page]");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  // ------------------------------------------------------------------------
  // ヘルパー：名前分割、./image/profile/ パス生成、2段モザイク生成
  // ------------------------------------------------------------------------
  function parseMemberName(fullName) {
    const match = fullName.match(/^([^（]+)（([^）]+)）$/);
    if (match) {
      return { eng: match[1].trim(), kana: match[2].trim() };
    }
    return { eng: fullName, kana: "" };
  }

  function getMemberImage(memberName) {
    const { eng } = parseMemberName(memberName);
    return `./image/profile/${eng.toLowerCase()}.png`;
  }

  function buildCollageHTML(members) {
    const count = members.length;
    const imgTag = (m) =>
      `<img src="${getMemberImage(m.name)}" alt="${m.name}" loading="lazy" onerror="this.style.display='none'" />`;

    if (count === 1) {
      return `<div class="collage-row is-solo">${imgTag(members[0])}</div>`;
    }

    const topCount = Math.ceil(count / 2);
    const topMembers = members.slice(0, topCount);
    const bottomMembers = members.slice(topCount);

    return `
      <div class="collage-row">${topMembers.map(imgTag).join("")}</div>
      <div class="collage-row">${bottomMembers.map(imgTag).join("")}</div>
    `;
  }

  // ------------------------------------------------------------------------
  // 1. ページ切り替え
  // ------------------------------------------------------------------------
  function switchPage(pageName, updateHash = true) {
    const targetId = `page-${pageName}`;
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    pageViews.forEach((view) => view.classList.remove("active"));
    targetEl.classList.add("active");

    document.querySelectorAll(".nav-btn, .mobile-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === pageName);
    });

    if (updateHash) {
      history.replaceState(null, "", `#${pageName}`);
    }

    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchPage(btn.dataset.page);
    });
  });

  const initialHash = window.location.hash.replace("#", "");
  if (["home", "company", "artists", "news"].includes(initialHash)) {
    switchPage(initialHash, false);
  } else {
    switchPage("home", false);
  }

  // ------------------------------------------------------------------------
  // 2. スマホ用ハンバーガーメニュー
  // ------------------------------------------------------------------------
  function closeMobileMenu() {
    mobileMenuBtn.classList.remove("open");
    mobileMenu.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  }

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    mobileMenuBtn.classList.toggle("open", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  });

  // ------------------------------------------------------------------------
  // 3. HOME ヒーロースライダー（公式ロゴ＆2段モザイク背景）
  // ------------------------------------------------------------------------
  const heroSlider = document.getElementById("hero-slider");
  const heroDots = document.getElementById("hero-dots");
  let currentSlide = 0;
  let slideInterval = null;

  function renderHeroSlider() {
    heroSlider.innerHTML = ARTISTS_DATA.map((artist, idx) => `
      <div class="hero-slide ${idx === 0 ? "active" : ""}" style="--slide-accent: ${artist.accentHex};">
        <div class="hero-photo-backdrop">
          ${buildCollageHTML(artist.members)}
        </div>
        <div class="hero-slide-bg"></div>
        <div class="hero-slide-content">
          <span class="hero-tag">${artist.type} / ${artist.period}</span>
          ${artist.logo
            ? `<div class="hero-logo-wrap"><img src="${artist.logo}" alt="${artist.name}" class="hero-logo-img" /></div>`
            : `<h1 class="hero-title">${artist.name}</h1>`
          }
          <p class="hero-hangul">${artist.hangul} &middot; ${artist.reading}</p>
          <p class="hero-desc">${artist.concept}</p>
          <button class="tbl-pill-btn hero-detail-trigger" data-artist-id="${artist.id}">
            <span>DISCOVER</span>
          </button>
        </div>
      </div>
    `).join("");

    heroDots.innerHTML = ARTISTS_DATA.map((_, idx) => `
      <button class="hero-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>
    `).join("");

    heroSlider.querySelectorAll(".hero-detail-trigger").forEach((btn) => {
      btn.addEventListener("click", () => openArtistModal(btn.dataset.artistId));
    });

    heroDots.querySelectorAll(".hero-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.slide));
        resetSlideTimer();
      });
    });

    startSlideTimer();
  }

  function goToSlide(index) {
    const slides = heroSlider.querySelectorAll(".hero-slide");
    const dots = heroDots.querySelectorAll(".hero-dot");
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    currentSlide = index;
  }

  function startSlideTimer() {
    slideInterval = setInterval(() => {
      goToSlide((currentSlide + 1) % ARTISTS_DATA.length);
    }, 5500);
  }

  function resetSlideTimer() {
    clearInterval(slideInterval);
    startSlideTimer();
  }

  // ------------------------------------------------------------------------
  // 4. COMPANY 沿革タイムライン描画
  // ------------------------------------------------------------------------
  function renderHistory() {
    const container = document.getElementById("company-history-list");
    container.innerHTML = HISTORY_DATA.map((item) => `
      <div class="history-item">
        <div class="history-year">${item.year}</div>
        <ul class="history-events">
          ${item.events.map((ev) => `<li>・${ev}</li>`).join("")}
        </ul>
      </div>
    `).join("");
  }

  // ------------------------------------------------------------------------
  // 5. ARTISTS 一覧 & フィルター（モザイク＋下部に公式ロゴ配置）
  // ------------------------------------------------------------------------
  const artistsGrid = document.getElementById("artists-grid");
  const artistFilters = document.getElementById("artist-filters");

  function renderArtists(filter = "ALL") {
    const list = filter === "ALL"
      ? ARTISTS_DATA
      : ARTISTS_DATA.filter((a) => a.type === filter);

    artistsGrid.innerHTML = list.map((artist) => `
      <article class="artist-card" data-artist-id="${artist.id}" style="--artist-color: ${artist.accentHex};">
        <div class="artist-visual">
          <span class="artist-type-pill">${artist.type}</span>
          <div class="artist-collage">
            ${buildCollageHTML(artist.members)}
          </div>
        </div>
        <div class="artist-card-body">
          <div class="artist-card-brand">
            ${artist.logo
              ? `<img src="${artist.logo}" alt="${artist.name}" class="artist-card-logo" />`
              : `<div class="artist-card-textlogo">${artist.name}</div>`
            }
          </div>
          <div class="artist-card-meta">
            <span>${artist.period}</span>
            <span>${artist.members.length} MEMBER${artist.members.length > 1 ? "S" : ""}</span>
          </div>
          <p class="artist-card-concept">${artist.concept}</p>
          <span class="artist-card-link">VIEW PROFILE &rarr;</span>
        </div>
      </article>
    `).join("");

    artistsGrid.querySelectorAll(".artist-card").forEach((card) => {
      card.addEventListener("click", () => openArtistModal(card.dataset.artistId));
    });
  }

  artistFilters.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      artistFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderArtists(btn.dataset.filter);
    });
  });

  // ------------------------------------------------------------------------
  // 6. NEWS 一覧
  // ------------------------------------------------------------------------
  const homeNewsPreview = document.getElementById("home-news-preview");
  const newsList = document.getElementById("news-list");
  const newsFilters = document.getElementById("news-filters");

  function createNewsCardHTML(item) {
    return `
      <article class="news-card" data-news-id="${item.id}">
        <div class="news-meta">
          <span class="news-cat">${item.category}</span>
          <span class="news-date">${item.date}</span>
        </div>
        <h4 class="news-title">${item.title}</h4>
        <p class="news-excerpt">${item.excerpt}</p>
      </article>
    `;
  }

  function renderHomeNews() {
    homeNewsPreview.innerHTML = NEWS_DATA.slice(0, 3).map(createNewsCardHTML).join("");
    homeNewsPreview.querySelectorAll(".news-card").forEach((card) => {
      card.addEventListener("click", () => openNewsModal(Number(card.dataset.newsId)));
    });
  }

  function renderNewsList(filter = "ALL") {
    const list = filter === "ALL"
      ? NEWS_DATA
      : NEWS_DATA.filter((n) => n.category === filter);

    newsList.innerHTML = list.map(createNewsCardHTML).join("");
    newsList.querySelectorAll(".news-card").forEach((card) => {
      card.addEventListener("click", () => openNewsModal(Number(card.dataset.newsId)));
    });
  }

  newsFilters.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      newsFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderNewsList(btn.dataset.filter);
    });
  });

  // ------------------------------------------------------------------------
  // 7. 詳細モーダル
  // ------------------------------------------------------------------------
  const modal = document.getElementById("detail-modal");
  const modalDialog = modal.querySelector(".modal-dialog");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");

  function openModal(html, accentHex = "#ffffff") {
    modalDialog.style.setProperty("--modal-accent", accentHex);
    modalBody.innerHTML = html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalDialog.scrollTop = 0;
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  function openArtistModal(artistId) {
    const artist = ARTISTS_DATA.find((a) => a.id === artistId);
    if (!artist) return;

    const isSolo = artist.members.length === 1;

    const membersHTML = artist.members.map((m) => {
      const { eng, kana } = parseMemberName(m.name);
      const imgSrc = getMemberImage(m.name);
      return `
        <div class="member-card" style="--member-color: ${m.colorHex};">
          <div class="member-photo-wrap">
            <img src="${imgSrc}" alt="${m.name}" loading="lazy" onerror="this.style.display='none'" />
          </div>
          <div class="member-info">
            <div class="member-top">
              <span class="member-name">${eng}</span>
              <span class="member-color-dot" title="${m.colorHex}">
                <i style="background:${m.colorHex};"></i>${m.colorName}
              </span>
            </div>
            ${kana ? `<div class="member-kana">${kana}</div>` : ""}
            <div class="member-sub">${m.birth} &middot; ${m.origin} &middot; ${m.height}</div>
            <div class="member-pos">${m.position}</div>
            <p class="member-bio">${m.bio}</p>
          </div>
        </div>
      `;
    }).join("");

    const historyHTML = artist.history.map((h) => `
      <div class="history-box-item"><strong>${h.year}</strong>${h.text}</div>
    `).join("");

    openModal(`
      <div class="modal-artist-header">
        <p class="eng-eyebrow">${artist.type} &middot; ${artist.period}</p>
        ${artist.logo
          ? `<div class="modal-logo-wrap"><img src="${artist.logo}" alt="${artist.name}" class="modal-artist-logo" /></div>`
          : `<h2 class="modal-artist-title">${artist.name}</h2>`
        }
        <p style="color:#9a9a9a; font-size:13px; margin-top:4px;">${artist.hangul}（${artist.reading}）</p>
        <p class="modal-greeting">“${artist.greeting}”</p>

        <div class="modal-info-grid">
          <div class="modal-info-box">
            <strong>CONCEPT</strong>
            <span>${artist.concept}</span>
          </div>
          <div class="modal-info-box">
            <strong>NAME ORIGIN</strong>
            <span>${artist.origin}</span>
          </div>
          <div class="modal-info-box">
            <strong>FANDOM</strong>
            <span>${artist.fandom}<br /><small style="color:#9a9a9a;">${artist.fandomOrigin}</small></span>
          </div>
          <div class="modal-info-box">
            <strong>GROUP COLOR</strong>
            <span style="display:inline-flex; align-items:center; gap:8px;">
              <i style="width:12px;height:12px;border-radius:50%;background:${artist.accentHex};border:1px solid rgba(255,255,255,0.7);display:inline-block;"></i>
              ${artist.colorName} <small style="color:#9a9a9a; font-family:var(--font-eng);">${artist.accentHex}</small>
            </span>
          </div>
        </div>
      </div>

      <h3 class="modal-section-title">MEMBERS (${artist.members.length})</h3>
      <div class="members-grid ${isSolo ? "is-solo" : ""}">${membersHTML}</div>

      <h3 class="modal-section-title">BIOGRAPHY &amp; HISTORY</h3>
      <div class="history-box-list">${historyHTML}</div>
    `, artist.accentHex);
  }

  function openNewsModal(newsId) {
    const item = NEWS_DATA.find((n) => n.id === newsId);
    if (!item) return;

    openModal(`
      <div style="padding-top: 8px;">
        <div class="news-meta" style="margin-bottom: 14px;">
          <span class="news-cat">${item.category}</span>
          <span class="news-date">${item.date}</span>
        </div>
        <h2 style="font-size: 24px; font-weight: 700; line-height: 1.4; margin-bottom: 24px;">${item.title}</h2>
        <div style="font-size: 14.5px; color: #e9e6e2; line-height: 1.9; white-space: pre-line;">${item.body}</div>
      </div>
    `, "#ffffff");
  }

  renderHeroSlider();
  renderHistory();
  renderArtists("ALL");
  renderHomeNews();
  renderNewsList("ALL");
});