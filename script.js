/* ==========================================================
   Tolvex Digital — Interactive Agency Experience
   Edit AGENCY_CONFIG below to customize your contact details.
   ========================================================== */

const AGENCY_CONFIG = {
  brandName: "Tolvex Digital",
  email: "tolvexdigital@gmail.com",
  whatsappDigits: "923258899892", // Replace with your real WhatsApp number (country code + number, no +)
  displayPhone: "+92 325 8899892",
};

const SERVICE_PILLARS = {
  app: {
    title: "Mobile App Development Built for Daily Engagement",
    description:
      "We design and engineer native and cross-platform mobile apps with silky animations, bulletproof APIs, and full App Store & Google Play publishing support.",
    deliverables: [
      "iOS & Android (Flutter / React Native)",
      "Interactive Figma Clickable Prototype",
      "Firebase / Node.js Cloud Backend",
      "Payment Gateways & Push Alerts",
      "Real-Device QA & Crash Monitoring",
      "App Store & Play Store Submission",
    ],
    timeline: "6 – 10 Weeks",
    metric: "4.9★ Avg.",
    metricLabel: "Store Launch Rating",
    stack: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Stripe"],
    serviceName: "App Development",
  },
  web: {
    title: "High-Converting Websites & Custom Web Platforms",
    description:
      "Your website is your #1 sales engine. We craft bold, fast, SEO-ready websites, Shopify/WooCommerce stores, and custom SaaS dashboards that turn traffic into leads.",
    deliverables: [
      "Custom Responsive UI/UX Design",
      "Business Sites & Landing Pages",
      "E-Commerce & Checkout Integration",
      "Admin Dashboards & Web Apps",
      "95+ Speed & Core Web Vitals",
      "Technical SEO & Analytics Setup",
    ],
    timeline: "2 – 5 Weeks",
    metric: "0.7s",
    metricLabel: "Median Page Load",
    stack: ["HTML5 / CSS3", "React / Next.js", "Shopify", "WordPress", "Node.js", "GA4"],
    serviceName: "Web Development",
  },
  marketing: {
    title: "Full-Funnel Digital Marketing That Prints ROI",
    description:
      "Great products deserve massive visibility. Our growth strategists run high-converting paid ads, SEO campaigns, and scroll-stopping social media content.",
    deliverables: [
      "Meta (FB & IG) & TikTok Paid Ads",
      "Google Search & Shopping Campaigns",
      "Local & Technical SEO Ranking",
      "Social Media Management & Reels",
      "Conversion Funnel & Landing CRO",
      "Live ROI & Lead Attribution Reports",
    ],
    timeline: "Launch in 7 Days",
    metric: "3.8x – 5.2x",
    metricLabel: "Average Client ROAS",
    stack: ["Meta Ads", "Google Ads", "TikTok Ads", "SEO", "Content Reels", "CRO"],
    serviceName: "Digital Marketing",
  },
};

