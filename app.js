/* ==========================================================================
   EST SQUARE - Interactive Application Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const pageViews = document.querySelectorAll(".page-view");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  const desktopDropdown = document.getElementById("desktop-artist-dropdown");
  const desktopTrigger = document.getElementById("desktop-artist-trigger");
  const desktopArtistMenu = document.getElementById("desktop-artist-menu");

  const mobileAccordion = document.querySelector(".mobile-accordion");
  const mobileArtistTrigger = document.getElementById("mobile-artist-trigger");
  const mobileArtistMenu = document.getElementById("mobile-artist-menu");

  // ------------------------------------------------------------------------
  // ヘルパー：名前分割、画像パス生成、「。」ごとの改行整形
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

  function formatConcept(text) {
    return text.replace(/。(?!$)/g, "。<br />");
  }

  // ------------------------------------------------------------------------
  // 1. ヘッダー（PCドロップダウン & スマホアコーディオン）の生成と制御
  // ------------------------------------------------------------------------
  function renderArtistMenus() {
    desktopArtistMenu.innerHTML = `
      <button class="dropdown-item" data-page="artists">ALL ARTISTS</button>
      <div class="dropdown-divider"></div>
      ${ARTISTS_DATA.map(
        (a) => `<button class="dropdown-item" data-artist-id="${a.id}">${a.name}</button>`
      ).join("")}
    `;

    mobileArtistMenu.innerHTML = `
      <button class="mobile-sub-btn" data-page="artists">ALL ARTISTS</button>
      ${ARTISTS_DATA.map(
        (a) => `<button class="mobile-sub-btn" data-artist-id="${a.id}">${a.name}</button>`
      ).join("")}
    `;

    desktopArtistMenu.querySelectorAll("[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => switchPage(btn.dataset.page));
    });

    desktopArtistMenu.querySelectorAll("[data-artist-id]").forEach((btn) => {
      btn.addEventListener("click", () => openArtistPage(btn.dataset.artistId));
    });

    mobileArtistMenu.querySelectorAll("[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => switchPage(btn.dataset.page));
    });

    mobileArtistMenu.querySelectorAll("[data-artist-id]").forEach((btn) => {
      btn.addEventListener("click", () => openArtistPage(btn.dataset.artistId));
    });
  }

  function closeDesktopDropdown() {
    desktopDropdown.classList.remove("open");
    desktopTrigger.setAttribute("aria-expanded", "false");
  }

  desktopDropdown.addEventListener("mouseenter", () => {
    desktopDropdown.classList.add("open");
    desktopTrigger.setAttribute("aria-expanded", "true");
  });

  desktopDropdown.addEventListener("mouseleave", closeDesktopDropdown);

  desktopTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = desktopDropdown.classList.toggle("open");
    desktopTrigger.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!desktopDropdown.contains(e.target)) {
      closeDesktopDropdown();
    }
  });

  mobileArtistTrigger.addEventListener("click", () => {
    const isOpen = mobileAccordion.classList.toggle("open");
    mobileArtistTrigger.setAttribute("aria-expanded", String(isOpen));
  });

  // ------------------------------------------------------------------------
  // 2. ページ切り替え & ハッシュルーティング
  // ------------------------------------------------------------------------
  function updateActiveNav(pageName, artistId = null) {
    const isArtistSection = pageName === "artists" || pageName === "artist-detail";

    document.querySelectorAll(".nav-btn[data-page], .mobile-nav-btn[data-page]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === pageName);
    });

    desktopTrigger.classList.toggle("active", isArtistSection);
    mobileArtistTrigger.classList.toggle("active", isArtistSection);

    document.querySelectorAll(".dropdown-item, .mobile-sub-btn").forEach((btn) => {
      if (btn.dataset.page === "artists") {
        btn.classList.toggle("active", pageName === "artists");
      } else if (btn.dataset.artistId) {
        btn.classList.toggle("active", pageName === "artist-detail" && btn.dataset.artistId === artistId);
      }
    });
  }

  function switchPage(pageName, updateHash = true) {
    const targetEl = document.getElementById(`page-${pageName}`);
    if (!targetEl) return;

    pageViews.forEach((view) => view.classList.remove("active"));
    targetEl.classList.add("active");

    updateActiveNav(pageName);

    if (updateHash) {
      history.pushState(null, "", `#${pageName}`);
    }

    closeDesktopDropdown();
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchPage(btn.dataset.page);
    });
  });

  function handleHashRoute(updateHistory = false) {
    const hash = window.location.hash.replace("#", "");
    if (hash.startsWith("artist/")) {
      const id = hash.replace("artist/", "");
      if (ARTISTS_DATA.some((a) => a.id === id)) {
        openArtistPage(id, updateHistory);
        return;
      }
    }
    if (["home", "company", "artists", "news"].includes(hash)) {
      switchPage(hash, updateHistory);
    } else {
      switchPage("home", updateHistory);
    }
  }

  window.addEventListener("hashchange", () => handleHashRoute(false));

  // ------------------------------------------------------------------------
  // 3. スマホ用ハンバーガーメニュー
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
  // 4. アーティスト個別ページ（NARIは左右ぼかし融合の16:9バナー）
  // ------------------------------------------------------------------------
  const artistDetailRoot = document.getElementById("artist-detail-root");

  function openArtistPage(artistId, updateHash = true) {
    const index = ARTISTS_DATA.findIndex((a) => a.id === artistId);
    if (index === -1) return;

    const artist = ARTISTS_DATA[index];
    const prevArtist = ARTISTS_DATA[(index - 1 + ARTISTS_DATA.length) % ARTISTS_DATA.length];
    const nextArtist = ARTISTS_DATA[(index + 1) % ARTISTS_DATA.length];
    const isSolo = artist.members.length === 1;

    let stripHTML = "";
    if (artist.id === "nari") {
      const nariFallback = "if(!this.dataset.step){this.dataset.step='1';this.src='./image/nari_header.jpg';}else if(this.dataset.step==='1'){this.dataset.step='2';this.src='./nari_header.jpg';}else if(this.dataset.step==='2'){this.dataset.step='3';this.src='./image/profile/nari.png';}else{this.style.display='none';}";
      stripHTML = `
        <div class="detail-strip-solo-bg">
          <img src="./image/profile/nari_header.jpg" alt="" aria-hidden="true" onerror="${nariFallback}" />
        </div>
        <div class="detail-strip-item detail-strip-solo-fg">
          <img src="./image/profile/nari_header.jpg" alt="${artist.name}" onerror="${nariFallback}" />
        </div>
      `;
    } else {
      stripHTML = artist.members.map((m) => `
        <div class="detail-strip-item">
          <img src="${getMemberImage(m.name)}" alt="${m.name}" onerror="this.style.display='none'" />
        </div>
      `).join("");
    }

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
      <div class="detail-history-entry">
        <h4>${h.year}</h4>
        <p>${h.text}</p>
      </div>
    `).join("");

    artistDetailRoot.innerHTML = `
      <!-- 最上部：全幅・縦サイズ統一バナー -->
      <div class="artist-detail-banner" style="--detail-accent: ${artist.accentHex};">
        <div class="detail-member-strip ${isSolo ? "is-solo" : ""}" style="${isSolo ? "" : `grid-template-columns: repeat(${artist.members.length}, 1fr);`}">
          ${stripHTML}
        </div>
      </div>

      <!-- 下部：戻るボタン・アイコン・ロゴ・プロフィール -->
      <div class="artist-detail-body">
        <div class="detail-top-nav">
          <button class="artist-back-btn" id="detail-back-list">&larr; ALL ARTISTS</button>
          <span class="detail-category-pill">${artist.type} &middot; ${artist.period}</span>
        </div>

        <div class="detail-brand-header">
          <div class="detail-visual-box ${isSolo ? "is-solo" : ""}">
            <img src="${artist.icon}" alt="${artist.name}" />
          </div>
          <div class="detail-brand-titles">
            ${artist.logo
              ? `<div class="detail-logo-wrap"><img src="${artist.logo}" alt="${artist.name}" class="detail-logo-img" /></div>`
              : `<h1 class="detail-text-title">${artist.name}</h1>`
            }
            <p class="detail-sub-reading">${artist.hangul} &middot; ${artist.reading}</p>
          </div>
        </div>

        <div class="detail-intro-block">
          <p class="detail-greeting">“${artist.greeting}”</p>
          <p class="detail-concept-lead">${formatConcept(artist.concept)}</p>
          <p class="detail-origin-sub">${artist.origin}</p>

          <div class="detail-meta-strip">
            <div class="detail-meta-item">
              <strong>CATEGORY</strong>
              <span>${artist.type}</span>
              <small>${artist.period}</small>
            </div>
            <div class="detail-meta-item">
              <strong>FANDOM</strong>
              <span>${artist.fandom}</span>
              <small>${artist.fandomOrigin}</small>
            </div>
            <div class="detail-meta-item">
              <strong>OFFICIAL COLOR</strong>
              <span style="display:inline-flex; align-items:center; gap:8px;">
                <i style="width:12px;height:12px;border-radius:50%;background:${artist.accentHex};border:1px solid rgba(255,255,255,0.65);display:inline-block;"></i>
                ${artist.colorName}
              </span>
              <small style="font-family:var(--font-eng);">${artist.accentHex}</small>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h2 class="detail-section-heading">MEMBERS (${artist.members.length})</h2>
          <div class="members-grid ${isSolo ? "is-solo" : ""}">${membersHTML}</div>
        </div>

        <div class="detail-section">
          <h2 class="detail-section-heading">HISTORY</h2>
          <div class="detail-history-list">${historyHTML}</div>
        </div>

        <div class="detail-pager">
          <button class="detail-pager-btn" data-jump-artist="${prevArtist.id}">&larr; ${prevArtist.name}</button>
          <button class="detail-pager-btn" id="detail-pager-all">ALL ARTISTS</button>
          <button class="detail-pager-btn" data-jump-artist="${nextArtist.id}">${nextArtist.name} &rarr;</button>
        </div>
      </div>
    `;

    document.getElementById("detail-back-list").addEventListener("click", () => switchPage("artists"));
    document.getElementById("detail-pager-all").addEventListener("click", () => switchPage("artists"));
    artistDetailRoot.querySelectorAll("[data-jump-artist]").forEach((btn) => {
      btn.addEventListener("click", () => openArtistPage(btn.dataset.jumpArtist));
    });

    pageViews.forEach((view) => view.classList.remove("active"));
    document.getElementById("page-artist-detail").classList.add("active");
    updateActiveNav("artist-detail", artistId);

    if (updateHash) {
      history.pushState(null, "", `#artist/${artistId}`);
    }

    closeDesktopDropdown();
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ------------------------------------------------------------------------
  // 5. HOME ヒーロースライダー
  // ------------------------------------------------------------------------
  const heroSlider = document.getElementById("hero-slider");
  const heroDots = document.getElementById("hero-dots");
  let currentSlide = 0;
  let slideInterval = null;

  function renderHeroSlider() {
    heroSlider.innerHTML = ARTISTS_DATA.map((artist, idx) => {
      const isSolo = artist.type === "SOLO";
      return `
        <div class="hero-slide ${idx === 0 ? "active" : ""}" style="--slide-accent: ${artist.accentHex};">
          <div class="hero-slide-bg"></div>
          <div class="hero-slide-content">
            <span class="hero-tag">${artist.type} / ${artist.period}</span>
            <div class="hero-icon-badge ${isSolo ? "is-solo" : ""}">
              <img src="${artist.icon}" alt="${artist.name}" onerror="this.style.display='none'" />
            </div>
            ${artist.logo
              ? `<div class="hero-logo-wrap"><img src="${artist.logo}" alt="${artist.name}" class="hero-logo-img" /></div>`
              : `<h1 class="hero-title">${artist.name}</h1>`
            }
            <p class="hero-hangul">${artist.hangul} &middot; ${artist.reading}</p>
            <p class="hero-desc">${formatConcept(artist.concept)}</p>
            <button class="tbl-pill-btn hero-detail-trigger" data-artist-id="${artist.id}">
              <span>DISCOVER</span>
            </button>
          </div>
        </div>
      `;
    }).join("");

    heroDots.innerHTML = ARTISTS_DATA.map((_, idx) => `
      <button class="hero-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>
    `).join("");

    heroSlider.querySelectorAll(".hero-detail-trigger").forEach((btn) => {
      btn.addEventListener("click", () => openArtistPage(btn.dataset.artistId));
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
  // 6. COMPANY 沿革タイムライン描画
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
  // 7. ARTISTS 一覧ページ描画
  // ------------------------------------------------------------------------
  const artistsGrid = document.getElementById("artists-grid");
  const artistFilters = document.getElementById("artist-filters");

  function renderArtists(filter = "ALL") {
    const list = filter === "ALL"
      ? ARTISTS_DATA
      : ARTISTS_DATA.filter((a) => a.type === filter);

    artistsGrid.innerHTML = list.map((artist) => {
      const isSolo = artist.type === "SOLO";
      return `
        <article class="artist-card" data-artist-id="${artist.id}">
          <div class="artist-visual">
            <span class="artist-type-pill">${artist.type}</span>
            <img
              src="${artist.icon}"
              alt="${artist.name}"
              class="${isSolo ? "artist-solo-photo" : "artist-icon-img"}"
              loading="lazy"
            />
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
            <p class="artist-card-concept">${formatConcept(artist.concept)}</p>
            <span class="artist-card-link">VIEW PROFILE &rarr;</span>
          </div>
        </article>
      `;
    }).join("");

    artistsGrid.querySelectorAll(".artist-card").forEach((card) => {
      card.addEventListener("click", () => openArtistPage(card.dataset.artistId));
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
  // 8. NEWS 一覧 & 詳細モーダル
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

  const modal = document.getElementById("detail-modal");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");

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

  function openNewsModal(newsId) {
    const item = NEWS_DATA.find((n) => n.id === newsId);
    if (!item) return;

    modalBody.innerHTML = `
      <div style="padding-top: 8px;">
        <div class="news-meta" style="margin-bottom: 14px;">
          <span class="news-cat">${item.category}</span>
          <span class="news-date">${item.date}</span>
        </div>
        <h2 style="font-size: 24px; font-weight: 700; line-height: 1.4; margin-bottom: 24px;">${item.title}</h2>
        <div style="font-size: 14.5px; color: #e9e6e2; line-height: 1.9; white-space: pre-line;">${item.body}</div>
      </div>
    `;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-dialog").scrollTop = 0;
  }

  // 初期実行
  renderArtistMenus();
  renderHeroSlider();
  renderHistory();
  renderArtists("ALL");
  renderHomeNews();
  renderNewsList("ALL");
  handleHashRoute(false);
});