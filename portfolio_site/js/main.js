/*
 * Portfolio application logic.
 * Project content is loaded first from projects.js as window.PORTFOLIO_DATA.
 */
const PORTFOLIO_DATA = window.PORTFOLIO_DATA;

if (!PORTFOLIO_DATA || !Array.isArray(PORTFOLIO_DATA.categories)) {
  throw new Error("Portfolio data was not found. Check that js/projects.js loads before js/main.js.");
}

/* Application state and DOM references */
const state = {
  view: "home",
  activeCategoryId: null,
  viewerOpen: false,
  viewerProjectIndex: 0,
  viewerImageIndex: 0
};

const dom = {
  homeView: document.getElementById("homeView"),
  galleryView: document.getElementById("galleryView"),
  viewVeil: document.getElementById("viewVeil"),
  scrollProgress: document.getElementById("scrollProgress"),
  heroHeadline: document.getElementById("heroHeadline"),
  heroArchive: document.getElementById("heroArchive"),
  totalWorksCount: document.getElementById("totalWorksCount"),
  categoryList: document.getElementById("categoryList"),
  floatingPreview: document.getElementById("floatingPreview"),
  previewIndex: document.getElementById("previewIndex"),
  switcherTabs: document.getElementById("switcherTabs"),
  galleryIndexTag: document.getElementById("galleryIndexTag"),
  galleryTitle: document.getElementById("galleryTitle"),
  galleryStatement: document.getElementById("galleryStatement"),
  editorialGrid: document.getElementById("editorialGrid"),
  galleryPortfolioCta: document.getElementById("galleryPortfolioCta"),
  architecturePortfolioLink: document.getElementById("architecturePortfolioLink"),
  graphicDesignPortfolioLink: document.getElementById("graphicDesignPortfolioLink"),
  backToHomeBtn: document.getElementById("backToHomeBtn"),
  brandHomeLink: document.getElementById("brandHomeLink"),
  emailCopyBtn: document.getElementById("emailCopyBtn"),
  copyFeedback: document.getElementById("copyFeedback"),
  viewer: document.getElementById("projectViewer"),
  viewerImg: document.getElementById("viewerImg"),
  viewerStage: document.getElementById("viewerStage"),
  viewerImagePrev: document.getElementById("viewerImagePrev"),
  viewerImageNext: document.getElementById("viewerImageNext"),
  viewerCounter: document.getElementById("viewerCounter"),
  viewerPlateBar: document.getElementById("viewerPlateBar"),
  viewerImageCaption: document.getElementById("viewerImageCaption"),
  viewerPlateControls: document.getElementById("viewerPlateControls"),
  viewerTag: document.getElementById("viewerTag"),
  viewerTitle: document.getElementById("viewerTitle"),
  viewerDesc: document.getElementById("viewerDesc"),
  viewerSpecDiscipline: document.getElementById("viewerSpecDiscipline"),
  viewerSpecMedium: document.getElementById("viewerSpecMedium"),
  viewerSpecYear: document.getElementById("viewerSpecYear"),
  viewerSpecContext: document.getElementById("viewerSpecContext"),
  viewerClose: document.getElementById("viewerClose"),
  viewerPrev: document.getElementById("viewerPrev"),
  viewerNext: document.getElementById("viewerNext"),
  cursor: document.getElementById("customCursor"),
  cursorLabel: document.getElementById("cursorLabel")
};

