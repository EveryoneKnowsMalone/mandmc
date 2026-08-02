/* ==========================================================================
   24th Wedding Anniversary — Application Script
   ========================================================================== */

/* --------------------------------------------------------------------------
   ★★★ CONFIGURATION — Edit everything here ★★★
   All customizable content lives in this single block.
   -------------------------------------------------------------------------- */
const CONFIG = {
  /* Couple */
  coupleNames: "Mr & Mrs Chikezie",
  navInitials: "Mr & Mrs Chikezie",

  /* Wedding date — used by the live counter (ISO format YYYY-MM-DD) */
  weddingDate: "2002-08-15",

  /* Display-friendly wedding date on the welcome screen */
  weddingDateDisplay: "August 15, 2002",

  /* Hero / welcome copy */
  anniversaryYears: 24,
  heroSubtitle:
    "A love written in quiet mornings, shared laughter, and every tomorrow still to come.",

  /* Background music (loops after “Begin Our Journey”) */
  musicPath: "assets/music.mp3",
  musicVolume: 0.4, // 0–1
  musicFadeInMs: 3500,

  /* Images — replace paths with your own photos */
  images: {
    welcomeBg: "assets/images/welcome.jpg",
    heroBg: "assets/images/hero.jpg",
    closingBg: "assets/images/closing.jpg",
  },

  /* Gallery slideshow */
  gallery: [
    { src: "assets/gallery/photo1.jpg", caption: "The day it all began" },
    { src: "assets/gallery/photo2.jpg", caption: "A lifetime of laughter" },
    { src: "assets/gallery/photo3.jpg", caption: "Home is wherever we are" },
    { src: "assets/gallery/photo4.jpg", caption: "Seasons shared together" },
    { src: "assets/gallery/photo5.jpg", caption: "Still choosing each other" },
  ],
  slideshowIntervalMs: 5500,

  /* Love story paragraphs */
  loveStory: [
    "where you met, the first glance, the quiet certainty that something extraordinary had begun.",
    "vows spoken, homes built, seasons weathered, and the thousand small kindnesses that became your language of love.",
    "twenty-four years later — still choosing each other, still writing the next chapter, hand in hand.",
  ],

  /* Special message / letter */
  letter: {
    salutation: "My beloved Parents,",
    paragraphs: [
      "Today, we celebrate more than just another anniversary we celebrate twenty-four incredible years of a love that has stood the test of time.",
      "Thank you for every sacrifice you made, every prayer you offered, every lesson you taught, and every moment you spent shaping our lives. Your strength, kindness, and devotion continue to inspire us every single day.",
    ],
    closing: "With Love,",
    signature: "— From your children",
  },

  /* Romantic quotes */
  quotes: [
    {
      text: "Grow old along with me; the best is yet to be.",
      author: "Robert Browning",
    },
    {
      text: "In all the world, there is no heart for me like yours.",
      author: "Maya Angelou",
    },
    {
      text: "You are my today and all of my tomorrows.",
      author: "Leo Christopher",
    },
  ],

  /* Journey milestones (timeline) */
  milestones: [
    {
      year: "2002",
      title: "We Said Yes",
      text: "the vows, the joy, the beginning of forever.",
    },
    {
      year: "First Home",
      title: "Building a Life",
      text: "Building your home, adventures and early years together.",
    },
    {
      year: "Family",
      title: "Love Multiplied",
      text: "Love multiplied with family, friendship, and the people who grew with you.",
    },
    {
      year: "Today",
      title: "Twenty-Four Years",
      text: "Celebrating a love that has deepened with every season — and is still blooming.",
    },
  ],

  /* Closing section */
  closingTitle: "Here’s to Forever",
  closingText:
    "May every anniversary remind you that the greatest adventure was choosing each other — again and again, for twenty-four beautiful years.",

  footerText: "Made with love for a love that lasts.",
};

