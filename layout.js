// GrowAutoAi Shared Header (with Category Icons), Subnav & Company Footer Renderer
(function () {
  const ICONS = {
    all: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>',
    ai: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3v2.25M14.25 3v2.25M4.5 9.75h15v6.75a2.25 2.25 0 01-2.25 2.25h-10.5A2.25 2.25 0 014.5 16.5V9.75zM9 13.5h.008v.008H9V13.5zm6 0h.008v.008H15V13.5z"/></svg>',
    social: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"/></svg>',
    web: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6a2 2 0 012-2h14a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm5 14h8"/></svg>',
    seo: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.65 5.65a7.5 7.5 0 0011 11z"/></svg>',
    starter: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
    addons: '<svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m6-6H6"/></svg>'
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

  const WA_URL =
    "https://wa.me/917692885502?text=Hi%20GrowAutoAi%2C%20I%20would%20like%20to%20discuss%20a%20service%20package.";

  function renderTopShell(options) {
    const opts = options || {};
    const active = opts.active || "index.html";
    const title = opts.printTitle || "Official Service Packages & Estimates*";
    const breadcrumb = opts.breadcrumb || [];
    const chips = opts.chips || [];

    const navHtml = NAV_ITEMS.map((item) => {
      const isCurrent = item.href === active;
      let cls =
        "inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[12px] xl:text-[13px] transition whitespace-nowrap ";
      if (isCurrent) {
        cls +=
          item.highlight === "green"
            ? "font-bold bg-emerald-50 text-emerald-700"
            : "font-bold bg-brand-soft text-brand";
      } else if (item.highlight === "green") {
        cls += "font-semibold text-emerald-700 hover:bg-emerald-50";
      } else if (item.highlight === "ai" || item.highlight === "social") {
        cls += "font-semibold text-slate-700 hover:bg-slate-100";
      } else {
        cls += "font-medium text-slate-600 hover:bg-slate-100";
      }
      return `<a href="${item.href}" class="${cls}">${item.icon}<span>${item.label}</span></a>`;
    }).join("");

    const crumbHtml = breadcrumb
      .map((c, idx) => {
        const sep = idx > 0 ? '<span class="text-slate-300">/</span>' : "";
        return c.href
          ? `${sep}<a href="${c.href}" class="hover:text-brand">${c.label}</a>`
          : `${sep}<span class="font-semibold text-slate-800">${c.label}</span>`;
      })
      .join(" ");

    const chipsHtml = chips
      .map((ch) => {
        const extraAttr =
          ch.inr && ch.usd ? `data-inr="${ch.inr}" data-usd="${ch.usd}"` : "";
        const colorCls = ch.accent
          ? "bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
          : "bg-slate-100 text-slate-700 hover:bg-brand-soft hover:text-brand";
        return `<a href="${ch.href}" ${extraAttr} class="px-3 py-1.5 rounded-full ${colorCls} font-medium shrink-0">${ch.label}</a>`;
      })
      .join("");

    const subnavHtml =
      breadcrumb.length || chips.length
        ? `
      <div class="bg-white border-b border-slate-200 print:hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4 text-xs">
          <div class="hidden md:flex items-center gap-2 text-slate-500 whitespace-nowrap">${crumbHtml}</div>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar whitespace-nowrap w-full md:w-auto">${chipsHtml}</div>
        </div>
      </div>`
        : "";

    document.write(`
      <div data-client-banner class="hidden bg-brand text-white text-xs sm:text-sm py-2 px-4 text-center font-medium">
        Estimate Prepared for <span data-client-name class="font-bold underline decoration-white/60">Client</span> ·
        <span data-tax-note class="opacity-90">India Estimated Pricing (INR · +18% GST applicable)</span>
      </div>

      <div class="hidden print:flex items-center justify-between border-b border-slate-300 pb-4 mb-6 px-4 pt-4">
        <img src="logo.webp" alt="GrowAutoAi" class="h-9 w-auto" />
        <div class="text-right text-xs text-slate-600">
          <div class="font-bold text-slate-900 text-sm">${title}</div>
          <div>+91 7692885502 · hello@growautoai.com · https://growautoai.com/</div>
        </div>
      </div>

      <header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 print:hidden">
        <div class="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">
          <div class="flex items-center justify-between h-14 lg:h-16 gap-2">
            <a href="index.html" class="flex items-center gap-2 shrink-0" aria-label="GrowAutoAi Service Packages">
              <img src="logo.webp" alt="GrowAutoAi" class="h-6 sm:h-7 w-auto object-contain" />
              <span class="hidden xl:inline-flex items-center px-2 py-0.5 rounded-md bg-brand-soft text-brand text-[10px] font-extrabold uppercase tracking-wider">Packages</span>
            </a>

            <nav aria-label="Service Packages Navigation" class="hidden lg:flex items-center gap-0.5 whitespace-nowrap">
              ${navHtml}
            </nav>

            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div class="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 whitespace-nowrap" role="group" aria-label="Currency Toggle">
                <button type="button" data-currency-btn="inr" class="px-2 sm:px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap">INR ₹</button>
                <button type="button" data-currency-btn="usd" class="px-2 sm:px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap">USD $</button>
              </div>
              <button type="button" data-copy-current-link aria-label="Copy Page Link" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-brand hover:text-brand transition cursor-pointer">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
                </svg>
              </button>
              <a href="https://growautoai.com/" target="_blank" rel="noopener" class="hidden lg:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-brand text-white text-xs font-semibold hover:bg-brand-dark transition whitespace-nowrap">
                <span>Main Site</span>
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H18m0 0v4.5M18 6l-7.5 7.5M10.5 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4.5"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>
      ${subnavHtml}
    `);
  }

  function renderFooter(active) {
    const linksHtml = NAV_ITEMS.map((item) => {
      const cls =
        item.href === active
          ? "text-white font-semibold"
          : "text-slate-400 hover:text-white";
      return `<a href="${item.href}" class="${cls}">${item.label}</a>`;
    }).join("");

    document.write(`
      <footer class="bg-slate-900 text-slate-300 py-9 border-t border-slate-800 print:hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 pb-6 border-b border-slate-800">
            <div>
              <div class="text-white font-bold text-base sm:text-lg">GrowAutoAi — Official Service Packages &amp; Rate Card*</div>
              <p class="text-xs text-slate-400 mt-1">
                Custom quotes &amp; deal discussions: <a href="tel:+917692885502" class="text-emerald-400 font-semibold hover:underline">+91 7692885502</a> ·
                <a href="mailto:hello@growautoai.com" class="text-emerald-400 font-semibold hover:underline">hello@growautoai.com</a> ·
                <a href="https://growautoai.com/" target="_blank" rel="noopener" class="text-emerald-400 font-semibold hover:underline">growautoai.com</a>
              </p>
            </div>
            <div class="flex flex-wrap gap-2">
              <a href="${WA_URL}" target="_blank" rel="noopener" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-bold hover:opacity-90 transition">WhatsApp Us</a>
              <a href="mailto:hello@growautoai.com" class="px-4 py-2 rounded-lg bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition">Email Us</a>
              <a href="https://growautoai.com/" target="_blank" rel="noopener" class="px-4 py-2 rounded-lg bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition">Main Site</a>
            </div>
          </div>
          <div class="pt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
            <span>© 2026 GrowAutoAi · Ahmedabad, India · Australia · Worldwide</span>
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
