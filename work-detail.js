const workCategories = [
  {
    id: "campaign",
    label: "01",
    title: "大促活动 KV",
    nav: "Campaign KV",
    description:
      "AnkerMake Day、节日大促、官网活动页与多端传播视觉。重点展示场景合成、产品氛围、促销信息层级与页面转化设计。",
    items: [
      ...[4, 5, 6, 7, 8, 9, 10, 11, 12].map((page) => ({ type: "image", page })),
      ...["20251044.jpg", "20251045.jpg", "20251046.jpg", "20251042.jpg"].map((file) => ({
        type: "image",
        src: `./assets/campaign-kv/${file}`,
      })),
    ],
  },
  {
    id: "brand-vi",
    label: "02",
    title: "品牌 VI 与概念视觉",
    nav: "Brand VI",
    description:
      "品牌概念、产品 KV、视觉调性探索与高识别度图形语言，用于新品传播、品牌形象与创意提案。",
    items: [
      "18.png",
      "19.png",
      "20.png",
      "21.png",
      "22.png",
      "23.png",
      "24.png",
      "25.png",
      "26.png",
      "27.png",
      "28.png",
      "29.png",
      "40.jpg",
      "41.jpg",
      "42.jpg",
      "43.jpg",
      "44.jpg",
    ].map((file) => ({ type: "image", src: `./assets/brand-vi/${file}` })),
  },
  {
    id: "aigc",
    label: "03",
    title: "AIGC 场景图、社媒广告、线下物料",
    nav: "AIGC Ads",
    description:
      "结合 Midjourney、素材合成、局部重绘与后期修图，生成适合产品卖点表达的场景图、广告图和线下展示素材。",
    items: [
      ...[15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26].map((page) => ({ type: "image", page })),
      ...["20251038.jpg", "20251039.jpg"].map((file) => ({
        type: "image",
        src: `./assets/aigc/${file}`,
      })),
    ],
  },
  {
    id: "culture",
    label: "04",
    title: "品牌周边、动效、视频",
    nav: "Culture",
    description:
      "围绕品牌文化、活动传播与周边应用展开，包括社媒物料、文化衫、徽章、舞台视觉、品牌活动延展与视频动效。",
    items: [
      ...[27, 28, 29, 30, 31, 32, 33, 34].map((page) => ({ type: "image", page })),
      {
        type: "video",
        src: "./assets/videos/laz-time-machine-demo.mp4",
        poster: 33,
        title: "Lazada 时光机视频 Demo",
      },
      {
        type: "video",
        src: "./assets/videos/sellercenter-brand-intro.mp4",
        poster: 34,
        title: "Seller Center 品牌介绍视频",
      },
    ],
  },
  {
    id: "illustration",
    label: "05",
    title: "插画设计、活动海报",
    nav: "Illustration",
    description:
      "插画化图形、活动视觉、角色与纪念物料，强化品牌记忆点和活动情绪表达。",
    images: [35, 36, 37, 38, 39],
  },
  {
    id: "finance-ui",
    label: "06",
    title: "手绘、金融类营销活动",
    nav: "Finance UI",
    description:
      "早期网页、APP UI、金融营销活动与插画页面设计，展示从信息结构到视觉落地的综合能力。",
    images: [40, 41, 42],
  },
  {
    id: "portfolio",
    label: "00",
    title: "作品集封面与简历",
    nav: "Portfolio",
    description:
      "个人作品集封面、简历页与目录系统，以西部通缉令为视觉母题，建立整本作品集的叙事入口。",
    images: [1, 2, 3],
  },
];

const body = document.body;
const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");
const menuButton = document.querySelector(".menu-button");
const menuPanel = document.querySelector(".menu-panel");
const revealItems = document.querySelectorAll("[data-reveal]");
const categoryNav = document.querySelector("#category-nav");
const mobileCategoryNav = document.querySelector("#mobile-category-nav");
const categoryGrid = document.querySelector("#category-grid");
const track = document.querySelector("#carousel-track");
const thumbStrip = document.querySelector("#thumb-strip");
const title = document.querySelector("#detail-title");
const description = document.querySelector("#detail-description");
const kicker = document.querySelector("#detail-kicker");
const currentIndex = document.querySelector("#current-index");
const totalCount = document.querySelector("#total-count");
const prevButton = document.querySelector(".carousel-button.prev");
const nextButton = document.querySelector(".carousel-button.next");
const finePointer = window.matchMedia("(pointer: fine)").matches;

let pointerX = window.innerWidth / 2;
let pointerY = window.innerHeight / 2;
let cursorX = pointerX;
let cursorY = pointerY;
let cursorFrame = 0;
let activeIndex = 0;
let activeCategory = getActiveCategory();

function pagePath(pageNumber) {
  return `./assets/pdf-pages/page-${String(pageNumber).padStart(2, "0")}.jpg`;
}

function getItems(category) {
  return category.items || category.images.map((page) => ({ type: "image", page }));
}

function itemTitle(item) {
  return item.title || activeCategory.title;
}

function imageSource(item) {
  return item.src || pagePath(item.page);
}

function formatNumber(number) {
  return String(number).padStart(2, "0");
}

function getActiveCategory() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("category") || "campaign";
  return workCategories.find((category) => category.id === requested) || workCategories[0];
}