/* Image fallback and project-image normalization */
function handleImgError(imgEl, label) {
  if (imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = "true";
  const encoded = encodeURIComponent(label || "Portfolio Work");
  imgEl.src = `https://placehold.co/1200x1000/1B1A18/A39B90?text=${encoded}`;
}

function getProjectImages(work) {
  if (Array.isArray(work.images) && work.images.length > 0) return work.images;
  return [{ src: work.thumbnail || work.image || "", caption: "" }];
}

/* Render homepage category rows */
function renderCategoryIndex() {
  dom.categoryList.innerHTML = "";

  const totalWorks = PORTFOLIO_DATA.categories.reduce((sum, category) => sum + category.works.length, 0);
  if (dom.totalWorksCount) dom.totalWorksCount.textContent = `${totalWorks} Projects`;

  dom.floatingPreview.querySelectorAll(".floating-preview-img").forEach((el) => el.remove());

  PORTFOLIO_DATA.categories.forEach((cat) => {
    const previewImg = document.createElement("img");
    previewImg.className = "floating-preview-img";
    previewImg.src = cat.coverImage;
    previewImg.alt = `${cat.title} preview`;
    previewImg.dataset.catId = cat.id;
    previewImg.onerror = () => handleImgError(previewImg, cat.title);
    dom.floatingPreview.prepend(previewImg);

    const row = document.createElement("button");
    row.type = "button";
    row.className = "category-row reveal";
    row.setAttribute("role", "listitem");
    row.dataset.catId = cat.id;
    row.dataset.cursor = "EXPLORE";

    const countFormatted = String(cat.works.length).padStart(2, "0");
    row.innerHTML = `
      <div class="category-row-inner">
        <span class="cat-index">${cat.number}</span>
        <div class="cat-title-wrap">
          <span class="cat-title">${cat.title}</span>
          <span class="cat-tagline">${cat.tagline}</span>
        </div>
        <div class="cat-meta-right">
          <span class="cat-count">[${countFormatted}]</span>
          <span class="cat-arrow" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 12L12 2M12 2H4.5M12 2V9.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </div>
      </div>
      <span class="cat-mobile-desc">${cat.tagline}</span>
    `;

    row.addEventListener("click", () => navigateToCategory(cat.id));
    row.addEventListener("mouseenter", () => showFloatingPreview(cat));
    row.addEventListener("mouseleave", hideFloatingPreview);
    dom.categoryList.appendChild(row);
  });
}

/* Render asymmetric category gallery */
function renderCategoryGallery(categoryId) {
  const cat = PORTFOLIO_DATA.categories.find((category) => category.id === categoryId) || PORTFOLIO_DATA.categories[0];
  state.activeCategoryId = cat.id;

  dom.galleryIndexTag.textContent = `${cat.number} / ${cat.title.toUpperCase()} (${String(cat.works.length).padStart(2, "0")} WORKS)`;
  dom.galleryTitle.textContent = cat.title;
  dom.galleryStatement.textContent = cat.statement;
  const isArchitecture = cat.id === "architecture";
  const isGraphicDesign = cat.id === "graphic-design";
  dom.architecturePortfolioLink.hidden = !isArchitecture;
  dom.graphicDesignPortfolioLink.hidden = !isGraphicDesign;
  dom.galleryPortfolioCta.hidden = !isArchitecture && !isGraphicDesign;

  dom.switcherTabs.innerHTML = "";
  PORTFOLIO_DATA.categories.forEach((item) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = `switcher-tab ${item.id === cat.id ? "is-active" : ""}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", item.id === cat.id ? "true" : "false");
    tab.dataset.cursorLink = "";
    tab.textContent = `${item.number} ${item.title}`;
    tab.addEventListener("click", () => {
      if (item.id !== state.activeCategoryId) navigateToCategory(item.id);
    });
    dom.switcherTabs.appendChild(tab);
  });

  dom.editorialGrid.innerHTML = "";
  cat.works.forEach((work, idx) => {
    const images = getProjectImages(work);
    const thumbSrc = work.thumbnail || images[0].src;
    const numLabel = String(idx + 1).padStart(2, "0");
    const card = document.createElement("article");
    card.className = "work-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open ${work.title}`);
    card.dataset.cursor = "VIEW";

    const plateBadgeMarkup = images.length > 1
      ? `<span class="work-plate-badge">${String(images.length).padStart(2, "0")} PLATES</span>`
      : "";

    card.innerHTML = `
      <div class="work-media-frame ${work.ratio || "ratio-4-5"}">
        <img src="${thumbSrc}" alt="${work.title} — ${work.medium}" loading="lazy" />
        ${plateBadgeMarkup}
      </div>
      <div class="work-caption-bar">
        <div class="work-caption-left">
          <span class="work-caption-num">${numLabel}</span>
          <h3 class="work-caption-title">${work.title}</h3>
        </div>
        <span class="work-caption-meta">${work.year} &middot; ${work.medium}</span>
      </div>
    `;

    const imgEl = card.querySelector("img");
    imgEl.onerror = () => handleImgError(imgEl, work.title);
    card.addEventListener("click", () => openProjectViewer(idx));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProjectViewer(idx);
      }
    });
    dom.editorialGrid.appendChild(card);
  });

  observeReveals();
}

