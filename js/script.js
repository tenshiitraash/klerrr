/* =========================================================
   FOR MY BIBIB ♡  —  JAVASCRIPT
   Everything is plain vanilla JS. Sections are labeled so
   you can find things easily.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Handy shortcuts ---------- */
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const landing   = $("landing");
  const site      = $("site");
  const player    = $("player");
  const audio     = $("bgm");
  const playBtn   = $("playBtn");
  const muteBtn   = $("muteBtn");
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
    el.style.color = Math.random() > 0.5 ? "#d9a98f" : "#c4545f";
    el.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
    el.style.setProperty("--spin", (Math.random() * 80 - 40) + "deg");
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
    playBtn.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
  }

  function playMusic() {
    if (!audioAvailable) {
      playerNote.textContent = "Add your audio file to play music ♡";
      return;
    }
    const attempt = audio.play();
    if (attempt && typeof attempt.then === "function") {
      attempt
        .then(() => { playerNote.textContent = ""; setPlayingUI(true); })
        .catch(() => {
          // Blocked or file missing. Don't crash, just tell her nicely.
          setPlayingUI(false);
          playerNote.textContent = audioAvailable ? "Tap play to start ♡" : "Audio file not found";
        });
    }
  }

  function pauseMusic() {
    audio.pause();
    setPlayingUI(false);
  }

  playBtn.addEventListener("click", () => (audio.paused ? playMusic() : pauseMusic()));

  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
    muteBtn.setAttribute("aria-label", audio.muted ? "Unmute music" : "Mute music");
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
  const navLinks  = $("navLinks");

  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  // Close the menu after tapping a link (smooth scrolling is handled by CSS)
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    })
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
      { threshold: 0.12 }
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
      "Good start, Bibib ♡",
      "Keep going, you're doing great!",
      "Almost there, my future nurse ♡",
      "Proud of you for taking care of you. ♡"
    ];
    checklistMsg.textContent = msgs[done];
    if (done === checkboxes.length) {
      const r = checklistMsg.getBoundingClientRect();
      heartBurst(r.left + r.width / 2, r.top, 12);
    }
  }
  checkboxes.forEach((c) => c.addEventListener("change", updateChecklist));

  /* =======================================================
     7. NICKNAME CARDS (tap to flip on touch screens)
     Hover/keyboard focus also flips them via CSS.
     ======================================================= */
  document.querySelectorAll(".flip").forEach((card) =>
    card.addEventListener("click", () => card.classList.toggle("flipped"))
  );

  // Klerkler teasing button
  // ✏️ EDIT: add or change these silly lines!
  const teaseLines = [
    "Klerkler. 😌",
    "Hi Klerkler! 👋",
    "Still Klerkler. Always Klerkler. 😝",
    "Yes, you, Klerkler. 💗",
    "Study hard, Klerkler! 📚",
    "Drink water, Klerkler. 💧",
    "Bibib on the outside, Klerkler on the inside. 😆",
    "I'm so proud of you, Klerkler. Yes, even now. ♡"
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
      h.style.color = Math.random() > 0.5 ? "#c4545f" : "#d9a98f";
      h.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      h.style.setProperty("--dy", Math.sin(angle) * dist - 60 + "px");
      h.style.setProperty("--rot", Math.random() * 60 - 30 + "deg");
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1900);
    }
  }

  /* =======================================================
     8b. PHOTO GALLERY + LIGHTBOX
     The gallery opens with a button. Click a photo to view it big;
     use the arrows, swipe, or the keyboard (← → Esc) to move around.
     ======================================================= */
  const galleryBtn  = $("galleryBtn");
  const galleryGrid = $("galleryGrid");
  const lightbox = $("lightbox");
  const lbImg = $("lbImg");
  const lbCap = $("lbCap");
  const shots = [...document.querySelectorAll(".shot")];
  let current = 0;
  let lastFocus = null;

  galleryBtn.addEventListener("click", (e) => {
    const open = galleryGrid.classList.toggle("hidden") === false;
    galleryBtn.setAttribute("aria-expanded", String(open));
    galleryBtn.textContent = open ? "Hide Our Little Gallery ♡" : "Open Our Little Gallery ♡";
    if (open) {
      const r = e.currentTarget.getBoundingClientRect();
      heartBurst(r.left + r.width / 2, r.top, 10);
      setTimeout(() => galleryGrid.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    }
  });

  function showShot(i) {
    current = (i + shots.length) % shots.length;
    const img = shots[current].querySelector("img");
    lbImg.src = img.getAttribute("src");
    lbImg.alt = img.alt;
    lbCap.textContent = shots[current].querySelector("figcaption").textContent;
  }
  function openLightbox(i) {
    lastFocus = document.activeElement;
    showShot(i);
    lightbox.classList.remove("hidden");
    document.body.classList.add("locked");
    $("lbClose").focus();
  }
  function closeLightbox() {
    lightbox.classList.add("hidden");
    document.body.classList.remove("locked");
    if (lastFocus) lastFocus.focus();
  }
  shots.forEach((s, i) => s.querySelector(".shot-btn").addEventListener("click", () => openLightbox(i)));
  $("lbClose").addEventListener("click", closeLightbox);
  $("lbPrev").addEventListener("click", () => showShot(current - 1));
  $("lbNext").addEventListener("click", () => showShot(current + 1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showShot(current - 1);
    if (e.key === "ArrowRight") showShot(current + 1);
  });
  // Swipe on phones
  let touchX = null;
  lightbox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showShot(current + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  /* =======================================================
     9. FINAL SURPRISE
     ======================================================= */
  $("surpriseBtn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const r = btn.getBoundingClientRect();

    // Big heart animation: several waves
    heartBurst(r.left + r.width / 2, r.top + r.height / 2, 30);
    setTimeout(() => heartBurst(window.innerWidth * 0.25, window.innerHeight * 0.6, 16), 350);
    setTimeout(() => heartBurst(window.innerWidth * 0.75, window.innerHeight * 0.6, 16), 650);

    // Reveal the hidden message
    const msg = $("finalMsg");
    msg.classList.remove("hidden");
    btn.textContent = "I love you, Bibib ♡";
    btn.disabled = true;
    setTimeout(() => msg.scrollIntoView({ behavior: "smooth", block: "center" }), 250);
  });
})();