/* ==========================================================================
   Application bootstrap
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initWelcome();
  initMusic();
  initNav();
  initCounter();
  initSlideshow();
  initReveal();
  initHeaderScroll();
  initFloatingFx();
});

/* ---------- Apply CONFIG into the DOM ---------- */
function applyConfig() {
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value != null) el.textContent = value;
  };

  setText("welcome-names", CONFIG.coupleNames);
  setText("welcome-date", CONFIG.weddingDateDisplay);
  setText("hero-names", CONFIG.coupleNames);
  setText("hero-subtitle", CONFIG.heroSubtitle);
  setText("nav-brand", CONFIG.navInitials);
  setText("closing-names", CONFIG.coupleNames);
  setText("closing-title", CONFIG.closingTitle);
  setText("closing-text", CONFIG.closingText);
  setText("footer-text", CONFIG.footerText);

  // Love story
  CONFIG.loveStory.forEach((text, i) => setText(`story-text-${i + 1}`, text));

  // Letter
  setText("letter-salutation", CONFIG.letter.salutation);
  setText("letter-closing", CONFIG.letter.closing);
  setText("letter-signature", CONFIG.letter.signature);
  const letterBody = document.getElementById("letter-body");
  if (letterBody) {
    letterBody.innerHTML = CONFIG.letter.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
  }

  // Quotes
  const quotesGrid = document.getElementById("quotes-grid");
  if (quotesGrid) {
    quotesGrid.innerHTML = CONFIG.quotes
      .map(
        (q) => `
      <blockquote class="quote-card glass reveal">
        <div class="quote-card__mark" aria-hidden="true">“</div>
        <p class="quote-card__text">${escapeHtml(q.text)}</p>
        <cite class="quote-card__author">${escapeHtml(q.author)}</cite>
      </blockquote>`
      )
      .join("");
  }

  // Timeline
  const timeline = document.getElementById("timeline");
  if (timeline) {
    timeline.innerHTML = CONFIG.milestones
      .map(
        (m) => `
      <li class="timeline__item reveal">
        <span class="timeline__dot" aria-hidden="true"></span>
        <p class="timeline__year">${escapeHtml(m.year)}</p>
        <h3 class="timeline__title">${escapeHtml(m.title)}</h3>
        <p class="timeline__text">${escapeHtml(m.text)}</p>
      </li>`
      )
      .join("");
  }

  // Background images (graceful if missing)
  setBgImage("welcome-bg", CONFIG.images.welcomeBg);
  setBgImage("hero-bg", CONFIG.images.heroBg);
  setBgImage("closing-bg", CONFIG.images.closingBg);

  // Music source
  const audio = document.getElementById("bg-music");
  if (audio) audio.src = CONFIG.musicPath;
}

function setBgImage(elementId, src) {
  const el = document.getElementById(elementId);
  if (!el || !src) return;
  const img = new Image();
  img.onload = () => {
    el.style.backgroundImage = `url("${src}")`;
    el.classList.add("has-image");
  };
  img.onerror = () => {
    /* Keep elegant CSS gradient fallback */
  };
  img.src = src;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------- Welcome → cinematic transition ---------- */
function initWelcome() {
  const welcome = document.getElementById("welcome");
  const beginBtn = document.getElementById("begin-btn");
  const site = document.getElementById("site");
  const ripple = beginBtn?.querySelector(".begin-btn__ripple");

  if (!welcome || !beginBtn || !site) return;

  beginBtn.addEventListener("click", (e) => {
    // Ripple from click point
    if (ripple) {
      const rect = beginBtn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      ripple.classList.remove("is-active");
      // Force reflow to restart animation
      void ripple.offsetWidth;
      ripple.classList.add("is-active");
    }

    beginJourney(welcome, site);
  });
}

function beginJourney(welcome, site) {
  welcome.classList.add("is-leaving");
  site.setAttribute("aria-hidden", "false");
  site.classList.add("is-visible");

  // Unlock scroll / music / particles
  startMusicWithFade();
  showMusicControls();
  activateFloatingFx();

  // After transition, remove welcome from tab order
  window.setTimeout(() => {
    welcome.style.display = "none";
    // Soft-focus first in-view reveals
    document.querySelectorAll(".hero .reveal").forEach((el) => {
      el.classList.add("is-inview");
    });
  }, 1400);
}

/* ---------- Background music ---------- */
let musicMuted = false;
let musicTargetVolume = CONFIG.musicVolume;

function initMusic() {
  const audio = document.getElementById("bg-music");
  const muteBtn = document.getElementById("mute-btn");
  const volumeSlider = document.getElementById("volume-slider");
  if (!audio || !muteBtn || !volumeSlider) return;

  audio.volume = 0;
  volumeSlider.value = String(CONFIG.musicVolume);
  musicTargetVolume = CONFIG.musicVolume;

  muteBtn.addEventListener("click", () => {
    musicMuted = !musicMuted;
    audio.muted = musicMuted;
    updateMuteIcons(muteBtn, musicMuted);
    muteBtn.setAttribute("aria-label", musicMuted ? "Unmute music" : "Mute music");
  });

  volumeSlider.addEventListener("input", () => {
    musicTargetVolume = Number(volumeSlider.value);
    if (!musicMuted) audio.volume = musicTargetVolume;
    if (musicTargetVolume === 0) {
      musicMuted = true;
      audio.muted = true;
    } else if (musicMuted && musicTargetVolume > 0) {
      musicMuted = false;
      audio.muted = false;
    }
    updateMuteIcons(muteBtn, musicMuted);
  });
}

function startMusicWithFade() {
  const audio = document.getElementById("bg-music");
  if (!audio) return;

  const playPromise = audio.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => fadeInAudio(audio, musicTargetVolume, CONFIG.musicFadeInMs))
      .catch(() => {
        /* Autoplay may still fail if file missing — controls remain usable */
        console.info("Background music could not start. Add assets/music.mp3 to enable audio.");
      });
  }
}