const PROJECTS = {
  novapay: {
    category: "Mobile App Development",
    title: "NovaPay Smart Wallet App",
    summary:
      "A sleek fintech & everyday money-management mobile application engineered in Flutter for iOS and Android.",
    metrics: [
      { value: "4.9★", label: "App Store Rating" },
      { value: "62K+", label: "Active Users" },
      { value: "1.4s", label: "Transfer Speed" },
    ],
    challenge:
      "The client needed a trustworthy yet vibrant consumer wallet that felt effortless for first-time mobile banking users.",
    solution:
      "We crafted an intuitive biometric onboarding flow, dark-glass spend insights, and real-time push alerts backed by a scalable cloud API.",
    stack: ["Flutter", "Node.js", "Stripe Connect", "Firebase", "Figma"],
    serviceName: "App Development",
  },
  veloura: {
    category: "Web Development & E-Commerce",
    title: "Veloura Flagship Storefront",
    summary:
      "A bold luxury retail web platform blending editorial storytelling with instant one-page checkout.",
    metrics: [
      { value: "+185%", label: "Conversion Lift" },
      { value: "0.6s", label: "LCP Load Speed" },
      { value: "3.2x", label: "Mobile Checkout Rate" },
    ],
    challenge:
      "Their previous template store suffered from slow mobile speeds and a 74% cart abandonment rate.",
    solution:
      "We built a bespoke headless storefront with interactive lookbooks, ultra-light media pipelines, and localized payment options.",
    stack: ["Next.js", "Shopify API", "Tailwind", "Cloudflare", "GA4"],
    serviceName: "Web Development",
  },
  kinetix: {
    category: "Digital Marketing & Growth",
    title: "Kinetix D2C Growth Scale-Up",
    summary:
      "Full-funnel Meta Ads, Google Shopping, and UGC short-form video strategy built for profitable scaling.",
    metrics: [
      { value: "5.2x", label: "Blended ROAS" },
      { value: "+310%", label: "Monthly Revenue" },
      { value: "-44%", label: "Cost Per Acquisition" },
    ],
    challenge:
      "Rising ad costs and weak creative testing kept the brand stuck at break-even return on ad spend.",
    solution:
      "We rebuilt their pixel tracking, launched 24 modular ad creatives per month, and paired retargeting with high-converting landing pages.",
    stack: ["Meta Ads", "Google Shopping", "TikTok UGC", "Klaviyo", "CRO"],
    serviceName: "Digital Marketing",
  },
  quickbite: {
    category: "Mobile App Development",
    title: "QuickBite On-Demand App",
    summary:
      "Three-sided delivery ecosystem (Customer, Rider, Restaurant) with live GPS map updates.",
    metrics: [
      { value: "85K+", label: "App Downloads" },
      { value: "14 min", label: "Avg. Dispatch Time" },
      { value: "99.9%", label: "Crash-Free Sessions" },
    ],
    challenge:
      "Coordinating real-time rider dispatch, kitchen prep times, and cash/card payments smoothly across low-bandwidth areas.",
    solution:
      "Engineered an offline-resilient React Native app suite with WebSocket order updates and automated promotional push campaigns.",
    stack: ["React Native", "Socket.io", "Google Maps API", "PostgreSQL"],
    serviceName: "App Development",
  },
  pulsecloud: {
    category: "Web App & SaaS",
    title: "PulseCloud Analytics Portal",
    summary:
      "High-converting SaaS marketing site paired with a real-time multi-tenant reporting dashboard.",
    metrics: [
      { value: "99/100", label: "Lighthouse Score" },
      { value: "+210%", label: "Demo Bookings" },
      { value: "12.4K", label: "Active Teams" },
    ],
    challenge:
      "Complex enterprise data felt overwhelming to prospective buyers and slowed down self-serve signups.",
    solution:
      "We designed a crisp visual identity, interactive product tour, and lightning-fast web app with instant Stripe subscriptions.",
    stack: ["React", "TypeScript", "Stripe Billing", "REST API", "Figma"],
    serviceName: "Web Development",
  },
  auraestates: {
    category: "SEO & Performance Marketing",
    title: "Aura Estates Lead Engine",
    summary:
      "Local SEO domination, custom lead-capture microsites, and high-intent Google Search campaigns.",
    metrics: [
      { value: "+420%", label: "Organic Traffic" },
      { value: "2,340", label: "Monthly Leads" },
      { value: "-58%", label: "Cost Per Lead" },
    ],
    challenge:
      "Heavy reliance on expensive property portals with low exclusivity and poor lead quality.",
    solution:
      "Ranked 45+ high-intent buyer keywords on Page 1 and built WhatsApp-integrated landing pages for instant agent follow-up.",
    stack: ["Technical SEO", "Google Search Ads", "WhatsApp CRM", "Landing Pages"],
    serviceName: "Digital Marketing",
  },
};

const PRICING_PLANS = {
  project: [
    {
      name: "Launchpad Website",
      desc: "Ideal for startups & local businesses needing a bold, fast online presence.",
      tag: "One-Time Build · 2–4 Weeks",
      featured: false,
      features: [
        "Custom 5–7 page responsive website",
        "Bold UI/UX design & animations",
        "On-page SEO & speed optimization",
        "Contact form + WhatsApp integration",
        "30 days post-launch support",
      ],
      service: "Web Development",
      timeline: "1 – 2 Months",
    },
    {
      name: "App + Web Growth Bundle",
      desc: "Our flagship package for brands launching an app, website, and initial marketing together.",
      tag: "Full Launch · Custom Quote",
      featured: true,
      badge: "Most Popular",
      features: [
        "iOS & Android MVP App (Flutter / RN)",
        "High-converting brand website",
        "Complete Figma UI/UX design system",
        "Launch campaign (Meta & Google setup)",
        "App Store + Play Store deployment",
        "60 days priority engineering support",
      ],
      service: "App Development",
      timeline: "1 – 2 Months",
    },
    {
      name: "Enterprise Digital Suite",
      desc: "Custom web platforms, full-scale mobile apps, and dedicated omnichannel marketing.",
      tag: "Dedicated Squad · Tailored Scope",
      featured: false,
      features: [
        "Dedicated senior product & growth squad",
        "Scalable cloud backend & custom APIs",
        "Advanced analytics & CRM automation",
        "Multi-market SEO & paid ad scaling",
        "SLA-backed maintenance & weekly sprints",
      ],
      service: "Web Development",
      timeline: "3+ Months",
    },
  ],
  retainer: [
    {
      name: "Social & SEO Starter",
      desc: "Consistent brand visibility, organic traffic growth, and monthly creative content.",
      tag: "Monthly Growth · Custom Plan",
      featured: false,
      features: [
        "12 branded social posts + 4 short reels",
        "On-page & local SEO optimization",
        "Google Business Profile growth",
        "Monthly KPI & traffic dashboard",
        "Dedicated account manager",
      ],
      service: "Digital Marketing",
      timeline: "Ongoing Monthly Partnership",
    },
    {
      name: "Performance Growth Pro",
      desc: "Full-funnel paid acquisition, creative testing, and conversion rate optimization.",
      tag: "Monthly Growth · Best ROI",
      featured: true,
      badge: "Best ROI",
      features: [
        "Meta, Google & TikTok ad management",
        "20+ ad creatives & video hooks / month",
        "Full SEO + content marketing roadmap",
        "High-converting landing page split tests",
        "Bi-weekly strategy calls & live ROAS tracker",
      ],
      service: "Digital Marketing",
      timeline: "Ongoing Monthly Partnership",
    },
    {
      name: "Product + Growth Squad",
      desc: "Ongoing app/web feature sprints combined with aggressive digital marketing.",
      tag: "Monthly Partner · Full Stack",
      featured: false,
      features: [
        "Continuous app & web feature updates",
        "Full paid media & SEO management",
        "Priority bug fixes & server monitoring",
        "Weekly design & CRO experiments",
        "Direct Slack / WhatsApp squad access",
      ],
      service: "Digital Marketing",
      timeline: "Ongoing Monthly Partnership",
    },
  ],
};

