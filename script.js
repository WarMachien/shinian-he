(() => {
  const I18N = {
    de: {
      nav_bio: "Biografie",
      nav_disc: "Diskografie",
      nav_pub: "Publikationen",
      nav_contact: "Kontakt",
      hero_eyebrow: "Pianist",
      hero_subtitle: "Konzertpianistin · Wien",
      hero_enter: "Enter",
      hero_listen: "Neues Album hören",
      bio_script: "Biografie",
      bio_heading: "Shinian He",
      bio_role: "Pianistin",
      disc_script: "Diskografie",
      disc_heading: "Aktuelle Veröffentlichung",
      disc_platforms: "Anhören & Kaufen",
      disc_all_links: "Alle Plattformen",
      pub_script: "Publikationen",
      pub_heading: "Forschung & Fachbuch",
      pub_desc: "Weltweit publizierte und mehrsprachig übersetzte Facharbeit zum Thema Mentales Training im Klavierspiel. Die Arbeit untersucht praxisnah, wie gezielte mentale Strategien das Üben, die Bühnensicherheit und die musikalische Gestaltung unterstützen können.",
      pub_buy: "Auf Amazon ansehen",
      pub_copy_isbn: "ISBN kopieren",
      contact_script: "Kontakt",
      contact_heading: "Konzert- & Presseanfragen",
      contact_sub: "Für Konzertengagements, Kammermusikprojekte und Presseanfragen wenden Sie sich bitte direkt per E-Mail an:",
      contact_write: "E-Mail schreiben",
      contact_copy: "E-Mail kopieren",
      footer_imprint: "Impressum",
      footer_privacy: "Datenschutz"
    },
    en: {
      nav_bio: "Biography",
      nav_disc: "Discography",
      nav_pub: "Publications",
      nav_contact: "Contact",
      hero_eyebrow: "Pianist",
      hero_subtitle: "Concert Pianist · Vienna",
      hero_enter: "Enter",
      hero_listen: "Listen to New Release",
      bio_script: "Biography",
      bio_heading: "Shinian He",
      bio_role: "Pianist",
      disc_script: "Discography",
      disc_heading: "Latest Release",
      disc_platforms: "Listen & Buy",
      disc_all_links: "All Platforms",
      pub_script: "Publications",
      pub_heading: "Research & Book",
      pub_desc: "Internationally published and translated academic study on Mental Training in Piano Playing. The work explores how targeted mental strategies support practice, stage confidence, and musical expression.",
      pub_buy: "View on Amazon",
      pub_copy_isbn: "Copy ISBN",
      contact_script: "Contact",
      contact_heading: "Concert & Press Inquiries",
      contact_sub: "For concert engagements, chamber music projects, and press inquiries, please get in touch directly via email:",
      contact_write: "Send Email",
      contact_copy: "Copy Email",
      footer_imprint: "Imprint",
      footer_privacy: "Privacy Policy"
    }
  };

  const LEGAL_CONTENT = {
    impressum: {
      de: {
        title: "Impressum",
        html: `
          <p><strong>Angaben gemäß § 25 MedienG / § 5 ECG</strong></p>
          <p>Shinian He<br>1110 Wien, Österreich</p>
          <h3>Kontakt</h3>
          <p>E-Mail: <a href="mailto:shinianklavier@gmail.com">shinianklavier@gmail.com</a></p>
          <h3>Urheberrecht</h3>
          <p>Die Inhalte dieser Website (Texte, Fotografien, Grafiken) unterliegen dem Urheberrecht. Eine Vervielfältigung oder Verwendung bedarf der vorherigen schriftlichen Zustimmung.</p>
          <h3>Haftung für Links</h3>
          <p>Diese Website enthält Links zu externen Streaming- und Vertriebsplattformen (u. a. Spotify, Apple Music, TIDAL, YouTube Music, Qobuz, Amazon, Deezer, Artistcamp), auf deren Inhalte kein Einfluss besteht.</p>
        `
      },
      en: {
        title: "Imprint",
        html: `
          <p><strong>Information according to Austrian law (§ 25 MedienG / § 5 ECG)</strong></p>
          <p>Shinian He<br>1110 Vienna, Austria</p>
          <h3>Contact</h3>
          <p>Email: <a href="mailto:shinianklavier@gmail.com">shinianklavier@gmail.com</a></p>
          <h3>Copyright</h3>
          <p>All content on this website (texts, photographs, graphics) is protected by copyright. Any reproduction or redistribution requires prior written permission.</p>
          <h3>External Links</h3>
          <p>This website links to external streaming and retail platforms (including Spotify, Apple Music, TIDAL, YouTube Music, Qobuz, Amazon, Deezer, Artistcamp) whose content is outside our control.</p>
        `
      }
    },
    datenschutz: {
      de: {
        title: "Datenschutz",
        html: `
          <p>Der Schutz Ihrer persönlichen Daten ist mir ein besonderes Anliegen. Diese Website speichert selbst keine Tracking-Cookies und erhebt keine personenbezogenen Daten durch eigene Formulare.</p>
          <h3>Externe Dienste &amp; Einbettungen</h3>
          <p>Beim Laden des eingebetteten Spotify-Players sowie von Google Fonts werden technisch bedingt Daten (wie Ihre IP-Adresse) an den jeweiligen Anbieter übermittelt.</p>
          <h3>Lokale Speicherung</h3>
          <p>Ihre gewählte Anzeigesprache (DE/EN) wird ausschließlich lokal im Browser (<code>localStorage</code>) gespeichert.</p>
          <h3>Kontakt</h3>
          <p>Bei Fragen zum Datenschutz wenden Sie sich bitte an <a href="mailto:shinianklavier@gmail.com">shinianklavier@gmail.com</a>.</p>
        `
      },
      en: {
        title: "Privacy Policy",
        html: `
          <p>This website does not use tracking cookies or collect personal data through contact forms.</p>
          <h3>External Services &amp; Embeds</h3>
          <p>When loading the embedded Spotify player and Google Fonts, technical data (such as your IP address) may be transmitted to those providers.</p>
          <h3>Local Storage</h3>
          <p>Your selected display language (DE/EN) is stored solely in your browser via <code>localStorage</code>.</p>
          <h3>Contact</h3>
          <p>If you have any privacy-related questions, please contact <a href="mailto:shinianklavier@gmail.com">shinianklavier@gmail.com</a>.</p>
        `
      }
    }
  };

  /* ---------------- Full-Page Damped Scroll Engine ---------------- */
  const track = document.getElementById("fullpage-track");
  const viewport = document.getElementById("fullpage-viewport");
  const sections = Array.from(document.querySelectorAll(".fp-section"));
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const dots = Array.from(document.querySelectorAll(".fp-dot"));
  const counterCurrent = document.getElementById("fp-current");
  const modal = document.getElementById("legal-modal");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  const TOTAL_PAGES = sections.length;
  const LOCK_MS = 920;
  let currentIndex = 0;
  let isAnimating = false;
  let lockTimer = null;

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function closeMobileMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  }

  function goToPage(index, options = {}) {
    const target = Math.max(0, Math.min(TOTAL_PAGES - 1, index));
    if (target === currentIndex && !options.force) return;

    currentIndex = target;
    track.style.setProperty("--page-index", String(target));

    sections.forEach((sec, i) => {
      sec.classList.toggle("is-active", i === target);
    });

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", Number(link.getAttribute("data-go-page")) === target);
    });

    dots.forEach((dot) => {
      dot.classList.toggle("is-active", Number(dot.getAttribute("data-go-page")) === target);
    });

    if (counterCurrent) {
      counterCurrent.textContent = pad2(target + 1);
    }

    header.classList.toggle("is-scrolled", target > 0);

    const targetId = sections[target]?.id;
    if (targetId && history.replaceState && !options.skipHash) {
      history.replaceState(null, "", `#${targetId}`);
    }

    closeMobileMenu();

    if (!options.skipLock) {
      isAnimating = true;
      clearTimeout(lockTimer);
      lockTimer = setTimeout(() => {
        isAnimating = false;
      }, LOCK_MS);
    }
  }

  // Click bindings for any [data-go-page] control
  document.querySelectorAll("[data-go-page]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const idx = Number(el.getAttribute("data-go-page"));
      if (Number.isInteger(idx)) {
        e.preventDefault();
        goToPage(idx);
      }
    });
  });

  // Check if active section can still scroll internally
  function canScrollInternally(sec, direction) {
    if (!sec) return false;
    const hasOverflow = sec.scrollHeight > sec.clientHeight + 2;
    if (!hasOverflow) return false;
    if (direction > 0) {
      return sec.scrollTop + sec.clientHeight < sec.scrollHeight - 2;
    }
    return sec.scrollTop > 2;
  }

  // Wheel / Trackpad damped paging
  window.addEventListener(
    "wheel",
    (e) => {
      if (!modal.hidden) return;
      if (Math.abs(e.deltaY) < 18) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const activeSec = sections[currentIndex];
      if (canScrollInternally(activeSec, direction)) return;

      e.preventDefault();
      if (isAnimating) return;

      goToPage(currentIndex + direction);
    },
    { passive: false }
  );

  // Touch swipe paging
  let touchStartY = null;
  let touchStartX = null;

  viewport.addEventListener(
    "touchstart",
    (e) => {
      if (!modal.hidden || e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartX = e.touches[0].clientX;
    },
    { passive: true }
  );

  viewport.addEventListener(
    "touchend",
    (e) => {
      if (touchStartY === null || !modal.hidden) return;
      const dy = touchStartY - e.changedTouches[0].clientY;
      const dx = touchStartX - e.changedTouches[0].clientX;
      touchStartY = null;
      touchStartX = null;

      if (Math.abs(dy) < 45 || Math.abs(dy) < Math.abs(dx)) return;
      const direction = dy > 0 ? 1 : -1;
      const activeSec = sections[currentIndex];
      if (canScrollInternally(activeSec, direction)) return;
      if (isAnimating) return;

      goToPage(currentIndex + direction);
    },
    { passive: true }
  );

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!modal.hidden) closeModal();
      if (!mobileNav.hidden) closeMobileMenu();
      return;
    }

    if (!modal.hidden) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && tag !== "BUTTON" && tag !== "A")) {
      const activeSec = sections[currentIndex];
      if (!canScrollInternally(activeSec, 1)) {
        e.preventDefault();
        if (!isAnimating) goToPage(currentIndex + 1);
      }
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      const activeSec = sections[currentIndex];
      if (!canScrollInternally(activeSec, -1)) {
        e.preventDefault();
        if (!isAnimating) goToPage(currentIndex - 1);
      }
    } else if (e.key === "Home") {
      e.preventDefault();
      if (!isAnimating) goToPage(0);
    } else if (e.key === "End") {
      e.preventDefault();
      if (!isAnimating) goToPage(TOTAL_PAGES - 1);
    }
  });

  // Mobile menu toggle
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mobileNav.hidden = expanded;
  });

  // Sync initial hash
  const initialHash = window.location.hash.replace("#", "");
  const initialIdx = sections.findIndex((sec) => sec.id === initialHash);
  goToPage(initialIdx >= 0 ? initialIdx : 0, { force: true, skipLock: true, skipHash: true });

  /* ---------------- Language Switcher ---------------- */
  let currentLang = "de";
  try {
    const saved = localStorage.getItem("shinian_lang");
    if (saved === "de" || saved === "en") currentLang = saved;
  } catch (_) {}

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("shinian_lang", lang);
    } catch (_) {}

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-lang-panel]").forEach((panel) => {
      panel.hidden = panel.getAttribute("data-lang-panel") !== lang;
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      if (btn.hasAttribute("aria-pressed")) btn.setAttribute("aria-pressed", String(active));
      if (btn.hasAttribute("aria-selected")) btn.setAttribute("aria-selected", String(active));
    });
  }

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  /* ---------------- Toast & Copy ---------------- */
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      const msg = btn.getAttribute(`data-copy-msg-${currentLang}`) || text;
      try {
        await navigator.clipboard.writeText(text);
        showToast(msg);
      } catch (_) {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast(msg);
      }
    });
  });

  /* ---------------- Legal Modal ---------------- */
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  function openModal(type) {
    const content = LEGAL_CONTENT[type]?.[currentLang];
    if (!content) return;
    modalTitle.textContent = content.title;
    modalBody.innerHTML = content.html;
    modal.hidden = false;
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
  }

  document.querySelectorAll("[data-modal-open]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-modal-open")));
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  applyLanguage(currentLang);
})();
