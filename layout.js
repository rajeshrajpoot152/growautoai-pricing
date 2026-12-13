// GrowAutoAi Shared Header, Subnav & Footer Renderer (Zero-Duplication DRY Shell)
(function () {
  const NAV_ITEMS = [
    { href: "index.html", label: "All Prices" },
    { href: "ai-pricing.html", label: "AI & Bots", highlight: "ai" },
    { href: "marketing-pricing.html", label: "Social & Ads", highlight: "social" },
    { href: "web-pricing.html", label: "Web & Apps" },
    { href: "seo-pricing.html", label: "Google & SEO" },
    { href: "starter-packs.html", label: "Start Small", highlight: "green" },
    { href: "addons-pricing.html", label: "Add-Ons" }
  ];

  function renderTopShell(options) {
    const opts = options || {};
    const active = opts.active || "index.html";
    const title = opts.printTitle || "Official Service Pricing & Estimates*";
    const breadcrumb = opts.breadcrumb || [];
    const chips = opts.chips || [];

    const navHtml = NAV_ITEMS.map((item) => {
      const isCurrent = item.href === active;
      let cls =
        "px-2.5 py-1.5 rounded-lg text-[13px] transition whitespace-nowrap ";
      if (isCurrent) {
        cls +=
          item.highlight === "green"
            ? "font-semibold bg-emerald-50 text-emerald-700"
            : "font-semibold bg-brand-soft text-brand";
      } else if (item.highlight === "green") {
        cls += "font-semibold text-emerald-700 hover:bg-emerald-50";
      } else if (item.highlight === "ai" || item.highlight === "social") {
        cls += "font-semibold text-slate-700 hover:bg-slate-100";
      } else {
        cls += "font-medium text-slate-600 hover:bg-slate-100";
      }
      return `<a href="${item.href}" class="${cls}">${item.label}</a>`;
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
          <div>+91 8488075196 · rajeshrshiv@gmail.com · https://growautoai.com/</div>
        </div>
      </div>

      <header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 print:hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-14 lg:h-16 gap-3">
            <a href="index.html" class="flex items-center shrink-0" aria-label="GrowAutoAi Price Hub">
              <img src="logo.webp" alt="GrowAutoAi" class="h-7 sm:h-8 w-auto object-contain" />
            </a>

            <nav aria-label="Price Pages Navigation" class="hidden lg:flex items-center gap-0.5 xl:gap-1 whitespace-nowrap">
              ${navHtml}
            </nav>

            <div class="flex items-center gap-2 shrink-0">
              <div class="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 whitespace-nowrap" role="group" aria-label="Currency Toggle">
                <button type="button" data-currency-btn="inr" class="px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap">INR ₹</button>
                <button type="button" data-currency-btn="usd" class="px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap">USD $</button>
              </div>
              <button type="button" data-copy-current-link aria-label="Copy Page Link" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-brand hover:text-brand transition cursor-pointer">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
                </svg>
              </button>
              <a href="https://growautoai.com/" target="_blank" rel="noopener" class="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand text-white text-xs font-semibold hover:bg-brand-dark transition whitespace-nowrap">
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
              <div class="text-white font-bold text-base sm:text-lg">GrowAutoAi — Transparent Service Estimates*</div>
              <p class="text-xs text-slate-400 mt-1">
                Custom quotes &amp; deal discussions: <a href="tel:+918488075196" class="text-emerald-400 font-semibold hover:underline">+91 8488075196</a> ·
                <a href="mailto:rajeshrshiv@gmail.com" class="text-emerald-400 hover:underline">rajeshrshiv@gmail.com</a> ·
                <a href="https://growautoai.com/" target="_blank" rel="noopener" class="text-emerald-400 font-semibold hover:underline">growautoai.com</a>
              </p>
            </div>
            <div class="flex flex-wrap gap-2">
              <a href="https://wa.me/918488075196" target="_blank" rel="noopener" class="px-4 py-2 rounded-lg bg-accent text-white text-xs font-bold hover:opacity-90 transition">WhatsApp Us</a>
              <a href="https://growautoai.com/" target="_blank" rel="noopener" class="px-4 py-2 rounded-lg bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition">Main Site</a>
            </div>
          </div>
          <div class="pt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
            <span>© 2026 GrowAutoAi · Rajesh Kumar Rajpoot · Ahmedabad, India · Australia · Worldwide</span>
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
