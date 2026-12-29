(function () {
  "use strict";

  const config = window.BIRTHDAY_CONFIG;
  if (!config) {
    throw new Error("Birthday configuration is missing. Check config.js.");
  }

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const name = config.name || "Helene";
  const age = Number(config.age) || 16;
  const rootStyle = document.documentElement.style;
  if (config.palette) {
    const paletteVariables = {
      cream: "--cream",
      softPink: "--pink",
      roseGold: "--rose",
      champagne: "--champagne",
      ink: "--ink"
    };
    Object.keys(paletteVariables).forEach((key) => {
      if (config.palette[key]) rootStyle.setProperty(paletteVariables[key], config.palette[key]);
    });
  }
  let sparkleCount = 0;
  let sparkleTimer;
  let lastFocusedElement;

  $$("[data-name]").forEach((element) => { element.textContent = name; });
  $$("[data-age]").forEach((element) => { element.textContent = String(age); });
  $$("[data-year]").forEach((element) => {
    const birthdayYear = new Date(config.birthdayDate).getFullYear();
    element.textContent = String(config.eventYear || birthdayYear);
  });
  $("[data-birthday-message]").textContent = config.birthdayMessage;
  $("[data-surprise-message]").textContent = config.surpriseMessage;
  $("[data-track-title]").textContent = config.songTitle;
  $("[data-track-artist]").textContent = config.songArtist;

  const grid = $("[data-reason-grid]");
  config.messages.forEach((message, index) => {
    const card = document.createElement("button");
    const number = String(index + 1).padStart(2, "0");
    card.className = "reason-card";
    card.type = "button";
    card.setAttribute("aria-pressed", "false");
    card.setAttribute("aria-label", "Reason " + number + ". Tap to reveal.");
    card.style.setProperty("--card-index", String(index));
    card.innerHTML = '<span class="card-face card-front"><span class="card-number">' + number +
      '</span><span class="card-flower" aria-hidden="true">' + (index % 3 === 0 ? "✳" : index % 3 === 1 ? "✦" : "♡") +
      '</span><span class="card-label">EIN GRUND<br>ZUM FEIERN</span><span class="card-turn">DRÜCKE ZUM SEHEN ↗</span></span>' +
      '<span class="card-face card-back"><span class="back-number">' + number +
      '</span><span class="back-message"></span><span class="back-heart" aria-hidden="true">♡</span></span>';
    $(".back-message", card).textContent = message;
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
      card.setAttribute("aria-label", "Reason " + number + (flipped ? ": " + message + ". Drücken, um zu schließen." : ". Drücken, um zu revealen."));
    });
    grid.appendChild(card);
  });

  const targetDate = new Date(config.countdownTarget || config.celebrationDate || config.birthdayDate);
  const note = $("[data-countdown-note]");
  const timeFields = {
    days: $("[data-time='days']"),
    hours: $("[data-time='hours']"),
    minutes: $("[data-time='minutes']"),
    seconds: $("[data-time='seconds']")
  };
  function updateCountdown() {
    if (Number.isNaN(targetDate.getTime())) {
      note.textContent = "Set your countdown date in config.js";
      return;
    }
    const remaining = Math.max(0, targetDate.getTime() - Date.now());
    const units = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor((remaining / 3600000) % 24),
      minutes: Math.floor((remaining / 60000) % 60),
      seconds: Math.floor((remaining / 1000) % 60)
    };
    Object.keys(units).forEach((unit) => {
      timeFields[unit].textContent = unit === "days" ? String(units[unit]).padStart(3, "0") : String(units[unit]).padStart(2, "0");
    });
    note.textContent = remaining === 0 ? "It's celebration time!" : "UNTIL THE BIG DAY";
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const menuToggle = $(".menu-toggle");
  const nav = $(".site-nav");
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });
  $$(".site-nav a").forEach((link) => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }));

  const themeToggle = $(".theme-toggle");
  themeToggle.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark-theme");
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.querySelector("span").textContent = dark ? "☀" : "☾";
  });

  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const audio = $("[data-audio]");
  const playButton = $(".play-button");
  const playerMessage = $("[data-player-message]");
  const progress = $(".progress");
  const volume = $(".volume-control input");
  const currentTime = $("[data-current-time]");
  const duration = $("[data-duration]");
  audio.volume = Number(volume.value);
  const isFilePreview = window.location.protocol === "file:";
  if (isFilePreview) {
    playerMessage.textContent = "For local playback, open this page through a local web server (see README) or GitHub Pages.";
  }
  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";
    return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
  }
  function showAudioError() {
    const errorCode = audio.error && audio.error.code;
    if (isFilePreview) {
      playerMessage.textContent = "Your browser blocks local-file audio. Open the site through a local web server or GitHub Pages.";
    } else if (errorCode === 4) {
      playerMessage.textContent = "The audio file was found but this browser cannot decode it. Use a standard MP3 audio file.";
    } else {
      playerMessage.textContent = "Could not load " + config.musicFile + ". Check the file path and try again.";
    }
  }
  playButton.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => {
        showAudioError();
      });
    } else {
      audio.pause();
    }
  });
  audio.addEventListener("play", () => {
    playButton.setAttribute("aria-label", "Pause music");
    $(".play-icon", playButton).textContent = "Ⅱ";
    $(".player-card").classList.add("is-playing");
    playerMessage.textContent = "";
  });
  audio.addEventListener("pause", () => {
    playButton.setAttribute("aria-label", "Play music");
    $(".play-icon", playButton).textContent = "▶";
    $(".player-card").classList.remove("is-playing");
  });
  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
    if (!isFilePreview) playerMessage.textContent = "";
  });
  audio.addEventListener("timeupdate", () => {
    currentTime.textContent = formatTime(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) progress.value = String((audio.currentTime / audio.duration) * 100);
  });
  audio.addEventListener("ended", () => { progress.value = "0"; });
  audio.addEventListener("error", showAudioError);
  progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  });
  volume.addEventListener("input", () => { audio.volume = Number(volume.value); });
  audio.src = config.musicFile;

  const overlay = $("[data-surprise-overlay]");
  const surpriseButton = $(".surprise-button");
  const closeButton = $(".surprise-close");
  const closeSurprise = () => {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("surprise-open");
    if (lastFocusedElement) lastFocusedElement.focus();
  };
  const openSurprise = () => {
    lastFocusedElement = document.activeElement;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("surprise-open");
    $(".confetti-layer", overlay).replaceChildren();
    const colors = ["#e6b6b5", "#f7e6cb", "#c18c7c", "#fffaf5", "#d9c2d7"];
    for (let i = 0; i < 90; i += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti-piece";
      piece.style.setProperty("--x", Math.random() * 100 + "vw");
      piece.style.setProperty("--delay", Math.random() * 1.8 + "s");
      piece.style.setProperty("--duration", 2.8 + Math.random() * 2.6 + "s");
      piece.style.setProperty("--rotation", Math.random() * 900 - 450 + "deg");
      piece.style.setProperty("--piece-color", colors[i % colors.length]);
      $(".confetti-layer", overlay).appendChild(piece);
    }
    closeButton.focus();
  };
  surpriseButton.addEventListener("click", openSurprise);
  $(".surprise-again").addEventListener("click", openSurprise);
  closeButton.addEventListener("click", closeSurprise);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeSurprise();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) closeSurprise();
    if (event.key === "Tab" && overlay.classList.contains("is-open")) {
      event.preventDefault();
      (document.activeElement === closeButton ? $(".surprise-again") : closeButton).focus();
    }
  });

  const toast = $("[data-toast]");
  const title = $(".hero-title");
  title.addEventListener("click", () => {
    sparkleCount += 1;
    window.clearTimeout(sparkleTimer);
    if (sparkleCount >= 3) {
      sparkleCount = 0;
      document.body.classList.add("sparkle-party");
      toast.textContent = "Extra Glitzer nur für dich ✦";
      toast.classList.add("is-visible");
      window.setTimeout(() => {
        document.body.classList.remove("sparkle-party");
        toast.classList.remove("is-visible");
      }, 2400);
    } else {
      sparkleTimer = window.setTimeout(() => { sparkleCount = 0; }, 1200);
    }
  });
  title.setAttribute("tabindex", "0");
  title.setAttribute("aria-label", name + ". Drücke 3 Mal, um eine Überraschung zu sehen.");
  title.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      title.click();
    }
  });
})();