/* SPA view transitions and navigation */
function switchView(targetView, categoryId = null, pushHash = true) {
  hideFloatingPreview();
  dom.viewVeil.classList.add("is-active");

  window.setTimeout(() => {
    if (targetView === "gallery" && categoryId) {
      state.view = "gallery";
      renderCategoryGallery(categoryId);
      dom.homeView.classList.remove("is-active", "is-entered");
      dom.galleryView.classList.add("is-active");
      if (pushHash) history.pushState({ view: "gallery", categoryId }, "", `#category/${categoryId}`);
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() => dom.galleryView.classList.add("is-entered"));
    } else {
      state.view = "home";
      state.activeCategoryId = null;
      dom.galleryView.classList.remove("is-active", "is-entered");
      dom.homeView.classList.add("is-active");
      if (pushHash) history.pushState({ view: "home" }, "", "#home");
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() => dom.homeView.classList.add("is-entered"));
    }

    dom.viewVeil.classList.remove("is-active");
    updateScrollProgress();
    bindCursorTargets();
  }, 220);
}

function navigateToCategory(categoryId) {
  switchView("gallery", categoryId, true);
}

function navigateToHome(anchorId = null) {
  if (state.view === "home") {
    if (anchorId) {
      const target = document.getElementById(anchorId);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  switchView("home", null, true);
  if (anchorId) {
    window.setTimeout(() => {
      const target = document.getElementById(anchorId);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }, 320);
  }
}

/* Expanded project viewer */
function getActiveCategory() {
  return PORTFOLIO_DATA.categories.find((category) => category.id === state.activeCategoryId) || PORTFOLIO_DATA.categories[0];
}

let viewerImageTransitionToken = 0;
let viewerImageTransitioning = false;
let viewerPendingTransition = null;
const viewerTransitionImg = document.createElement("img");
viewerTransitionImg.className = "viewer-transition-img";
viewerTransitionImg.alt = "";
viewerTransitionImg.setAttribute("aria-hidden", "true");
viewerTransitionImg.hidden = true;
dom.viewerStage.appendChild(viewerTransitionImg);

function cancelViewerImageTransition() {
  viewerImageTransitionToken += 1;
  viewerPendingTransition = null;
  viewerImageTransitioning = false;
  dom.viewerImg.classList.add("is-transition-snap");
  dom.viewerImg.classList.remove("is-fading-out");
  dom.viewerImg.removeAttribute("aria-hidden");
  viewerTransitionImg.className = "viewer-transition-img";
  viewerTransitionImg.alt = "";
  viewerTransitionImg.setAttribute("aria-hidden", "true");
  viewerTransitionImg.hidden = true;
  viewerTransitionImg.onerror = null;
  viewerTransitionImg.removeAttribute("src");
  requestAnimationFrame(() => dom.viewerImg.classList.remove("is-transition-snap"));
}

function finishViewerImageTransition() {
  const pending = viewerPendingTransition;
  if (!pending || pending.token !== viewerImageTransitionToken) return;

  viewerPendingTransition = null;
  viewerImageTransitioning = false;
  dom.viewerImg.classList.add("is-transition-snap");
  pending.commit();
  dom.viewerImg.classList.remove("is-fading-out");
  dom.viewerImg.removeAttribute("aria-hidden");
  viewerTransitionImg.className = "viewer-transition-img";
  viewerTransitionImg.alt = "";
  viewerTransitionImg.setAttribute("aria-hidden", "true");
  viewerTransitionImg.hidden = true;
  viewerTransitionImg.onerror = null;
  viewerTransitionImg.removeAttribute("src");
  requestAnimationFrame(() => {
    if (!viewerImageTransitioning) dom.viewerImg.classList.remove("is-transition-snap");
  });
}

viewerTransitionImg.addEventListener("transitionend", (event) => {
  if (event.target === viewerTransitionImg && event.propertyName === "opacity") finishViewerImageTransition();
});
viewerTransitionImg.addEventListener("transitioncancel", (event) => {
  if (event.target === viewerTransitionImg && event.propertyName === "opacity") finishViewerImageTransition();
});

function preloadViewerImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    let settled = false;
    const finish = (loadedImage) => {
      if (settled) return;
      settled = true;
      resolve(loadedImage);
    };
    const decodeAndFinish = () => {
      if (typeof image.decode === "function") {
        image.decode().then(() => finish(image), () => finish(image));
      } else {
        finish(image);
      }
    };
    image.onload = decodeAndFinish;
    image.onerror = () => finish(null);
    image.src = src;
    if (image.complete) image.naturalWidth ? decodeAndFinish() : finish(null);
  });
}

