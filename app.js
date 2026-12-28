/**
 * THE CONSCIOUS DUO — Multi-Page Renderer & Interactions (v2)
 * Reads all copy and media paths from window.SITE_CONTENT (content.js).
 */
(function () {
  "use strict";

  const C = window.SITE_CONTENT;
  if (!C) return;

  const pageType = document.body.dataset.page || "home";
  const slug = document.body.dataset.slug || "";
  const BASE = document.body.dataset.base || "./";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resolveUrl(path) {
    if (!path) return "";
    if (path.startsWith("http") || path.startsWith("mailto:") || path.startsWith("tel:")) {
      return path;
    }
    if (path.startsWith("#")) {
      return pageType === "home" ? path : `${BASE}${path}`;
    }
    return `${BASE}${path}`;
  }

  function studioMarkHtml(extraClass = "") {
    return `<span class="studio-mark ${extraClass}" aria-hidden="true"><span class="bar-solid"></span><span class="bar-outline"></span></span>`;
  }

  function qrPlaceholderSvg() {
    const size = 21;
    const cell = 10;
    const rects = [];

    function drawFinder(ox, oy) {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 7; x++) {
          const isOuter = x === 0 || x === 6 || y === 0 || y === 6;
          const isInner = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          if (isOuter || isInner) {
            rects.push(
              `<rect x="${(ox + x) * cell}" y="${(oy + y) * cell}" width="${cell}" height="${cell}" fill="#F2EFE9" rx="1"/>`
            );
          }
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(size - 7, 0);
    drawFinder(0, size - 7);

    let seed = 7041;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if ((x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8)) continue;
        if (x === 10 && y === 10) {
          rects.push(`<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" fill="#FF3D00" rx="1"/>`);
          continue;
        }
        if (rand() > 0.48) {
          rects.push(`<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" fill="rgba(242,239,233,0.88)" rx="1"/>`);
        }
      }
    }
    const total = size * cell;
    return `<svg class="qr-svg" viewBox="0 0 ${total} ${total}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder QR pattern">${rects.join("")}</svg>`;
  }

  function renderHeader() {
    const headerEl = document.getElementById("site-header");
    const isChannels = pageType === "channels-index" || pageType === "channel-detail";
    const isWork = pageType === "work-index" || pageType === "work-detail";

    headerEl.innerHTML = `
      <div class="container header-inner">
        <a class="brand-link" href="${BASE}" aria-label="${esc(C.meta.wordmark)}">
          ${studioMarkHtml()}
          <span class="wordmark">${esc(C.meta.wordmark)}</span>
        </a>
        <nav class="nav-center" aria-label="Primary">
          ${C.nav.links
            .map((l) => {
              const active =
                (l.path === "channels/" && isChannels) ||
                (l.path === "work/" && isWork);
              return `<a class="nav-link ${active ? "is-active" : ""}" href="${resolveUrl(l.path)}">${esc(l.label)}</a>`;
            })
            .join("")}
        </nav>
        <div class="header-right">
          <a class="btn btn-ember btn-sm magnetic header-cta" href="${resolveUrl(C.nav.cta.path)}">${esc(C.nav.cta.label)}</a>
          <button class="menu-toggle" id="menu-open-btn" type="button" aria-expanded="false" aria-controls="mobile-menu">Menu</button>
        </div>
      </div>
    `;

    const mobileMenuEl = document.getElementById("mobile-menu");
    mobileMenuEl.innerHTML = `
      <div class="mobile-menu-top">
        <a class="brand-link" href="${BASE}">
          ${studioMarkHtml()}
          <span class="wordmark">${esc(C.meta.wordmark)}</span>
        </a>
        <button class="menu-toggle" id="menu-close-btn" type="button">Close</button>
      </div>
      <div class="mobile-menu-links">
        ${C.nav.links
          .map(
            (l, i) =>
              `<a class="mobile-menu-link" href="${resolveUrl(l.path)}">${esc(l.label)}<span>0${i + 1}</span></a>`
          )
          .join("")}
      </div>
      <div class="mobile-menu-footer">
        <a class="btn btn-ember" href="${resolveUrl(C.nav.cta.path)}">${esc(C.nav.cta.label)}</a>
        <div class="mono" style="font-size:0.7rem;color:var(--paper-dim);letter-spacing:0.08em;">${esc(C.footer.coordinates)}</div>
      </div>
    `;
  }

  function renderFooter() {
    const footerEl = document.getElementById("footer");
    footerEl.innerHTML = `
      <div class="footer-glow" aria-hidden="true"></div>
      <div class="container">
        <div class="section-label">${esc(C.footer.label)}</div>
        <div class="footer-top">
          ${C.footer.columns
            .map(
              (col) => `
            <div>
              <div class="footer-col-heading">${esc(col.heading)}</div>
              <div class="footer-col-list">
                ${col.items
                  .map(
                    (link) =>
                      `<a class="footer-link" href="${esc(link.href)}" ${
                        link.href.startsWith("http")
                          ? 'target="_blank" rel="noopener noreferrer"'
                          : ""
                      }>${esc(link.label)}</a>`
                  )
                  .join("")}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="footer-meta">
          <span>${esc(C.footer.coordinates)}</span>
          <span>${esc(C.footer.copyright)}</span>
        </div>
      </div>
      <div class="footer-wordmark-wrap" aria-hidden="true">
        <span class="footer-wordmark">${esc(C.footer.wordmark)}</span>
      </div>
    `;
  }

  function channelCardHtml(ch, i) {
    return `
      <a class="channel-card reveal" href="${BASE}${ch.path}" style="transition-delay:${i * 70}ms">
        <div class="channel-card-banner">
          <img src="${BASE}${ch.banner}" alt="${esc(ch.bannerAlt)}" loading="lazy" />
        </div>
        <div class="channel-card-body">
          <div class="channel-card-top">
            <span class="channel-index">${esc(ch.index)}</span>
            <span class="chip-upcoming">${esc(ch.status)}</span>
          </div>
          <div>
            <h3 class="channel-name">${esc(ch.name)}</h3>
            <p class="channel-line">${esc(ch.line)}</p>
            <span class="channel-open-hint">Open channel →</span>
          </div>
        </div>
      </a>
    `;
  }

  function companyBlockHtml(co, i, showFlow = true) {
    const flowHtml =
      showFlow && co.flow && co.flow.length
        ? `
      <div class="flow-diagram" id="flow-${esc(co.index)}" aria-label="CHUKTI customer flow">
        <div class="flow-track">
          ${co.flow
            .map(
              (node, ni) =>
                `<span class="flow-node" style="transition-delay:${ni * 90}ms">${esc(node)}</span>${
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
        <a class="company-row" href="${BASE}${co.path}">
          <div class="company-index">${esc(co.index)}</div>
          <div class="company-identity">
            <div class="company-name-wrap">
              <h3 class="company-name">${esc(co.name)}</h3>
              ${co.stamp ? `<span class="chukti-stamp" aria-hidden="true"></span>` : ""}
            </div>
            ${co.domain ? `<div class="company-domain">${esc(co.domain)}</div>` : ""}
          </div>
          <div>
            <div class="company-tagline">${esc(co.tagline)}</div>
            <p class="company-desc">${esc(co.description)}</p>
          </div>
          <div class="company-meta">
            <span class="chip-upcoming">${esc(co.status)}</span>
            <span class="mono" style="font-size:0.68rem;letter-spacing:0.1em;opacity:0.65;">VIEW →</span>
          </div>
        </a>
        ${flowHtml}
      </div>
    `;
  }

  function upcomingBlockHtml(note) {
    return `
      <div class="upcoming-block reveal">
        <div class="upcoming-word" aria-hidden="true">UPCOMING</div>
        <div class="upcoming-ember-rule" aria-hidden="true"></div>
        <p class="upcoming-subline">${esc(note)}</p>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     PAGE RENDERERS
     ------------------------------------------------------------------------ */
  function renderHome() {
    document.title = C.meta.title;

    const qrMedia = C.hero.qrCard.qrImageSrc
      ? `<img src="${BASE}${esc(C.hero.qrCard.qrImageSrc)}" alt="${esc(C.hero.qrCard.qrImageAlt)}">`
      : qrPlaceholderSvg();

    const tickerGroup = C.hero.tickerItems
      .map((item) => `<span class="ticker-item">${esc(item)}</span>`)
      .join("");

    document.getElementById("hero").innerHTML = `
      <div class="hero-photo-slot" aria-hidden="true">
        <img src="${BASE}${C.hero.duoImage}" alt="" />
      </div>
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="hero-eyebrow hero-fade">${esc(C.hero.eyebrow)}</div>
          <h1 class="hero-headline">
            ${C.hero.headlineLines
              .map(
                (line) =>
                  `<span class="hero-line ${line.accent ? "is-accent" : ""}"><span class="hero-line-inner">${esc(line.text)}</span></span>`
              )
              .join("")}
          </h1>
          <p class="hero-sub hero-fade">${esc(C.hero.sub)}</p>
          <div class="hero-actions hero-fade">
            <a class="btn btn-ember magnetic" href="${resolveUrl(C.hero.primaryCta.path)}">${esc(C.hero.primaryCta.label)}</a>
            <a class="btn btn-ghost magnetic" href="${resolveUrl(C.hero.secondaryCta.path)}">${esc(C.hero.secondaryCta.label)}</a>
          </div>
        </div>
        <div class="qr-stage hero-fade">
          <div class="qr-card" id="qr-tilt-card">
            <div class="qr-card-top">
              ${studioMarkHtml("qr-card-mark")}
              <span class="chip-upcoming">${esc(C.hero.qrCard.chip)}</span>
            </div>
            <div class="qr-frame">${qrMedia}</div>
            <div class="qr-card-caption">${esc(C.hero.qrCard.caption)}</div>
            <div class="qr-card-note">${esc(C.hero.qrCard.subnote)}</div>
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

    document.getElementById("manifesto").innerHTML = `
      <div class="container">
        <div class="section-label reveal">${esc(C.manifesto.label)}</div>
        <div class="manifesto-list">
          ${C.manifesto.lines
            .map(
              (line, i) =>
                `<p class="manifesto-line reveal" style="transition-delay:${i * 110}ms">${esc(line)}</p>`
            )
            .join("")}
        </div>
      </div>
    `;

    document.getElementById("channels").innerHTML = `
      <div class="container">
        <div class="channels-head reveal">
          <div class="section-label">${esc(C.channels.label)}</div>
          <p class="section-intro">${esc(C.channels.intro)}</p>
        </div>
        <div class="channels-grid">
          ${C.channels.items.map((ch, i) => channelCardHtml(ch, i)).join("")}
        </div>
      </div>
    `;

    document.getElementById("companies").innerHTML = `
      <div class="container">
        <div class="companies-head reveal">
          <div class="section-label">${esc(C.companies.label)}</div>
          <p class="section-intro">${esc(C.companies.intro)}</p>
        </div>
        <div class="companies-list">
          ${C.companies.items.map((co, i) => companyBlockHtml(co, i, true)).join("")}
        </div>
      </div>
    `;

    document.getElementById("status").innerHTML = `
      <div class="container">
        <div class="reveal">
          <div class="section-label">${esc(C.status.label)}</div>
        </div>
        <div class="status-table reveal">
          ${C.status.rows
            .map(
              (r) => `
            <div class="status-row">
              <span class="status-area">${esc(r.area)}</span>
              <span class="status-state">${esc(r.state)}</span>
              <span class="chip-upcoming">${esc(r.chip)}</span>
            </div>
          `
            )
            .join("")}
        </div>
        <p class="status-footnote reveal">${esc(C.status.footnote)}</p>
      </div>
    `;

    document.getElementById("about").innerHTML = `
      <div class="container">
        <div class="section-label reveal">${esc(C.about.label)}</div>
        <div class="about-media-grid">
          ${C.about.portraits
            .map(
              (p, i) => `
            <div class="portrait-slot reveal" style="transition-delay:${i * 90}ms">
              <img src="${BASE}${esc(p.imageSrc)}" alt="${esc(p.imageAlt)}" />
              <div class="portrait-slot-top">
                <span class="chip-upcoming">${esc(p.status)}</span>
              </div>
              <div class="portrait-slot-bottom">
                <div class="portrait-name">${esc(p.name)}</div>
                <div class="portrait-role">${esc(p.role)}</div>
              </div>
            </div>
          `
            )
            .join("")}
          <div class="duo-card reveal" style="transition-delay:180ms">
            <img src="${BASE}${esc(C.about.duoImage)}" alt="Tawsif and Tahamid together" />
            <div class="duo-card-caption">${esc(C.about.duoCaption)}</div>
          </div>
        </div>
        <p class="about-statement reveal">${esc(C.about.statement)}</p>
        <div class="process-wrap reveal">
          <div class="section-label" style="margin-bottom:0;">${esc(C.about.processLabel)}</div>
          <div class="process-steps">
            ${C.about.steps
              .map(
                (s) => `
              <div class="process-step">
                <span class="process-step-index">${esc(s.index)}</span>
                <span class="process-step-name">${esc(s.name)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    document.getElementById("faq").innerHTML = `
      <div class="container">
        <div class="section-label reveal">${esc(C.faq.label)}</div>
        <div class="faq-list reveal" id="faq-accordion">
          ${C.faq.items
            .map(
              (item, i) => `
            <div class="faq-item ${i === 0 ? "is-open" : ""}">
              <button class="faq-trigger" type="button" aria-expanded="${i === 0 ? "true" : "false"}" aria-controls="faq-panel-${i}" id="faq-btn-${i}">
                <span class="faq-index">${esc(item.index)}</span>
                <span class="faq-question">${esc(item.question)}</span>
                <span class="faq-toggle" aria-hidden="true">+</span>
              </button>
              <div class="faq-panel" id="faq-panel-${i}" role="region" aria-labelledby="faq-btn-${i}">
                <div class="faq-panel-inner">
                  <p class="faq-answer">${esc(item.answer)}</p>
                </div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderChannelsIndex() {
    document.title = `Channels — ${C.meta.wordmark}`;
    document.getElementById("page-main").innerHTML = `
      <section class="container" style="padding-bottom:clamp(72px, 9vw, 120px);">
        <div class="inner-meta-bar">
          <a class="breadcrumb-link" href="${BASE}">← Home</a>
          <span class="inner-index-chip">C-01 — C-04 <span class="chip-upcoming">UPCOMING</span></span>
        </div>
        <h1 class="inner-title reveal">Channels</h1>
        <p class="inner-prose reveal" style="margin-bottom:44px;">${esc(C.channels.intro)}</p>
        <div class="channels-grid channels-grid--index">
          ${C.channels.items.map((ch, i) => channelCardHtml(ch, i)).join("")}
        </div>
      </section>
    `;
  }

  function renderChannelDetail() {
    const idx = C.channels.items.findIndex((c) => c.slug === slug);
    const ch = C.channels.items[idx] || C.channels.items[0];
    const nextCh = C.channels.items[(idx + 1) % C.channels.items.length];

    document.title = `${ch.name} — ${C.meta.wordmark}`;
    document.getElementById("page-main").innerHTML = `
      <section class="container" style="padding-bottom:32px;">
        <div class="inner-meta-bar">
          <a class="breadcrumb-link" href="${BASE}channels/">← All channels</a>
          <span class="inner-index-chip">${esc(ch.index)} <span class="chip-upcoming">${esc(ch.status)}</span></span>
        </div>
        <h1 class="inner-title reveal">${esc(ch.name)}</h1>
        ${upcomingBlockHtml(C.channels.upcomingNote)}
        <div class="inner-banner reveal">
          <img src="${BASE}${ch.banner}" alt="${esc(ch.bannerAlt)}" />
        </div>
        <p class="inner-intro reveal">${esc(ch.pageIntro)}</p>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-label reveal">WHAT THIS IS FOR</div>
          <p class="inner-prose reveal">${esc(ch.whatFor)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-label reveal">WHAT IT WILL COVER</div>
          <div class="pillars-list reveal">
            ${ch.pillars
              .map(
                (p) => `
              <div class="pillar-row">
                <span class="pillar-num">${esc(p.index)}</span>
                <span class="pillar-text">${esc(p.text)}</span>
                <span class="chip-upcoming"><span class="upcoming-dot" style="margin-right:6px;"></span>UPCOMING</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-label reveal">WHAT IT WON'T BE</div>
          <div class="wont-be-list reveal">
            ${ch.wontBe.map((line) => `<span>${esc(line)}</span>`).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-label reveal">FACTS</div>
          <div class="facts-table reveal">
            ${ch.facts
              .map(
                (f) => `
              <div class="facts-row">
                <span class="facts-label">${esc(f.label)}</span>
                <span class="facts-value">${esc(f.value)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-label reveal">GET THE FIRST UPLOAD</div>
          <p class="inner-prose reveal">Leave your email to open a note to ${esc(C.meta.contactEmail)}. No newsletter, no spam.</p>
          <form class="notify-form reveal" id="notify-form" data-subject="${esc(ch.name)} — First upload">
            <input class="notify-input" type="email" name="email" placeholder="you@example.com" aria-label="Email address" required />
            <button class="btn btn-ember magnetic" type="submit">Notify me</button>
          </form>
        </div>
      </section>

      <section class="section" style="padding-block:0;">
        <div class="container">
          <a class="next-strip" href="${BASE}${nextCh.path}">
            <div class="next-strip-label">Next channel · ${esc(nextCh.index)}</div>
            <div class="next-strip-title">${esc(nextCh.name)} <span aria-hidden="true">→</span></div>
          </a>
        </div>
      </section>
    `;
  }

  function renderWorkIndex() {
    document.title = `Work — ${C.meta.wordmark}`;
    document.getElementById("page-main").innerHTML = `
      <section class="container" style="padding-bottom:clamp(72px, 9vw, 120px);">
        <div class="inner-meta-bar">
          <a class="breadcrumb-link" href="${BASE}">← Home</a>
          <span class="inner-index-chip">W-01 — W-03 <span class="chip-upcoming">UPCOMING</span></span>
        </div>
        <h1 class="inner-title reveal">Companies</h1>
        <p class="inner-prose reveal" style="margin-bottom:44px;">${esc(C.companies.intro)}</p>
        <div class="companies-list">
          ${C.companies.items.map((co, i) => companyBlockHtml(co, i, false)).join("")}
        </div>
      </section>
    `;
  }

  function renderWorkDetail() {
    const co = C.companies.items.find((c) => c.slug === slug) || C.companies.items[0];
    const others = C.companies.items.filter((c) => c.slug !== co.slug);

    const flowHtml =
      co.flow && co.flow.length
        ? `
      <div class="flow-diagram reveal" id="flow-detail" style="margin-top:28px;border:1px solid var(--hairline);border-radius:var(--radius-card);">
        <div class="flow-track">
          ${co.flow
            .map(
              (node, ni) =>
                `<span class="flow-node" style="transition-delay:${ni * 90}ms">${esc(node)}</span>${
                  ni < co.flow.length - 1
                    ? `<span class="flow-connector" style="transition-delay:${ni * 90 + 50}ms" aria-hidden="true"></span>`
                    : ""
                }`
            )
            .join("")}
        </div>
      </div>`
        : "";

    const pricingHtml =
      co.pricing && co.pricing.length
        ? `
      <section class="section">
        <div class="container">
          <div class="section-label reveal">PRICING STRUCTURE</div>
          <div class="pricing-grid reveal">
            ${co.pricing
              .map(
                (p) => `
              <div class="pricing-card">
                <div class="pricing-label">${esc(p.label)}</div>
                <div class="pricing-value">${esc(p.value)}</div>
                <p class="pricing-note">${esc(p.note)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>`
        : "";

    document.title = `${co.name} — ${C.meta.wordmark}`;
    document.getElementById("page-main").innerHTML = `
      <section class="container" style="padding-bottom:32px;">
        <div class="inner-meta-bar">
          <a class="breadcrumb-link" href="${BASE}work/">← All companies</a>
          <span class="inner-index-chip">${esc(co.workIndex)} <span class="chip-upcoming">${esc(co.status)}</span></span>
        </div>
        <div class="company-name-wrap" style="margin-bottom:10px;">
          <h1 class="inner-title reveal" style="margin-bottom:0;">${esc(co.name)}</h1>
          ${co.stamp ? `<span class="chukti-stamp" style="width:18px;height:18px;" aria-hidden="true"></span>` : ""}
        </div>
        ${co.domain ? `<div class="mono" style="font-size:0.78rem;color:var(--paper-dim);margin-bottom:12px;">${esc(co.domain)}</div>` : ""}
        ${upcomingBlockHtml(C.companies.upcomingNote)}
        <p class="inner-intro reveal">${esc(co.tagline)}</p>
        <p class="inner-prose reveal">${esc(co.description)}</p>
        ${flowHtml}
      </section>

      <section class="section">
        <div class="container">
          <div class="section-label reveal">${esc(co.sequenceTitle)}</div>
          <div class="sequence-list reveal">
            ${co.sequence
              .map(
                (s) => `
              <div class="sequence-row">
                <span class="pillar-num">${esc(s.index)}</span>
                <span class="sequence-title">${esc(s.title)}</span>
                <span class="sequence-text">${esc(s.text)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      ${pricingHtml}

      <section class="section">
        <div class="container">
          <div class="section-label reveal">WHO IT'S FOR</div>
          <p class="inner-prose reveal">${esc(co.whoFor)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-label reveal">WHAT'S BEING SET UP</div>
          <div class="status-table reveal">
            ${co.setupRows
              .map(
                (r) => `
              <div class="status-row">
                <span class="status-area">${esc(r.label)}</span>
                <span class="status-state">${esc(r.state)}</span>
                <span class="chip-upcoming">${esc(r.chip)}</span>
              </div>
            `
              )
              .join("")}
          </div>
          <div style="margin-top:36px;">
            <a class="btn btn-ember magnetic" href="mailto:${esc(C.meta.contactEmail)}?subject=${encodeURIComponent(co.name + " inquiry")}">${esc(co.ctaLabel)}</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-label reveal">OTHER COMPANIES</div>
          <div class="other-companies-grid reveal">
            ${others
              .map(
                (o) => `
              <a class="other-company-card" href="${BASE}${o.path}">
                <div class="channel-card-top">
                  <span class="channel-index">${esc(o.workIndex)}</span>
                  <span class="chip-upcoming">${esc(o.status)}</span>
                </div>
                <div class="company-name" style="font-size:1.7rem;">${esc(o.name)}</div>
                <p class="channel-line">${esc(o.tagline)}</p>
              </a>
            `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  renderHeader();
  renderFooter();

  if (pageType === "home") renderHome();
  else if (pageType === "channels-index") renderChannelsIndex();
  else if (pageType === "channel-detail") renderChannelDetail();
  else if (pageType === "work-index") renderWorkIndex();
  else if (pageType === "work-detail") renderWorkDetail();

  // Mobile Menu
  const mobileMenuEl = document.getElementById("mobile-menu");
  const menuOpenBtn = document.getElementById("menu-open-btn");
  const menuCloseBtn = document.getElementById("menu-close-btn");

  function setMenuOpen(open) {
    mobileMenuEl.classList.toggle("is-open", open);
    menuOpenBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (menuOpenBtn && menuCloseBtn) {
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
  }

  // FAQ Accordion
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

  // Notify mailto form on channel pages
  const notifyForm = document.getElementById("notify-form");
  if (notifyForm) {
    notifyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = notifyForm.querySelector('input[name="email"]').value.trim();
      const subject = notifyForm.dataset.subject || "First upload request";
      const body = `Please notify me when the first upload goes live.\n\nEmail: ${email}`;
      window.location.href = `mailto:${C.meta.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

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

  // Scroll Reveals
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // Desktop Tilt + Magnetic Buttons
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
          qrCard.style.transform = `rotateX(${(4 - dy * 7).toFixed(2)}deg) rotateY(${(-8 + dx * 9).toFixed(2)}deg) rotateZ(1.5deg)`;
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
