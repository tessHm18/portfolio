/* ===== Edit your 6 vinyl records (3 core projects + 3 extra slots) =====
   Set img to "" to use the CSS-drawn record with your own label (no artist labels).
   If you add your own PNGs in assets/records/, use relative paths like "assets/records/doncat.png". */
const TRACKS = [
  {
    name: "Doncat Coffee",
    domain: "Branding / graphic design",
    c: "#F7A6C2",
    label: "#FFF0F5",
    img: "assets/records/green.png",
    tools: "Illustrator, Photoshop",
    intro: "Meet DONCAT, a playful visual identity born from the unexpected pairing of a curious black cat and a frosted blue donut. Set against a punchy bubblegum-pink canvas, the brand leans into bold geometric silhouettes, high-contrast linework, and expressive character design to feel immediately recognizable.",
    problem: "A new coffee shop needs a brand that feels playful yet credible.",
    process: ["Moodboard and references", "Logo sketches and colour palette", "Typography and packaging mockups"],
    gallery: [
      { src: "assets/records/Plan de travail 1.png", alt: "plan de travail 1 - DONCAT cover" },
      { src: "assets/records/Plan de travail 2.png", alt: "plan de travail 2 - About Doncat" },
      { src: "assets/records/Plan de travail 3.png", alt: "plan de travail 3 - Color Palette" },
      { src: "assets/records/Plan de travail 4.png", alt: "plan de travail 4 - Logo And Titles" },
      { src: "assets/records/Plan de travail 5.png", alt: "plan de travail 5 - Inter sans Typography" },
      { src: "assets/records/Plan de travail 6.png", alt: "plan de travail 6 - Logo Construction" },
      { src: "assets/records/Plan de travail 7.png", alt: "plan de travail 7 - Logo Color Variations" },
      { src: "assets/records/Plan de travail 8.png", alt: "plan de travail 8 - Donut Box Mockups" },
      { src: "assets/records/Plan de travail 9.png", alt: "plan de travail 9 - Doncat Drinks Carrier" },
      { src: "assets/records/Plan de travail 10.png", alt: "plan de travail 10 - Storefront Mockup" },
      { src: "assets/records/Plan de travail 11.png", alt: "plan de travail 11 - Coffee Bag Mockup" }
    ]
  },
  {
    name: "Doncat App",
    domain: "UI/UX design",
    c: "#86EFAC",
    label: "#F2FFF6",
    img: "assets/records/teal.png",
    tools: "Figma",
    intro: "Designed in Figma, the DONCAT App turns the coffee shop's bold visual identity into a clean, intuitive mobile experience. With clear user flows, reusable components, and an interactive prototype, customers can order their favorite donuts and drinks in just a few taps—no waiting in line.",
    problem: "Customers want to order quickly without waiting in line.",
    process: ["User flow and wireframes", "Design system and components", "Interactive Figma prototype"],
    gallery: [
      { src: "assets/records/Plan de travail 1.png", alt: "Doncat App - Hero / Brand Banner" },
      { src: "assets/records/Group 21.png", alt: "Doncat App - Donut Menu Screens (Pink Sprinkle, Choco Dizzle, Pistachio Swirl, Red Velvet)" },
      { src: "assets/records/Group 22.png", alt: "Doncat App - Donut Detail & Quantity Screens" },
      { src: "assets/records/Group 23.png", alt: "Doncat App - Drink Menu Screens (Purple Dream, Chocolate Mocha, Vanilla Cloud, Matcha Bliss)" },
      { src: "assets/records/Group 24.png", alt: "Doncat App - Drink Detail & Quantity Screens" },
      { src: "assets/records/main.png", alt: "Doncat App - Welcome Screen" },
      { src: "assets/records/iPhone 13 & 14 - 3.png", alt: "Doncat App - Delivery Screen" },
      { src: "assets/records/iPhone 13 & 14 - 2.png", alt: "Doncat App - Checkout Screen" },
      { src: "assets/records/app.mp4", alt: "Doncat App - Interactive Prototype Demo" }
    ]
  },
  {
    name: "CJ Subway",
    domain: "Game / 3D",
    c: "#5FD6CC",
    label: "#E9FFFD",
    img: "assets/records/pink.png",
    tools: "Unity",
    layout: "subway",
    subtitle: "Subway Surfers-style 3D endless runner (in progress)",
    intro: "A Subway Surfers-style 3D endless runner built in Unity with CJ, multi-lane movement, randomized train obstacles, rotating money stacks, magnet and Super Sneakers pickups, a wearable jetpack flight state, and PlayerPrefs high-score tracking.",
    problem: "Build a readable runner with responsive controls and clear HUD.",
    process: ["Character and track assets", "UI menus and feedback", "Gameplay loop in Unity"],
    subwayMedia: {
      banner: { src: "assets/records/Capture d'écran 2026-12-21 202523.png", alt: "Mid-run gameplay banner" },
      characters: [
        { src: "assets/records/cj.png", alt: "CJ base rig", caption: "Base CJ mesh used for rig and animation setup" },
        { src: "assets/records/big.png", alt: "Big Smoke rig", caption: "Big Smoke in-run appearance" }
      ],
      features: [
        { label: "Core Loop", text: "Start screen (RUNNER / PLAY), multi-lane switching, and live score + cash tracking." },
        { label: "Hazards & Pickups", text: "Stacked tires, oncoming trains, money stacks, and 3D magnet pickups." },
        { label: "Jetpack State", text: "Wearable jetpack that lifts the runner above trains and obstacles." },
        { label: "Character Variants", text: "Base runner plus Big Smoke appearing in-run." }
      ],
      video: {
        src: encodeURI("assets/records/subway progress.mp4"),
        poster: "",
        alt: "Video demo"
      }
    }
  },
  {
    name: "Floating Japanese Sky Temple",
    domain: "3D / Blender",
    c: "#6D4AFF",
    label: "#F3E8FF",
    img: "assets/records/yellow.png",
    tools: "Blender · Sketchfab",
    intro: "A night-time fantasy diorama built around a Japanese castle on a floating island. I developed the Japanese fantasy theme and imported 3D models from Sketchfab, then textured them, arranged the whole scene, and set up the lighting in Blender—combining a glowing waterfall, an LED-lit island edge, floating lanterns, a crescent moon, and purple night lighting.",
    problem: "Build an atmospheric floating-island diorama where imported assets read as one cohesive night scene.",
    process: ["Sketchfab asset sourcing and cleanup", "Scene layout, texturing, and LED/waterfall lighting", "Purple night render and lantern compositing"],
    gallery: [
      { src: "assets/records/castle.jpg", alt: "Floating Japanese Sky Temple - Blender night diorama render" }
    ],
    credits: "[model name, creator, license]"
  },
  {
    name: "Contact",
    domain: "Internships & Collaborations",
    c: "#F5F7FA",
    label: "#FFFFFF",
    img: "assets/records/orange.png",
    tools: "Tunisia · Remote · Email",
    intro: "Experimental typographic posters and zine spreads.",
    problem: "Balance dense captions with high-contrast hierarchy.",
    process: ["Modular grid tests", "Type pairing", "Print-ready proofs"]
  },
  {
    name: "About",
    domain: "Multimedia Design Student",
    c: "#F2A41F",
    label: "#FFF7E0",
    img: "assets/records/purple.png",
    tools: "ISAMM · Branding · UI/UX · Web",
    intro: "Short UI micro-interactions paired with tactile sound cues.",
    problem: "Keep motion crisp under 300ms without audio fatigue.",
    process: ["Timing curves", "SFX cleanup", "Export specs"]
  }
];

