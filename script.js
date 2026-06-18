const root = document.documentElement;
const body = document.body;
const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");
const menuButton = document.querySelector(".menu-button");
const menuPanel = document.querySelector(".menu-panel");
const menuLinks = document.querySelectorAll(".menu-panel a");
const tailLoopVideos = document.querySelectorAll("[data-tail-loop]");
const heroVideo = document.querySelector(".hero-video");
const processVideo = document.querySelector(".process-video");
const workImages = document.querySelectorAll(".work-card img");
const parallaxMedia = document.querySelectorAll(".hero-video, .process-video");
const musicPlayer = document.querySelector("[data-player]");
const musicAudio = musicPlayer?.querySelector("audio");
const musicToggle = musicPlayer?.querySelector(".music-toggle");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const supportsMotion = typeof Element.prototype.animate === "function";

let pointerX = window.innerWidth / 2;
let pointerY = window.innerHeight / 2;
let cursorX = pointerX;
let cursorY = pointerY;
let cursorFrame = 0;
let parallaxFrame = 0;
const finePointer = window.matchMedia("(pointer: fine)").matches;

root.classList.add("motion-ready");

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
  menuButton?.setAttribute("aria-expanded", String(open));
  menuPanel?.setAttribute("aria-hidden", String(!open));
}

function playMotion(element, keyframes, options = {}) {
  if (!element || reduceMotion || !supportsMotion) return Promise.resolve();

  const { cleanup = true, stagger, ...animationOptions } = options;
  const animation = element.animate(keyframes, {
    duration: 1200,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    fill: "both",
    ...animationOptions,
  });

  return animation.finished
    .then(() => {
      if (cleanup) animation.cancel();
    })
    .catch(() => {});
}

function reveal(element, keyframes, options = {}) {
  if (!element) return Promise.resolve();
  element.classList.add("is-visible");
  return playMotion(element, keyframes, options);
}

function revealGroup(elements, keyframes, options = {}) {
  return [...elements].map((element, index) =>
    reveal(element, keyframes, {
      ...options,
      delay: (options.delay || 0) + index * (options.stagger || 120),
    }),
  );
}

