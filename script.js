/* ==========================================================================
   AUREX LABS — Christmas Website Beta (v0.1.0)
   Pure Vanilla JavaScript · Lightweight · Accessible · Offline-Safe
   ========================================================================== */

(function () {
  "use strict";

  const WELCOME_KEY = "aurex_welcome_seen_v010";
  const OFFICIAL_EMAIL = "aurexlabs77@gmail.com";
  const prefersReducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
  const isSmallScreen = window.matchMedia
    ? window.matchMedia("(max-width: 820px)").matches
    : window.innerWidth <= 820;

  /* ------------------------------------------------------------------------
     1. Utilities — safe sessionStorage access (works even in strict privacy)
     ------------------------------------------------------------------------ */
  function getSessionFlag(key) {
    try {
      return window.sessionStorage.getItem(key) === "1";
    } catch (_) {
      return false;
    }
  }

  function setSessionFlag(key) {
    try {
      window.sessionStorage.setItem(key, "1");
    } catch (_) {
      /* Storage blocked — graceful no-op */
    }
  }

  /* ------------------------------------------------------------------------
     2. Christmas Welcome & Loading Overlay (index.html only, once per session)
     ------------------------------------------------------------------------ */
  function initWelcomeOverlay() {
    const overlay = document.getElementById("welcome-overlay");
    if (!overlay) {
      document.body.classList.remove("welcome-active");
      return;
    }

    // Already shown during this session? Remove immediately without replay.
    if (getSessionFlag(WELCOME_KEY) || document.documentElement.classList.contains("welcome-skip")) {
      overlay.classList.add("is-hidden");
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("welcome-active");
      return;
    }

    const phaseLoading = document.getElementById("welcome-phase-loading");
    const phaseWelcome = document.getElementById("welcome-phase-welcome");
    const barFill = document.getElementById("welcome-progress-fill");
    const enterBtn = document.getElementById("welcome-enter-btn");

    document.body.classList.add("welcome-active");

    let transitioned = false;
    let progress = 8;

    function setProgress(val) {
      progress = Math.max(progress, Math.min(100, val));
      if (barFill) {
        barFill.style.width = progress + "%";
      }
    }

    function showWelcomePhase() {
      if (transitioned) return;
      transitioned = true;
      setProgress(100);

      if (phaseLoading) phaseLoading.classList.add("is-fading-out");

      window.setTimeout(function () {
        if (phaseLoading) phaseLoading.hidden = true;
        if (phaseWelcome) {
          phaseWelcome.hidden = false;
          // Trigger focus smoothly so keyboard users can press Enter right away
          if (enterBtn) {
            enterBtn.focus({ preventScroll: true });
          }
        }
      }, prefersReducedMotion ? 10 : 340);
    }

    function dismissOverlay() {
      setSessionFlag(WELCOME_KEY);
      overlay.classList.add("is-exiting");
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("welcome-active");

      // Ensure scroll position starts neatly at top without jump
      window.scrollTo(0, 0);

      // Reveal hero & trigger any visible observers right after transition
      window.setTimeout(function () {
        overlay.classList.add("is-hidden");
        triggerVisibleReveals();
      }, prefersReducedMotion ? 20 : 760);
    }

    if (enterBtn) {
      enterBtn.addEventListener("click", dismissOverlay);
    }

    // Smoothly step progress bar while page assets finish loading
    setProgress(24);
    const stepTimer = window.setInterval(function () {
      if (transitioned) {
        window.clearInterval(stepTimer);
        return;
      }
      if (progress < 86) {
        setProgress(progress + (isSmallScreen ? 18 : 14));
      }
    }, prefersReducedMotion ? 60 : 190);

    // Move to Welcome when document is ready (minimum dignified pause for visual polish)
    const minDuration = prefersReducedMotion ? 120 : 1250;
    const startTime = Date.now();

    function onReady() {
      const elapsed = Date.now() - startTime;
      const wait = Math.max(0, minDuration - elapsed);
      window.setTimeout(function () {
        window.clearInterval(stepTimer);
        showWelcomePhase();
      }, wait);
    }

    if (document.readyState === "complete") {
      onReady();
    } else {
      window.addEventListener("load", onReady, { once: true });
    }

    // Hard safety timeout: loading screen must NEVER get stuck!
    window.setTimeout(function () {
      window.clearInterval(stepTimer);
      showWelcomePhase();
    }, prefersReducedMotion ? 400 : 2800);
  }

  /* ------------------------------------------------------------------------
     3. Global Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
    }

    // Ensure consistent initial ARIA state
    setOpen(false);

    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyOpen);
    });

    // Close menu after selecting a page link
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    // Close when clicking outside navbar
    document.addEventListener("click", function (e) {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !menu.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        setOpen(false);
      }
    });

    // Close on Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    // Reset menu if resized to desktop width
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820 && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Smooth Internal Page Transitions (respects modified clicks & bfcache)
     ------------------------------------------------------------------------ */
  function initPageTransitions() {
    if (prefersReducedMotion) return;

    window.addEventListener("pageshow", function () {
      document.body.classList.remove("page-leaving");
    });

    document.querySelectorAll("a[href]").forEach(function (anchor) {
      const href = anchor.getAttribute("href");
      if (!href) return;
      if (
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("#") ||
        anchor.hasAttribute("target")
      ) {
        return;
      }

      anchor.addEventListener("click", function (e) {
        // Ignore ctrl/cmd/shift/middle click
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        // Ignore click pointing to current page
        const targetPath = href.replace(/^\.\//, "");
        const currentPath = window.location.pathname.split("/").pop() || "index.html";
        if (targetPath === currentPath) return;

        e.preventDefault();
        document.body.classList.add("page-leaving");
        window.setTimeout(function () {
          window.location.href = href;
        }, 210);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Lightweight Falling Snow Canvas (warm-visible on cream, pauses hidden)
     ------------------------------------------------------------------------ */
  function initSnowfall() {
    const canvas = document.getElementById("snow-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes = [];
    let rafId = null;
    let paused = false;

    const flakeCount = prefersReducedMotion
      ? 18
      : isSmallScreen
      ? 34
      : 58;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createFlake(initial) {
      const size = Math.random() < 0.72
        ? 1.5 + Math.random() * 2.4
        : 3.4 + Math.random() * 2.6;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -12 - Math.random() * 40,
        r: size,
        speedY: 0.38 + Math.random() * 0.78 + size * 0.06,
        swayAmp: 0.35 + Math.random() * 0.9,
        swaySpeed: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.42 + Math.random() * 0.48,
        tintGold: Math.random() < 0.24
      };
    }

    function seed() {
      flakes = [];
      for (let i = 0; i < flakeCount; i++) {
        flakes.push(createFlake(true));
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!prefersReducedMotion) {
          f.phase += f.swaySpeed;
          f.y += f.speedY;
          f.x += Math.sin(f.phase) * f.swayAmp;

          if (f.y > height + 16) {
            flakes[i] = createFlake(false);
          }
          if (f.x > width + 18) f.x = -12;
          if (f.x < -18) f.x = width + 12;
        }

        // Subtle warm outer halo so white snow reads clearly on cream beige
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r + 1.4, 0, Math.PI * 2);
        ctx.fillStyle = f.tintGold
          ? "rgba(216, 182, 106, " + (f.opacity * 0.22).toFixed(3) + ")"
          : "rgba(186, 174, 152, " + (f.opacity * 0.16).toFixed(3) + ")";
        ctx.fill();

        // Crisp luminous core
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.tintGold
          ? "rgba(255, 245, 214, " + (f.opacity * 0.9).toFixed(3) + ")"
          : "rgba(255, 255, 255, " + f.opacity.toFixed(3) + ")";
        ctx.fill();
      }
    }

    function loop() {
      if (paused || prefersReducedMotion) return;
      drawFrame();
      rafId = window.requestAnimationFrame(loop);
    }

    resize();
    seed();
    drawFrame();

    if (!prefersReducedMotion) {
      loop();
    }

    let resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resize();
        if (prefersReducedMotion) drawFrame();
      }, 150);
    }, { passive: true });

    // Pause animation completely when tab is hidden to save battery & CPU
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        paused = true;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        paused = false;
        if (!prefersReducedMotion && !rafId) {
          loop();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Periodic Flying Santa & Reindeer (special, calm pauses between flights)
     ------------------------------------------------------------------------ */
  function initSantaFlights() {
    if (prefersReducedMotion) return;
    const sleigh = document.getElementById("santa-sleigh");
    if (!sleigh) return;

    let direction = "ltr";
    let timer = null;

    function launchFlight() {
      if (document.hidden || document.body.classList.contains("welcome-active")) {
        timer = window.setTimeout(launchFlight, 5000);
        return;
      }

      sleigh.classList.remove("is-flying-ltr", "is-flying-rtl");
      // Force clean animation restart
      void sleigh.offsetWidth;
      sleigh.classList.add(direction === "ltr" ? "is-flying-ltr" : "is-flying-rtl");
      direction = direction === "ltr" ? "rtl" : "ltr";

      // 14s flight + 18–26s quiet pause between appearances
      const nextPause = 14000 + (18000 + Math.floor(Math.random() * 8000));
      timer = window.setTimeout(launchFlight, nextPause);
    }

    // First gentle cameo arrives shortly after the visitor enters
    timer = window.setTimeout(launchFlight, 4800);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden && timer) {
        window.clearTimeout(timer);
        timer = null;
      } else if (!document.hidden && !timer) {
        timer = window.setTimeout(launchFlight, 7000);
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal & Subtle Parallax
     ------------------------------------------------------------------------ */
  let revealObserver = null;

  function triggerVisibleReveals() {
    document.querySelectorAll(".reveal").forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add("is-visible");
      }
    });
  }

  function initScrollReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach(function (el) {
      revealObserver.observe(el);
    });

    // Guarantee initial above-the-fold items never stay hidden
    window.setTimeout(triggerVisibleReveals, 300);
  }

  function initParallax() {
    if (prefersReducedMotion || isSmallScreen) return;
    const root = document.documentElement;
    let ticking = false;

    function update() {
      const y = window.scrollY || 0;
      const clamped = Math.min(y, 900);
      root.style.setProperty("--parallax-garland", (clamped * 0.06).toFixed(1) + "px");
      root.style.setProperty("--parallax-tree-l", (-clamped * 0.04).toFixed(1) + "px");
      root.style.setProperty("--parallax-tree-r", (-clamped * 0.025).toFixed(1) + "px");
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     8. Animated Project Progress Bars (0% -> exact data-progress, e.g. 35%)
     ------------------------------------------------------------------------ */
  function initProgressBars() {
    const fills = document.querySelectorAll(".progress-fill[data-progress]");
    if (!fills.length) return;

    function fillBar(el) {
      if (el.dataset.animated === "true") return;
      el.dataset.animated = "true";
      const pct = Math.max(0, Math.min(100, Number(el.dataset.progress) || 0));
      el.style.width = pct + "%";
    }

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      fills.forEach(fillBar);
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            window.setTimeout(function () {
              fillBar(entry.target);
            }, 140);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    fills.forEach(function (el) { observer.observe(el); });

    // Safety fallback so bars always display accurate 35% even on short/instant views
    window.setTimeout(function () {
      fills.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          fillBar(el);
        }
      });
    }, 650);
  }

  /* ------------------------------------------------------------------------
     9. Copy Email Button (with clipboard fallback & live announcement)
     ------------------------------------------------------------------------ */
  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;

    const btnText = btn.querySelector("[data-copy-label]") || btn;
    const inlineFeedback = document.getElementById("copy-feedback");
    const toast = document.getElementById("toast");
    const iconCopy = btn.querySelector(".icon-copy");
    const iconCheck = btn.querySelector(".icon-check");
    const originalLabel = btnText.textContent.trim();
    let resetTimer = null;

    function showSuccess() {
      btn.classList.add("btn-copied");
      btnText.textContent = "Copied!";
      if (iconCopy) iconCopy.style.display = "none";
      if (iconCheck) iconCheck.style.display = "inline-block";

      if (inlineFeedback) {
        inlineFeedback.textContent = "Email address copied to clipboard.";
        inlineFeedback.classList.add("is-visible");
      }

      if (toast) {
        toast.textContent = "Copied " + OFFICIAL_EMAIL;
        toast.classList.add("is-visible");
      }

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        btn.classList.remove("btn-copied");
        btnText.textContent = originalLabel;
        if (iconCopy) iconCopy.style.display = "inline-block";
        if (iconCheck) iconCheck.style.display = "none";
        if (inlineFeedback) inlineFeedback.classList.remove("is-visible");
        if (toast) toast.classList.remove("is-visible");
      }, 2400);
    }

    function fallbackCopy(text) {
      return new Promise(function (resolve, reject) {
        try {
          const textarea = document.createElement("textarea");
          textarea.value = text;
          textarea.setAttribute("readonly", "");
          textarea.style.position = "fixed";
          textarea.style.top = "-9999px";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          const ok = document.execCommand("copy");
          document.body.removeChild(textarea);
          if (ok) resolve();
          else reject(new Error("execCommand failed"));
        } catch (err) {
          reject(err);
        }
      });
    }

    btn.addEventListener("click", function () {
      const targetEmail = btn.getAttribute("data-email") || OFFICIAL_EMAIL;

      const copyPromise =
        navigator.clipboard && window.isSecureContext
          ? navigator.clipboard.writeText(targetEmail).catch(function () {
              return fallbackCopy(targetEmail);
            })
          : fallbackCopy(targetEmail);

      copyPromise
        .then(showSuccess)
        .catch(function () {
          if (inlineFeedback) {
            inlineFeedback.textContent = "Please copy manually: " + targetEmail;
            inlineFeedback.classList.add("is-visible");
          }
          if (toast) {
            toast.textContent = targetEmail;
            toast.classList.add("is-visible");
          }
        });
    });
  }

  /* ------------------------------------------------------------------------
     10. Boot
     ------------------------------------------------------------------------ */
  function boot() {
    initWelcomeOverlay();
    initMobileNav();
    initPageTransitions();
    initSnowfall();
    initSantaFlights();
    initScrollReveals();
    initParallax();
    initProgressBars();
    initCopyEmail();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
