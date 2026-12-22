/* =========================================================
   FOR MY BIBIB ♡  —  JAVASCRIPT
   Everything is plain vanilla JS. Sections are labeled so
   you can find things easily.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Handy shortcuts ---------- */
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const landing = $("landing");
  const site = $("site");
  const player = $("player");
  const audio = $("bgm");
  const playBtn = $("playBtn");
  const muteBtn = $("muteBtn");
  const playerNote = $("playerNote");

  /* =======================================================
     1. FLOATING HEARTS & SPARKLES (background decoration)
     ✏️ EDIT: change the symbols or how often they appear.
     ======================================================= */
  const SYMBOLS = ["♡", "♥", "✦", "✧", "·", "💗"];
  const floaters = $("floaters");

  function spawnFloater() {
    if (reduceMotion || document.hidden) return;
    const el = document.createElement("span");
    el.className = "floater";
    el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    const size = 12 + Math.random() * 22;
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = size + "px";
    el.style.color = Math.random() > 0.5 ? "#ee8fab" : "#d6455d";
    el.style.setProperty("--drift", Math.random() * 120 - 60 + "px");
    el.style.setProperty("--spin", Math.random() * 80 - 40 + "deg");
    const duration = 8 + Math.random() * 9;
    el.style.animationDuration = duration + "s";
    floaters.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }
  // A few right away, then keep going gently
  for (let i = 0; i < 8; i++) setTimeout(spawnFloater, i * 250);
  setInterval(spawnFloater, 900);

  /* =======================================================
     2. MUSIC PLAYER
     Browsers block autoplay, so music only starts after
     Claire clicks the welcome button or the play button.
     ======================================================= */
  let audioAvailable = true;

  audio.volume = 0.6;

  function setPlayingUI(isPlaying) {
    player.classList.toggle("playing", isPlaying);
    playBtn.textContent = isPlaying ? "❚❚" : "▶";
    playBtn.setAttribute(
      "aria-label",
      isPlaying ? "Pause music" : "Play music",
    );
  }

  function playMusic() {
    if (!audioAvailable) {
      playerNote.textContent = "Add your audio file to play music ♡";
      return;
    }
    const attempt = audio.play();
    if (attempt && typeof attempt.then === "function") {
      attempt
        .then(() => {
          playerNote.textContent = "";
          setPlayingUI(true);
        })
        .catch(() => {
          // Blocked or file missing. Don't crash, just tell her nicely.
          setPlayingUI(false);
          playerNote.textContent = audioAvailable
            ? "Tap play to start ♡"
            : "Audio file not found";
        });
    }
  }

  function pauseMusic() {
    audio.pause();
    setPlayingUI(false);
  }

  playBtn.addEventListener("click", () =>
    audio.paused ? playMusic() : pauseMusic(),
  );

  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
    muteBtn.setAttribute(
      "aria-label",
      audio.muted ? "Unmute music" : "Mute music",
    );
  });

  // If the mp3 isn't in assets/audio yet, handle it gracefully
  const source = audio.querySelector("source");
  if (source) {
    source.addEventListener("error", () => {
      audioAvailable = false;
      setPlayingUI(false);
      playerNote.textContent = "Add your audio file to play music ♡";
    });
  }
  audio.addEventListener("pause", () => setPlayingUI(false));
  audio.addEventListener("play", () => setPlayingUI(true));

  /* =======================================================
     3. LANDING -> MAIN SITE TRANSITION
     ======================================================= */
  $("openBtn").addEventListener("click", () => {
    // Clicking counts as user interaction, so music is allowed to start now
    playMusic();

    landing.classList.add("leaving");
    site.classList.remove("hidden");
    player.classList.remove("hidden");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);

    // Remove the landing screen from the page after the fade
    setTimeout(() => landing.classList.add("hidden"), 1000);

    // Small burst of hearts to celebrate
    heartBurst(window.innerWidth / 2, window.innerHeight / 2, 18);
    setupReveal();
  });

  /* =======================================================
     4. NAVIGATION (mobile menu)
     ======================================================= */
  const navToggle = $("navToggle");
  const navLinks = $("navLinks");

  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  // Close the menu after tapping a link (smooth scrolling is handled by CSS)
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }),
  );

  /* =======================================================
     5. SCROLL REVEAL (sections fade in as you scroll)
     ======================================================= */
  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((el) => io.observe(el));
  }

  /* =======================================================
     6. SELF-CARE CHECKLIST
     ======================================================= */
  const checkboxes = document.querySelectorAll("#checklist input");
  const checklistMsg = $("checklistMsg");
  function updateChecklist() {
    const done = [...checkboxes].filter((c) => c.checked).length;
    const msgs = [
      "",
      "Love kaayo uy! (ew)",
      "Woww very goood bibbb!",
      "Wow, hi sleepy bibib. 😴",
      "Woah humot na sha guard!",
      "Kiss ko ilok mwhehehe",
    ];
    checklistMsg.textContent = msgs[done];
    if (done === checkboxes.length) {
      const r = checklistMsg.getBoundingClientRect();
      heartBurst(r.left + r.width / 2, r.top, 12);
    }
  }
  checkboxes.forEach((c) => c.addEventListener("change", updateChecklist));

  /* =======================================================
     PHOTO GALLERY
     ======================================================= */
  const thumbs = [...document.querySelectorAll(".thumb")];
  const galleryImg = $("galleryImg");
  const galleryPhoto = $("galleryPhoto");
  let photoIndex = 0;
  let swipeStartX = null;
  let swiped = false;

  function showPhoto(i) {
    photoIndex = (i + thumbs.length) % thumbs.length; // loops around
    const { src, caption } = thumbs[photoIndex].dataset;
    galleryImg.src = src;
    galleryImg.alt = caption;
    $("galleryCaption").textContent = caption;
    $("galleryCount").textContent = `${photoIndex + 1} / ${thumbs.length}`;
    thumbs.forEach((t, n) => {
      t.classList.toggle("active", n === photoIndex);
      t.setAttribute("aria-current", String(n === photoIndex));
    });
    // Restart the little pop-in animation
    galleryImg.classList.remove("swap");
    void galleryImg.offsetWidth;
    galleryImg.classList.add("swap");
  }

  thumbs.forEach((t, n) => t.addEventListener("click", () => showPhoto(n)));
  $("galleryPrev").addEventListener("click", () => showPhoto(photoIndex - 1));
  $("galleryNext").addEventListener("click", () => showPhoto(photoIndex + 1));

  galleryPhoto.addEventListener("pointerdown", (e) => {
    swipeStartX = e.clientX;
    swiped = false;
  });
  galleryPhoto.addEventListener("pointerup", (e) => {
    if (swipeStartX === null) return;
    const dx = e.clientX - swipeStartX;
    swipeStartX = null;
    if (Math.abs(dx) > 40) {
      swiped = true;
      showPhoto(photoIndex + (dx < 0 ? 1 : -1));
    }
  });
  galleryPhoto.addEventListener("click", (e) => {
    if (swiped) return (swiped = false);
    const r = e.currentTarget.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 10);
  });

  showPhoto(0);

  /* =======================================================
     7. NICKNAME CARDS (tap to flip on touch screens)
     Hover/keyboard focus also flips them via CSS.
     ======================================================= */
  document
    .querySelectorAll(".flip")
    .forEach((card) =>
      card.addEventListener("click", () => card.classList.toggle("flipped")),
    );

  // Klerkler teasing button
  // ✏️ EDIT: add or change these silly lines!
  const teaseLines = [
    "Klerkler. 😌",
    "Hi BIBBBB!",
    "I MISS YOU BIBBBB",
    "I LOVE YOU SO MUCH BIB HUHU",
    "ARGHHH GIMINGAW NAKO NIMO",
    "BIBBBB I MISS YOU BA HILAK KO RON!",
    "bib nakos ilawm sa imo higdaanan HAHAHAHHA",
    "I love you love:(",
    "Balik nas Maasin pls huhu",
  ];
  let teaseIndex = -1;
  $("teaseBtn").addEventListener("click", (e) => {
    teaseIndex = (teaseIndex + 1) % teaseLines.length;
    const out = $("teaseOut");
    out.textContent = teaseLines[teaseIndex];
    const r = e.currentTarget.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top, 6);
  });

  /* =======================================================
     8. HEART BURST (used by several buttons)
     ======================================================= */
  function heartBurst(x, y, count) {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      const h = document.createElement("span");
      h.className = "burst";
      h.textContent = ["♡", "♥", "💗", "✦"][Math.floor(Math.random() * 4)];
      const angle = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 200;
      h.style.left = x + "px";
      h.style.top = y + "px";
      h.style.fontSize = 16 + Math.random() * 24 + "px";
      h.style.color = Math.random() > 0.5 ? "#d6455d" : "#ee8fab";
      h.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      h.style.setProperty("--dy", Math.sin(angle) * dist - 60 + "px");
      h.style.setProperty("--rot", Math.random() * 60 - 30 + "deg");
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1900);
    }
  }

  /* =======================================================
     9. FINAL SURPRISE
     ======================================================= */
  $("surpriseBtn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const r = btn.getBoundingClientRect();

    // Big heart animation: several waves
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 30);
    setTimeout(
      () => heartBurst(window.innerWidth * 0.25, window.innerHeight * 0.6, 16),
      350,
    );
    setTimeout(
      () => heartBurst(window.innerWidth * 0.75, window.innerHeight * 0.6, 16),
      650,
    );

    // Reveal the hidden message
    const msg = $("finalMsg");
    msg.classList.remove("hidden");
    btn.textContent = "I love you, Bibib ♡";
    btn.disabled = true;
    setTimeout(
      () => msg.scrollIntoView({ behavior: "smooth", block: "center" }),
      250,
    );
  });
})();