const TESTIMONIALS = [
  {
    quote:
      "“Tolvex Digital redesigned our website, launched our Flutter app, and ran our Meta ads all in one quarter. Our monthly revenue jumped 3.4x and clients constantly compliment the design.”",
    name: "Ahsan Raza",
    role: "Founder, NovaPay Labs",
    initials: "AR",
  },
  {
    quote:
      "“We used to coordinate three different agencies for web, mobile, and marketing. Moving everything to Tolvex Digital cut our launch time in half and delivered a 5.2x ROAS on our flagship collection.”",
    name: "Sarah Al-Mansoor",
    role: "CEO, Veloura Retail",
    initials: "SA",
  },
  {
    quote:
      "“Their SEO and Google Ads overhaul transformed our pipeline. We now get qualified buyer inquiries on WhatsApp every single day with 58% lower cost per lead.”",
    name: "Daniel Brooks",
    role: "Managing Partner, Aura Estates",
    initials: "DB",
  },
];

/* ==========================================================
   Initialization
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initBrandingLinks();
  initScrollEffects();
  initMobileMenu();
  initCounters();
  initServiceExplorer();
  initPortfolioFilterAndModal();
  initEstimator();
  initPricing();
  initTestimonials();
  initFaq();
  initContactForm();
  initStudioAskPanel();
  initInteractivePolish();
});

function buildWhatsappUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${AGENCY_CONFIG.whatsappDigits}?text=${encoded}`;
}

function buildGmailComposeUrl(subject, body) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: AGENCY_CONFIG.email,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function buildMailtoUrl(subject, body) {
  return `mailto:${AGENCY_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function initBrandingLinks() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const phoneEl = document.getElementById("displayPhone");
  if (phoneEl) phoneEl.textContent = AGENCY_CONFIG.displayPhone;

  const defaultWaMsg = `Hi ${AGENCY_CONFIG.brandName}! I'd like to discuss a project (App / Web / Digital Marketing).`;
  const waUrl = buildWhatsappUrl(defaultWaMsg);

  const defaultGmailUrl = buildGmailComposeUrl(
    `Project Inquiry — ${AGENCY_CONFIG.brandName}`,
    `Hi ${AGENCY_CONFIG.brandName} Team,\n\nI would like to discuss a project (App Development / Web Development / Digital Marketing).\n\nName:\nPhone / WhatsApp:\nProject Details:\n`
  );

  const directCard = document.getElementById("whatsappDirectCard");
  const floatingWa = document.getElementById("floatingWhatsapp");
  const footerWa = document.getElementById("footerWhatsappLink");
  const gmailCard = document.getElementById("gmailDirectCard");
  const footerGmail = document.getElementById("footerGmailLink");

  if (directCard) directCard.href = waUrl;
  if (floatingWa) floatingWa.href = waUrl;
  if (footerWa) footerWa.href = waUrl;
  if (gmailCard) gmailCard.href = defaultGmailUrl;
  if (footerGmail) footerGmail.href = defaultGmailUrl;
}

/* ==========================================================
   Scroll Progress, Sticky Header & Reveal Animations
   ========================================================== */