function renderViewerImage(direction = 0, targetIndex = state.viewerImageIndex) {
  const cat = getActiveCategory();
  const work = cat.works[state.viewerProjectIndex];
  if (!work) return;

  const images = getProjectImages(work);
  const currentImg = images[targetIndex] || images[0];
  dom.viewerStage.classList.toggle("has-multiple-images", images.length > 1);

  const syncPlateState = () => {
    state.viewerImageIndex = targetIndex;
    dom.viewerImageCaption.textContent = currentImg.caption || "";
    dom.viewerPlateControls.querySelectorAll(".plate-btn").forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === targetIndex);
      if (idx === targetIndex) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    });
  };

  const applyImage = () => {
    dom.viewerImg.dataset.fallbackApplied = "";
    dom.viewerImg.src = currentImg.src;
    dom.viewerImg.alt = `${work.title} — ${currentImg.caption || work.medium}`;
    dom.viewerImg.onerror = () => handleImgError(dom.viewerImg, work.title);
    syncPlateState();
  };

  if (!direction || !state.viewerOpen || images.length < 2 || reduceMotion) {
    cancelViewerImageTransition();
    applyImage();
  } else {
    if (viewerImageTransitioning) return;
    viewerImageTransitioning = true;
    const transitionToken = ++viewerImageTransitionToken;
    const projectIndex = state.viewerProjectIndex;

    preloadViewerImage(currentImg.src).then((preloadedImage) => {
      if (transitionToken !== viewerImageTransitionToken || !state.viewerOpen || projectIndex !== state.viewerProjectIndex) return;
      if (!preloadedImage) {
        viewerImageTransitioning = false;
        applyImage();
        return;
      }

      viewerPendingTransition = { token: transitionToken, commit: applyImage };
      viewerTransitionImg.dataset.fallbackApplied = "";
      viewerTransitionImg.src = preloadedImage.currentSrc || preloadedImage.src;
      viewerTransitionImg.alt = `${work.title} \u2014 ${currentImg.caption || work.medium}`;
      viewerTransitionImg.onerror = () => {
        if (transitionToken !== viewerImageTransitionToken) return;
        cancelViewerImageTransition();
        applyImage();
      };
      viewerTransitionImg.hidden = false;
      viewerTransitionImg.setAttribute("aria-hidden", "false");
      dom.viewerImg.classList.add("is-fading-out");
      dom.viewerImg.setAttribute("aria-hidden", "true");
      syncPlateState();

      void viewerTransitionImg.offsetWidth;
      requestAnimationFrame(() => {
        if (viewerPendingTransition?.token === transitionToken) viewerTransitionImg.classList.add("is-visible");
      });
    });
  }

  dom.viewerPlateControls.innerHTML = "";
  if (images.length > 1) {
    images.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `plate-btn ${idx === state.viewerImageIndex ? "is-active" : ""}`;
      btn.textContent = String(idx + 1).padStart(2, "0");
      btn.setAttribute("aria-label", `View plate ${idx + 1} of ${images.length}`);
      if (idx === state.viewerImageIndex) btn.setAttribute("aria-current", "true");
      btn.dataset.cursorLink = "";
      btn.addEventListener("click", () => {
        if (!viewerImageTransitioning && idx !== state.viewerImageIndex) {
          const direction = idx > state.viewerImageIndex ? 1 : -1;
          renderViewerImage(direction, idx);
        }
      });
      dom.viewerPlateControls.appendChild(btn);
    });
    dom.viewerPlateBar.style.display = "flex";
  } else {
    dom.viewerPlateBar.style.display = currentImg.caption ? "flex" : "none";
  }

  bindCursorTargets();
}