const ABOUT = `
  <div class="about-wrap">
    <img class="about-vinyl" src="assets/about-vinyl.png" alt="About vinyl">
    <div class="glass">
      <h2>About Me</h2>
      <p>Hi, I'm Tessnim, a multimedia design student. I design brand identities, mobile apps and game interfaces, and I like turning ideas into visuals that are clear, playful and easy to use.</p>
      <h2>Software</h2>
      <p>Illustrator, Photoshop, Figma<br>After Effects (basic), Premiere Pro (basic)<br>Audition<br>Blender, 3ds Max, Unity<br>HTML, CSS, Bootstrap, JavaScript, PHP</p>
      <h2>Skills</h2>
      <p>Brand identity<br>UI/UX design<br>Prototyping<br>Web design<br>Game interface</p>
      <h2>Education</h2>
      <p>ISAMM, Institut Supérieur des Arts Multimédia de la Manouba<br>Lycée Béchir Nabhani</p>
      <a class="btn" href="assets/Tessnim-Hamrouni-CV-FR-v2.pdf" download>Download CV</a>
    </div>
  </div>
`;

const CONTACT = `
  <div class="contact-wrap">
    <img class="contact-vinyl" src="assets/contact.png" alt="Contact vinyl">
    <div class="glass contact-glass">
      <p class="contact-title">CONTACT</p>
      <h2 class="contact-heading">Let's work together</h2>
      <p class="contact-desc">Available for graphic design, UI/UX,<br>and front-end internships in Tunisia<br>or remote</p>
      <a class="btn contact-btn" href="mailto:tessnimahamrouni18@gmail.com">tessnimahamrouni18@gmail.com</a>
    </div>
  </div>
`;