function initScrollEffects() {
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) progressBar.style.width = `${pct}%`;
    if (navbar) navbar.classList.toggle("scrolled", scrollTop > 24);

    let activeId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 150;
      if (scrollTop >= top) activeId = sec.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  };

  let scrollTicking = false;
  const onScroll = () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        handleScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  handleScroll();

  // Assign smooth cascading stagger delays to sibling cards inside grids
  const staggerGroups = [
    ".services-overview .reveal",
    ".portfolio-grid .reveal",
    ".process-grid .reveal",
    ".kpi-strip .kpi-item",
    ".faq-list .faq-item",
  ];
  staggerGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, idx) => {
      el.style.setProperty("--reveal-delay", `${(idx % 4) * 95}ms`);
    });
  });

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
}

/* ==========================================================
   Mobile Drawer Menu
   ========================================================== */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  const setOpen = (isOpen) => {
    toggle.classList.toggle("open", isOpen);
    drawer.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("open"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      setOpen(false);
    }
  });
}

/* ==========================================================
   Animated KPI Counters
   ========================================================== */
function initCounters() {
  const counters = document.querySelectorAll(".kpi-number");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = `${val.toFixed(decimals)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => obs.observe(c));
  } else {
    counters.forEach(animateCounter);
  }
}

/* ==========================================================
   Interactive Service Pillar Explorer
   ========================================================== */
function initServiceExplorer() {
  const tabs = document.querySelectorAll(".tab-btn");
  const body = document.getElementById("explorerBody");
  if (!tabs.length || !body) return;

  const renderPillar = (key) => {
    const data = SERVICE_PILLARS[key];
    if (!data) return;

    body.innerHTML = `
      <div class="explorer-copy">
        <h3>${data.title}</h3>
        <p>${data.description}</p>
        <div class="deliverables-grid">
          ${data.deliverables.map((item) => `<div class="deliverable-item">✦ ${item}</div>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" data-prefill-service="${data.serviceName}">
          <span>Request Quote for ${data.serviceName}</span>
          <svg class="icon-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4.5 10H15.5M15.5 10L10.5 5M15.5 10L10.5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
      <div class="explorer-panel">
        <div class="explorer-stat-row">
          <div class="explorer-stat">
            <strong>${data.timeline}</strong>
            <span>Typical Launch Timeline</span>
          </div>
          <div class="explorer-stat">
            <strong>${data.metric}</strong>
            <span>${data.metricLabel}</span>
          </div>
        </div>
        <div class="explorer-stack-label">Core Tools &amp; Stack</div>
        <div class="stack-pills">
          ${data.stack.map((tech) => `<span>${tech}</span>`).join("")}
        </div>
      </div>
    `;

    body.classList.remove("panel-animate");
    void body.offsetWidth;
    body.classList.add("panel-animate");

    const quoteBtn = body.querySelector("[data-prefill-service]");
    if (quoteBtn) {
      quoteBtn.addEventListener("click", () => {
        prefillContactForm({ services: [data.serviceName] });
      });
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderPillar(tab.dataset.tab);
    });
  });

  // Wire overview service card links to switch tab + scroll to contact
  document.querySelectorAll("[data-jump-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const serviceName = btn.dataset.jumpService;
      prefillContactForm({ services: [serviceName] });
    });
  });

  renderPillar("app");
}

/* ==========================================================
   Portfolio Filter & Case Study Modal
   ========================================================== */
function initPortfolioFilterAndModal() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      let visibleIdx = 0;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.remove("panel-animate");
          void card.offsetWidth;
          card.style.animationDelay = `${visibleIdx * 70}ms`;
          card.classList.add("panel-animate");
          visibleIdx++;
        }
      });
    });
  });

  // Modal controls
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalClose");
  const startSimilarBtn = document.getElementById("modalStartSimilar");
  let activeProject = null;

  const openModal = (id) => {
    const project = PROJECTS[id];
    if (!project || !modal) return;
    activeProject = project;

    document.getElementById("modalCategory").textContent = project.category;
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalSummary").textContent = project.summary;
    document.getElementById("modalChallenge").textContent = project.challenge;
    document.getElementById("modalSolution").textContent = project.solution;

    document.getElementById("modalMetrics").innerHTML = project.metrics
      .map(
        (m) => `
          <div class="modal-stat">
            <strong>${m.value}</strong>
            <span>${m.label}</span>
          </div>
        `
      )
      .join("");

    document.getElementById("modalStack").innerHTML = project.stack
      .map((s) => `<span>${s}</span>`)
      .join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openProject));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeModal();
    }
  });

  if (startSimilarBtn) {
    startSimilarBtn.addEventListener("click", () => {
      const proj = activeProject;
      closeModal();
      if (proj) {
        prefillContactForm({
          services: [proj.serviceName],
          brief: `Hi Tolvex Digital team, I'd like to build a project similar to "${proj.title}" (${proj.category}).`,
        });
      }
    });
  }
}

/* ==========================================================
   Interactive Project Scope & Cost Estimator
   ========================================================== */
