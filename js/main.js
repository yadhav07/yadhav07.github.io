/* =========================================================
   Yadhav Vengadesh — portfolio behaviour
   Vanilla JS, no dependencies
   ========================================================= */
(function () {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ---------------------------------------------------------
     Project case study data
     --------------------------------------------------------- */
  const projects = {
    farm: {
      fig: "FIG. 01",
      index: "01 / 06",
      type: "Multi-modal AI system",
      title: "Farm Advisory Platform",
      summary:
        "An agronomy copilot that fuses soil telemetry, leaf photos and live weather into ranked, plain-language actions a farmer can act on the same day.",
      role: "ML engineering · full-stack development",
      stack: "Python, scikit-learn, PyTorch, Flask, weather API",
      year: "2025",
      build:
        "I designed the data path first: sensor readings, leaf images and weather forecasts each normalise into one feature layer, then three models vote on a ranked advisory. A Random Forest reads soil and weather, an EfficientNet-B0 backbone classifies leaf disease, and a small CNN forecasts short-term weather. Flask stitches the models together behind a lightweight interface built for low-bandwidth field use, with an ESP32-ready ingestion path.",
      highlights: [
        "Random Forest soil model reaching an F1 score of 0.94",
        "EfficientNet-B0 leaf disease classifier at 97.62% accuracy",
        "Weather CNN with 84.88% forecast accuracy",
        "Single advisory output that combines all three signals",
      ],
      metrics: [
        { value: "97.62%", label: "Leaf disease accuracy" },
        { value: "0.94", label: "Soil model F1 score" },
        { value: "84.88%", label: "Weather model accuracy" },
        { value: "03", label: "Models fused per advisory" },
      ],
      link: "https://github.com/yadhav07/farm-advisory-platform",
      linkLabel: "View on GitHub",
      image: "assets/work/farm.svg",
      alt: "Farm Advisory Platform poster with field sensor rings, a leaf mark and model accuracy figures",
    },

    anomaly: {
      fig: "FIG. 02",
      index: "02 / 06",
      type: "Agentic ML pipeline",
      title: "Anomaly Intelligence",
      summary:
        "A five-layer agent that takes any messy dataset and returns validated features, ranked anomaly scores and a report that explains why each point was flagged.",
      role: "AI engineering · pipeline architecture",
      stack: "LangGraph, Streamlit, scikit-learn, MLflow",
      year: "2025",
      build:
        "The framework is structured as a graph of specialist agents rather than one monolith. Ingestion profiles the data, cleaning repairs types and gaps, feature engineering proposes transforms, detection compares statistical and learned detectors, and a reporting agent writes the findings in plain language. Each stage can validate the previous one and retry, which is where the self-repairing behaviour comes from. Runs and metrics are tracked so experiments stay reproducible.",
      highlights: [
        "Five-layer LangGraph pipeline with stage-level validation",
        "Self-repairing cleaning and feature stages",
        "Side-by-side statistical and learned anomaly detectors",
        "Explainable natural-language report for every run",
      ],
      metrics: [
        { value: "05", label: "Agent layers" },
        { value: "∞", label: "Dataset shapes accepted" },
        { value: "MLflow", label: "Experiment tracking" },
        { value: "Streamlit", label: "Interactive surface" },
      ],
      link: "https://github.com/yadhav07/Anomoly-Detection-Framework",
      linkLabel: "View on GitHub",
      image: "assets/work/anomaly.svg",
      alt: "Anomaly Intelligence poster showing a five-layer pipeline and an anomaly score chart",
    },

    mealify: {
      fig: "FIG. 03",
      index: "03 / 06",
      type: "Full-stack web app",
      title: "Mealify",
      summary:
        "A recipe platform that randomises dinner, remembers favourites and keeps every user's kitchen personal — built end to end on the MERN stack.",
      role: "Full-stack development · product design",
      stack: "React, Node.js, Express, MongoDB, JWT",
      year: "2025",
      build:
        "Mealify started as a cure for the daily 'what do we eat' loop. The API models recipes, users and saved collections in MongoDB, with JWT sessions protecting personal data. On the client, React handles discovery, a one-tap randomiser and a dashboard where saved recipes and preferences live. I kept the interface deliberately warm and low-friction — the whole point is to reduce decisions, not add another feed.",
      highlights: [
        "JWT-based authentication and protected routes",
        "One-tap randomised meal discovery",
        "Personal saved-recipe dashboard per user",
        "Responsive React interface built mobile-first",
      ],
      metrics: [
        { value: "MERN", label: "Full stack" },
        { value: "JWT", label: "Auth model" },
        { value: "1-tap", label: "Meal randomiser" },
        { value: "100%", label: "Responsive UI" },
      ],
      link: "https://github.com/yadhav07",
      linkLabel: "Explore GitHub",
      image: "assets/work/mealify.svg",
      alt: "Mealify poster showing a recipe app interface with a plate of food and saved recipe cards",
    },

    quarry: {
      fig: "FIG. 04",
      index: "04 / 06",
      type: "Geospatial analysis tool",
      title: "Quarry Depth Finder",
      summary:
        "Turns raw quarry raster data into a live depth model so engineers can plan a dig before the first bucket moves.",
      role: "Backend · data visualisation",
      stack: "Python, Flask, raster processing, dashboard",
      year: "2024",
      build:
        "Survey data rarely arrives tidy. The tool ingests raster elevation files, normalises the coordinate space, and computes depth against a reference surface. A processing layer handles the heavy maths while a Flask dashboard exposes cross-sections and depth bands in a way a site engineer can read at a glance. The interesting problem was not the model — it was making dense survey output feel obvious.",
      highlights: [
        "Automated raster ingestion and normalisation",
        "Depth calculation against a reference surface",
        "Interactive dashboard with depth cross-sections",
        "Built for non-specialist site engineers",
      ],
      metrics: [
        { value: "Raster", label: "Input format" },
        { value: "Live", label: "Depth dashboard" },
        { value: "Python", label: "Processing core" },
        { value: "Flask", label: "Web layer" },
      ],
      link: "https://github.com/yadhav07",
      linkLabel: "Explore GitHub",
      image: "assets/work/quarry.svg",
      alt: "Quarry Depth Finder poster with topographic contour lines around a survey target",
    },

    mentorship: {
      fig: "FIG. 05",
      index: "05 / 06",
      type: "Professional networking portal",
      title: "Mentorship Platform",
      summary:
        "A trusted bridge between students and retired industry experts — profiles, matching and secure conversations in one calm portal.",
      role: "Full-stack development · product design",
      stack: "React, Node.js, Express, MongoDB",
      year: "2025",
      build:
        "The design question was trust. Mentors are experienced professionals donating their time; students need a low-pressure way in. The platform separates rich mentor profiles from a guided request flow, then keeps conversations inside a protected space rather than exposing personal contact details. Express APIs handle matching and messaging, MongoDB stores profile and session data, and React keeps the experience clear on a phone.",
      highlights: [
        "Structured mentor and student profiles",
        "Guided matching based on interest and field",
        "Secure in-platform conversation flow",
        "Designed for low-friction first contact",
      ],
      metrics: [
        { value: "2-sided", label: "Marketplace" },
        { value: "MERN", label: "Stack" },
        { value: "Secure", label: "Messaging flow" },
        { value: "Mobile", label: "First design" },
      ],
      link: "https://github.com/yadhav07",
      linkLabel: "Explore GitHub",
      image: "assets/work/mentorship.svg",
      alt: "Mentorship Platform poster showing a network of mentor and student profile nodes",
    },

    wifi: {
      fig: "FIG. 06",
      index: "06 / 06",
      type: "Machine learning web tool",
      title: "WiFi Signal IQ",
      summary:
        "Reads a room's WiFi fingerprint, predicts the bandwidth class you will actually get, then tells you which variables are worth changing.",
      role: "ML engineering · interface",
      stack: "Flask, scikit-learn, pandas",
      year: "2025",
      build:
        "Most signal apps show bars; they rarely explain them. This tool collects measurable network features, trains three candidate models and compares their behaviour before promoting the best one. The Flask interface accepts a fingerprint and returns both a predicted bandwidth class and the features that moved the prediction most. It is a small demonstration of a larger idea: predictions are more useful when they point at an action.",
      highlights: [
        "Gradient Boosting, Random Forest and Logistic Regression compared",
        "Bandwidth class prediction from a WiFi fingerprint",
        "Feature-level explanation behind each result",
        "Actionable advice rather than a raw score",
      ],
      metrics: [
        { value: "03", label: "Models compared" },
        { value: "GB", label: "Best-performing model" },
        { value: "Flask", label: "Web surface" },
        { value: "Action", label: "Output type" },
      ],
      link: "https://github.com/yadhav07/wifi-category-predictor",
      linkLabel: "View on GitHub",
      image: "assets/work/wifi.svg",
      alt: "WiFi Signal IQ poster with signal arcs and a predicted bandwidth readout",
    },
  };

  /* ---------------------------------------------------------
     Intro overlay
     --------------------------------------------------------- */
  const intro = $("#intro");
  if (intro) {
    const seen = (() => {
      try {
        return sessionStorage.getItem("yv-intro-seen") === "1";
      } catch (err) {
        return false;
      }
    })();

    const dismiss = () => {
      if (!intro || intro.classList.contains("is-done")) return;
      intro.classList.add("is-done");
      window.setTimeout(() => intro.remove(), 1000);
      try {
        sessionStorage.setItem("yv-intro-seen", "1");
      } catch (err) {
        /* storage unavailable — no problem */
      }
    };

    if (seen || reduceMotion) {
      intro.remove();
    } else {
      window.setTimeout(dismiss, 1450);
      window.addEventListener("load", () => window.setTimeout(dismiss, 350), { once: true });
    }
  }

  /* ---------------------------------------------------------
     Custom cursor
     --------------------------------------------------------- */
  const cursor = $(".cursor");
  if (cursor && window.matchMedia("(pointer: fine) and (hover: hover)").matches && !reduceMotion) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let raf = null;
    let visible = false;

    const render = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      raf = window.requestAnimationFrame(render);
    };

    const show = () => {
      if (!visible) {
        visible = true;
        cursor.style.opacity = "1";
      }
    };

    document.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;
        targetX = event.clientX;
        targetY = event.clientY;
        show();
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      visible = false;
      cursor.style.opacity = "0";
    });
    document.addEventListener("mouseenter", show);

    document.addEventListener("pointerover", (event) => {
      const interactive = event.target.closest("a, button, [data-project], .project-media");
      cursor.classList.toggle("is-hover", Boolean(interactive));
    });

    document.addEventListener("pointerdown", () => cursor.classList.add("is-down"));
    document.addEventListener("pointerup", () => cursor.classList.remove("is-down"));

    cursor.style.opacity = "0";
    root.classList.add("has-cursor");
    render();
    if (raf) {
      // keep reference for cleanup on pagehide (not strictly needed)
      window.addEventListener("pagehide", () => window.cancelAnimationFrame(raf), { once: true });
    }
  }

  /* ---------------------------------------------------------
     Scroll progress + nav state
     --------------------------------------------------------- */
  const nav = $("#nav");
  const progress = $(".scroll-progress i");
  const navLinks = $$(".nav-links a");
  const sectionIds = ["work", "services", "about", "contact"];
  let ticking = false;

  const setActiveNav = () => {
    let active = "";
    const marker = window.innerHeight * 0.38;
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= marker) active = id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === active);
    });
  };

  const onScroll = () => {
    const y = window.scrollY;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;

    if (progress) {
      const ratio = max > 0 ? Math.min(y / max, 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }

    if (nav) {
      nav.classList.toggle("is-scrolled", y > 24 && !root.classList.contains("is-locked"));
    }

    setActiveNav();
    ticking = false;
  };

  const requestScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  };

  window.addEventListener("scroll", requestScroll, { passive: true });
  window.addEventListener("resize", requestScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------- */
  const revealEls = $$("[data-reveal]");
  revealEls.forEach((el) => {
    const group = Array.from(el.parentElement ? el.parentElement.children : []).filter(
      (child) => child.hasAttribute("data-reveal")
    );
    const index = Math.max(group.indexOf(el), 0);
    el.style.setProperty("--reveal-delay", `${Math.min(index, 6) * 65}ms`);
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    root.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------------------------------------------------------
     Menu
     --------------------------------------------------------- */
  const menu = $("#menu");
  const menuBtn = $(".nav-menu");
  const menuLinks = $$(".menu a");

  const focusables = (container) =>
    $$(
      'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
      container
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);

  const trapFocus = (container, event) => {
    const items = focusables(container);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  let menuReturnFocus = null;

  const openMenu = () => {
    if (!menu || !menuBtn) return;
    menuReturnFocus = document.activeElement;
    menu.hidden = false;
    nav && nav.classList.remove("is-hidden");
    nav && nav.classList.add("is-menu-open");
    root.classList.add("is-locked");
    const label = $("span", menuBtn);
    if (label) label.textContent = "Close";
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close menu");
    window.requestAnimationFrame(() => {
      menu.classList.add("is-open");
      const firstLink = $(".menu-links a");
      firstLink && firstLink.focus({ preventScroll: true });
    });
  };

  const closeMenu = (restoreFocus) => {
    if (!menu || !menuBtn) return;
    menu.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
    const label = $("span", menuBtn);
    if (label) label.textContent = "Menu";
    nav && nav.classList.remove("is-menu-open");
    root.classList.remove("is-locked");
    if (restoreFocus !== false) {
      const target = menuReturnFocus && document.contains(menuReturnFocus) ? menuReturnFocus : menuBtn;
      target.focus({ preventScroll: true });
    }
    window.setTimeout(() => {
      if (!menu.classList.contains("is-open")) menu.hidden = true;
    }, 400);
  };

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
      if (menuBtn.getAttribute("aria-expanded") === "true") closeMenu();
      else openMenu();
    });

    menuLinks.forEach((link) => link.addEventListener("click", () => closeMenu(false)));

    menu.addEventListener("keydown", (event) => {
      if (event.key === "Tab") trapFocus(menu, event);
    });
  }

  /* ---------------------------------------------------------
     Case study modal
     --------------------------------------------------------- */
  const modal = $("#case-modal");
  const caseScroll = $("#case-scroll");
  const caseImg = $("#case-img");
  let modalReturnFocus = null;
  let modalTimer = null;

  const fillCase = (project) => {
    $("#case-fig").textContent = project.fig;
    $("#case-index").textContent = project.index;
    $("#case-type").textContent = project.type;
    $("#case-title").textContent = project.title;
    $("#case-summary").textContent = project.summary;
    $("#case-role").textContent = project.role;
    $("#case-stack").textContent = project.stack;
    $("#case-year").textContent = project.year;
    $("#case-build").textContent = project.build;

    if (caseImg) {
      caseImg.src = project.image;
      caseImg.alt = project.alt;
    }

    const highlights = $("#case-highlights");
    highlights.textContent = "";
    project.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      highlights.appendChild(li);
    });

    const metrics = $("#case-metrics");
    metrics.textContent = "";
    project.metrics.forEach((metric) => {
      const box = document.createElement("div");
      const value = document.createElement("b");
      const label = document.createElement("span");
      value.textContent = metric.value;
      label.textContent = metric.label;
      box.append(value, label);
      metrics.appendChild(box);
    });

    const link = $("#case-link");
    if (link) {
      link.href = project.link;
      $("#case-link-label").textContent = project.linkLabel;
    }
  };

  const openCase = (key, trigger) => {
    const project = projects[key];
    if (!modal || !project) return;
    if (modalTimer) {
      window.clearTimeout(modalTimer);
      modalTimer = null;
    }
    if (menu && menuBtn && menuBtn.getAttribute("aria-expanded") === "true") closeMenu(false);

    modalReturnFocus = trigger || document.activeElement;
    fillCase(project);
    modal.hidden = false;
    root.classList.add("is-locked");
    if (nav) nav.classList.remove("is-hidden");

    if (caseScroll) caseScroll.scrollTop = 0;

    window.requestAnimationFrame(() => {
      modal.classList.add("is-open");
      const closeBtn = $(".case-close", modal);
      closeBtn && closeBtn.focus({ preventScroll: true });
    });
  };

  const closeCase = () => {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    root.classList.remove("is-locked");
    if (nav) nav.classList.remove("is-hidden");
    if (modalReturnFocus && document.contains(modalReturnFocus)) {
      modalReturnFocus.focus({ preventScroll: true });
    } else {
      const fallback = $(".nav-menu") || $(".nav-resume");
      fallback && fallback.focus({ preventScroll: true });
    }

    modalTimer = window.setTimeout(() => {
      modal.hidden = true;
      modalTimer = null;
    }, 360);
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project]");
    if (trigger) {
      event.preventDefault();
      openCase(trigger.dataset.project, trigger);
      return;
    }
    const closer = event.target.closest("[data-close]");
    if (closer && modal && modal.contains(closer)) closeCase();
  });

  if (modal) {
    modal.addEventListener("keydown", (event) => {
      if (event.key === "Tab") trapFocus(modal, event);
    });
  }

  /* Escape closes the topmost layer */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (modal && !modal.hidden) {
      closeCase();
      return;
    }
    if (menu && !menu.hidden) closeMenu();
  });

  /* ---------------------------------------------------------
     Copy email
     --------------------------------------------------------- */
  const copyButtons = $$("[data-copy]");
  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const text = button.getAttribute("data-copy");
      if (!text) return;
      let copied = false;
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (err) {
        const field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        try {
          copied = document.execCommand("copy");
        } catch (error) {
          copied = false;
        }
        field.remove();
      }

      if (!copied) return;
      const label = $(".copy-label", button);
      const original = label ? label.textContent : "Copy email";
      button.classList.add("is-copied");
      if (label) label.textContent = "Copied ✓";
      window.setTimeout(() => {
        button.classList.remove("is-copied");
        if (label) label.textContent = original;
      }, 1800);
    });
  });

  /* ---------------------------------------------------------
     Footer year
     --------------------------------------------------------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------
     Anchor scrolling: close menu, don't leave nav hidden
     --------------------------------------------------------- */
  document.addEventListener("click", (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const id = anchor.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    if (nav) nav.classList.remove("is-hidden");
    if (reduceMotion) {
      event.preventDefault();
      target.scrollIntoView();
      window.history.pushState(null, "", id);
    }
  });
})();