const $ = (s) => document.querySelector(s);
const player = $("#player");
const rec = $("#rec");
const openBtn = $("#open");
const hint = $("#hint");
const scrubber = $("#scrubber");
const playPauseBtn = $("#playPauseBtn");

let current = 0;
let hasLoaded = false;
let isPlaying = false;
let shuffle = false;
let repeat = false;
let progress = 0;
let openTimer = null;
let tickId = null;

// Background soundtrack (requires <audio id="bgMusic" src="assets/aruarian dance.mp3" loop preload="metadata"></audio> in index.html)
const BG_VOLUME = 0.25;
const BG_DUCK_VOLUME = 0.05;
let bgMusic = $("#bgMusic");
let soundEnabled = false;
let fadeRafId = null;

function ensureBgMusic() {
  if (!bgMusic) {
    bgMusic = document.createElement("audio");
    bgMusic.id = "bgMusic";
    bgMusic.src = encodeURI("assets/aruarian dance.mp3");
    bgMusic.loop = true;
    bgMusic.preload = "metadata";
    bgMusic.volume = 0;
    document.body.appendChild(bgMusic);
  }
  return bgMusic;
}

function fadeAudioVolume(audio, target, durationMs = 450, pauseAtEnd = false) {
  if (!audio) return;
  cancelAnimationFrame(fadeRafId);
  const start = audio.volume;
  const diff = target - start;
  const startTime = performance.now();

  function step(now) {
    const t = Math.min(1, (now - startTime) / durationMs);
    audio.volume = Math.max(0, Math.min(1, start + diff * t));
    if (t < 1) {
      fadeRafId = requestAnimationFrame(step);
    } else if (pauseAtEnd && target === 0) {
      audio.pause();
    }
  }

  fadeRafId = requestAnimationFrame(step);
}

function syncSoundtrackWithRecord(recordPlaying) {
  if (!soundEnabled || !bgMusic) return;
  if (recordPlaying) {
    fadeAudioVolume(bgMusic, BG_DUCK_VOLUME, 300, false);
  } else {
    if (bgMusic.paused) bgMusic.play().catch(() => {});
    fadeAudioVolume(bgMusic, BG_VOLUME, 500, false);
  }
}

function renderSoundButton(btn, on) {
  btn.setAttribute("aria-pressed", String(on));
  const icon = btn.querySelector(".sound-icon");
  const label = btn.querySelector(".sound-text");
  if (icon && label) {
    icon.textContent = on ? "🔊" : "🔇";
    label.textContent = on ? "Sound on" : "Sound off";
  } else {
    btn.textContent = on ? "Sound on" : "Sound off";
  }
}

async function setSound(on) {
  const btn = $("#soundToggle");
  const audio = ensureBgMusic();

  if (on) {
    audio.volume = 0;
    try {
      await audio.play();
      soundEnabled = true;
      renderSoundButton(btn, true);
      fadeAudioVolume(audio, isPlaying ? BG_DUCK_VOLUME : BG_VOLUME, 600, false);
    } catch (err) {
      console.warn("Soundtrack playback blocked:", err);
      soundEnabled = false;
      renderSoundButton(btn, false);
    }
  } else {
    soundEnabled = false;
    renderSoundButton(btn, false);
    fadeAudioVolume(audio, 0, 350, true);
  }
}

function renderDiscContent(targetSpin, track) {
  targetSpin.style.setProperty("--c", track.c);
  targetSpin.style.setProperty("--label", track.label || "#FFF7E6");
  targetSpin.classList.toggle("pic", Boolean(track.img));
  targetSpin.innerHTML = track.img
    ? `<img src="${track.img}" alt="${track.name}" draggable="false" />`
    : `<span class="lab">${track.name.split(" ")[0]}</span>`;
}

function updateMeta(track, statusText) {
  $("#metaTitle").textContent = track.name.toUpperCase();
  $("#metaDomain").textContent = track.domain.toUpperCase();
  $("#metaTools").textContent = track.tools.toUpperCase();
  $("#metaStatus").textContent = statusText.toUpperCase();
}

function startProgressLoop() {
  clearInterval(tickId);
  tickId = setInterval(() => {
    if (!isPlaying) return;
    progress += 0.8;
    if (progress >= 100) {
      if (repeat) {
        progress = 0;
      } else {
        nextTrack();
        return;
      }
    }
    scrubber.value = String(progress);
  }, 200);
}