function initEstimator() {
  const serviceBtns = document.querySelectorAll("[data-est-service]");
  const scaleBtns = document.querySelectorAll("#estScale .est-pill");
  const speedBtns = document.querySelectorAll("#estSpeed .est-pill");
  const priceEl = document.getElementById("estPrice");
  const timelineEl = document.getElementById("estTimeline");
  const deliverablesEl = document.getElementById("estDeliverables");
  const applyBtn = document.getElementById("applyEstimateBtn");

  if (!serviceBtns.length || !priceEl) return;

  const SERVICE_DELIVERABLES = {
    web: ["Responsive custom website / storefront", "SEO setup & 95+ speed tuning"],
    app: ["iOS & Android cross-platform app", "Store publishing & push notifications"],
    marketing: ["Meta & Google Ads campaign launch", "SEO audit & monthly analytics setup"],
    branding: ["Logo, color system & typography", "Interactive Figma UI component kit"],
  };

  const SERVICE_LABELS = {
    web: "Web Development",
    app: "App Development",
    marketing: "Digital Marketing",
    branding: "UI/UX & Branding",
  };

  let lastSummary = {
    services: ["Web Development"],
    timeline: "3 – 5 weeks",
    scale: "Growth Business",
    speed: "Standard Pace",
    targetTimeline: "1 – 2 Months",
  };

  const updateEstimate = () => {
    const activeServices = Array.from(serviceBtns).filter((b) => b.classList.contains("active"));
    const activeScale = document.querySelector("#estScale .est-pill.active");
    const activeSpeed = document.querySelector("#estSpeed .est-pill.active");

    const timeMult = parseFloat(activeSpeed?.dataset.timeMult || "1");
    const baseWeeks = activeServices.reduce((sum, btn) => sum + parseFloat(btn.dataset.weeks || "0"), 0);

    const minWeeks = Math.max(1, Math.round(baseWeeks * timeMult * (activeServices.length > 1 ? 0.85 : 1)));
    const maxWeeks = minWeeks + Math.max(1, Math.ceil(minWeeks * 0.35));
    const timeStr = `${minWeeks} – ${maxWeeks} Weeks`;

    priceEl.textContent = timeStr;
    timelineEl.textContent =
      activeServices.length >= 2
        ? `Multi-service bundle · Custom quote tailored to your goals`
        : `${activeScale?.dataset.scaleName || "Growth Business"} · Custom quote on request`;

    const items = [];
    activeServices.forEach((btn) => {
      const key = btn.dataset.estService;
      if (SERVICE_DELIVERABLES[key]) items.push(...SERVICE_DELIVERABLES[key]);
    });
    items.push("30 days complimentary post-launch support");

    deliverablesEl.innerHTML = items.map((item) => `<li>${item}</li>`).join("");

    let targetTimeline = "1 – 2 Months";
    if (maxWeeks <= 3) {
      targetTimeline = "ASAP (Within 2 Weeks)";
    } else if (maxWeeks <= 8) {
      targetTimeline = "1 – 2 Months";
    } else {
      targetTimeline = "3+ Months";
    }

    lastSummary = {
      services: activeServices.map((b) => SERVICE_LABELS[b.dataset.estService]),
      timeline: timeStr,
      scale: activeScale?.dataset.scaleName || "Growth Business",
      speed: activeSpeed?.dataset.speedName || "Standard Pace",
      targetTimeline,
    };
  };

  serviceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const activeCount = Array.from(serviceBtns).filter((b) => b.classList.contains("active")).length;
      if (btn.classList.contains("active") && activeCount === 1) return; // Always keep at least 1 selected
      btn.classList.toggle("active");
      updateEstimate();
    });
  });

  scaleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      scaleBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateEstimate();
    });
  });

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      speedBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateEstimate();
    });
  });

  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      prefillContactForm({
        services: lastSummary.services,
        timeline: lastSummary.targetTimeline,
        brief: `Project Planner Selection:\n• Services: ${lastSummary.services.join(", ")}\n• Scale: ${lastSummary.scale}\n• Speed: ${lastSummary.speed}\n• Est. Delivery: ${lastSummary.timeline}\n\nPlease share a custom quote and availability.\nAdditional details: `,
      });
    });
  }

  updateEstimate();
}

/* ==========================================================
   Pricing Toggle & Cards
   ========================================================== */
