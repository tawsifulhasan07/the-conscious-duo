/**
 * THE CONSCIOUS DUO — Editable Site Content (Multi-Page v2)
 * ---------------------------------------------------------
 * Every word, image path, and inner-page block lives in this file.
 * Edit text inside quotes without touching HTML, CSS, or app.js.
 */

window.SITE_CONTENT = {
  meta: {
    title: "THE CONSCIOUS DUO — Dhaka Studio",
    description:
      "A two-person studio in Dhaka, Bangladesh. Four upcoming YouTube channels and three companies being built on top of that attention.",
    wordmark: "THE CONSCIOUS DUO",
    statusLabel: "UPCOMING",
    contactEmail: "consciousduo07@email.com",
  },

  nav: {
    links: [
      { label: "Channels", path: "channels/" },
      { label: "Work", path: "work/" },
      { label: "Status", path: "#status" },
      { label: "About", path: "#about" },
    ],
    cta: { label: "Start a project", path: "#footer" },
  },

  hero: {
    eyebrow: "TWO PEOPLE — DHAKA, BD",
    headlineLines: [
      { text: "Two people.", accent: false },
      { text: "Four channels.", accent: false },
      { text: "Three companies.", accent: true },
    ],
    sub: "The Conscious Duo is a two-person studio. We decode hard things for an audience, then build the businesses that sell to it.",
    primaryCta: { label: "See what's coming", path: "channels/" },
    secondaryCta: { label: "Start a project", path: "#footer" },
    duoImage: "assets/duo.jpg",
    duoAlt: "Tawsif and Tahamid, The Conscious Duo",
    qrCard: {
      caption: "SCAN · GET 20% OFF",
      subnote: "PLACEHOLDER PATTERN · NOT A LIVE CODE",
      chip: "UPCOMING",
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
    upcomingNote: "No episodes yet. First upload not fixed.",
    items: [
      {
        slug: "decoding-islam",
        path: "channels/decoding-islam/",
        index: "C-01",
        status: "UPCOMING",
        name: "DECODING ISLAM",
        line: "Sources, history, theology. No vibes.",
        banner: "assets/channel-islam.jpg",
        bannerAlt: "Decoding Islam banner",
        pageIntro:
          "A channel about what the sources actually say, where they come from, and how they have been read. Slow, sourced, unglamorous.",
        whatFor:
          "Most online discussion about Islam runs on short clips and unverified quotes. This channel exists to read primary sources carefully and put events back into historical context. Every claim gets checked against where it actually came from.",
        pillars: [
          { index: "01", text: "Sources and chains of narration" },
          { index: "02", text: "Historical context" },
          { index: "03", text: "Common claims, examined" },
          { index: "04", text: "Practice, without noise" },
        ],
        wontBe: ["No reaction content.", "No listicles."],
        facts: [
          { label: "Format", value: "not set" },
          { label: "Length", value: "not set" },
          { label: "Cadence", value: "not set" },
          { label: "Language", value: "not set" },
          { label: "First upload", value: "not set" },
        ],
      },
      {
        slug: "decoding-universe",
        path: "channels/decoding-universe/",
        index: "C-02",
        status: "UPCOMING",
        name: "DECODING UNIVERSE",
        line: "Cosmology and scale, taken seriously.",
        banner: "assets/channel-universe.jpg",
        bannerAlt: "Decoding Universe banner",
        pageIntro:
          "The scale of the thing we live inside, explained without shrinking it. Physics first, wonder second.",
        whatFor:
          "Space content often trades accuracy for loud music and vague adjectives. This channel looks at what telescopes, instruments, and equations actually show. Scale stays intact so the ideas mean something.",
        pillars: [
          { index: "01", text: "Scale, held honestly" },
          { index: "02", text: "Cosmology" },
          { index: "03", text: "The physics of the very small" },
          { index: "04", text: "Missions and instruments" },
        ],
        wontBe: ["No reaction content.", "No listicles."],
        facts: [
          { label: "Format", value: "not set" },
          { label: "Length", value: "not set" },
          { label: "Cadence", value: "not set" },
          { label: "Language", value: "not set" },
          { label: "First upload", value: "not set" },
        ],
      },
      {
        slug: "decoding-psychology",
        path: "channels/decoding-psychology/",
        index: "C-03",
        status: "UPCOMING",
        name: "DECODING PSYCHOLOGY",
        line: "Bias, behaviour, attention.",
        banner: "assets/channel-psychology.jpg",
        bannerAlt: "Decoding Psychology banner",
        pageIntro:
          "Why the mind takes shortcuts and who profits from them. Attention treated as a resource, not a mood.",
        whatFor:
          "Modern feeds and interfaces are built to exploit predictable human shortcuts. This channel breaks down cognitive bias, group pressure, and memory using plain evidence. The goal is seeing the mechanism clearly, not reciting pop-psychology slogans.",
        pillars: [
          { index: "01", text: "Bias" },
          { index: "02", text: "Attention and feeds" },
          { index: "03", text: "Behaviour in groups" },
          { index: "04", text: "Memory" },
        ],
        wontBe: ["No reaction content.", "No listicles."],
        facts: [
          { label: "Format", value: "not set" },
          { label: "Length", value: "not set" },
          { label: "Cadence", value: "not set" },
          { label: "Language", value: "not set" },
          { label: "First upload", value: "not set" },
        ],
      },
      {
        slug: "decoding-health",
        path: "channels/decoding-health/",
        index: "C-04",
        status: "UPCOMING",
        name: "DECODING HEALTH",
        line: "Sleep, food, training, longevity.",
        banner: "assets/channel-health.jpg",
        bannerAlt: "Decoding Health banner",
        pageIntro:
          "Sleep, food and training on the evidence that survives contact with real life. Longevity claims get checked, not repeated.",
        whatFor:
          "Health advice online shifts every week and rarely survives basic reading of the underlying studies. This channel focuses on fundamentals that actually compound: sleep, nutrition, and physical training. Bold longevity claims are tested against real evidence before they are ever repeated.",
        pillars: [
          { index: "01", text: "Sleep" },
          { index: "02", text: "Food" },
          { index: "03", text: "Training" },
          { index: "04", text: "Longevity claims, checked" },
        ],
        wontBe: ["No reaction content.", "No listicles."],
        facts: [
          { label: "Format", value: "not set" },
          { label: "Length", value: "not set" },
          { label: "Cadence", value: "not set" },
          { label: "Language", value: "not set" },
          { label: "First upload", value: "not set" },
        ],
      },
    ],
  },

  companies: {
    label: "02 — THE MACHINE",
    intro:
      "Three companies. Each one pays for the next experiment. None of them are live yet.",
    upcomingNote: "In build. First shops not signed.",
    items: [
      {
        slug: "chukti",
        path: "work/chukti/",
        index: "01",
        workIndex: "W-01",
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
        whoFor:
          "Independent cafes, restaurants, retail stores, and service counters in Dhaka that want first-time buyers to return without downloading an app.",
        sequenceTitle: "HOW IT WORKS",
        sequence: [
          { index: "01", title: "Print & place", text: "A single counter card goes beside the cash register." },
          { index: "02", title: "Scan & capture", text: "Customer leaves name, phone, address, and consent." },
          { index: "03", title: "Offer window", text: "A real return offer stays active for 72 hours." },
          { index: "04", title: "Day 21 reminder", text: "If they go quiet, WhatsApp sends the offer and a map pin." },
        ],
        pricing: [
          { label: "Setup fee", value: "being set", note: "One-time onboarding, card layout, and branch page." },
          { label: "Monthly per branch", value: "being set", note: "Hosting, record keeping, 72-hour logic, and day 21 reminders." },
        ],
        setupRows: [
          { label: "Scan & consent flow", state: "in build", chip: "UPCOMING" },
          { label: "72-hour offer logic", state: "in build", chip: "UPCOMING" },
          { label: "Day 21 WhatsApp reminder", state: "configuring", chip: "UPCOMING" },
          { label: "First pilot shops", state: "not signed", chip: "UPCOMING" },
        ],
        ctaLabel: "Ask about a pilot shop",
      },
      {
        slug: "whop",
        path: "work/whop/",
        index: "02",
        workIndex: "W-02",
        status: "UPCOMING",
        name: "WHOP EDITS",
        tagline: "Short-form that doesn't look outsourced.",
        description:
          "Hooks, captions and retention cuts for Whop sellers and their campaigns. 48-hour first draft, two revision rounds, monthly retainer.",
        stamp: false,
        domain: "",
        flow: [],
        whoFor:
          "Whop sellers, info-product creators, and clipping campaigns that need sharp short-form edits that hold attention past the first three seconds.",
        sequenceTitle: "THREE-STEP PROCESS",
        sequence: [
          { index: "01", title: "Brief & raw footage", text: "Send the campaign rules, target hook angle, and raw clips." },
          { index: "02", title: "48-hour first draft", text: "Tight retention cut, clean captions, and deliberate pacing delivered in 48 hours." },
          { index: "03", title: "Two revisions & ship", text: "Up to two clean revision rounds before final export under a monthly retainer." },
        ],
        pricing: [],
        setupRows: [
          { label: "Editing templates & style system", state: "in build", chip: "UPCOMING" },
          { label: "Monthly retainer tiers", state: "being set", chip: "UPCOMING" },
          { label: "Brief intake workflow", state: "open for discussion", chip: "UPCOMING" },
        ],
        ctaLabel: "Send a campaign brief",
      },
      {
        slug: "brand",
        path: "work/brand/",
        index: "03",
        workIndex: "W-03",
        status: "UPCOMING",
        name: "BRAND & RETAIL",
        tagline: "A site people screenshot, a QR people scan.",
        description:
          "Identity, packaging and product photography for restaurants and clothing labels, plus a QR catalogue so a customer can scan and buy.",
        stamp: false,
        domain: "",
        flow: [],
        whoFor:
          "Restaurants, cafes, and independent clothing labels that need cohesive identity, packaging, product photography, and a fast QR catalogue.",
        sequenceTitle: "THREE-STEP PROCESS",
        sequence: [
          { index: "01", title: "Audit & direction", text: "Review the current identity, menu or catalogue, and customer touchpoints." },
          { index: "02", title: "Design & shoot", text: "Build the visual system, packaging layouts, and product photography." },
          { index: "03", title: "QR catalogue & handoff", text: "Ship a fast scan-to-buy web catalogue and hand over every asset cleanly." },
        ],
        pricing: [],
        setupRows: [
          { label: "Core design system", state: "in build", chip: "UPCOMING" },
          { label: "QR catalogue starter", state: "in build", chip: "UPCOMING" },
          { label: "Package pricing", state: "being set", chip: "UPCOMING" },
        ],
        ctaLabel: "Start a brand inquiry",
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
        name: "Tawsif",
        role: "CO-FOUNDER",
        slotLabel: "TAWSIF · CO-FOUNDER",
        status: "UPCOMING",
        imageSrc: "assets/tawsif.jpg",
        imageAlt: "Tawsif, Co-Founder of The Conscious Duo",
      },
      {
        name: "Tahamid",
        role: "FOUNDER",
        slotLabel: "TAHAMID · FOUNDER",
        status: "UPCOMING",
        imageSrc: "assets/tahamid.jpg",
        imageAlt: "Tahamid, Founder of The Conscious Duo",
      },
    ],
    duoImage: "assets/duo.jpg",
    duoCaption: "TAWSIF & TAHAMID — DHAKA, BD",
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
