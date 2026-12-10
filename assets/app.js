/**
 * Shivay Decor — Shared Shell, Interactions, BOQ Quote Tray, Scroll Reveals & Counters
 */
(function () {
  const BOQ_STORAGE_KEY = "shivay_decor_boq_v1";

  function getRootPrefix() {
    return document.body?.dataset?.root || "..";
  }

  function getPageLinks() {
    const r = getRootPrefix();
    return {
      home: `${r}/shivay_decor_wholesale_showroom/code.html`,
      catalog: `${r}/shivay_decor_wholesale_catalog/code.html`,
      detail: `${r}/shivay_decor_product_detail/code.html`,
      about: `${r}/shivay_decor_about_us/code.html`,
      journal: `${r}/shivay_decor_journal_guides/code.html`,
      article: `${r}/shivay_decor_article_detail/code.html`,
      img: `${r}/assets/img`
    };
  }

  function brandLogoSvg() {
    return `
      <div class="inline-flex items-center gap-3">
        <div class="w-10 h-10 rounded-md bg-brand-crimson text-on-brand-crimson flex items-center justify-center shrink-0 shadow-sm relative overflow-hidden" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2.5v19"></path>
            <path d="M6.5 7.5c0 3.2 2.4 5 5.5 5s5.5-1.8 5.5-5"></path>
            <path d="M6.5 7.5L8 5.5M17.5 7.5L16 5.5M12 2.5l-1.5 2M12 2.5l1.5 2"></path>
            <path d="M9 19.5h6"></path>
          </svg>
        </div>
        <div class="flex flex-col">
          <div class="flex items-baseline gap-1.5 leading-none">
            <span class="font-title text-[21px] font-bold text-brand-crimson tracking-tight">shivay</span>
            <span class="font-title text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">DECOR</span>
          </div>
          <span class="font-label text-[11px] font-medium text-on-surface-variant tracking-wide mt-0.5">Tragad Road · Ahmedabad</span>
        </div>
      </div>
    `;
  }

  function getActivePage() {
    return document.body?.dataset?.page || "home";
  }

  function renderSharedHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;
    const links = getPageLinks();
    const active = getActivePage();
    const navItems = [
      { key: "home", label: "Showroom", href: links.home },
      { key: "catalog", label: "Catalog", href: links.catalog },
      { key: "about", label: "About Us", href: links.about },
      { key: "journal", label: "Trade Journal", href: links.journal },
      { key: "visit", label: "Visit Us", href: "#visit" }
    ];

    const navHtml = navItems
      .map((item) => {
        const isCurrent = active === item.key || (active === "detail" && item.key === "catalog") || (active === "article" && item.key === "journal");
        return `
          <a href="${item.href}" class="nav-link-arch font-label text-label-lg transition-colors duration-state-change ${isCurrent ? "text-primary is-active" : "text-on-surface-variant hover:text-primary"}">
            ${item.label}
          </a>
        `;
      })
      .join("");

    const mobileNavHtml = navItems
      .map((item) => {
        const isCurrent = active === item.key;
        return `
          <a href="${item.href}" onclick="window.sdCloseMobileNav()" class="flex items-center justify-between px-4 py-3.5 rounded-md font-label text-title-md transition-colors ${isCurrent ? "bg-surface-container text-primary border border-outline-variant" : "text-on-surface hover:bg-surface-container-low"}">
            <span>${item.label}</span>
            <span class="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">arrow_forward</span>
          </a>
        `;
      })
      .join("");

    mount.innerHTML = `
      <div class="bg-primary text-on-primary text-[12px] font-label border-b border-primary-container/60">
        <div class="max-w-7xl mx-auto px-gutter-lg py-2 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <span class="inline-flex items-center gap-1.5 text-on-primary-container">
              <span class="w-1.5 h-1.5 rounded-full bg-secondary-container inline-block" aria-hidden="true"></span>
              Wholesale Architectural Surfaces &amp; Hardware
            </span>
            <span class="hidden sm:inline text-on-primary-container/50">|</span>
            <span class="hidden sm:inline text-on-primary/90 font-mono text-[11px] tabular-nums">Mon–Sat · 9:30 AM – 8:00 PM</span>
          </div>
          <div class="flex items-center gap-4 font-mono text-[11px] tabular-nums">
            <a href="tel:+919724229343" class="hover:text-secondary-container transition-colors">Vikas: +91 97242 29343</a>
            <span class="hidden md:inline text-on-primary-container/50">·</span>
            <a href="tel:+917600130039" class="hidden md:inline hover:text-secondary-container transition-colors">Kuldip: +91 76001 30039</a>
          </div>
        </div>
      </div>

      <header id="site-header" class="site-header sticky top-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant">
        <div class="max-w-7xl mx-auto px-gutter-lg py-3.5 flex items-center justify-between gap-4">
          <a href="${links.home}" class="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm" aria-label="Shivay Decor Home">
            ${brandLogoSvg()}
          </a>

          <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-7">
            ${navHtml}
          </nav>

          <div class="flex items-center gap-2.5">
            <button type="button" onclick="window.sdOpenBoqDrawer()" aria-label="Open Wholesale BOQ Quote List" class="inline-flex items-center gap-2 px-3.5 py-2.5 rounded border border-outline-variant bg-surface-container-low text-on-surface font-label text-label-md hover:border-secondary hover:bg-surface-container transition-colors duration-state-change">
              <span class="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">receipt_long</span>
              <span class="hidden sm:inline">BOQ List</span>
              <span id="boq-count-badge" class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-primary text-on-primary font-mono text-[11px] tabular-nums">0</span>
            </button>

            <a href="${links.home}#quote" class="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg transition-all duration-state-change hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
              <span>Request Quote</span>
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_outward</span>
            </a>

            <button type="button" id="mobile-menu-open-btn" onclick="window.sdOpenMobileNav()" aria-label="Open navigation menu" aria-expanded="false" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container">
              <span class="material-symbols-outlined text-title-lg" aria-hidden="true">menu</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Navigation Drawer -->
      <div id="mobile-nav-root" class="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <div id="mobile-nav-backdrop" onclick="window.sdCloseMobileNav()" class="drawer-backdrop fixed inset-0 bg-on-surface/40 backdrop-blur-xs opacity-0"></div>
        <div id="mobile-nav-panel" class="drawer-panel fixed top-0 right-0 bottom-0 w-full max-w-xs bg-surface-container-lowest border-l border-outline-variant p-6 flex flex-col justify-between translate-x-full shadow-2xl">
          <div class="flex flex-col gap-6">
            <div class="flex items-center justify-between pb-4 border-b border-outline-variant">
              ${brandLogoSvg()}
              <button type="button" onclick="window.sdCloseMobileNav()" aria-label="Close navigation menu" class="w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container">
                <span class="material-symbols-outlined text-title-lg" aria-hidden="true">close</span>
              </button>
            </div>
            <nav class="flex flex-col gap-1.5" aria-label="Mobile menu links">
              ${mobileNavHtml}
            </nav>
          </div>

          <div class="pt-6 border-t border-outline-variant flex flex-col gap-3">
            <span class="font-label text-label-md text-on-surface-variant">Direct Showroom Partners</span>
            <a href="tel:+919724229343" class="flex items-center justify-between px-4 py-2.5 rounded border border-outline-variant bg-surface-container-low font-mono text-mono-md text-primary tabular-nums">
              <span>Vikas Patoliya</span>
              <span>97242 29343</span>
            </a>
            <a href="tel:+917600130039" class="flex items-center justify-between px-4 py-2.5 rounded border border-outline-variant bg-surface-container-low font-mono text-mono-md text-primary tabular-nums">
              <span>Kuldip Patoliya</span>
              <span>76001 30039</span>
            </a>
            <a href="${links.home}#quote" onclick="window.sdCloseMobileNav()" class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary font-label text-label-lg">
              <span>Request Wholesale Quote</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Slide-over BOQ Quote Tray Drawer -->
      <div id="boq-drawer-root" class="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true" aria-label="Wholesale BOQ List">
        <div id="boq-drawer-backdrop" onclick="window.sdCloseBoqDrawer()" class="drawer-backdrop fixed inset-0 bg-on-surface/40 backdrop-blur-xs opacity-0"></div>
        <div id="boq-drawer-panel" class="drawer-panel fixed top-0 right-0 bottom-0 w-full max-w-md bg-surface-container-lowest border-l border-outline-variant flex flex-col translate-x-full shadow-2xl">
          <div class="px-6 py-5 border-b border-outline-variant bg-surface flex items-center justify-between">
            <div>
              <h2 class="font-headline text-title-lg text-on-surface">Wholesale BOQ Quote List</h2>
              <p class="font-body text-body-sm text-on-surface-variant">Shortlist materials for same-day Ahmedabad pricing</p>
            </div>
            <button type="button" onclick="window.sdCloseBoqDrawer()" aria-label="Close BOQ drawer" class="w-9 h-9 rounded border border-outline-variant bg-surface-container-lowest flex items-center justify-center text-on-surface hover:bg-surface-container">
              <span class="material-symbols-outlined text-title-lg" aria-hidden="true">close</span>
            </button>
          </div>

          <div id="boq-items-container" class="flex-1 overflow-y-auto p-6 flex flex-col gap-3"></div>

          <div class="p-6 border-t border-outline-variant bg-surface-container-low flex flex-col gap-3">
            <form id="boq-drawer-form" onsubmit="window.sdSubmitBoqDrawer(event)" class="flex flex-col gap-3">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input id="boq-client-name" type="text" required placeholder="Your name / Studio" class="w-full rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                <input id="boq-client-phone" type="tel" required placeholder="+91 98250 00000" class="w-full rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 font-mono text-mono-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary tabular-nums">
              </div>
              <div class="grid grid-cols-2 gap-2.5">
                <button type="submit" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors">
                  <span>Submit BOQ</span>
                </button>
                <button type="button" onclick="window.sdSendBoqWhatsApp()" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-tertiary text-on-tertiary font-label text-label-lg hover:bg-tertiary-container transition-colors">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
                  <span>WhatsApp Desk</span>
                </button>
              </div>
              <div id="boq-drawer-msg" class="hidden rounded border border-tertiary bg-surface-container-lowest p-3 text-body-sm text-on-surface"></div>
            </form>
          </div>
        </div>
      </div>

      <!-- Toast Container -->
      <div id="sd-toast" class="sd-toast fixed bottom-5 right-5 z-50 pointer-events-none opacity-0 translate-y-2 max-w-sm rounded-md bg-tertiary text-on-tertiary px-4 py-3 shadow-xl border border-tertiary-container flex items-center gap-2.5">
        <span class="material-symbols-outlined text-title-md text-secondary-container" aria-hidden="true">check_circle</span>
        <span id="sd-toast-text" class="font-label text-label-md">Added to Wholesale BOQ</span>
      </div>
    `;
  }

  function renderSharedFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const links = getPageLinks();
    mount.innerHTML = `
      <footer id="visit" class="bg-primary text-on-primary border-t border-primary-container">
        <div class="max-w-7xl mx-auto px-gutter-lg py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div class="md:col-span-4 flex flex-col gap-4">
            <div class="flex items-baseline gap-2">
              <span class="font-headline text-headline-md text-on-primary font-bold tracking-tight">shivay</span>
              <span class="font-headline text-label-lg uppercase tracking-[0.2em] text-secondary-container">DECOR</span>
            </div>
            <p class="font-body text-body-md text-on-primary-container max-w-sm leading-relaxed">
              Architectural surfaces, natural veneers, fluted charcoal louvers, epoxy resin tables, IS:710 BWP plywood, seasoned teak, and SS 304 hardware at wholesale rates.
            </p>
            <div class="flex flex-wrap gap-2 pt-1">
              <a href="https://maps.google.com/?q=Shivay+Decor+Tragad+Road+Ahmedabad+382470" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-on-primary-container/30 text-on-primary font-label text-label-md hover:bg-primary-container transition-colors">
                <span class="material-symbols-outlined text-title-md text-secondary-container" aria-hidden="true">location_on</span>
                <span>Open Google Maps</span>
              </a>
              <button type="button" onclick="window.sdCopyAddress()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-on-primary-container/30 text-on-primary font-label text-label-md hover:bg-primary-container transition-colors">
                <span class="material-symbols-outlined text-title-md text-secondary-container" aria-hidden="true">content_copy</span>
                <span>Copy Address</span>
              </button>
            </div>
          </div>

          <div class="md:col-span-2 flex flex-col gap-3">
            <span class="font-label text-label-md uppercase tracking-wider text-secondary-container">Explore</span>
            <ul class="flex flex-col gap-2 font-body text-body-md text-on-primary/90">
              <li><a href="${links.home}" class="hover:text-secondary-container transition-colors">Showroom Home</a></li>
              <li><a href="${links.catalog}" class="hover:text-secondary-container transition-colors">Wholesale Catalog</a></li>
              <li><a href="${links.detail}" class="hover:text-secondary-container transition-colors">Finish Specifier</a></li>
              <li><a href="${links.about}" class="hover:text-secondary-container transition-colors">About &amp; Partners</a></li>
              <li><a href="${links.journal}" class="hover:text-secondary-container transition-colors">Trade Journal</a></li>
            </ul>
          </div>

          <div class="md:col-span-3 flex flex-col gap-3">
            <span class="font-label text-label-md uppercase tracking-wider text-secondary-container">Tragad Road Showroom</span>
            <p class="font-body text-body-md text-on-primary/90 leading-relaxed">
              Nr. Basil The Other Side Cafe, Opp. Dwarkesh Opulence, Nr. Nayra Petrol Pump, Tragad Road, Ahmedabad, Gujarat 382470
            </p>
            <span class="font-mono text-mono-md text-on-primary-container tabular-nums">Mon – Sat · 9:30 AM – 8:00 PM</span>
          </div>

          <div class="md:col-span-3 flex flex-col gap-3">
            <span class="font-label text-label-md uppercase tracking-wider text-secondary-container">Direct Trade Desk</span>
            <div class="flex flex-col gap-2.5">
              <a href="tel:+919724229343" class="p-3 rounded bg-primary-container/70 border border-on-primary-container/20 hover:border-secondary-container transition-colors flex flex-col gap-0.5">
                <span class="font-label text-label-md text-on-primary">Vikas Patoliya</span>
                <span class="font-mono text-mono-md text-secondary-container tabular-nums">+91 97242 29343</span>
              </a>
              <a href="tel:+917600130039" class="p-3 rounded bg-primary-container/70 border border-on-primary-container/20 hover:border-secondary-container transition-colors flex flex-col gap-0.5">
                <span class="font-label text-label-md text-on-primary">Kuldip Patoliya</span>
                <span class="font-mono text-mono-md text-secondary-container tabular-nums">+91 76001 30039</span>
              </a>
            </div>
          </div>
        </div>

        <div class="border-t border-primary-container">
          <div class="max-w-7xl mx-auto px-gutter-lg py-4 flex flex-wrap items-center justify-between gap-3 text-body-sm text-on-primary-container">
            <span>© 2026 Shivay Decor, Tragad Road, Ahmedabad. All rights reserved.</span>
            <span class="font-mono text-[12px] tabular-nums">Direct Wholesale Supply · Architects · Contractors · Homeowners</span>
          </div>
        </div>
      </footer>
    `;
  }

  /* ================= BOQ TRAY STATE ================= */
  function readBoq() {
    try {
      const raw = localStorage.getItem(BOQ_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function writeBoq(items) {
    try {
      localStorage.setItem(BOQ_STORAGE_KEY, JSON.stringify(items));
    } catch {}
    updateBoqUI();
  }

  function updateBoqUI() {
    const items = readBoq();
    const badge = document.getElementById("boq-count-badge");
    if (badge) {
      badge.textContent = String(items.length);
    }

    const container = document.getElementById("boq-items-container");
    if (!container) return;

    if (items.length === 0) {
      const links = getPageLinks();
      container.innerHTML = `
        <div class="my-auto text-center py-10 px-4 flex flex-col items-center gap-3">
          <div class="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-secondary">
            <span class="material-symbols-outlined text-headline-md" aria-hidden="true">inventory_2</span>
          </div>
          <h3 class="font-headline text-title-md text-on-surface">Your BOQ quote list is empty</h3>
          <p class="font-body text-body-sm text-on-surface-variant max-w-xs">
            Add laminates, veneers, louvers, plywood, or hardware from the catalog to request consolidated wholesale rates.
          </p>
          <a href="${links.catalog}" onclick="window.sdCloseBoqDrawer()" class="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-container">
            <span>Browse Wholesale Catalog</span>
          </a>
        </div>
      `;
      return;
    }

    container.innerHTML = items
      .map(
        (item, idx) => `
      <div class="p-3.5 rounded-md border border-outline-variant bg-surface-container-low flex items-start justify-between gap-3">
        <div class="flex flex-col gap-0.5 min-w-0">
          <span class="font-mono text-[11px] text-secondary tabular-nums">${item.sku || "SD-MAT"}</span>
          <span class="font-title text-body-md font-semibold text-on-surface truncate">${item.title}</span>
          ${item.finish ? `<span class="font-body text-body-sm text-on-surface-variant">Finish: ${item.finish}</span>` : ""}
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <div class="inline-flex items-center border border-outline-variant rounded bg-surface-container-lowest">
            <button type="button" onclick="window.sdUpdateBoqQty(${idx}, -1)" aria-label="Decrease quantity" class="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container">-</button>
            <span class="px-2 font-mono text-[12px] tabular-nums">${item.qty} ${item.unit || ""}</span>
            <button type="button" onclick="window.sdUpdateBoqQty(${idx}, 1)" aria-label="Increase quantity" class="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container">+</button>
          </div>
          <button type="button" onclick="window.sdRemoveBoqItem(${idx})" aria-label="Remove item" class="w-7 h-7 rounded text-on-surface-variant hover:text-error hover:bg-error-container/40 flex items-center justify-center">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">delete</span>
          </button>
        </div>
      </div>
    `
      )
      .join("");
  }

  window.sdAddToBoq = function (item) {
    const items = readBoq();
    const existingIdx = items.findIndex((x) => x.sku === item.sku && (x.finish || "") === (item.finish || ""));
    if (existingIdx >= 0) {
      items[existingIdx].qty = Number(items[existingIdx].qty) + Number(item.qty || 1);
    } else {
      items.push({
        sku: item.sku,
        title: item.title,
        finish: item.finish || "",
        qty: Number(item.qty || 10),
        unit: item.unit || "Sheets"
      });
    }
    writeBoq(items);
    window.sdToast(`Added ${item.title} to BOQ list`);
  };

  window.sdUpdateBoqQty = function (idx, delta) {
    const items = readBoq();
    if (!items[idx]) return;
    items[idx].qty = Math.max(1, Number(items[idx].qty) + delta);
    writeBoq(items);
  };

  window.sdRemoveBoqItem = function (idx) {
    const items = readBoq();
    items.splice(idx, 1);
    writeBoq(items);
  };

  window.sdOpenBoqDrawer = function () {
    updateBoqUI();
    const root = document.getElementById("boq-drawer-root");
    const backdrop = document.getElementById("boq-drawer-backdrop");
    const panel = document.getElementById("boq-drawer-panel");
    if (!root || !backdrop || !panel) return;
    root.classList.remove("hidden");
    requestAnimationFrame(() => {
      backdrop.classList.remove("opacity-0");
      panel.classList.remove("translate-x-full");
    });
  };

  window.sdCloseBoqDrawer = function () {
    const root = document.getElementById("boq-drawer-root");
    const backdrop = document.getElementById("boq-drawer-backdrop");
    const panel = document.getElementById("boq-drawer-panel");
    if (!root || !backdrop || !panel) return;
    backdrop.classList.add("opacity-0");
    panel.classList.add("translate-x-full");
    setTimeout(() => root.classList.add("hidden"), 250);
  };

  window.sdSubmitBoqDrawer = function (e) {
    e.preventDefault();
    const name = (document.getElementById("boq-client-name")?.value || "").trim();
    const phone = (document.getElementById("boq-client-phone")?.value || "").trim();
    const msg = document.getElementById("boq-drawer-msg");
    const items = readBoq();
    if (!msg) return;
    const summary = items.length ? `${items.length} material line(s)` : "general wholesale inquiry";
    msg.textContent = `Thank you, ${name} (${phone}). Your ${summary} has been logged for Vikas & Kuldip Patoliya at our Tragad Road desk.`;
    msg.classList.remove("hidden");
  };

  window.sdSendBoqWhatsApp = function () {
    const items = readBoq();
    const name = (document.getElementById("boq-client-name")?.value || "").trim();
    const lines = [
      "Hello Shivay Decor Team,",
      name ? `Inquiry from: ${name}` : "I would like wholesale rates for:",
      ...(items.length
        ? items.map((i, idx) => `${idx + 1}. ${i.title}${i.finish ? ` (${i.finish})` : ""} — ${i.qty} ${i.unit}`)
        : ["Please share your wholesale catalog & sheet rates."])
    ];
    const url = `https://wa.me/919724229343?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  /* ================= MOBILE NAV ================= */
  window.sdOpenMobileNav = function () {
    const root = document.getElementById("mobile-nav-root");
    const backdrop = document.getElementById("mobile-nav-backdrop");
    const panel = document.getElementById("mobile-nav-panel");
    const btn = document.getElementById("mobile-menu-open-btn");
    if (!root || !backdrop || !panel) return;
    root.classList.remove("hidden");
    if (btn) btn.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => {
      backdrop.classList.remove("opacity-0");
      panel.classList.remove("translate-x-full");
    });
  };

  window.sdCloseMobileNav = function () {
    const root = document.getElementById("mobile-nav-root");
    const backdrop = document.getElementById("mobile-nav-backdrop");
    const panel = document.getElementById("mobile-nav-panel");
    const btn = document.getElementById("mobile-menu-open-btn");
    if (!root || !backdrop || !panel) return;
    backdrop.classList.add("opacity-0");
    panel.classList.add("translate-x-full");
    if (btn) btn.setAttribute("aria-expanded", "false");
    setTimeout(() => root.classList.add("hidden"), 250);
  };

  /* ================= UTILITIES ================= */
  let toastTimer = null;
  window.sdToast = function (message) {
    const el = document.getElementById("sd-toast");
    const txt = document.getElementById("sd-toast-text");
    if (!el || !txt) return;
    txt.textContent = message;
    el.classList.remove("opacity-0", "translate-y-2");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add("opacity-0", "translate-y-2");
    }, 2800);
  };

  window.sdCopyAddress = function () {
    const addr = window.SHIVAY_DATA?.company?.address || "Nr. Basil The Other Side Cafe, Opp. Dwarkesh Opulence, Tragad Road, Ahmedabad 382470";
    if (navigator.clipboard) {
      navigator.clipboard.writeText(addr).then(() => window.sdToast("Showroom address copied"));
    }
  };

  function initScrollHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const onScroll = () => {
      if (window.scrollY > 12) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initScrollReveals() {
    const els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 80px 0px" }
    );
    els.forEach((el) => io.observe(el));

    // Safety sweep in case programmatic scroll jumps past observers
    const sweepVisible = () => {
      const vh = window.innerHeight || 900;
      els.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          const rect = el.getBoundingClientRect();
          if (rect.top < vh + 120) {
            el.classList.add("is-visible");
            io.unobserve(el);
          }
        }
      });
    };
    window.addEventListener("scroll", sweepVisible, { passive: true });
    setTimeout(sweepVisible, 100);
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;
    const animateCounter = (el) => {
      const target = Number(el.dataset.counter || 0);
      const suffix = el.dataset.counterSuffix || "";
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((c) => io.observe(c));
  }

  function initFaqAccordions() {
    const buttons = document.querySelectorAll("[data-faq-btn]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const isOpen = item.getAttribute("data-open") === "true";
        // Close siblings for clean rhythm
        const parent = item.parentElement;
        if (parent) {
          parent.querySelectorAll(".faq-item").forEach((sib) => {
            sib.setAttribute("data-open", "false");
            const sibBtn = sib.querySelector("[data-faq-btn]");
            if (sibBtn) sibBtn.setAttribute("aria-expanded", "false");
          });
        }
        if (!isOpen) {
          item.setAttribute("data-open", "true");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      window.sdCloseMobileNav();
      window.sdCloseBoqDrawer();
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    renderSharedHeader();
    renderSharedFooter();
    updateBoqUI();
    initScrollHeader();
    initScrollReveals();
    initCounters();
    initFaqAccordions();
  });
})();