function animateSection(section) {
  if (section.dataset.motionPlayed === "true") return;
  section.dataset.motionPlayed = "true";

  const kicker = section.querySelector(":scope > .section-kicker, .section-heading .section-kicker");
  const title = section.querySelector(":scope > h2, .section-heading h2, .profile-grid > h2");
  const supporting = section.querySelector(".section-heading > p");

  reveal(
    kicker,
    [
      { opacity: 0, transform: "translate3d(-90px, 0, 0)", clipPath: "inset(0 100% 0 0)" },
      { opacity: 1, transform: "translate3d(0, 0, 0)", clipPath: "inset(0 0 0 0)" },
    ],
    { duration: 1050 },
  );

  reveal(
    title,
    [
      { opacity: 0, transform: "translate3d(0, 130px, 0) scaleX(0.62)", clipPath: "inset(0 0 100% 0)" },
      { opacity: 1, transform: "translate3d(0, 0, 0) scaleX(1)", clipPath: "inset(0 0 0 0)" },
    ],
    { duration: 1550, delay: 140 },
  );

  reveal(
    supporting,
    [
      { opacity: 0, transform: "translate3d(80px, 0, 0)" },
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
    ],
    { duration: 1150, delay: 420 },
  );

  if (section.classList.contains("profile")) {
    const dossierTitle = section.querySelector(".profile-title");
    const copy = section.querySelector(".profile-copy");
    const avatar = section.querySelector(".profile-avatar");
    const modules = [copy, ...section.querySelectorAll(".profile-facts > div")].filter(Boolean);
    section.querySelector(".profile-facts")?.classList.add("is-visible");
    reveal(
      dossierTitle,
      [
        { opacity: 0, transform: "translate3d(-90px, 0, 0) scaleX(0.72)", clipPath: "inset(0 100% 0 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0) scaleX(1)", clipPath: "inset(0 0 0 0)" },
      ],
      { duration: 1350, delay: 160 },
    );
    revealGroup(
      modules,
      [
        {
          opacity: 0,
          transform: "translate3d(0, 120px, 0) scaleX(0.72) scaleY(0.84)",
          clipPath: "inset(100% 0 0 0 round 8px)",
          filter: "blur(8px)",
        },
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0) scaleX(1) scaleY(1)",
          clipPath: "inset(0 0 0 0 round 8px)",
          filter: "blur(0)",
        },
      ],
      { duration: 1450, delay: 480, stagger: 155 },
    );
    playMotion(avatar, [{ clipPath: "inset(0 100% 0 0)", transform: "scale(1.14)" }, { clipPath: "inset(0 0 0 0)", transform: "scale(1)" }], {
      duration: 1600,
      delay: 620,
    });
  }

  if (section.classList.contains("experience")) {
    revealGroup(
      section.querySelectorAll(".timeline article"),
      [
        { opacity: 0, transform: "translate3d(100px, 0, 0)", clipPath: "inset(0 0 0 100%)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)", clipPath: "inset(0 0 0 0)" },
      ],
      { duration: 1250, delay: 520, stagger: 150 },
    );
  }

  if (section.classList.contains("works")) {
    section.querySelector(".work-icon-strip")?.classList.add("is-visible");
    revealGroup(
      section.querySelectorAll(".work-icon-strip img"),
      [{ opacity: 0, transform: "translate3d(0, 80px, 0) scale(0.7)" }, { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }],
      { duration: 1050, delay: 480, stagger: 90 },
    );

    section.querySelectorAll(".work-card").forEach((card, index) => {
      reveal(
        card,
        [
          { opacity: 0, transform: "translate3d(0, 140px, 0) scale(0.96)" },
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
        ],
        { duration: 1400, delay: 620 + index * 140 },
      );

      playMotion(
        card.querySelector("img"),
        [
          { clipPath: "inset(0 0 100% 0)", filter: "brightness(0.38) contrast(1.22)", transform: "scale(1.16)" },
          { clipPath: "inset(0 0 0 0)", filter: "brightness(0.72) contrast(1.1)", transform: "scale(1.035)" },
        ],
        { duration: 1650, delay: 720 + index * 140 },
      );
    });
  }

  if (section.classList.contains("process")) {
    section.querySelector(".phone-showcase")?.classList.add("is-visible");
    section.querySelectorAll(".phone").forEach((phone, index) => {
      const direction = index % 2 === 0 ? -1 : 1;
      reveal(
        phone,
        [
          {
            opacity: 0,
            transform: `translate3d(${direction * 110}px, 180px, -180px) rotate(${direction * 9}deg) scale(0.72)`,
            filter: "blur(10px) brightness(0.6)",
          },
          {
            opacity: 1,
            transform: getComputedStyle(phone).transform === "none" ? "none" : getComputedStyle(phone).transform,
            filter: "blur(0) brightness(1)",
          },
        ],
        { duration: 1650, delay: 480 + index * 125 },
      );

      playMotion(
        phone.querySelector(".phone-screen img"),
        [
          { clipPath: "inset(100% 0 0 0)", transform: "scale(1.18)" },
          { clipPath: "inset(0 0 0 0)", transform: "scale(1.04)" },
        ],
        { duration: 1450, delay: 720 + index * 125 },
      );
    });
  }

  if (section.classList.contains("contact")) {
    reveal(
      section.querySelector(".contact-qr"),
      [
        { opacity: 0, transform: "translate3d(0, 60px, 0)", clipPath: "inset(0 0 100% 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)", clipPath: "inset(0 0 0 0)" },
      ],
      { duration: 1150, delay: 420 },
    );
    section.querySelector(".contact-actions")?.classList.add("is-visible");
    revealGroup(
      section.querySelectorAll(".contact-actions a"),
      [{ opacity: 0, transform: "translate3d(0, 60px, 0) scaleX(0.72)" }, { opacity: 1, transform: "translate3d(0, 0, 0) scaleX(1)" }],
      { duration: 1150, delay: 540, stagger: 130 },
    );
  }
}

