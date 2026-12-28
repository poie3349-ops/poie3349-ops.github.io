/**
 * 내토지 공인중개사 사무소 — Main Interactions
 */
(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const listings = window.SAMPLE_LISTINGS || [];

  // 1. Bind site config values into DOM
  function applySiteConfig() {
    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (config[key]) {
        el.textContent = config[key];
      }
    });

    const linkBindings = [
      ["phoneLink", config.phoneHref],
      ["mobileLink", config.mobileHref],
      ["emailLink", config.emailHref],
      ["quickTelBtn", config.phoneHref],
      ["quickMobileBtn", config.mobileHref],
    ];
    linkBindings.forEach(([id, href]) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (href) {
        el.setAttribute("href", href);
      } else {
        el.removeAttribute("href");
      }
    });

    const naverBtn = document.getElementById("naverMapBtn");
    const kakaoBtn = document.getElementById("kakaoMapBtn");
    if (naverBtn && config.naverMapUrl && config.naverMapUrl !== "#") {
      naverBtn.setAttribute("href", config.naverMapUrl);
      naverBtn.setAttribute("target", "_blank");
      naverBtn.setAttribute("rel", "noopener noreferrer");
    }
    if (kakaoBtn && config.kakaoMapUrl && config.kakaoMapUrl !== "#") {
      kakaoBtn.setAttribute("href", config.kakaoMapUrl);
      kakaoBtn.setAttribute("target", "_blank");
      kakaoBtn.setAttribute("rel", "noopener noreferrer");
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  // 1b. Render real office photo gallery & lightbox
  function renderOfficeGallery() {
    const photos = window.OFFICE_PHOTOS || [];
    const topGrid = document.getElementById("galleryTopGrid");
    const bottomGrid = document.getElementById("galleryBottomGrid");
    if (!topGrid || !bottomGrid) return;

    const toCard = (p, idx) => `
      <figure class="gallery-card" tabindex="0" role="button" data-photo-idx="${idx}" aria-label="${escapeHtml(p.title)} 크게 보기">
        <div class="gallery-thumb">
          <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.title)}" loading="lazy" />
        </div>
        <figcaption>
          <strong>${escapeHtml(p.title)}</strong>
          <span>${escapeHtml(p.desc)}</span>
        </figcaption>
      </figure>
    `;

    topGrid.innerHTML = photos
      .map((p, idx) => (p.orientation === "landscape" ? toCard(p, idx) : ""))
      .join("");
    bottomGrid.innerHTML = photos
      .map((p, idx) => (p.orientation === "portrait" ? toCard(p, idx) : ""))
      .join("");

    document.querySelectorAll("[data-photo-idx]").forEach((card) => {
      const open = () => {
        const photo = photos[Number(card.getAttribute("data-photo-idx"))];
        if (photo) openLightbox(photo.src, photo.title, photo.desc);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    const cardPreview = document.getElementById("businessCardPreview");
    if (cardPreview) {
      const openCard = () =>
        openLightbox(
          "images/business-card.jpg",
          "내토지 공인중개사 사무소 명함",
          "대표 이종미 · H.P 010-4495-8008 · TEL 031-355-1125 · FAX 031-355-1808"
        );
      cardPreview.addEventListener("click", openCard);
      cardPreview.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCard();
        }
      });
    }
  }

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  function openLightbox(src, title, desc) {
    if (!lightboxModal) return;
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxImg").alt = title;
    document.getElementById("lightboxTitle").textContent = title;
    document.getElementById("lightboxDesc").textContent = desc || "";
    lightboxModal.classList.add("open");
    document.body.style.overflow = "hidden";
    lightboxCloseBtn?.focus();
  }
  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("open");
    document.body.style.overflow = "";
  }
  lightboxCloseBtn?.addEventListener("click", closeLightbox);
  lightboxModal?.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightboxModal?.classList.contains("open")) {
      closeLightbox();
    }
  });

  // 2. Sticky header shadow
  const header = document.getElementById("siteHeader");
  function handleScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 3. Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Render listing cards & category filter
  const listingsGrid = document.getElementById("listingsGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  function matchesFilter(item, filter) {
    if (filter === "전체") return true;
    if (Array.isArray(item.subCategories) && item.subCategories.includes(filter)) {
      return true;
    }
    return item.category === filter;
  }

  function updateFilterCounts() {
    filterButtons.forEach((btn) => {
      const f = btn.getAttribute("data-filter") || "전체";
      const count = listings.filter((item) => matchesFilter(item, f)).length;
      btn.textContent = `${f} (${count})`;
    });
  }

  function setActiveFilter(filter) {
    filterButtons.forEach((b) => {
      b.classList.toggle("active", (b.getAttribute("data-filter") || "전체") === filter);
    });
    renderListings(filter);
  }

  const FILTER_HINTS = {
    "창고매매":
      "화성시 도시계획 조례(제2561호) [별표 19]상 계획관리지역 등 창고 용도변경 검토가 가능한 매물을 함께 표시합니다. (농림지역 청원리 제외 · 건축 조례 제4조② 용도변경 기준 적합 시 가능 · 최종 허가 여부 시·토지이음 확인 필수)",
    "창고임대":
      "화성시 도시계획 조례(제2561호) [별표 19]상 계획관리지역 등 창고 용도변경 검토가 가능한 매물을 함께 표시합니다. (대지 4,500㎡ 이상은 [별표 1의2] 창고기준 검토 필수 · 최종 허가 여부 시·토지이음 확인 필수)",
    "공장부지":
      "공장부지 검토 대상 토지입니다. 계획관리지역은 성장관리계획 수립 시 공장 가능(불허 6업종 제외), 생산관리지역은 [별표 18]상 도정·식품·읍면 제재업 공장만 제한적 허용되므로 계약 전 화성시청 확인 필수입니다.",
    "창고부지":
      "창고부지 검토 대상 토지입니다. 계획관리지역은 4,500㎡ 미만 일반 창고 검토 가능(이상 시 [별표 1의2] 적용), 생산관리지역은 [별표 18]상 농·임·축·수산업용 창고만 허용되므로 계약 전 화성시청 확인 필수입니다.",
  };

  function updateFilterHint(filter) {
    const hintEl = document.getElementById("filterHint");
    if (!hintEl) return;
    const msg = FILTER_HINTS[filter];
    if (msg) {
      hintEl.textContent = `※ ${msg}`;
      hintEl.hidden = false;
    } else {
      hintEl.textContent = "";
      hintEl.hidden = true;
    }
  }

  function renderListings(category = "전체") {
    if (!listingsGrid) return;
    updateFilterHint(category);
    const items = listings.filter((item) => matchesFilter(item, category));

    if (items.length === 0) {
      listingsGrid.innerHTML = `
        <div class="empty-listings">
          <p>현재 홈페이지에 공개된 <strong>「${escapeHtml(category)}」</strong> 매물이 없습니다.<br />
          비공개·신규 매물 안내는 유선 또는 상담 문의를 이용해 주세요.</p>
          <div class="empty-listings-actions">
            <button type="button" class="btn btn-outline" id="resetFilterBtn">전체 매물 보기</button>
            <a href="#contact" class="btn btn-primary">상담 문의하기</a>
          </div>
        </div>
      `;
      document.getElementById("resetFilterBtn")?.addEventListener("click", () => {
        setActiveFilter("전체");
      });
      return;
    }

    listingsGrid.innerHTML = items
      .map((item) => {
        const labels = item.specLabels || ["면적", "용도", "도로", "방향"];
        const badgeHtml = item.isReal
          ? `<span class="badge badge-real">${escapeHtml(item.badgeLabel || "실매물")}</span>`
          : `<span class="badge badge-sample">샘플</span>`;
        const footerText = item.isReal ? "상세 정보 · 전단지 보기" : "상세 정보 보기";
        const noBadgeHtml = item.listingNo
          ? `<span class="badge badge-no">No. ${escapeHtml(item.listingNo)}</span>`
          : "";
        return `
      <article class="listing-card${item.isReal ? " listing-card-real" : ""}" tabindex="0" role="button" data-id="${escapeHtml(item.id)}" aria-label="${item.listingNo ? `[${escapeHtml(item.listingNo)}] ` : ""}${escapeHtml(item.title)} 상세 보기">
        <div class="listing-thumb">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <div class="listing-badges">
            ${noBadgeHtml}
            <span class="badge badge-primary">${escapeHtml(item.category)}</span>
            ${badgeHtml}
          </div>
        </div>
        <div class="listing-body">
          <div class="listing-location">${item.listingNo ? `<span class="listing-no-inline">${escapeHtml(item.listingNo)}</span> ` : ""}${escapeHtml(item.location)}</div>
          <h3 class="listing-title">${escapeHtml(item.title)}</h3>
          <div class="listing-price">${escapeHtml(item.price)}</div>
          <div class="listing-specs">
            <div>${escapeHtml(labels[0])}<strong>${escapeHtml(item.area)}</strong></div>
            <div>${escapeHtml(labels[1])}<strong>${escapeHtml(item.zoning)}</strong></div>
            <div>${escapeHtml(labels[2])}<strong>${escapeHtml(item.road)}</strong></div>
            <div>${escapeHtml(labels[3])}<strong>${escapeHtml(item.direction)}</strong></div>
          </div>
          <div class="listing-footer">
            <span>${footerText}</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </article>
    `;
      })
      .join("");

    listingsGrid.querySelectorAll(".listing-card").forEach((card) => {
      const open = () => openListingModal(card.getAttribute("data-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveFilter(btn.getAttribute("data-filter") || "전체");
    });
  });

  document.querySelectorAll("[data-filter-jump]").forEach((tagBtn) => {
    tagBtn.addEventListener("click", () => {
      const targetFilter = tagBtn.getAttribute("data-filter-jump") || "전체";
      setActiveFilter(targetFilter);
      const section = document.getElementById("listings");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // 5. Listing detail modal
  const modalBackdrop = document.getElementById("listingModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalInquireBtn = document.getElementById("modalInquireBtn");
  let activeListing = null;

  function openListingModal(id) {
    const item = listings.find((entry) => entry.id === id);
    if (!item || !modalBackdrop) return;
    activeListing = item;

    const modalImg = document.getElementById("modalImg");
    modalImg.src = item.image;
    modalImg.alt = item.title;
    document.getElementById("modalCategory").textContent = item.category;

    const statusBadge = document.getElementById("modalStatusBadge");
    if (statusBadge) {
      statusBadge.textContent = item.isReal ? item.badgeLabel || "실매물" : "샘플 매물";
      statusBadge.className = item.isReal ? "badge badge-real" : "badge badge-sample";
    }

    document.getElementById("modalTitle").textContent = item.listingNo
      ? `[${item.listingNo}] ${item.title}`
      : item.title;
    document.getElementById("modalPrice").textContent = item.price;

    const specsWrap = document.getElementById("modalSpecs");
    if (specsWrap) {
      const baseSpecs = [];
      if (item.listingNo) {
        baseSpecs.push(["매물번호", `No. ${item.listingNo} (전화 문의 시 말씀해 주세요)`]);
      }
      baseSpecs.push(
        ["소재지", item.location],
        ["매물 유형", item.typeLabel],
        ["면적", item.area],
        ["용도지역", item.zoning],
        ["도로 조건", item.road],
        [item.isReal ? "인근 IC" : "방향", item.direction]
      );
      const allSpecs = item.extraSpecs ? baseSpecs.concat(item.extraSpecs) : baseSpecs;
      if (item.ordinanceNote) {
        allSpecs.push(["조례 · 용도변경", item.ordinanceNote]);
      }
      specsWrap.innerHTML = allSpecs
        .map(
          ([k, v]) =>
            `<div${k === "층별 구성" ? ' class="modal-spec-wide"' : ""}><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`
        )
        .join("");
    }

    const thumbsWrap = document.getElementById("modalThumbs");
    if (thumbsWrap) {
      if (item.photos && item.photos.length > 1) {
        thumbsWrap.hidden = false;
        thumbsWrap.innerHTML = item.photos
          .map(
            (p, idx) => `
          <button type="button" class="modal-thumb-btn${idx === 0 ? " active" : ""}" data-src="${escapeHtml(p.src)}" data-label="${escapeHtml(p.label)}" aria-label="${escapeHtml(p.label)}">
            <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.label)}" />
            <span>${escapeHtml(p.label)}</span>
          </button>`
          )
          .join("");
        thumbsWrap.querySelectorAll(".modal-thumb-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            modalImg.src = btn.getAttribute("data-src");
            modalImg.alt = btn.getAttribute("data-label");
            thumbsWrap.querySelectorAll(".modal-thumb-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
          });
        });
      } else {
        thumbsWrap.hidden = true;
        thumbsWrap.innerHTML = "";
      }
    }

    const adLink = document.getElementById("modalAdLink");
    if (adLink) {
      if (item.adUrl) {
        adLink.hidden = false;
        adLink.setAttribute("href", item.adUrl);
      } else {
        adLink.hidden = true;
      }
    }

    document.getElementById("modalDesc").textContent = item.summary;

    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function closeListingModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  modalCloseBtn?.addEventListener("click", closeListingModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeListingModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop?.classList.contains("open")) {
      closeListingModal();
    }
  });

  modalInquireBtn?.addEventListener("click", () => {
    if (!activeListing) return;
    const typeField = document.getElementById("consultType");
    const targetField = document.getElementById("consultTarget");
    const msgField = document.getElementById("consultMessage");
    const labeledTitle = activeListing.listingNo
      ? `[${activeListing.listingNo}] ${activeListing.title}`
      : activeListing.title;
    if (typeField) typeField.value = "매물 문의";
    if (targetField) targetField.value = labeledTitle;
    if (msgField && !msgField.value.trim()) {
      msgField.value = `"${labeledTitle}" 매물의 상세 조건과 현장 답사 가능 일정을 문의드립니다.`;
    }
    closeListingModal();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("consultName")?.focus(), 450);
  });

  // 6. Consultation form handling (FormSubmit -> Gmail)
  const consultForm = document.getElementById("consultForm");
  if (consultForm) {
    consultForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("consultName").value.trim();
      const phone = document.getElementById("consultPhone").value.trim();
      const type = document.getElementById("consultType")?.value || "일반 상담";
      const target = document.getElementById("consultTarget")?.value.trim() || "-";
      const message = document.getElementById("consultMessage")?.value.trim() || "-";
      const agree = document.getElementById("consultAgree").checked;
      const honey = consultForm.querySelector('input[name="_honey"]')?.value || "";
      const submitBtn = document.getElementById("consultSubmitBtn");

      if (honey) return; // Spam bot ignored

      if (!name) {
        showToast("성함을 입력해 주세요.");
        document.getElementById("consultName").focus();
        return;
      }
      if (!phone) {
        showToast("연락처를 입력해 주세요.");
        document.getElementById("consultPhone").focus();
        return;
      }
      if (!agree) {
        showToast("개인정보 수집 및 이용 동의에 체크해 주세요.");
        document.getElementById("consultAgree").focus();
        return;
      }

      const formToken = config.formSubmitEndpoint || "365ec4e0bcdfb5b3b74e025f907abff7";
      const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(formToken)}`;
      const originalBtnText = submitBtn ? submitBtn.textContent : "상담 요청 보내기";
      const kstTime =
        new Intl.DateTimeFormat("ko-KR", {
          timeZone: "Asia/Seoul",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date()) + " (한국시간 KST)";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "전송 중...";
      }

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `[내토지 상담 문의] ${name}님 (${type}) - ${kstTime}`,
            _template: "table",
            _captcha: "false",
            "접수 시각 (한국시간)": kstTime,
            성함: name,
            연락처: phone,
            "상담 유형": type,
            "관심 지역·매물": target,
            "문의 내용": message,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === "false" || data.success === false) {
          throw new Error(data.message || "전송 실패");
        }

        consultForm.reset();
        showToast(
          `${name}님의 상담 문의가 성공적으로 접수되었습니다. 확인 후 빠르게 연락드리겠습니다.`
        );
      } catch (err) {
        showToast(
          "일시적으로 메일 전송에 실패했습니다. 010-4495-8008 / 031-355-1125로 바로 연락해 주세요."
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  // 7. Reveal animations on scroll (also reveals elements already passed on anchor jump)
  const revealItems = document.querySelectorAll(".reveal");
  function revealPassedElements() {
    revealItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("visible");
      }
    });
  }
  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
    revealPassedElements();
    window.addEventListener("scroll", revealPassedElements, { passive: true });
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  // 8. Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3800);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Initialize
  applySiteConfig();
  renderOfficeGallery();
  updateFilterCounts();
  renderListings("전체");
})();