function fadeInAudio(audio, target, durationMs) {
  const start = performance.now();
  audio.volume = 0;

  function step(now) {
    if (musicMuted) return;
    const t = Math.min(1, (now - start) / durationMs);
    // Ease-out curve for a softer fade
    const eased = 1 - Math.pow(1 - t, 3);
    audio.volume = target * eased;
    if (t < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function showMusicControls() {
  const controls = document.getElementById("music-controls");
  if (!controls) return;
  controls.hidden = false;
  // Allow display:flex via CSS, then animate in
  requestAnimationFrame(() => controls.classList.add("is-visible"));
}

function updateMuteIcons(btn, muted) {
  const unmuted = btn.querySelector(".icon-unmuted");
  const mutedIcon = btn.querySelector(".icon-muted");
  if (unmuted) unmuted.hidden = muted;
  if (mutedIcon) mutedIcon.hidden = !muted;
}

/* ---------- Navigation ---------- */
function initNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Live anniversary counter ---------- */
function initCounter() {
  const root = document.getElementById("anniversary-counter");
  if (!root) return;

  const wedding = parseLocalDate(CONFIG.weddingDate);
  if (Number.isNaN(wedding.getTime())) {
    console.warn("Invalid weddingDate in CONFIG. Use YYYY-MM-DD.");
    return;
  }

  const nodes = {
    years: root.querySelector('[data-unit="years"]'),
    months: root.querySelector('[data-unit="months"]'),
    days: root.querySelector('[data-unit="days"]'),
    hours: root.querySelector('[data-unit="hours"]'),
    minutes: root.querySelector('[data-unit="minutes"]'),
    seconds: root.querySelector('[data-unit="seconds"]'),
  };

  const tick = () => {
    const parts = getMarriedDuration(wedding, new Date());
    Object.keys(nodes).forEach((key) => {
      if (nodes[key]) nodes[key].textContent = String(parts[key]);
    });
  };

  tick();
  window.setInterval(tick, 1000);
}

/** Parse YYYY-MM-DD as local midnight (avoids UTC off-by-one). */
function parseLocalDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 0, 0, 0, 0);
}

/**
 * Exact calendar duration from wedding date to now.
 * Years / months / days use calendar arithmetic; time units use remainder.
 */
function getMarriedDuration(from, to) {
  if (to < from) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Time-of-day remainder relative to wedding midnight + calendar date
  const anchor = new Date(
    to.getFullYear(),
    to.getMonth(),
    to.getDate(),
    from.getHours(),
    from.getMinutes(),
    from.getSeconds(),
    from.getMilliseconds()
  );

  let diffMs = to - anchor;
  if (diffMs < 0) {
    // Before anniversary clock time today — borrow one day
    days -= 1;
    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0);
      days += prevMonth.getDate();
      if (months < 0) {
        years -= 1;
        months += 12;
      }
    }
    anchor.setDate(anchor.getDate() - 1);
    diffMs = to - anchor;
  }

  const hours = Math.floor(diffMs / 3_600_000);
  const minutes = Math.floor((diffMs % 3_600_000) / 60_000);
  const seconds = Math.floor((diffMs % 60_000) / 1000);

  return { years, months, days, hours, minutes, seconds };
}