function updateViewerContent() {
  const cat = getActiveCategory();
  const work = cat.works[state.viewerProjectIndex];
  if (!work) return;

  const num = String(state.viewerProjectIndex + 1).padStart(2, "0");
  const total = String(cat.works.length).padStart(2, "0");
  dom.viewerCounter.innerHTML = `
    <span class="counter-num">${num} / ${total}</span>
    <span class="counter-sep">&mdash;</span>
    <span class="counter-cat">${cat.title.toUpperCase()}</span>
  `;
  dom.viewerTag.textContent = `${work.year} / ${work.medium}`;
  dom.viewerTitle.textContent = work.title;
  dom.viewerDesc.textContent = work.shortDescription;
  dom.viewerSpecDiscipline.textContent = work.discipline || cat.title;
  dom.viewerSpecMedium.textContent = work.medium;
  dom.viewerSpecYear.textContent = work.year;
  dom.viewerSpecContext.textContent = work.context || "Selected Work";
  renderViewerImage();
}

function openProjectViewer(projectIndex) {
  state.viewerProjectIndex = projectIndex;
  state.viewerImageIndex = 0;
  state.viewerOpen = true;
  updateViewerContent();
  dom.viewer.classList.add("is-open");
  dom.viewer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectViewer() {
  state.viewerOpen = false;
  cancelViewerImageTransition();
  dom.viewer.classList.remove("is-open");
  dom.viewer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function stepViewerProject(delta) {
  const cat = getActiveCategory();
  const len = cat.works.length;
  state.viewerProjectIndex = (state.viewerProjectIndex + delta + len) % len;
  state.viewerImageIndex = 0;
  updateViewerContent();
}

function stepViewerImage(delta) {
  if (viewerImageTransitioning) return;
  const work = getActiveCategory().works[state.viewerProjectIndex];
  const images = getProjectImages(work);
  if (images.length < 2) return;
  const targetIndex = (state.viewerImageIndex + delta + images.length) % images.length;
  renderViewerImage(delta, targetIndex);
}

/* Custom cursor and floating category preview */
const pointer = {
  x: -200,
  y: -200,
  curX: -200,
  curY: -200,
  prevX: -200,
  previewX: 0,
  previewY: 0,
  previewVisible: false,
  archiveTargetX: 0,
  archiveTargetY: 0,
  archiveX: 0,
  archiveY: 0
};

const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function computePreviewTarget(x, y) {
  const previewW = dom.floatingPreview.offsetWidth || 290;
  const previewH = dom.floatingPreview.offsetHeight || 360;
  const gap = 50;
  const edgeMargin = 16;
  const topMargin = 80;

  let targetX = x + gap;
  if (targetX + previewW > window.innerWidth - edgeMargin) targetX = x - gap - previewW;
  const maxX = Math.max(edgeMargin, window.innerWidth - previewW - edgeMargin);
  targetX = Math.min(Math.max(targetX, edgeMargin), maxX);

  const maxY = Math.max(topMargin, window.innerHeight - previewH - edgeMargin);
  const targetY = Math.min(Math.max(y - previewH * 0.5, topMargin), maxY);
  return { x: targetX, y: targetY };
}

function showFloatingPreview(cat) {
  if (!isFinePointer || window.innerWidth < 960) return;
  if (!pointer.previewVisible && pointer.x > -100 && pointer.y > -100) {
    const target = computePreviewTarget(pointer.x, pointer.y);
    pointer.previewX = target.x;
    pointer.previewY = target.y;
  }

  pointer.previewVisible = true;
  dom.floatingPreview.classList.add("is-visible");
  dom.previewIndex.textContent = `${cat.number} / ${cat.title}`;
  dom.floatingPreview.querySelectorAll(".floating-preview-img").forEach((img) => {
    img.classList.toggle("is-active", img.dataset.catId === cat.id);
  });
}

function hideFloatingPreview() {
  pointer.previewVisible = false;
  dom.floatingPreview.classList.remove("is-visible");
}

function initDesktopPointerEngine() {
  if (!isFinePointer) return;
  document.body.classList.add("has-custom-cursor");
  const archiveLayers = dom.heroArchive.querySelectorAll(".hero-archive-layer");

  window.addEventListener("mousemove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    dom.cursor.classList.add("is-visible");

    if (!reduceMotion && window.innerWidth >= 720 && dom.heroArchive) {
      const bounds = dom.heroArchive.getBoundingClientRect();
      const insideArchive = event.clientX >= bounds.left && event.clientX <= bounds.right &&
        event.clientY >= bounds.top && event.clientY <= bounds.bottom;
      pointer.archiveTargetX = insideArchive ? ((event.clientX - bounds.left) / bounds.width - 0.5) : 0;
      pointer.archiveTargetY = insideArchive ? ((event.clientY - bounds.top) / bounds.height - 0.5) : 0;
    }
  });

  document.addEventListener("mouseleave", () => {
    dom.cursor.classList.remove("is-visible");
    hideFloatingPreview();
    pointer.archiveTargetX = 0;
    pointer.archiveTargetY = 0;
  });

  function tick() {
    pointer.curX += (pointer.x - pointer.curX) * 0.2;
    pointer.curY += (pointer.y - pointer.curY) * 0.2;
    dom.cursor.style.transform = `translate3d(${pointer.curX}px, ${pointer.curY}px, 0)`;

    const target = computePreviewTarget(pointer.x, pointer.y);
    pointer.previewX += (target.x - pointer.previewX) * 0.09;
    pointer.previewY += (target.y - pointer.previewY) * 0.09;

    // More expressive tilt based on cursor movement
    const velocityX = pointer.x - pointer.prevX;
    const velocityY = pointer.y - pointer.prevY;
    const tilt = Math.max(-7, Math.min(7, velocityX * 0.3));
    const scale = pointer.previewVisible ? 1 : 0.94;
    dom.floatingPreview.style.transform =
      `translate3d(${pointer.previewX}px, ${pointer.previewY}px, 0) rotate(${tilt.toFixed(2)}deg)scale(${scale})`;

    pointer.archiveX += (pointer.archiveTargetX - pointer.archiveX) * 0.055;
    pointer.archiveY += (pointer.archiveTargetY - pointer.archiveY) * 0.055;
    archiveLayers.forEach((layer) => {
      const depth = Number(layer.dataset.depth) || 0.5;
      layer.style.setProperty("--parallax-x", `${(pointer.archiveX * depth * 15).toFixed(2)}px`);
      layer.style.setProperty("--parallax-y", `${(pointer.archiveY * depth * 12).toFixed(2)}px`);
    });

    pointer.prevX = pointer.x;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function bindCursorTargets() {
  if (!isFinePointer) return;

  document.querySelectorAll("[data-cursor]").forEach((el) => {
    if (el.dataset.cursorBound) return;
    el.dataset.cursorBound = "1";
    el.addEventListener("mouseenter", () => {
      dom.cursorLabel.textContent = el.dataset.cursor;
      dom.cursor.classList.remove("is-link");
      dom.cursor.classList.add("is-expanded");
    });
    el.addEventListener("mouseleave", () => dom.cursor.classList.remove("is-expanded"));
  });

  document.querySelectorAll("[data-cursor-link]").forEach((el) => {
    if (el.dataset.cursorBound) return;
    el.dataset.cursorBound = "1";
    el.addEventListener("mouseenter", () => {
      dom.cursor.classList.remove("is-expanded");
      dom.cursor.classList.add("is-link");
    });
    el.addEventListener("mouseleave", () => dom.cursor.classList.remove("is-link"));
  });
}

/* Scroll progress and reveal observer */
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  dom.scrollProgress.style.transform = `scaleX(${ratio})`;
}

let revealObserver;
function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  const targets = document.querySelectorAll(".reveal, .work-card");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -36px 0px" });

  targets.forEach((el) => revealObserver.observe(el));
}

/* Clipboard copy */
function copyEmailToClipboard() {
  const email = dom.emailCopyBtn.dataset.email || "hello@yourdomain.com";
  try {
    const temp = document.createElement("textarea");
    temp.value = email;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    dom.copyFeedback.textContent = "Address copied to clipboard";
    window.setTimeout(() => { dom.copyFeedback.textContent = ""; }, 2500);
  } catch (err) {
    dom.copyFeedback.textContent = email;
  }
}

/* Global event listeners and app initialization */
function bindGlobalEvents() {
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress, { passive: true });

  dom.brandHomeLink.addEventListener("click", (event) => {
    event.preventDefault();
    navigateToHome();
  });

  dom.heroArchive.querySelectorAll("[data-home-category-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const categoryId = link.dataset.homeCategoryLink;
      if (!PORTFOLIO_DATA.categories.some((category) => category.id === categoryId)) return;
      event.preventDefault();
      navigateToCategory(categoryId);
    });
  });

  document.querySelectorAll("[data-nav-anchor]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const anchor = link.dataset.navAnchor;
      if (anchor === "contact") {
        const contactEl = document.getElementById("contact");
        if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
      } else {
        navigateToHome(anchor);
      }
    });
  });

  dom.backToHomeBtn.addEventListener("click", () => navigateToHome("disciplines"));
  dom.emailCopyBtn.addEventListener("click", copyEmailToClipboard);
  dom.viewerClose.addEventListener("click", closeProjectViewer);
  dom.viewerPrev.addEventListener("click", () => stepViewerProject(-1));
  dom.viewerNext.addEventListener("click", () => stepViewerProject(1));
  dom.viewerImagePrev.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    stepViewerImage(-1);
  });
  dom.viewerImageNext.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    stepViewerImage(1);
  });

  dom.viewerImg.addEventListener("click", () => {
    stepViewerImage(1);
  });

  window.addEventListener("keydown", (event) => {
    if (!state.viewerOpen) return;
    if (event.key === "Escape") closeProjectViewer();
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    const target = event.target instanceof Element ? event.target : null;
    if (target?.isContentEditable || target?.closest("input, textarea, select, [contenteditable='true']")) return;
    const focusedControl = target?.closest("button, a, [role='button']");
    if (focusedControl && !focusedControl.matches(".viewer-image-nav, .plate-btn")) return;

    event.preventDefault();
    stepViewerImage(event.key === "ArrowLeft" ? -1 : 1);
  });

  let touchStartX = 0;
  let touchStartedOnImageArrow = false;
  dom.viewerStage.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartedOnImageArrow = Boolean(event.target.closest?.(".viewer-image-nav"));
  }, { passive: true });
  dom.viewerStage.addEventListener("touchend", (event) => {
    const diff = event.changedTouches[0].clientX - touchStartX;
    if (!touchStartedOnImageArrow && Math.abs(diff) > 48) {
      event.preventDefault();
      stepViewerImage(diff > 0 ? -1 : 1);
    }
  }, { passive: false });

  window.addEventListener("popstate", () => {
    const hash = window.location.hash;
    if (hash.startsWith("#category/")) {
      const catId = hash.replace("#category/", "");
      switchView("gallery", catId, false);
    } else {
      switchView("home", null, false);
    }
  });
}

function init() {
  renderCategoryIndex();
  bindGlobalEvents();
  initDesktopPointerEngine();
  bindCursorTargets();
  observeReveals();
  updateScrollProgress();

  requestAnimationFrame(() => dom.heroHeadline.classList.add("is-revealed"));

  if (window.location.hash.startsWith("#category/")) {
    const catId = window.location.hash.replace("#category/", "");
    if (PORTFOLIO_DATA.categories.some((category) => category.id === catId)) {
      switchView("gallery", catId, false);
    }
  }
}

document.addEventListener("DOMContentLoaded", init);