function setPlayingState(playFlag) {
  isPlaying = playFlag;
  player.classList.toggle("playing", isPlaying);
  playPauseBtn.textContent = isPlaying ? "❚❚" : "▶";
  syncSoundtrackWithRecord(isPlaying);
}

function playTrack(index, resetProgress = true) {
  current = (index + TRACKS.length) % TRACKS.length;
  const track = TRACKS[current];
  hasLoaded = true;
  player.classList.add("has-record");

  document.querySelectorAll(".disc").forEach((el, idx) => {
    el.classList.toggle("is-active", idx === current);
  });

  renderDiscContent(rec.querySelector(".spin"), track);
  if (resetProgress) progress = 0;
  scrubber.value = String(progress);

  updateMeta(track, "Now spinning");
  setPlayingState(true);
  startProgressLoop();

  if (hint) hint.style.opacity = "0";
  openBtn.hidden = true;
  openBtn.classList.remove("show");
  clearTimeout(openTimer);
  openTimer = setTimeout(() => {
    openBtn.textContent = `Open ${track.name} →`;
    openBtn.hidden = false;
    openBtn.classList.add("show");
  }, 1800);
}

function nextTrack() {
  if (shuffle) {
    const next = Math.floor(Math.random() * TRACKS.length);
    playTrack(next === current ? (current + 1) % TRACKS.length : next);
  } else {
    playTrack(current + 1);
  }
}

function prevTrack() {
  playTrack(current - 1);
}

function isOverPlayer(clientX, clientY) {
  const deck = $(".deck-wrap") || player;
  const r = deck.getBoundingClientRect();
  return clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom;
}

function enableDrag(el, index) {
  let sx = 0, sy = 0, moved = false, dragging = false;

  el.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    sx = e.clientX;
    sy = e.clientY;
    el.setPointerCapture(e.pointerId);
    el.classList.add("drag");
    el.style.transition = "none";
  });

  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    if (Math.hypot(dx, dy) > 6) moved = true;
    el.style.transform = `translate(${dx}px, ${dy}px) scale(1.1)`;
    player.classList.toggle("over", isOverPlayer(e.clientX, e.clientY));
  });

  const finish = (e) => {
    if (!dragging) return;
    dragging = false;
    const droppedOnDeck = isOverPlayer(e.clientX, e.clientY);
    el.classList.remove("drag");
    player.classList.remove("over");
    el.style.transition = "transform 0.4s ease";
    el.style.transform = "";
    if (droppedOnDeck || !moved) playTrack(index);
  };

  el.addEventListener("pointerup", finish);
  el.addEventListener("pointercancel", finish);
}

// Build the vinyl discs
const discsEl = $("#discs");
TRACKS.forEach((track, i) => {
  const card = document.createElement("div");
  card.className = "disc";
  card.innerHTML = `<div class="spin"></div><small>${track.name}</small>`;
  renderDiscContent(card.querySelector(".spin"), track);
  discsEl.appendChild(card);
  enableDrag(card, i);
});

updateMeta(TRACKS[0], "Ready on rack");

// Controls
$("#playRecordBtn").addEventListener("click", () => playTrack(current, !hasLoaded));
playPauseBtn.addEventListener("click", () => {
  if (!hasLoaded) return playTrack(0);
  setPlayingState(!isPlaying);
  updateMeta(TRACKS[current], isPlaying ? "Now spinning" : "Paused");
});
$("#nextBtn").addEventListener("click", nextTrack);
$("#prevBtn").addEventListener("click", prevTrack);
$("#shuffleBtn").addEventListener("click", (e) => {
  shuffle = !shuffle;
  e.currentTarget.setAttribute("aria-pressed", String(shuffle));
});
$("#repeatBtn").addEventListener("click", (e) => {
  repeat = !repeat;
  e.currentTarget.setAttribute("aria-pressed", String(repeat));
});
$("#soundToggle").addEventListener("click", () => setSound(!soundEnabled));
scrubber.addEventListener("input", () => {
  progress = Number(scrubber.value);
});

// Case study & static pages
function showPanel(html, page) {
  $("#panel").classList.toggle("about", page === "about");
  $("#panel").classList.toggle("contact", page === "contact");
  $("#panelBody").innerHTML = html;
  $("#panel").hidden = false;
  window.scrollTo(0, 0);
}

function closePanel() {
  $("#panelBody").querySelectorAll("video").forEach((v) => v.pause());
  $("#panel").hidden = true;
}

