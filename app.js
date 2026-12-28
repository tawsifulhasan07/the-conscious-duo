/**
 * THE CONSCIOUS DUO — Page Renderer & Interactions
 * Reads all text from window.SITE_CONTENT (content.js).
 */
(function () {
  "use strict";

  const C = window.SITE_CONTENT;
  if (!C) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function studioMarkHtml(extraClass = "") {
    return `<span class="studio-mark ${extraClass}" aria-hidden="true"><span class="bar-solid"></span><span class="bar-outline"></span></span>`;
  }

  /**
   * Draws a deterministic QR-like placeholder pattern as inline SVG.
   * Deliberately NOT a scannable live code.
   */
  function qrPlaceholderSvg() {
    const size = 21;
    const cell = 10;
    const pad = 0;
    const rects = [];

    function drawFinder(ox, oy) {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 7; x++) {
          const isOuter = x === 0 || x === 6 || y === 0 || y === 6;
          const isInner = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          if (isOuter || isInner) {
            rects.push(
              `<rect x="${(ox + x) * cell + pad}" y="${(oy + y) * cell + pad}" width="${cell}" height="${cell}" fill="#F2EFE9" rx="1"/>`
            );
          }
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(size - 7, 0);
    drawFinder(0, size - 7);

    // Deterministic data modules (decorative placeholder grid)
    let seed = 7041;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const inTopLeft = x < 8 && y < 8;
        const inTopRight = x >= size - 8 && y < 8;
        const inBottomLeft = x < 8 && y >= size - 8;
        if (inTopLeft || inTopRight || inBottomLeft) continue;

        // Small ember accent pixel in centre to tie into studio palette
        if (x === 10 && y === 10) {
          rects.push(
            `<rect x="${x * cell + pad}" y="${y * cell + pad}" width="${cell}" height="${cell}" fill="#FF3D00" rx="1"/>`
          );
          continue;
        }

        if (rand() > 0.48) {
          rects.push(
            `<rect x="${x * cell + pad}" y="${y * cell + pad}" width="${cell}" height="${cell}" fill="rgba(242,239,233,0.88)" rx="1"/>`
          );
        }
      }
    }

    const total = size * cell;
    return `<svg class="qr-svg" viewBox="0 0 ${total} ${total}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder QR pattern">${rects.join("")}</svg>`;
  }

  /* ------------------------------------------------------------------------
     RENDER SECTIONS
     ------------------------------------------------------------------------ */
  document.title = C.meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", C.meta.description);

  // Header
  const headerEl = document.getElementById("site-header");
  headerEl.innerHTML = `
    <div class="container header-inner">
      <a class="brand-link" href="#top" aria-label="${escapeHtml(C.meta.wordmark)}">
        ${studioMarkHtml()}
        <span class="wordmark">${escapeHtml(C.meta.wordmark)}</span>
      </a>
      <nav class="nav-center" aria-label="Primary">
        ${C.nav.links
          .map(
            (l) =>
              `<a class="nav-link" href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a>`
          )
          .join("")}
      </nav>
      <div class="header-right">
        <a class="btn btn-ember btn-sm magnetic header-cta" href="${escapeHtml(C.nav.cta.href)}">${escapeHtml(C.nav.cta.label)}</a>
        <button class="menu-toggle" id="menu-open-btn" type="button" aria-expanded="false" aria-controls="mobile-menu">Menu</button>
      </div>
    </div>
  `;

  // Mobile Menu
  const mobileMenuEl = document.getElementById("mobile-menu");
  mobileMenuEl.innerHTML = `
    <div class="mobile-menu-top">
      <a class="brand-link" href="#top">
        ${studioMarkHtml()}
        <span class="wordmark">${escapeHtml(C.meta.wordmark)}</span>
      </a>
      <button class="menu-toggle" id="menu-close-btn" type="button">Close</button>
    </div>
    <div class="mobile-menu-links">
      ${C.nav.links
        .map(
          (l, i) =>
            `<a class="mobile-menu-link" href="${escapeHtml(l.href)}">${escapeHtml(l.label)}<span>0${i + 1}</span></a>`
        )
        .join("")}
    </div>
    <div class="mobile-menu-footer">
      <a class="btn btn-ember" href="${escapeHtml(C.nav.cta.href)}">${escapeHtml(C.nav.cta.label)}</a>
      <div class="mono" style="font-size:0.7rem;color:var(--paper-dim);letter-spacing:0.08em;">${escapeHtml(C.footer.coordinates)}</div>
    </div>
  `;

  // 1. Hero
  const heroEl = document.getElementById("hero");
  const qrMedia = C.hero.qrCard.qrImageSrc
    ? `<img src="${escapeHtml(C.hero.qrCard.qrImageSrc)}" alt="${escapeHtml(C.hero.qrCard.qrImageAlt)}">`
    : qrPlaceholderSvg();

  const tickerGroup = C.hero.tickerItems
    .map((item) => `<span class="ticker-item">${escapeHtml(item)}</span>`)
    .join("");

  heroEl.innerHTML = `
    <!-- OPTIONAL HERO BACKGROUND PHOTO SLOT:
         Add <img src="./assets/hero.jpg" alt="" style="width:100%;height:100%;object-fit:cover;opacity:0.18;"> inside .hero-photo-slot if you add a photo later. -->
    <div class="hero-photo-slot" aria-hidden="true"></div>

    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="hero-eyebrow hero-fade">${escapeHtml(C.hero.eyebrow)}</div>
        <h1 class="hero-headline">
          ${C.hero.headlineLines
            .map(
              (line) =>
                `<span class="hero-line ${line.accent ? "is-accent" : ""}"><span class="hero-line-inner">${escapeHtml(line.text)}</span></span>`
            )
            .join("")}
        </h1>
        <p class="hero-sub hero-fade">${escapeHtml(C.hero.sub)}</p>
        <div class="hero-actions hero-fade">
          <a class="btn btn-ember magnetic" href="${escapeHtml(C.hero.primaryCta.href)}">${escapeHtml(C.hero.primaryCta.label)}</a>
          <a class="btn btn-ghost magnetic" href="${escapeHtml(C.hero.secondaryCta.href)}">${escapeHtml(C.hero.secondaryCta.label)}</a>
        </div>
      </div>

      <div class="qr-stage hero-fade">
        <div class="qr-card" id="qr-tilt-card">
          <div class="qr-card-top">
            ${studioMarkHtml("qr-card-mark")}
            <span class="chip-upcoming">${escapeHtml(C.hero.qrCard.chip)}</span>
          </div>
          <div class="qr-frame">
            ${qrMedia}
          </div>
          <div class="qr-card-caption">${escapeHtml(C.hero.qrCard.caption)}</div>
          <div class="qr-card-note">${escapeHtml(C.hero.qrCard.subnote)}</div>
        </div>
      </div>
    </div>

    <div class="ticker" aria-label="Channels and companies">
      <div class="ticker-track">
        <div class="ticker-group">${tickerGroup}</div>
        <div class="ticker-group" aria-hidden="true">${tickerGroup}</div>
      </div>
    </div>
  `;

  // 2. Manifesto
  const manifestoEl = document.getElementById("manifesto");
  manifestoEl.innerHTML = `
    <div class="container">
      <div class="section-label reveal">${escapeHtml(C.manifesto.label)}</div>
      <div class="manifesto-list">
        ${C.manifesto.lines
          .map(
            (line, i) =>
              `<p class="manifesto-line reveal" style="transition-delay:${i * 110}ms">${escapeHtml(line)}</p>`
          )
          .join("")}
      </div>
    </div>
  `;

  // 3. Channels
  const channelsEl = document.getElementById("channels");
  channelsEl.innerHTML = `
    <div class="container">
      <div class="channels-head reveal">
        <div class="section-label">${escapeHtml(C.channels.label)}</div>
        <p class="section-intro">${escapeHtml(C.channels.intro)}</p>
      </div>
      <div class="channels-grid">
        ${C.channels.items
          .map(
            (ch, i) => `
          <article class="channel-card reveal" style="transition-delay:${i * 70}ms">
            <div class="channel-card-top">
              <span class="channel-index">${escapeHtml(ch.index)}</span>
              <span class="chip-upcoming">${escapeHtml(ch.status)}</span>
            </div>
            <div>
              <h3 class="channel-name">${escapeHtml(ch.name)}</h3>
              <p class="channel-line">${escapeHtml(ch.line)}</p>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  // 4. Companies
  const companiesEl = document.getElementById("companies");
  companiesEl.innerHTML = `
    <div class="container">
      <div class="companies-head reveal">
        <div class="section-label">${escapeHtml(C.companies.label)}</div>
        <p class="section-intro">${escapeHtml(C.companies.intro)}</p>
      </div>
      <div class="companies-list">
        ${C.companies.items
          .map((co, i) => {
            const flowHtml =
              co.flow && co.flow.length
                ? `
              <div class="flow-diagram" id="flow-${escapeHtml(co.index)}" aria-label="CHUKTI customer flow">
                <div class="flow-track">
                  ${co.flow
                    .map(
                      (node, ni) =>
                        `<span class="flow-node" style="transition-delay:${ni * 90}ms">${escapeHtml(node)}</span>${
                          ni < co.flow.length - 1
                            ? `<span class="flow-connector" style="transition-delay:${ni * 90 + 50}ms" aria-hidden="true"></span>`
                            : ""
                        }`
                    )
                    .join("")}
                </div>
              </div>`
                : "";

            return `
              <div class="company-block reveal" style="transition-delay:${i * 60}ms">
                <div class="company-row">
                  <div class="company-index">${escapeHtml(co.index)}</div>
                  <div class="company-identity">
                    <div class="company-name-wrap">
                      <h3 class="company-name">${escapeHtml(co.name)}</h3>
                      ${co.stamp ? `<span class="chukti-stamp" aria-hidden="true"></span>` : ""}
                    </div>
                    ${co.domain ? `<div class="company-domain">${escapeHtml(co.domain)}</div>` : ""}
                  </div>
                  <div>
                    <div class="company-tagline">${escapeHtml(co.tagline)}</div>
                    <p class="company-desc">${escapeHtml(co.description)}</p>
                  </div>
                  <div class="company-meta">
                    <span class="chip-upcoming">${escapeHtml(co.status)}</span>
                  </div>
                </div>
                ${flowHtml}
              </div>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  // 5. Status
  const statusEl = document.getElementById("status");
  statusEl.innerHTML = `
    <div class="container">
      <div class="reveal">
        <div class="section-label">${escapeHtml(C.status.label)}</div>
      </div>
      <div class="status-table reveal">
        ${C.status.rows
          .map(
            (r) => `
          <div class="status-row">
            <span class="status-area">${escapeHtml(r.area)}</span>
            <span class="status-state">${escapeHtml(r.state)}</span>
            <span class="chip-upcoming">${escapeHtml(r.chip)}</span>
          </div>
        `
          )
          .join("")}
      </div>
      <p class="status-footnote reveal">${escapeHtml(C.status.footnote)}</p>
    </div>
  `;

  // 6. About
  const aboutEl = document.getElementById("about");
  aboutEl.innerHTML = `
    <div class="container">
      <div class="section-label reveal">${escapeHtml(C.about.label)}</div>
      <div class="portraits-grid">
        ${C.about.portraits
          .map(
            (p, i) => `
          <!-- PORTRAIT SLOT ${i + 1}: Set imageSrc in content.js to swap in a real photo -->
          <div class="portrait-slot reveal" style="transition-delay:${i * 90}ms">
            ${p.imageSrc ? `<img src="${escapeHtml(p.imageSrc)}" alt="${escapeHtml(p.imageAlt)}">` : ""}
            <div class="portrait-slot-top">
              <span class="portrait-slot-label">${escapeHtml(p.slotLabel)}</span>
              <span class="chip-upcoming">${escapeHtml(p.status)}</span>
            </div>
            <div class="portrait-slot-crosshair">3:4 FRAME</div>
          </div>
        `
          )
          .join("")}
      </div>
      <p class="about-statement reveal">${escapeHtml(C.about.statement)}</p>
      <div class="process-wrap reveal">
        <div class="section-label" style="margin-bottom:0;">${escapeHtml(C.about.processLabel)}</div>
        <div class="process-steps">
          ${C.about.steps
            .map(
              (s) => `
            <div class="process-step">
              <span class="process-step-index">${escapeHtml(s.index)}</span>
              <span class="process-step-name">${escapeHtml(s.name)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  // 7. FAQ
  const faqEl = document.getElementById("faq");
  faqEl.innerHTML = `
    <div class="container">
      <div class="section-label reveal">${escapeHtml(C.faq.label)}</div>
      <div class="faq-list reveal" id="faq-accordion">
        ${C.faq.items
          .map(
            (item, i) => `
          <div class="faq-item ${i === 0 ? "is-open" : ""}">
            <button class="faq-trigger" type="button" aria-expanded="${i === 0 ? "true" : "false"}" aria-controls="faq-panel-${i}" id="faq-btn-${i}">
              <span class="faq-index">${escapeHtml(item.index)}</span>
              <span class="faq-question">${escapeHtml(item.question)}</span>
              <span class="faq-toggle" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel" id="faq-panel-${i}" role="region" aria-labelledby="faq-btn-${i}">
              <div class="faq-panel-inner">
                <p class="faq-answer">${escapeHtml(item.answer)}</p>
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  // 8. Footer
  const footerEl = document.getElementById("footer");
  footerEl.innerHTML = `
    <div class="footer-glow" aria-hidden="true"></div>
    <div class="container">
      <div class="section-label">${escapeHtml(C.footer.label)}</div>
      <div class="footer-top">
        ${C.footer.columns
          .map(
            (col) => `
          <div>
            <div class="footer-col-heading">${escapeHtml(col.heading)}</div>
            <div class="footer-col-list">
              ${col.items
                .map(
                  (link) =>
                    `<a class="footer-link" href="${escapeHtml(link.href)}" ${
                      link.href.startsWith("http")
                        ? 'target="_blank" rel="noopener noreferrer"'
                        : ""
                    }>${escapeHtml(link.label)}</a>`
                )
                .join("")}
            </div>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="footer-meta">
        <span>${escapeHtml(C.footer.coordinates)}</span>
        <span>${escapeHtml(C.footer.copyright)}</span>
      </div>
    </div>
    <div class="footer-wordmark-wrap" aria-hidden="true">
      <span class="footer-wordmark">${escapeHtml(C.footer.wordmark)}</span>
    </div>
  `;

  /* ------------------------------------------------------------------------
     INTERACTIONS
     ------------------------------------------------------------------------ */

  // Mobile Menu
  const menuOpenBtn = document.getElementById("menu-open-btn");
  const menuCloseBtn = document.getElementById("menu-close-btn");

  function setMenuOpen(open) {
    mobileMenuEl.classList.toggle("is-open", open);
    menuOpenBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuOpenBtn.addEventListener("click", () => setMenuOpen(true));
  menuCloseBtn.addEventListener("click", () => setMenuOpen(false));
  mobileMenuEl.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setMenuOpen(false));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenuEl.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });

  // FAQ Accordion — one open at a time
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-trigger");
    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Scroll Progress Line
  const progressLine = document.getElementById("scroll-progress");
  function updateProgress() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressLine.style.transform = `scaleX(${ratio})`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Scroll Reveals (once only)
  const revealTargets = document.querySelectorAll(".reveal, .flow-diagram");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // Cursor-tilt QR card + Magnetic buttons (desktop pointer only)
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    const qrCard = document.getElementById("qr-tilt-card");
    if (qrCard) {
      const baseRotate = "rotateX(4deg) rotateY(-8deg) rotateZ(1.5deg)";
      window.addEventListener(
        "mousemove",
        (e) => {
          const rect = qrCard.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 500));
          const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 500));
          const rx = 4 - dy * 7;
          const ry = -8 + dx * 9;
          qrCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(1.5deg)`;
        },
        { passive: true }
      );
      qrCard.addEventListener("mouseleave", () => {
        qrCard.style.transform = baseRotate;
      });
    }

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0px, 0px)";
      });
    });
  }
})();
