/**
 * THE CONSCIOUS DUO — Editable Site Content
 * -----------------------------------------
 * Every word on the page lives in this file.
 * Edit text inside quotes without touching index.html, styles.css, or app.js.
 *
 * Rules kept here:
 * - English only.
 * - No exclamation marks. No emoji.
 * - Brand names stay exact in Latin script.
 * - Placeholders stay honest: UPCOMING until real.
 */

window.SITE_CONTENT = {
  meta: {
    title: "THE CONSCIOUS DUO — Dhaka Studio",
    description:
      "A two-person studio in Dhaka, Bangladesh. Four upcoming YouTube channels and three companies being built on top of that attention.",
    wordmark: "THE CONSCIOUS DUO",
    statusLabel: "UPCOMING",
  },

  nav: {
    links: [
      { label: "Channels", href: "#channels" },
      { label: "Companies", href: "#companies" },
      { label: "Status", href: "#status" },
      { label: "About", href: "#about" },
    ],
    cta: { label: "Start a project", href: "#footer" },
  },

  hero: {
    eyebrow: "TWO PEOPLE — DHAKA, BD",
    headlineLines: [
      { text: "Two people.", accent: false },
      { text: "Four channels.", accent: false },
      { text: "Three companies.", accent: true },
    ],
    sub: "The Conscious Duo is a two-person studio. We decode hard things for an audience, then build the businesses that sell to it.",
    primaryCta: { label: "See what's coming", href: "#channels" },
    secondaryCta: { label: "Start a project", href: "#footer" },
    qrCard: {
      caption: "SCAN · GET 20% OFF",
      subnote: "PLACEHOLDER PATTERN · NOT A LIVE CODE",
      chip: "UPCOMING",
      /**
       * To swap the QR placeholder for a real QR image later:
       * Set qrImageSrc to a path like "./assets/qr-chukti.png" (or a URL).
       * Leave it as "" to keep the drawn placeholder pattern.
       */
      qrImageSrc: "",
      qrImageAlt: "QR code",
    },
    tickerItems: [
      "DECODING ISLAM",
      "DECODING UNIVERSE",
      "DECODING PSYCHOLOGY",
      "DECODING HEALTH",
      "CHUKTI",
      "WHOP EDITS",
      "BRAND & RETAIL",
    ],
  },

  manifesto: {
    label: "MANIFESTO",
    lines: [
      "Conscious means we look before we build.",
      "Every channel is a research desk. Every company is a test.",
      "Attention is cheap. Systems aren't.",
    ],
  },

  channels: {
    label: "01 — THE AUDIENCE",
    intro: "Four channels. Four ways of decoding. Same rule: no noise.",
    items: [
      {
        index: "C-01",
        status: "UPCOMING",
        name: "DECODING ISLAM",
        line: "Sources, history, theology. No vibes.",
      },
      {
        index: "C-02",
        status: "UPCOMING",
        name: "DECODING UNIVERSE",
        line: "Cosmology and scale, taken seriously.",
      },
      {
        index: "C-03",
        status: "UPCOMING",
        name: "DECODING PSYCHOLOGY",
        line: "Bias, behaviour, attention.",
      },
      {
        index: "C-04",
        status: "UPCOMING",
        name: "DECODING HEALTH",
        line: "Sleep, food, training, longevity.",
      },
    ],
  },

  companies: {
    label: "02 — THE MACHINE",
    intro:
      "Three companies. Each one pays for the next experiment. None of them are live yet.",
    items: [
      {
        index: "01",
        status: "UPCOMING",
        name: "CHUKTI",
        tagline: "The QR that brings them back.",
        description:
          "A customer scans the card on a shop counter before they leave. They leave a name, phone, address and consent, and get a real offer that holds 72 hours. If they go quiet, a WhatsApp reminder on day 21 pulls them back with the offer and a map pin. The shop gets a returning customer and a record of it. Setup fee, then monthly per branch.",
        stamp: true,
        domain: "chukti.app",
        flow: [
          "PRINT CARD",
          "SCAN",
          "FOUR FIELDS",
          "OFFER 72H",
          "DAY 21 REMINDER",
          "RETURN",
        ],
      },
      {
        index: "02",
        status: "UPCOMING",
        name: "WHOP EDITS",
        tagline: "Short-form that doesn't look outsourced.",
        description:
          "Hooks, captions and retention cuts for Whop sellers and their campaigns. 48-hour first draft, two revision rounds, monthly retainer.",
        stamp: false,
        domain: "",
        flow: [],
      },
      {
        index: "03",
        status: "UPCOMING",
        name: "BRAND & RETAIL",
        tagline: "A site people screenshot, a QR people scan.",
        description:
          "Identity, packaging and product photography for restaurants and clothing labels, plus a QR catalogue so a customer can scan and buy.",
        stamp: false,
        domain: "",
        flow: [],
      },
    ],
  },

  status: {
    label: "03 — STATUS",
    rows: [
      { area: "Channels", state: "scripts in progress", chip: "UPCOMING" },
      {
        area: "CHUKTI",
        state: "building, first shops targeted",
        chip: "UPCOMING",
      },
      { area: "Whop edits", state: "building, briefs open", chip: "UPCOMING" },
      { area: "Brand & retail", state: "design system", chip: "UPCOMING" },
      { area: "Site", state: "you're looking at it", chip: "UPCOMING" },
    ],
    footnote: "No clients. No counters. This is week one.",
  },

  about: {
    label: "04 — ABOUT",
    portraits: [
      {
        slotLabel: "PORTRAIT 01",
        status: "UPCOMING",
        /**
         * To add a portrait photo later:
         * Set imageSrc to "./assets/portrait-1.jpg" and leave empty to keep the slot.
         */
        imageSrc: "",
        imageAlt: "Co-founder portrait 1",
      },
      {
        slotLabel: "PORTRAIT 02",
        status: "UPCOMING",
        imageSrc: "",
        imageAlt: "Co-founder portrait 2",
      },
    ],
    statement:
      "Two brothers. One studio. We take two new clients a month and we don't do six-month roadmaps.",
    processLabel: "PROCESS",
    steps: [
      { index: "01", name: "Audit" },
      { index: "02", name: "Design" },
      { index: "03", name: "Ship" },
      { index: "04", name: "Operate" },
    ],
  },

  faq: {
    label: "05 — FAQ",
    items: [
      {
        index: "Q-01",
        question: "What CHUKTI actually is",
        answer:
          "CHUKTI is a counter-card repeat-customer system for physical shops. A customer scans the QR before leaving, fills in name, phone, address and consent, and receives an offer valid for 72 hours. If they do not return within 21 days, a WhatsApp reminder sends the offer and a map pin.",
      },
      {
        index: "Q-02",
        question: "What the monthly covers",
        answer:
          "The monthly fee per branch covers hosting the scan page, keeping the customer record, managing the 72-hour offer logic, and handling the day 21 WhatsApp reminder flow. Exact pricing is being set with the first pilot shops.",
      },
      {
        index: "Q-03",
        question: "Whether it works with one phone",
        answer:
          "Yes. Customers scan with their own phone and submit the four fields directly. On the shop side, a single phone is enough to check records, verify an offer, and see who came back.",
      },
      {
        index: "Q-04",
        question: "Whop turnaround",
        answer:
          "First draft in 48 hours from receiving the raw footage and brief. Two revision rounds are included in the monthly retainer. Slot volume and retainer rates are being set.",
      },
      {
        index: "Q-05",
        question: "Who owns the site",
        answer:
          "The client owns the domain, content, and exported site files once the work is paid for. For CHUKTI, the shop owns its customer list and consent records.",
      },
      {
        index: "Q-06",
        question: "How to start",
        answer:
          "Send a short note on WhatsApp or email with what you run, what you want to fix, and your timeline. We take two new clients a month and reply directly.",
      },
    ],
  },

  footer: {
    label: "CONTACT",
    columns: [
      {
        heading: "EMAIL",
        items: [
          {
            label: "consciousduo07@email.com",
            href: "mailto:consciousduo07@email.com",
          },
        ],
      },
      {
        heading: "WHATSAPP",
        items: [
          {
            label: "+8801766917550",
            href: "https://wa.me/8801766917550",
          },
          {
            label: "+8801349870373",
            href: "https://wa.me/8801349870373",
          },
        ],
      },
      {
        heading: "SOCIAL",
        items: [
          {
            label: "Instagram · @theconsciousduo07",
            href: "https://instagram.com/theconsciousduo07",
          },
          {
            label: "Facebook · The Conscious Duo 07",
            href: "https://facebook.com/search/top?q=The%20Conscious%20Duo%2007",
          },
        ],
      },
    ],
    coordinates: "Dhaka, Bangladesh — 23.8103° N, 90.4125° E",
    copyright: "© 2026 THE CONSCIOUS DUO",
    wordmark: "THE CONSCIOUS DUO",
  },
};