openBtn.addEventListener("click", () => {
  const p = TRACKS[current];
  if (p.name === "About") return showPanel(ABOUT, "about");
  if (p.name === "Contact") return showPanel(CONTACT, "contact");

  if (p.layout === "subway" && p.subwayMedia) {
    const m = p.subwayMedia;
    const renderMediaBox = (item, slotName, extraClass = "") =>
      item && item.src
        ? `<figure class="subway-media ${extraClass}"><img src="${item.src}" alt="${item.alt}"></figure>`
        : `<div class="subway-media subway-empty ${extraClass}"><span class="board-num">${slotName}</span><span class="board-label">${item ? item.alt : "Add media"}</span></div>`;

    const renderVideoBox = (vid) =>
      vid && vid.src
        ? `<video class="subway-video" src="${vid.src}" ${vid.poster ? `poster="${vid.poster}"` : ""} controls playsinline></video>`
        : `<div class="subway-media subway-empty subway-video-slot"><span class="board-num">VIDEO DEMO</span><span class="board-label">${vid ? vid.alt : "Add video"}</span></div>`;

    showPanel(`
      <article class="subway-page">
        <p class="subway-kicker">${p.subtitle || p.name}</p>
        ${renderMediaBox(m.banner, "BANNER", "subway-banner")}

        <section class="subway-block">
          <h2>About</h2>
          <p>${p.intro}</p>
        </section>

        <section class="subway-block">
          <h2>Character and animation</h2>
          <div class="subway-chars">
            ${m.characters.map((char, i) => `
              <div class="subway-char-card">
                ${renderMediaBox(char, `CHAR 0${i + 1}`, "subway-char-img")}
                <p>${char.caption}</p>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="subway-block">
          <h2>Key Features</h2>
          <ul class="subway-features">
            ${m.features.map((f) => `<li><strong>${f.label}:</strong> ${f.text}</li>`).join("")}
          </ul>
        </section>

        <section class="subway-block">
          <h2>Video Demo</h2>
          ${renderVideoBox(m.video)}
        </section>
      </article>
    `, "project");
    return;
  }

  const [hero, ...rest] = p.gallery || [];
  const isAppShowcase = p.name === "Doncat App" && rest.length >= 4;
  const lastItem = isAppShowcase ? rest[rest.length - 1] : null;
  const hasAppVideo = Boolean(lastItem && /\.(mp4|webm|ogg)$/i.test(lastItem.src));
  const appScreens = isAppShowcase
    ? (hasAppVideo ? rest.slice(-4, -1) : rest.slice(-3))
    : [];
  const appVideo = hasAppVideo ? lastItem : null;
  const removedCount = appScreens.length + (appVideo ? 1 : 0);
  const stackItems = isAppShowcase ? rest.slice(0, -removedCount) : rest;

  const renderSlot = (item, idx) => {
    if (!item || !item.src) {
      return `<div class="board-slide board-empty"><span class="board-num">${String(idx + 1).padStart(2, "0")}</span><span class="board-label">${item ? item.alt : "plan de travail " + (idx + 1)}</span></div>`;
    }

    if (/\.(mp4|webm|ogg)$/i.test(item.src)) {
      return `
        <figure class="board-slide board-video-slide">
          <video class="board-video" src="${item.src}" controls playsinline preload="metadata"></video>
        </figure>
      `;
    }

    return `<figure class="board-slide"><img src="${item.src}" alt="${item.alt}"></figure>`;
  };

  showPanel(`
    <h1 class="board-title">${p.name}</h1>

    <div class="board-hero">
      <div class="board-hero-img">
        ${renderSlot(hero, 0)}
      </div>
      <div class="board-hero-text">
        <p>${p.intro}</p>
        ${p.credits ? `<p class="board-credits">3D model credits (Sketchfab): ${p.credits}</p>` : ""}
      </div>
    </div>

    <div class="board-stack">
      ${stackItems.map((item, i) => renderSlot(item, i + 1)).join("")}
    </div>

    ${appScreens.length ? `
      <div class="board-showcase">
        ${appScreens.map((item, i) => renderSlot(item, stackItems.length + i + 1)).join("")}
      </div>
    ` : ""}

    ${appVideo ? `
      <section class="board-video-section">
        <h2 class="board-section-title">Video Demonstration</h2>
        ${renderSlot(appVideo, stackItems.length + appScreens.length + 1)}
      </section>
    ` : ""}
  `, "project");
});

document.querySelectorAll("[data-open]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const target = btn.dataset.open;
    if (target === "about") showPanel(ABOUT, "about");
    if (target === "contact") showPanel(CONTACT, "contact");
    if (target === "home") {
      e.preventDefault();
      closePanel();
    }
  });
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", closePanel);
});