function initSectionMotion() {
  const sections = document.querySelectorAll("main > section:not(.hero)");

  if (reduceMotion || !supportsMotion) {
    document.querySelectorAll("[data-reveal]").forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateSection(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

function updateParallax() {
  parallaxFrame = 0;
  if (reduceMotion || window.innerWidth < 760) return;

  const viewportCenter = window.innerHeight / 2;
  workImages.forEach((image) => {
    const rect = image.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const distance = (rect.top + rect.height / 2 - viewportCenter) / window.innerHeight;
    const offset = Math.max(-18, Math.min(18, distance * -34));
    image.style.setProperty("--parallax-y", `${offset}px`);
  });

  parallaxMedia.forEach((media) => {
    const rect = media.parentElement.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const distance = (rect.top + rect.height / 2 - viewportCenter) / window.innerHeight;
    media.style.objectPosition = `center ${50 + Math.max(-4, Math.min(4, distance * -6))}%`;
  });
}

function requestParallax() {
  if (parallaxFrame) return;
  parallaxFrame = requestAnimationFrame(updateParallax);
}

function setMusicState(playing) {
  musicPlayer?.classList.toggle("is-playing", playing);
  musicToggle?.setAttribute("aria-pressed", String(playing));
  musicToggle?.setAttribute("aria-label", playing ? "暂停背景音乐" : "播放背景音乐");
}

function loadMedia(media) {
  if (!media || media.src || !media.dataset.src) return;
  media.src = media.dataset.src;
  media.load();
}

function setupDeferredMedia() {
  const startHeroVideo = () => {
    loadMedia(heroVideo);
    heroVideo?.play().catch(() => {});
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(startHeroVideo, { timeout: 1200 });
  } else {
    window.setTimeout(startHeroVideo, 400);
  }

  if (!processVideo) return;
  const videoObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        loadMedia(processVideo);
        processVideo.play().catch(() => {});
      } else {
        processVideo.pause();
      }
    },
    { rootMargin: "300px 0px", threshold: 0.01 },
  );
  videoObserver.observe(processVideo);

  if (heroVideo) {
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && heroVideo.src) {
          heroVideo.play().catch(() => {});
        } else {
          heroVideo.pause();
        }
      },
      { threshold: 0.01 },
    );
    heroObserver.observe(heroVideo);
  }
}

menuButton?.addEventListener("click", () => {
  setMenu(!body.classList.contains("menu-open"));
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

musicToggle?.addEventListener("click", async () => {
  if (!musicAudio) return;

  if (musicAudio.paused) {
    try {
      loadMedia(musicAudio);
      musicAudio.volume = 0.46;
      await musicAudio.play();
      setMusicState(true);
    } catch {
      setMusicState(false);
    }
  } else {
    musicAudio.pause();
    setMusicState(false);
  }
});

musicAudio?.addEventListener("pause", () => setMusicState(false));
musicAudio?.addEventListener("play", () => setMusicState(true));

window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;
  requestCursorUpdate();
});

if (!reduceMotion) {
  window.addEventListener("scroll", requestParallax, { passive: true });
  window.addEventListener("resize", requestParallax, { passive: true });
}

document.querySelectorAll("a, button").forEach((item) => {
  item.addEventListener("mouseenter", () => cursor?.classList.add("is-active"));
  item.addEventListener("mouseleave", () => cursor?.classList.remove("is-active"));
});

tailLoopVideos.forEach((video) => {
  const tailSeconds = Number(video.dataset.tailLoop) || 8;
  const seekToTail = () => {
    if (Number.isFinite(video.duration) && video.duration > tailSeconds) {
      video.currentTime = Math.max(0, video.duration - tailSeconds);
    }
  };

  video.addEventListener("loadedmetadata", seekToTail, { once: true });
  video.addEventListener("ended", () => {
    seekToTail();
    video.play().catch(() => {});
  });
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    heroVideo?.pause();
    processVideo?.pause();
    musicAudio?.pause();
    if (cursorFrame) {
      cancelAnimationFrame(cursorFrame);
      cursorFrame = 0;
    }
    return;
  }
  requestParallax();
});

initSectionMotion();
document.querySelectorAll(".hero [data-reveal], .site-header").forEach((item) => item.classList.add("is-visible"));
root.classList.add("is-ready");
requestParallax();
setupDeferredMedia();
requestCursorUpdate();