function initPricing() {
  const grid = document.getElementById("pricingGrid");
  const toggleBtns = document.querySelectorAll(".billing-btn");
  if (!grid || !toggleBtns.length) return;

  const renderPlans = (mode) => {
    const plans = PRICING_PLANS[mode] || PRICING_PLANS.project;
    grid.innerHTML = plans
      .map(
        (plan) => `
          <article class="price-card ${plan.featured ? "featured" : ""}">
            ${plan.badge ? `<span class="popular-pill">${plan.badge}</span>` : ""}
            <h3>${plan.name}</h3>
            <p class="price-desc">${plan.desc}</p>
            <div class="package-meta-pill">${plan.tag}</div>
            <ul class="price-features">
              ${plan.features.map((f) => `<li>${f}</li>`).join("")}
            </ul>
            <button
              type="button"
              class="btn ${plan.featured ? "btn-primary" : "btn-glass"} btn-full"
              data-plan-name="${plan.name}"
              data-plan-service="${plan.service}"
              data-plan-timeline="${plan.timeline}"
            >
              Get Quote for ${plan.name}
            </button>
          </article>
        `
      )
      .join("");

    grid.classList.remove("panel-animate");
    void grid.offsetWidth;
    grid.classList.add("panel-animate");

    grid.querySelectorAll("[data-plan-name]").forEach((btn) => {
      btn.addEventListener("click", () => {
        prefillContactForm({
          services: [btn.dataset.planService],
          timeline: btn.dataset.planTimeline,
          brief: `I'm interested in the "${btn.dataset.planName}" package. Please share a custom quote and next steps.`,
        });
      });
    });
  };

  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPlans(btn.dataset.billing);
    });
  });

  renderPlans("project");
}

/* ==========================================================
   Testimonials Carousel
   ========================================================== */
function initTestimonials() {
  const quoteEl = document.getElementById("testimonialQuote");
  const nameEl = document.getElementById("testimonialName");
  const roleEl = document.getElementById("testimonialRole");
  const avatarEl = document.getElementById("testimonialAvatar");
  const dotsEl = document.getElementById("sliderDots");
  const prevBtn = document.getElementById("prevTestimonial");
  const nextBtn = document.getElementById("nextTestimonial");

  if (!quoteEl || !dotsEl) return;

  let index = 0;

  const cardEl = document.getElementById("testimonialCard");
  const render = () => {
    const item = TESTIMONIALS[index];
    if (cardEl) {
      cardEl.classList.remove("panel-animate");
      void cardEl.offsetWidth;
      cardEl.classList.add("panel-animate");
    }
    quoteEl.textContent = item.quote;
    nameEl.textContent = item.name;
    roleEl.textContent = item.role;
    avatarEl.textContent = item.initials;

    dotsEl.innerHTML = TESTIMONIALS.map(
      (_, i) =>
        `<button type="button" class="slider-dot ${i === index ? "active" : ""}" aria-label="Show testimonial ${
          i + 1
        }" data-slide="${i}"></button>`
    ).join("");

    dotsEl.querySelectorAll("[data-slide]").forEach((dot) => {
      dot.addEventListener("click", () => {
        index = parseInt(dot.dataset.slide, 10);
        render();
      });
    });
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      index = (index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      render();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      index = (index + 1) % TESTIMONIALS.length;
      render();
    });
  }

  render();
}

/* ==========================================================
   FAQ Accordion
   ========================================================== */
function initFaq() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");
      items.forEach((other) => {
        other.classList.remove("active");
        other.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("active");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* ==========================================================
   Contact Form & WhatsApp Prefill Helper
   ========================================================== */
function prefillContactForm({ services = [], timeline = "", brief = "" }) {
  const chipBtns = document.querySelectorAll("#contactServiceChips .select-chip");
  if (services.length && chipBtns.length) {
    chipBtns.forEach((chip) => {
      chip.classList.toggle("active", services.includes(chip.dataset.value));
    });
  }

  const timelineEl = document.getElementById("clientTimeline");
  if (timeline && timelineEl) {
    const hasOption = Array.from(timelineEl.options).some((o) => o.value === timeline);
    if (hasOption) timelineEl.value = timeline;
  }

  const briefEl = document.getElementById("clientBrief");
  if (brief && briefEl) {
    briefEl.value = brief;
  }

  const contactSec = document.getElementById("contact");
  if (contactSec) {
    contactSec.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const chips = document.querySelectorAll("#contactServiceChips .select-chip");
  const errorEl = document.getElementById("formError");
  const successEl = document.getElementById("formSuccess");
  const successText = document.getElementById("formSuccessText");
  const waBtn = document.getElementById("sendWhatsappBtn");

  if (!form) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("active");
    });
  });

  const getSelectedServices = () => {
    const list = Array.from(chips)
      .filter((c) => c.classList.contains("active"))
      .map((c) => c.dataset.value);
    return list.length ? list : ["General Inquiry"];
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (errorEl) errorEl.textContent = "";
    if (successEl) successEl.hidden = true;

    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const phone = document.getElementById("clientPhone").value.trim() || "Not provided";
    const timeline = document.getElementById("clientTimeline").value;
    const brief = document.getElementById("clientBrief").value.trim();
    const services = getSelectedServices();

    if (!name || !email || !brief) {
      if (errorEl) errorEl.textContent = "Please fill in your name, email, and a short project brief.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (errorEl) errorEl.textContent = "Please enter a valid email address.";
      return;
    }

    const subject = `Project Inquiry from ${name} — ${services.join(", ")}`;
    const body = `Hi ${AGENCY_CONFIG.brandName} Team,\n\nName: ${name}\nEmail: ${email}\nPhone / WhatsApp: ${phone}\nServices: ${services.join(", ")}\nTarget Timeline: ${timeline}\n\nProject Brief:\n${brief}`;

    const gmailUrl = buildGmailComposeUrl(subject, body);
    const mailtoUrl = buildMailtoUrl(subject, body);

    const fallbackGmail = document.getElementById("fallbackGmailLink");
    const fallbackMailto = document.getElementById("fallbackMailtoLink");
    if (fallbackGmail) fallbackGmail.href = gmailUrl;
    if (fallbackMailto) fallbackMailto.href = mailtoUrl;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");

    if (successText) {
      successText.textContent = `Thanks, ${name}! Gmail compose opened to ${AGENCY_CONFIG.email} with your ${services.join(
        " + "
      )} details.`;
    }
    if (successEl) successEl.hidden = false;
    form.reset();
  });

  if (waBtn) {
    waBtn.addEventListener("click", () => {
      const name = document.getElementById("clientName").value.trim() || "Prospective Client";
      const phone = document.getElementById("clientPhone").value.trim();
      const timeline = document.getElementById("clientTimeline").value;
      const brief =
        document.getElementById("clientBrief").value.trim() || "I'd love to get a custom quote.";
      const services = getSelectedServices().join(", ");

      const message = `Hi ${AGENCY_CONFIG.brandName}!\nName: ${name}${
        phone ? `\nPhone: ${phone}` : ""
      }\nServices: ${services}\nTarget Timeline: ${timeline}\nProject Brief: ${brief}`;
      window.open(buildWhatsappUrl(message), "_blank", "noopener,noreferrer");
    });
  }
}