/* ---------- Premium slideshow ---------- */
function initSlideshow() {
  const track = document.getElementById("slideshow-track");
  const dotsWrap = document.getElementById("slideshow-dots");
  const prevBtn = document.getElementById("slide-prev");
  const nextBtn = document.getElementById("slide-next");
  const slideshow = document.getElementById("slideshow");
  if (!track || !dotsWrap || !slideshow) return;

  const items = CONFIG.gallery;
  if (!items.length) return;

  track.innerHTML = items
    .map(
      (item, i) => `
    <figure class="slideshow__slide${i === 0 ? " is-active" : ""}" data-index="${i}" role="group" aria-roledescription="slide" aria-label="Photo ${i + 1} of ${items.length}">
      <div class="slideshow__placeholder" data-ph="${i}">Photo ${i + 1}</div>
      <img data-src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption || `Anniversary photo ${i + 1}`)}" />
      ${item.caption ? `<figcaption class="slideshow__caption">${escapeHtml(item.caption)}</figcaption>` : ""}
    </figure>`
    )
    .join("");

  dotsWrap.innerHTML = items
    .map(
      (_, i) =>
        `<button type="button" class="slideshow__dot${i === 0 ? " is-active" : ""}" role="tab" aria-label="Go to photo ${i + 1}" aria-selected="${i === 0}" data-index="${i}"></button>`
    )
    .join("");

  let index = 0;
  let timer = null;
  let touchStartX = 0;
  let touchDeltaX = 0;

  const slides = () => [...track.querySelectorAll(".slideshow__slide")];
  const dots = () => [...dotsWrap.querySelectorAll(".slideshow__dot")];

  function lazyLoad(i) {
    const slide = slides()[i];
    if (!slide) return;
    const img = slide.querySelector("img");
    if (!img || img.dataset.loaded) return;
    const src = img.getAttribute("data-src");
    if (!src) return;

    const probe = new Image();
    probe.onload = () => {
      img.src = src;
      img.dataset.loaded = "true";
      const ph = slide.querySelector(".slideshow__placeholder");
      if (ph) ph.remove();
    };
    probe.onerror = () => {
      img.remove();
      /* Elegant gradient placeholder remains */
    };
    probe.src = src;
  }

  function goTo(next) {
    const list = slides();
    const n = list.length;
    index = ((next % n) + n) % n;

    list.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === index);
    });
    dots().forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
      dot.setAttribute("aria-selected", String(i === index));
    });

    lazyLoad(index);
    // Prefetch neighbors
    lazyLoad((index + 1) % n);
    lazyLoad((index - 1 + n) % n);
  }

  function next() {
    goTo(index + 1);
  }
  function prev() {
    goTo(index - 1);
  }

  function startAuto() {
    stopAuto();
    timer = window.setInterval(next, CONFIG.slideshowIntervalMs);
  }
  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  prevBtn?.addEventListener("click", () => {
    prev();
    startAuto();
  });
  nextBtn?.addEventListener("click", () => {
    next();
    startAuto();
  });

  dotsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".slideshow__dot");
    if (!btn) return;
    goTo(Number(btn.dataset.index));
    startAuto();
  });

  // Keyboard
  slideshow.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      next();
      startAuto();
    } else if (e.key === "ArrowLeft") {
      prev();
      startAuto();
    }
  });

  // Touch swipe
  slideshow.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchDeltaX = 0;
      stopAuto();
    },
    { passive: true }
  );

  slideshow.addEventListener(
    "touchmove",
    (e) => {
      touchDeltaX = e.changedTouches[0].screenX - touchStartX;
    },
    { passive: true }
  );

  slideshow.addEventListener("touchend", () => {
    if (Math.abs(touchDeltaX) > 50) {
      if (touchDeltaX < 0) next();
      else prev();
    }
    startAuto();
  });

  // Pause on hover (desktop)
  slideshow.addEventListener("mouseenter", stopAuto);
  slideshow.addEventListener("mouseleave", startAuto);

  lazyLoad(0);
  lazyLoad(1);
  startAuto();
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach((el) => el.classList.add("is-inview"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  els.forEach((el) => io.observe(el));
}

/* ---------- Floating sparkles, hearts & particles ---------- */
let fxActive = false;
let fxParticles = [];
let fxRaf = 0;

function initFloatingFx() {
  const canvas = document.getElementById("fx-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;

  function resize() {
    w = canvas.width = window.innerWidth * devicePixelRatio;
    h = canvas.height = window.innerHeight * devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  function spawn(forceType) {
    const types = ["sparkle", "heart", "particle", "shimmer"];
    const type = forceType || types[Math.floor(Math.random() * types.length)];
    const x = Math.random() * window.innerWidth;
    const y = window.innerHeight + 10 + Math.random() * 40;

    fxParticles.push({
      type,
      x,
      y,
      size:
        type === "heart"
          ? 6 + Math.random() * 6
          : type === "shimmer"
            ? 1.5 + Math.random() * 2
            : 2 + Math.random() * 3.5,
      speed: 0.15 + Math.random() * 0.35,
      drift: (Math.random() - 0.5) * 0.35,
      life: 0,
      maxLife: 400 + Math.random() * 500,
      opacity: 0,
      twinkle: Math.random() * Math.PI * 2,
      hue: type === "heart" ? "#c9a08a" : Math.random() > 0.5 ? "#d4af37" : "#e8c96a",
    });
  }

  function drawHeart(c, x, y, size, color, alpha) {
    c.save();
    c.translate(x, y);
    c.scale(size / 16, size / 16);
    c.beginPath();
    c.moveTo(0, 4);
    c.bezierCurveTo(0, 0, -8, 0, -8, 4);
    c.bezierCurveTo(-8, 8, 0, 12, 0, 16);
    c.bezierCurveTo(0, 12, 8, 8, 8, 4);
    c.bezierCurveTo(8, 0, 0, 0, 0, 4);
    c.fillStyle = color;
    c.globalAlpha = alpha;
    c.fill();
    c.restore();
  }

  function frame() {
    if (!fxActive) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // Sparse spawn — keep it premium & subtle
    if (fxParticles.length < 28 && Math.random() < 0.08) spawn();
    if (Math.random() < 0.015) spawn("heart");
    if (Math.random() < 0.02) spawn("shimmer");

    fxParticles = fxParticles.filter((p) => {
      p.life += 1;
      p.y -= p.speed;
      p.x += p.drift + Math.sin(p.life * 0.02 + p.twinkle) * 0.15;
      p.twinkle += 0.04;

      const fadeIn = Math.min(1, p.life / 60);
      const fadeOut = Math.max(0, 1 - (p.life - (p.maxLife - 80)) / 80);
      p.opacity = Math.min(fadeIn, fadeOut) * (p.type === "heart" ? 0.55 : 0.7);

      if (p.life >= p.maxLife || p.y < -20) return false;

      if (p.type === "heart") {
        drawHeart(ctx, p.x, p.y, p.size, p.hue, p.opacity);
      } else if (p.type === "shimmer") {
        ctx.save();
        ctx.globalAlpha = p.opacity * (0.5 + 0.5 * Math.sin(p.twinkle * 2));
        ctx.fillStyle = "#fff8e7";
        ctx.shadowColor = p.hue;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        // Sparkle / particle — soft diamond cross
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.twinkle * 0.2);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.hue;
        ctx.shadowColor = p.hue;
        ctx.shadowBlur = 8;
        const s = p.size;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.35, 0);
        ctx.lineTo(0, s);
        ctx.lineTo(-s * 0.35, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      return true;
    });

    fxRaf = requestAnimationFrame(frame);
  }

  // Expose start hook
  window.__startAnniversaryFx = () => {
    if (fxActive) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    fxActive = true;
    canvas.classList.add("is-active");
    // Seed a few particles so the effect appears immediately
    for (let i = 0; i < 10; i++) spawn();
    fxRaf = requestAnimationFrame(frame);
  };
}

function activateFloatingFx() {
  if (typeof window.__startAnniversaryFx === "function") {
    window.__startAnniversaryFx();
  }
}
