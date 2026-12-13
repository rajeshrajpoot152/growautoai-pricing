// GrowAutoAi Shared Header (with Desktop Icons + Left Slide-Out Mobile App Drawer), Breadcrumb & Footer
(function () {
  const ICONS = {
    all: '<svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>',
    ai: '<svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3v2.25M14.25 3v2.25M4.5 9.75h15v6.75a2.25 2.25 0 01-2.25 2.25h-10.5A2.25 2.25 0 014.5 16.5V9.75zM9 13.5h.008v.008H9V13.5zm6 0h.008v.008H15V13.5z"/></svg>',
    social: '<svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"/></svg>',
    web: '<svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6a2 2 0 012-2h14a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm5 14h8"/></svg>',
    seo: '<svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.65 5.65a7.5 7.5 0 0011 11z"/></svg>',
    starter: '<svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
    addons: '<svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m6-6H6"/></svg>'
  };

  const NAV_ITEMS = [
    { href: "index.html", label: "All Packages", icon: ICONS.all },
    { href: "ai-pricing.html", label: "AI & Bots", icon: ICONS.ai, highlight: "ai" },
    { href: "marketing-pricing.html", label: "Social & Ads", icon: ICONS.social, highlight: "social" },
    { href: "web-pricing.html", label: "Web & Apps", icon: ICONS.web },
    { href: "seo-pricing.html", label: "SEO & Maps", icon: ICONS.seo },
    { href: "starter-packs.html", label: "Start Small", icon: ICONS.starter, highlight: "green" },
    { href: "addons-pricing.html", label: "Add-Ons", icon: ICONS.addons }
  ];

  const DRAWER_QUICK_PKGS = [
    { href: "pkg-whatsapp-automation.html", label: "WhatsApp Auto-Reply Setup", price: "₹8,000*" },
    { href: "pkg-ai-workflows.html", label: "n8n / Make AI Workflows", price: "₹25,000*" },
    { href: "pkg-smo-starter.html", label: "SMO Starter & Silver Plan", price: "₹3,000*/mo" },
    { href: "pkg-smo-multiplatform.html", label: "5-Platform SMO Plan", price: "₹10,000*/mo" },
    { href: "pkg-wordpress-pwa.html", label: "WordPress + PWA Website", price: "₹15,000*" },
    { href: "pkg-mobile-app.html", label: "Android / iOS Mobile App", price: "₹75,000*" },
    { href: "pkg-basic-seo-setup.html", label: "Google Maps & Basic SEO", price: "₹6,000*" }
  ];

  const WA_URL =
    "https://wa.me/917692885502?text=Hi%20GrowAutoAi%2C%20I%20would%20like%20to%20discuss%20a%20service%20package.";

  function renderTopShell(options) {
    const opts = options || {};
    const active = opts.active || "index.html";
    const title = opts.printTitle || "Service Packages & Estimates*";
    const breadcrumb = opts.breadcrumb || [];

    const navHtml = NAV_ITEMS.map((item) => {
      const isCurrent = item.href === active;
      let cls =
        "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12.5px] xl:text-[13px] transition whitespace-nowrap ";
      if (isCurrent) {
        cls +=
          item.highlight === "green"
            ? "font-bold bg-emerald-50 text-emerald-700"
            : "font-bold bg-brand-soft text-brand";
      } else if (item.highlight === "green") {
        cls += "font-semibold text-emerald-700 hover:bg-emerald-50";
      } else {
        cls += "font-semibold text-slate-700 hover:bg-slate-100";
      }
      return `<a href="${item.href}" class="${cls}">${item.icon}<span>${item.label}</span></a>`;
    }).join("");

    const drawerNavHtml = NAV_ITEMS.map((item) => {
      const isCurrent = item.href === active;
      const rowCls = isCurrent
        ? "flex items-center gap-3 px-3.5 py-3 rounded-xl bg-brand text-white font-bold text-sm shadow-xs"
        : "flex items-center gap-3 px-3.5 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm hover:border-brand";
      return `<a href="${item.href}" class="${rowCls}">${item.icon}<span class="flex-1">${item.label}</span><span class="text-xs opacity-60">→</span></a>`;
    }).join("");

    const drawerPkgHtml = DRAWER_QUICK_PKGS.map(
      (p) =>
        `<a href="${p.href}" class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-brand-soft hover:text-brand">
          <span class="truncate">${p.label}</span>
          <span class="text-[11px] font-bold text-brand whitespace-nowrap">${p.price}</span>
        </a>`
    ).join("");

    const crumbHtml = breadcrumb
      .map((c, idx) => {
        const sep = idx > 0 ? '<span class="text-slate-300">/</span>' : "";
        return c.href
          ? `${sep}<a href="${c.href}" class="hover:text-brand whitespace-nowrap">${c.label}</a>`
          : `${sep}<span class="font-semibold text-slate-800 whitespace-nowrap">${c.label}</span>`;
      })
      .join(" ");

    const subnavHtml = breadcrumb.length
      ? `
      <div class="bg-slate-50/95 border-b border-slate-200 print:hidden">
        <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4 text-xs">
          <div class="flex items-center gap-2 text-slate-500 whitespace-nowrap overflow-x-auto no-scrollbar">${crumbHtml}</div>
          <span class="hidden sm:inline text-slate-400 whitespace-nowrap" data-tax-note>INR · Flexible estimates (GST extra)</span>
        </div>
      </div>`
      : "";

    document.write(`
      <div data-client-banner class="hidden bg-brand text-white text-xs sm:text-sm py-2 px-4 text-center font-medium">
        Prepared for <span data-client-name class="font-bold underline decoration-white/60">Client</span>
      </div>

      <div class="hidden print:flex items-center justify-between border-b border-slate-300 pb-4 mb-6 px-4 pt-4">
        <img src="logo.webp" alt="GrowAutoAi" class="h-9 w-auto" />
        <div class="text-right text-xs text-slate-600">
          <div class="font-bold text-slate-900 text-sm">${title}</div>
          <div>+91 7692885502 · hello@growautoai.com · https://growautoai.com/</div>
        </div>
      </div>

      <header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b-2 border-slate-200 print:hidden">
        <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-14 lg:h-16 gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <button type="button" data-open-drawer aria-label="Open Navigation Menu" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-300 border-b-2 bg-slate-50 text-brand hover:bg-brand-soft shrink-0 cursor-pointer">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
              <a href="index.html" class="flex items-center shrink-0" aria-label="GrowAutoAi Packages Home">
                <img src="logo.webp" alt="GrowAutoAi" class="h-6 sm:h-7 w-auto max-w-[140px] sm:max-w-none object-contain" />
              </a>
            </div>

            <nav aria-label="Service Packages Navigation" class="hidden lg:flex items-center gap-0.5 xl:gap-1 whitespace-nowrap">
              ${navHtml}
            </nav>

            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div class="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 whitespace-nowrap" role="group" aria-label="Currency Toggle">
                <button type="button" data-currency-btn="inr" class="px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap">INR ₹</button>
                <button type="button" data-currency-btn="usd" class="px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap">USD $</button>
              </div>
              <button type="button" data-copy-current-link aria-label="Copy Page Link" class="hidden sm:inline-flex lg:hidden items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-brand hover:text-brand transition cursor-pointer">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
                </svg>
              </button>
              <a href="https://growautoai.com/" target="_blank" rel="noopener" class="hidden lg:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand text-white text-xs font-semibold hover:bg-brand-dark transition whitespace-nowrap">
                <span>Main Site</span>
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H18m0 0v4.5M18 6l-7.5 7.5M10.5 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4.5"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      <!-- Left Slide-Out Mobile App Drawer -->
      <aside data-mobile-drawer aria-label="Mobile Navigation Drawer" class="lg:hidden fixed inset-0 z-[70] flex print:hidden">
        <div data-drawer-backdrop class="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
        <div data-drawer-panel class="relative w-[84%] max-w-[320px] bg-white h-full shadow-2xl flex flex-col overflow-hidden">
          <div class="flex items-center justify-between px-4 py-3.5 border-b border-slate-200 bg-slate-50">
            <img src="logo.webp" alt="GrowAutoAi" class="h-6 w-auto" />
            <button type="button" data-close-drawer aria-label="Close Menu" class="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-700 font-bold flex items-center justify-center cursor-pointer">✕</button>
          </div>
          <div class="flex-1 overflow-y-auto p-4 space-y-5">
            <div class="space-y-2">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">Service Categories</div>
              ${drawerNavHtml}
            </div>
            <div class="space-y-1 pt-3 border-t border-slate-100">
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 mb-1">Popular Package Pages</div>
              ${drawerPkgHtml}
            </div>
            <div class="pt-3 border-t border-slate-100 space-y-2.5">
              <div class="grid grid-cols-2 gap-2">
                <button type="button" data-download-page-pdf class="px-3 py-2.5 rounded-xl bg-brand text-white text-xs font-bold emboss-btn cursor-pointer">↓ Page PDF</button>
                <button type="button" data-copy-current-link class="px-3 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-bold cursor-pointer">Copy Link</button>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <a href="${WA_URL}" target="_blank" rel="noopener" class="text-center px-3 py-2.5 rounded-xl bg-accent text-white text-xs font-bold emboss-btn">WhatsApp Us</a>
                <a href="mailto:hello@growautoai.com" class="text-center px-3 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold emboss-btn">Email Us</a>
              </div>
              <a href="https://growautoai.com/" target="_blank" rel="noopener" class="block text-center text-xs font-bold text-brand hover:underline pt-1">Visit growautoai.com ↗</a>
            </div>
          </div>
        </div>
      </aside>
      ${subnavHtml}
    `);
  }

  function renderFooter(active) {
    const linksHtml = NAV_ITEMS.map((item) => {
      const cls =
        item.href === active
          ? "text-white font-semibold"
          : "text-slate-400 hover:text-white";
      return `<a href="${item.href}" class="${cls} whitespace-nowrap">${item.label}</a>`;
    }).join("");

    document.write(`
      <footer class="bg-slate-900 text-slate-300 py-8 border-t border-slate-800 print:hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-5 border-b border-slate-800">
            <div class="text-xs text-slate-400 space-y-1">
              <div class="text-white font-bold text-sm">Custom Package Quotes &amp; Inquiries</div>
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href="tel:+917692885502" class="text-emerald-400 font-semibold hover:underline whitespace-nowrap">+91 7692885502</a>
                <span>·</span>
                <a href="mailto:hello@growautoai.com" class="text-emerald-400 font-semibold hover:underline whitespace-nowrap">hello@growautoai.com</a>
                <span>·</span>
                <a href="https://growautoai.com/" target="_blank" rel="noopener" class="text-emerald-400 font-semibold hover:underline whitespace-nowrap">growautoai.com</a>
              </div>
              <div data-tax-note>* Indicative estimates — customizable based on final scope (GST extra where applicable).</div>
            </div>
            <div class="flex flex-wrap gap-2">
              <a href="${WA_URL}" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-xl bg-accent text-white text-xs font-bold emboss-btn whitespace-nowrap">WhatsApp Us</a>
              <a href="mailto:hello@growautoai.com" class="px-4 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20 whitespace-nowrap">Email Us</a>
            </div>
          </div>
          <div class="pt-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
            <span>© 2026 GrowAutoAi · Ahmedabad · Australia · Worldwide</span>
            <div class="flex flex-wrap justify-center gap-4">${linksHtml}</div>
          </div>
        </div>
      </footer>
    `);
  }

  window.GrowLayout = {
    renderTopShell,
    renderFooter
  };
})();