/* ==========================================================
   Interactive "Ask Our Studio Anything" Assistant (#ask-panel)
   ========================================================== */
function initStudioAskPanel() {
  const trigger = document.getElementById("ask-trigger");
  const backdrop = document.getElementById("ask-backdrop");
  const closeBtn = document.getElementById("askClose");
  const messagesEl = document.getElementById("askMessages");
  const form = document.getElementById("askForm");
  const input = document.getElementById("askInput");
  const chips = document.querySelectorAll(".ask-chip");

  if (!trigger || !backdrop || !messagesEl) return;

  const setOpen = (isOpen) => {
    backdrop.classList.toggle("open", isOpen);
    backdrop.setAttribute("aria-hidden", String(!isOpen));
    trigger.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (isOpen && input) {
      setTimeout(() => input.focus(), 120);
    }
  };

  trigger.addEventListener("click", () => {
    const open = !backdrop.classList.contains("open");
    setOpen(open);
  });

  if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("open")) {
      setOpen(false);
    }
  });

  const getStudioReply = (rawQuestion) => {
    const q = rawQuestion.toLowerCase();

    if (/time|long|week|fast|deliver|duration|kitna/.test(q)) {
      return {
        text: "Typical delivery timelines: Business websites launch in 2–4 weeks, custom e-commerce stores in 3–5 weeks, and iOS/Android mobile apps in 6–10 weeks. Digital marketing campaigns launch within 7 days!",
        actionLabel: "Open Project Planner →",
        actionTarget: "#estimator",
      };
    }

    if (/together|all|bundle|full|app.*web|both|teen/.test(q)) {
      return {
        text: "Yes! Our flagship advantage is handling your Mobile App, Website, and Digital Marketing under one roof—so your brand identity, user experience, and ad funnels work together seamlessly.",
        actionLabel: "Explore Packages →",
        actionTarget: "#pricing",
      };
    }

    if (/price|cost|quote|budget|rate|package|pkr|charge|kitne/.test(q)) {
      return {
        text: "Every project gets a tailored custom quote based on your exact features and timeline—no bloated templates. Share your goals and our strategist replies within 2 hours!",
        actionLabel: "Request Custom Quote →",
        actionTarget: "#contact",
      };
    }

    if (/market|seo|ads|meta|facebook|google|roas|social|lead|growth/.test(q)) {
      return {
        text: "Our Growth Engine runs high-ROI Meta (Facebook & Instagram), Google & TikTok Ads, technical & local SEO, and scroll-stopping social media reels—averaging 3.8x–5.2x ROAS for clients.",
        actionLabel: "Get Marketing Proposal →",
        actionService: "Digital Marketing",
      };
    }

    if (/app|flutter|ios|android|mobile|play store/.test(q)) {
      return {
        text: "We design and build sleek iOS & Android apps using Flutter, React Native, Swift & Kotlin—complete with Figma prototypes, cloud APIs, payments, and App Store + Google Play publishing.",
        actionLabel: "Start an App Project →",
        actionService: "App Development",
      };
    }

    if (/web|site|shopify|store|ecommerce|landing|saas/.test(q)) {
      return {
        text: "We craft ultra-fast custom websites, Shopify/WooCommerce stores, and SaaS web apps engineered for 95+ speed scores, strong SEO, and high visitor-to-lead conversion.",
        actionLabel: "Start a Web Project →",
        actionService: "Web Development",
      };
    }

    if (/own|code|figma|source|support|maint/.test(q)) {
      return {
        text: "You own 100% of your source code, Figma design files, domains, and ad accounts upon completion—plus every launch includes 30 days of complimentary bug-fix support!",
        actionLabel: "Book Free Strategy Call →",
        actionTarget: "#contact",
      };
    }

    return {
      text: `Great question! At ${AGENCY_CONFIG.brandName}, we build mobile apps, custom websites, and ROI-focused digital marketing campaigns. Want our strategist to send a tailored answer on WhatsApp or Gmail?`,
      actionLabel: "Chat on WhatsApp ↗",
      actionWhatsapp: rawQuestion,
    };
  };

  const appendMessage = (html, role = "bot") => {
    const div = document.createElement("div");
    div.className = `ask-msg ${role === "user" ? "ask-msg-user" : "ask-msg-bot"}`;
    div.innerHTML = html;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  };

  const handleQuestion = (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const escapedUser = trimmed
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    appendMessage(`<p>${escapedUser}</p>`, "user");

    const typingEl = appendMessage(`<p>✦ Thinking...</p>`, "bot");

    setTimeout(() => {
      const reply = getStudioReply(trimmed);
      typingEl.innerHTML = `
        <p>${reply.text}</p>
        <div class="ask-msg-actions">
          <button type="button" class="ask-inline-cta">${reply.actionLabel}</button>
        </div>
      `;

      const cta = typingEl.querySelector(".ask-inline-cta");
      if (cta) {
        cta.addEventListener("click", () => {
          setOpen(false);
          if (reply.actionWhatsapp) {
            window.open(
              buildWhatsappUrl(`Hi ${AGENCY_CONFIG.brandName}! Question: ${reply.actionWhatsapp}`),
              "_blank",
              "noopener,noreferrer"
            );
          } else if (reply.actionService) {
            prefillContactForm({
              services: [reply.actionService],
              brief: `Question from Studio Assistant: ${trimmed}`,
            });
          } else if (reply.actionTarget) {
            document.querySelector(reply.actionTarget)?.scrollIntoView({ behavior: "smooth" });
          }
        });
      }

      messagesEl.scrollTop = messagesEl.scrollHeight;
    }, 320);
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      handleQuestion(chip.dataset.askQ || chip.textContent);
    });
  });

  if (form && input) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value;
      if (!val.trim()) return;
      input.value = "";
      handleQuestion(val);
    });
  }
}