function mediaMarkup(item, index, context = "slide") {
  if (item.type === "video") {
    const poster = item.poster ? ` poster="${pagePath(item.poster)}"` : "";
    return `<video data-src="${item.src}"${poster} controls playsinline preload="none"></video>`;
  }

  return `<img src="${imageSource(item)}" alt="${activeCategory.title}作品图 ${index + 1}" loading="${index === 0 ? "eager" : "lazy"}" decoding="async" />`;
}

function updateCursor() {
  cursorFrame = 0;
  cursorX += (pointerX - cursorX) * 0.16;
  cursorY += (pointerY - cursorY) * 0.16;

  if (cursor && cursorDot) {
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
    cursorDot.style.transform = `translate(${pointerX}px, ${pointerY}px) translate(-50%, -50%)`;
  }

  if (Math.abs(pointerX - cursorX) > 0.1 || Math.abs(pointerY - cursorY) > 0.1) {
    cursorFrame = requestAnimationFrame(updateCursor);
  }
}

function requestCursorUpdate() {
  if (!finePointer || cursorFrame) return;
  cursorFrame = requestAnimationFrame(updateCursor);
}

function setMenu(open) {
  body.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuPanel.setAttribute("aria-hidden", String(!open));
}

function buildCategoryLinks() {
  const links = workCategories
    .filter((category) => category.id !== "portfolio")
    .map(
      (category) =>
        `<a class="${category.id === activeCategory.id ? "is-active" : ""}" href="./work-detail.html?category=${category.id}">${category.nav}</a>`,
    )
    .join("");

  categoryNav.innerHTML = links;
  mobileCategoryNav.innerHTML = links;

  categoryGrid.innerHTML = workCategories
    .filter((category) => category.id !== "portfolio")
    .map((category) => {
      const items = getItems(category);
      return `
        <a class="detail-category-card ${category.id === activeCategory.id ? "is-active" : ""}" href="./work-detail.html?category=${category.id}">
          <span>${category.label}</span>
          <strong>${category.title}</strong>
          <small>${items.length} 个作品内容</small>
        </a>
      `;
    })
    .join("");
}

function renderCategory() {
  const items = getItems(activeCategory);
  document.title = `${activeCategory.title} | Daniel.Su`;
  kicker.textContent = `Selected Works · ${activeCategory.label}`;
  title.textContent = activeCategory.title;
  description.textContent = activeCategory.description;
  totalCount.textContent = formatNumber(items.length);

  track.innerHTML = items
    .map(
      (item, index) => `
        <figure class="carousel-slide ${item.type === "video" ? "is-video" : ""}" aria-label="${activeCategory.title} 第 ${index + 1} 个作品内容">
          <div class="media-frame">
            ${mediaMarkup(item, index)}
          </div>
          <figcaption>
            <span>${item.type === "video" ? "Video" : item.page ? `Page ${formatNumber(item.page)}` : `Brand VI ${formatNumber(index + 1)}`}</span>
            <strong>${itemTitle(item)}</strong>
          </figcaption>
        </figure>
      `,
    )
    .join("");

  thumbStrip.innerHTML = items
    .map(
      (item, index) => `
        <button class="thumb-button ${item.type === "video" ? "is-video" : ""}" type="button" aria-label="查看第 ${index + 1} 个作品内容" data-index="${index}">
          <span class="thumb-media">
            ${item.type === "video" ? `<img src="${pagePath(item.poster)}" alt="" loading="lazy" />` : mediaMarkup(item, index, "thumb")}
          </span>
          <span>${formatNumber(index + 1)}</span>
        </button>
      `,
    )
    .join("");

  thumbStrip.querySelectorAll(".thumb-button").forEach((button) => {
    button.addEventListener("click", () => goToSlide(Number(button.dataset.index)));
  });

  goToSlide(0);
}

function pauseInactiveVideos() {
  document.querySelectorAll(".carousel-slide").forEach((slide, index) => {
    if (index !== activeIndex) slide.querySelector("video")?.pause();
  });
}

function goToSlide(index) {
  const total = getItems(activeCategory).length;
  activeIndex = (index + total) % total;
  track.style.transform = `translateX(-${activeIndex * 100}%)`;
  currentIndex.textContent = formatNumber(activeIndex + 1);
  pauseInactiveVideos();
  const activeVideo = track.children[activeIndex]?.querySelector("video");
  if (activeVideo?.dataset.src && !activeVideo.src) {
    activeVideo.src = activeVideo.dataset.src;
    activeVideo.load();
  }

  document.querySelectorAll(".thumb-button").forEach((button, buttonIndex) => {
    button.classList.toggle("is-active", buttonIndex === activeIndex);
  });
}

function addInteractions() {
  prevButton.addEventListener("click", () => goToSlide(activeIndex - 1));
  nextButton.addEventListener("click", () => goToSlide(activeIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") goToSlide(activeIndex - 1);
    if (event.key === "ArrowRight") goToSlide(activeIndex + 1);
    if (event.key === "Escape") setMenu(false);
  });

  menuButton.addEventListener("click", () => {
    setMenu(!body.classList.contains("menu-open"));
  });

  mobileCategoryNav.addEventListener("click", () => setMenu(false));

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    requestCursorUpdate();
  });

  document.querySelectorAll("a, button").forEach((item) => {
    item.addEventListener("mouseenter", () => cursor?.classList.add("is-active"));
    item.addEventListener("mouseleave", () => cursor?.classList.remove("is-active"));
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 },
);

revealItems.forEach((item) => observer.observe(item));

buildCategoryLinks();
renderCategory();
addInteractions();
requestCursorUpdate();
