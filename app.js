/* ==========================================================================
   EST SQUARE - Interactive Application Logic (CONCEPT Heading Edition)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const groupsList = Object.values(SITE_DATA.groups);

  const state = {
    currentView: "home",
    currentGroup: "assemble",
    slideIndex: 0,
    slideTimer: null
  };

  const views = {
    home: document.getElementById("view-home"),
    company: document.getElementById("view-company"),
    artist: document.getElementById("view-artist"),
    news: document.getElementById("view-news")
  };

  const heroSlidesEl = document.getElementById("heroSlides");
  const sliderDotsEl = document.getElementById("sliderDots");
  const sliderCounterEl = document.getElementById("sliderCounter");
  const sliderPrevBtn = document.getElementById("sliderPrev");
  const sliderNextBtn = document.getElementById("sliderNext");

  const companyContainer = document.getElementById("companyContainer");
  const artistContainer = document.getElementById("artistContainer");
  const newsContainer = document.getElementById("newsContainer");

  const modal = document.getElementById("detailModal");
  const modalBox = document.getElementById("modalBox");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");
  const modalBackdrop = document.getElementById("modalBackdrop");

  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileMenuOpen = document.getElementById("mobileMenuOpen");
  const mobileMenuClose = document.getElementById("mobileMenuClose");
  const mobileDrawerBackdrop = document.getElementById("mobileDrawerBackdrop");

  // 共通ヘルパー：グループモーダル & NARIソロ直接表示
  function buildMemberDetailHTML(group, m) {
    const roleBadge = m.role ? `<span class="member-role-pill">${m.role}</span>` : "";

    const headerBlockHTML = group.isSolo
      ? ""
      : `
        <div class="profile-sub-group">${group.name}</div>
        <div class="profile-name-row">
          <div class="profile-name-left">
            <h2 class="profile-main-name">${m.stageName}</h2>
            <span class="profile-kana-inline">${m.kana}</span>
          </div>
          <span class="profile-color-pill">
            <i class="gem-dot" style="background:${m.colorHex}; box-shadow: 0 0 8px ${m.colorHex};"></i>
            ${m.colorName}
          </span>
        </div>
      `;

    const fourthRowHTML = group.isSolo
      ? `
        <div class="modal-spec-row">
          <span class="modal-spec-label">COLOR</span>
          <span class="modal-spec-val">
            <i class="gem-dot" style="background:${m.colorHex}; box-shadow: 0 0 8px ${m.colorHex};"></i>
            <span>${m.colorName}</span>
          </span>
        </div>
      `
      : `
        <div class="modal-spec-row">
          <span class="modal-spec-label">POSITION</span>
          <span class="modal-spec-val">${m.position}</span>
        </div>
      `;

    return `
      <div class="profile-detail-grid">
        <div class="profile-photo-frame" style="--gem-color: ${m.colorHex};">
          <img src="${m.image}" alt="${m.stageName}" onerror="this.style.display='none'" />
          ${roleBadge}
        </div>
        <div class="profile-detail-body">
          ${headerBlockHTML}
          <div class="modal-spec-list">
            <div class="modal-spec-row">
              <span class="modal-spec-label">BIRTHDAY</span>
              <span class="modal-spec-val">${m.birth}</span>
            </div>
            <div class="modal-spec-row">
              <span class="modal-spec-label">ORIGIN</span>
              <span class="modal-spec-val">${m.origin}</span>
            </div>
            <div class="modal-spec-row">
              <span class="modal-spec-label">HEIGHT</span>
              <span class="modal-spec-val">${m.height}</span>
            </div>
            ${fourthRowHTML}
          </div>
        </div>
      </div>

      <p class="profile-bio">${m.bio}</p>
    `;
  }

  // ================= 1. HOME スライダー描画 =================
  function initSlider() {
    heroSlidesEl.innerHTML = groupsList
      .map((group) => {
        const brandVisual = group.logo
          ? `<img src="${group.logo}" alt="${group.name}" class="slide-group-logo-img" />`
          : `<h1 class="slide-name">${group.name}</h1>`;

        return `
          <div class="hero-slide" style="--gem-color: ${group.colorHex}" data-group="${group.id}">
            <div class="slide-bg-blur" style="background-image: url('${group.icon}')"></div>
            <div class="slide-bg-tint"></div>
            <div class="slide-square-frame">
              <img class="slide-visual-img" src="${group.icon}" alt="${group.name}" />
              <div class="slide-smoke-overlay"></div>
              <div class="slide-caption-center">
                ${brandVisual}
                <div class="slide-group-tag">${group.kana}</div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    sliderDotsEl.innerHTML = groupsList
      .map(
        (_, idx) =>
          `<button type="button" class="slider-dot ${idx === 0 ? "is-active" : ""}" data-slide="${idx}" aria-label="${idx + 1}番目のグループへ"></button>`
      )
      .join("");

    heroSlidesEl.querySelectorAll(".hero-slide").forEach((slide) => {
      slide.addEventListener("click", () => {
        navigateTo("artist", { group: slide.dataset.group });
      });
    });

    sliderDotsEl.querySelectorAll(".slider-dot").forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        goToSlide(Number(dot.dataset.slide));
      });
    });

    updateSliderUI();
    startAutoSlide();
  }

  function goToSlide(index) {
    const total = groupsList.length;
    state.slideIndex = (index + total) % total;
    updateSliderUI();
    restartAutoSlide();
  }

  function updateSliderUI() {
    heroSlidesEl.style.transform = `translateX(-${state.slideIndex * 100}%)`;
    sliderCounterEl.textContent = `${state.slideIndex + 1} / ${groupsList.length}`;
    sliderDotsEl.querySelectorAll(".slider-dot").forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === state.slideIndex);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    state.slideTimer = setInterval(() => {
      if (state.currentView === "home" && !modal.classList.contains("is-open")) {
        goToSlide(state.slideIndex + 1);
      }
    }, 5500);
  }

  function stopAutoSlide() {
    if (state.slideTimer) clearInterval(state.slideTimer);
  }

  function restartAutoSlide() {
    startAutoSlide();
  }

  sliderPrevBtn.addEventListener("click", () => goToSlide(state.slideIndex - 1));
  sliderNextBtn.addEventListener("click", () => goToSlide(state.slideIndex + 1));

  let touchStartX = 0;
  heroSlidesEl.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  heroSlidesEl.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      goToSlide(diff > 0 ? state.slideIndex + 1 : state.slideIndex - 1);
    }
  });

  // ================= 2. COMPANY 描画 =================
  function renderCompany() {
    const { introLead, introParagraphs, facilities, history, notice } = SITE_DATA.company;
    companyContainer.innerHTML = `
      <div class="fade-up">
        <div class="company-logo-hero">
          <img src="./image/logo/est_square_icon.png" alt="EST SQUARE" class="company-logo-img" />
        </div>

        <div>
          <h2 class="company-section-title">INTRODUCTION</h2>
          <p class="company-lead">${introLead}</p>
          ${introParagraphs.map((p) => `<p class="company-text">${p}</p>`).join("")}
        </div>

        <div style="margin-top: 56px;">
          <h2 class="company-section-title">FACILITIES</h2>
          <div class="company-facility-cards">
            ${facilities
              .map(
                (f) => `
              <div class="company-facility-card">
                <h3>${f.name}</h3>
                <p>${f.desc}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div style="margin-top: 68px;">
          <h2 class="company-section-title">HISTORY</h2>
          <div class="history-list">
            ${history
              .map(
                (item) => `
              <div class="history-item">
                <div class="history-year">${item.year}</div>
                <p class="history-desc">${item.text}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div style="margin-top: 68px;">
          <h2 class="company-section-title">ABOUT EST</h2>
          <div class="company-notice-box">${notice}</div>
        </div>
      </div>
    `;
  }

  // ================= 3. ARTIST PAGE =================
  function renderArtist(groupId) {
    const group = SITE_DATA.groups[groupId] || SITE_DATA.groups.assemble;

    const mainProfileSection = group.isSolo
      ? `<div class="solo-profile-wrap">${buildMemberDetailHTML(group, group.members[0])}</div>`
      : `
        <div class="members-grid">
          ${group.members
            .map((m) => `
              <button type="button" class="member-card" style="--gem-color: ${m.colorHex}" data-member-id="${m.id}">
                <div class="member-photo-box">
                  <img src="${m.image}" alt="${m.stageName}" loading="lazy" onerror="this.style.display='none'" />
                </div>
                <div class="member-gem-bar"></div>
                <div class="member-info">
                  <div class="member-stage-name">${m.stageName}</div>
                  <div class="member-birth">${m.birth}</div>
                </div>
              </button>
            `)
            .join("")}
        </div>
      `;

    const informationBlock = group.isSolo
      ? ""
      : `
        <div>
          <h2 class="company-section-title">CONCEPT</h2>
          <p class="info-concept-text">${group.concept}</p>
          <div class="company-facility-cards">
            <div class="company-facility-card">
              <h3>GREETING</h3>
              <p>“${group.greeting}”</p>
            </div>
            <div class="company-facility-card">
              <h3>OFFICIAL COLOR</h3>
              <p style="display:flex; align-items:center; gap:8px;">
                <span class="gem-dot" style="background:${group.colorHex}; box-shadow: 0 0 8px ${group.colorHex};"></span>
                <span>${group.colorName}（${group.colorHex}）</span>
              </p>
            </div>
            <div class="company-facility-card">
              <h3>NAME ORIGIN</h3>
              <p>${group.origin}</p>
            </div>
            <div class="company-facility-card">
              <h3>FANDOM</h3>
              <p>${group.fandom}<br /><span style="font-size:12px; color:#a0a0a0;">${group.fandomOrigin}</span></p>
            </div>
          </div>
        </div>
      `;

    const extraInfoSection = `
      <div class="artist-extra-wrap">
        ${informationBlock}

        <div style="margin-top: ${group.isSolo ? "0" : "68px"};">
          <h2 class="company-section-title">HISTORY</h2>
          <div class="history-list">
            ${group.history
              .map(
                (item) => `
              <div class="history-item">
                <div class="history-year">${item.year}</div>
                <p class="history-desc">${item.text}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    artistContainer.innerHTML = `
      <div class="fade-up">
        <div class="group-switcher">
          ${groupsList
            .map(
              (g) => `
            <button type="button" class="group-tab ${g.id === group.id ? "is-active" : ""}" data-switch-group="${g.id}">
              ${g.name}
            </button>
          `
            )
            .join("")}
        </div>

        <div class="group-hero">
          ${group.logo
            ? `<img src="${group.logo}" alt="${group.name}" class="group-logo-img" />`
            : `<h1 class="group-title">${group.name}</h1>`
          }
          <div class="group-kana">${group.kana}</div>
        </div>

        ${mainProfileSection}
        ${extraInfoSection}
      </div>
    `;

    artistContainer.querySelectorAll("[data-switch-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo("artist", { group: btn.dataset.switchGroup });
      });
    });

    if (!group.isSolo) {
      artistContainer.querySelectorAll(".member-card").forEach((card) => {
        card.addEventListener("click", () => {
          openMemberModal(group.id, card.dataset.memberId);
        });
      });
    }
  }

  // ================= 4. NEWSROOM 描画 =================
  function renderNews() {
    newsContainer.innerHTML = `
      <div class="fade-up">
        <h1 class="page-head-title">NEWSROOM</h1>
        <div class="news-list">
          ${SITE_DATA.news
            .map(
              (n) => `
            <button type="button" class="news-item" data-news-id="${n.id}">
              <span class="news-date">${n.date}</span>
              <span class="news-cat">${n.category}</span>
              <span class="news-title">${n.title}</span>
              <span class="news-arrow">VIEW &gt;</span>
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    newsContainer.querySelectorAll(".news-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        openNewsModal(btn.dataset.newsId);
      });
    });
  }

  // ================= 5. モーダル（下部ナビ固定 ＆ スクロールで隠れたPERSONAが出現！） =================
  function openMemberModal(groupId, memberId) {
    const group = SITE_DATA.groups[groupId];
    if (!group || group.isSolo) return;

    const idx = group.members.findIndex((m) => m.id === memberId);
    if (idx === -1) return;
    const m = group.members[idx];
    const prevMember = group.members[(idx - 1 + group.members.length) % group.members.length];
    const nextMember = group.members[(idx + 1) % group.members.length];

    const persona = group.personas
      ? group.personas.find((p) => p.stageName === m.stageName)
      : null;

    modalBox.classList.toggle("has-persona", Boolean(persona));

    if (persona) {
      modalContent.innerHTML = `
        <div class="modal-scroll-area" id="modalScrollArea">
          <div class="modal-first-stage">
            ${buildMemberDetailHTML(group, m)}
          </div>
          <div class="modal-persona-stage" id="modalPersonaSection">
            <h3 class="modal-persona-heading">PERSONA</h3>
            <article class="persona-card" style="--gem-color: ${persona.colorHex};">
              <div class="persona-stats">
                <div class="persona-stat-item">
                  <span class="persona-stat-label">ABILITY</span>
                  <span class="persona-stat-val">${persona.ability}</span>
                </div>
                <div class="persona-stat-item">
                  <span class="persona-stat-label">WEAPON</span>
                  <span class="persona-stat-val">${persona.weapon}</span>
                </div>
              </div>
              <p class="persona-flavor">${persona.flavor}</p>
            </article>
          </div>
        </div>
        <div class="modal-nav-row">
          <button type="button" class="modal-nav-btn" id="modalPrevMember">&lt; ${prevMember.stageName}</button>
          <button type="button" class="modal-secret-trigger" id="secretPersonaToggle">PERSONA ↓</button>
          <button type="button" class="modal-nav-btn" id="modalNextMember">${nextMember.stageName} &gt;</button>
        </div>
      `;

      const scrollArea = document.getElementById("modalScrollArea");
      const personaSec = document.getElementById("modalPersonaSection");
      const toggleBtn = document.getElementById("secretPersonaToggle");

      scrollArea.scrollTop = 0;

      scrollArea.addEventListener("scroll", () => {
        const isAtPersona = scrollArea.scrollTop > scrollArea.clientHeight * 0.4;
        toggleBtn.textContent = isAtPersona ? "PROFILE ↑" : "PERSONA ↓";
      });

      toggleBtn.addEventListener("click", () => {
        const isAtPersona = scrollArea.scrollTop > scrollArea.clientHeight * 0.4;
        if (isAtPersona) {
          scrollArea.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          scrollArea.scrollTo({ top: personaSec.offsetTop - 10, behavior: "smooth" });
        }
      });
    } else {
      modalContent.innerHTML = `
        ${buildMemberDetailHTML(group, m)}
        <div class="modal-nav-row">
          <button type="button" class="modal-nav-btn" id="modalPrevMember">&lt; ${prevMember.stageName}</button>
          <button type="button" class="modal-nav-btn" id="modalNextMember">${nextMember.stageName} &gt;</button>
        </div>
      `;
      modalBox.scrollTop = 0;
    }

    document.getElementById("modalPrevMember").addEventListener("click", () => {
      openMemberModal(groupId, prevMember.id);
    });
    document.getElementById("modalNextMember").addEventListener("click", () => {
      openMemberModal(groupId, nextMember.id);
    });

    showModal();
  }

  function openNewsModal(newsId) {
    const item = SITE_DATA.news.find((n) => n.id === newsId);
    if (!item) return;

    modalBox.classList.remove("has-persona");
    modalContent.innerHTML = `
      <div class="modal-article-meta">
        <span class="news-date">${item.date}</span>
        <span class="news-cat">${item.category}</span>
      </div>
      <h2 class="modal-article-title">${item.title}</h2>
      <div class="modal-article-body">${item.body}</div>
    `;
    modalBox.scrollTop = 0;
    showModal();
  }

  function showModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  // ================= 6. ナビゲーション制御 =================
  function navigateTo(viewName, options = {}) {
    state.currentView = viewName;

    Object.entries(views).forEach(([key, el]) => {
      const active = key === viewName;
      el.hidden = !active;
      el.classList.toggle("is-active", active);
    });

    if (viewName === "company") {
      renderCompany();
    } else if (viewName === "artist") {
      state.currentGroup = options.group || state.currentGroup || "assemble";
      renderArtist(state.currentGroup);
    } else if (viewName === "news") {
      renderNews();
    }

    updateActiveNavStates();
    closeAllDropdowns();
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function updateActiveNavStates() {
    document.querySelectorAll(".dropdown-link").forEach((link) => {
      const isArtistMatch =
        state.currentView === "artist" &&
        link.dataset.nav === "artist" &&
        link.dataset.group === state.currentGroup;
      link.classList.toggle("is-active", isArtistMatch);
    });

    document.querySelectorAll(".nav-link[data-nav]").forEach((el) => {
      el.classList.toggle("is-active", state.currentView === el.dataset.nav);
    });

    document.querySelectorAll(".has-dropdown .nav-trigger").forEach((el) => {
      el.classList.toggle("is-active", state.currentView === "artist");
    });
  }

  function closeAllDropdowns() {
    document.querySelectorAll(".has-dropdown").forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
    });
  }

  document.querySelectorAll(".has-dropdown .nav-trigger").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const parent = trigger.closest(".has-dropdown");
      const wasOpen = parent.classList.contains("is-open");
      closeAllDropdowns();
      if (!wasOpen) {
        parent.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-dropdown")) {
      closeAllDropdowns();
    }
  });

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(el.dataset.nav, {
        group: el.dataset.group
      });
    });
  });

  function openMobileDrawer() {
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
  }

  function closeMobileDrawer() {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
  }

  mobileMenuOpen.addEventListener("click", openMobileDrawer);
  mobileMenuClose.addEventListener("click", closeMobileDrawer);
  mobileDrawerBackdrop.addEventListener("click", closeMobileDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMobileDrawer();
      closeAllDropdowns();
    } else if (state.currentView === "home" && !modal.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") goToSlide(state.slideIndex - 1);
      if (e.key === "ArrowRight") goToSlide(state.slideIndex + 1);
    }
  });

  initSlider();
});