/* ==========================================================
   Ambient Particles, Cursor Spotlight & 3D Tilt Polish
   ========================================================== */
function initInteractivePolish() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  initAmbientParticles();

  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (!finePointer) return;

  const glow = document.getElementById("cursorGlow");
  if (glow) {
    window.addEventListener(
      "mousemove",
      (e) => {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
        glow.style.opacity = "1";
      },
      { passive: true }
    );
  }

  // Interactive cursor-following spotlight across cards (including dynamically rendered ones)
  document.addEventListener(
    "mousemove",
    (e) => {
      const card = e.target.closest(".service-card, .work-card, .process-step, .price-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty("--spot-y", `${(e.clientY - rect.top).toFixed(1)}px`);
    },
    { passive: true }
  );

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(
        x * 6
      ).toFixed(2)}deg) translateY(-5px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function initAmbientParticles() {
  const canvas = document.getElementById("particlesCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  let isMobile = width < 768;

  const colors = ["#00E5FF", "#8B5CF6", "#FF2E93", "#00F5A0"];
  const count = isMobile ? 14 : Math.min(34, Math.max(18, Math.floor(width / 44)));
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.9 + 0.8,
    vx: (Math.random() - 0.5) * 0.35,
    vy: -(Math.random() * 0.38 + 0.12),
    alpha: Math.random() * 0.55 + 0.2,
    pulse: Math.random() * Math.PI * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  window.addEventListener(
    "resize",
    () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      isMobile = width < 768;
    },
    { passive: true }
  );

  let rafId = null;
  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.025;

      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const curAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.pulse));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = curAlpha;
      ctx.fill();

      // Subtle glowing constellation link on desktop only to keep mobile GPU ultra-light
      if (!isMobile) {
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 16500) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "#8B5CF6";
            ctx.globalAlpha = (1 - dist / 16500) * 0.14;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(draw);
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(draw);
    }
  });

  rafId = requestAnimationFrame(draw);
}
