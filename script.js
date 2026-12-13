// GrowAutoAi Price & Packages Shared Controller
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const currentFile =
    window.location.pathname.split("/").pop() || "index.html";

  // 1. Toast notification helper
  let toastTimer = null;
  const toastEl = document.createElement("div");
  toastEl.className =
    "grow-toast px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-lg flex items-center gap-2";
  toastEl.setAttribute("role", "status");
  toastEl.setAttribute("aria-live", "polite");
  document.body.appendChild(toastEl);

  const showToast = (message) => {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  };

  // 2. Client name state (?client=Name or session input)
  let activeClientName = (
    params.get("client") ||
    sessionStorage.getItem("growautoai_client") ||
    ""
  ).trim();

  const applyClientName = (name) => {
    activeClientName = (name || "").trim();
    if (activeClientName) {
      sessionStorage.setItem("growautoai_client", activeClientName);
    } else {
      sessionStorage.removeItem("growautoai_client");
    }

    const banner = document.querySelector("[data-client-banner]");
    document.querySelectorAll("[data-client-name]").forEach((el) => {
      el.textContent = activeClientName || "Client";
    });
    if (banner) {
      banner.classList.toggle("hidden", !activeClientName);
    }
    document.querySelectorAll("[data-client-input]").forEach((inp) => {
      if (inp.value !== activeClientName) inp.value = activeClientName;
    });
  };

  // 3. Currency state (INR default for India, USD when toggled or ?currency=usd)
  const urlCurrency = params.get("currency");
  const sessionCurrency = sessionStorage.getItem("growautoai_currency");
  let activeCurrency =
    urlCurrency === "usd" || urlCurrency === "inr"
      ? urlCurrency
      : sessionCurrency === "usd"
      ? "usd"
      : "inr";

  const copyToClipboard = async (text, btn, successMsg) => {
    try {
      await navigator.clipboard.writeText(text);
      if (btn && !btn.hasAttribute("aria-label")) {
        const labelEl = btn.querySelector("[data-btn-label]") || btn;
        const prev = labelEl.textContent;
        labelEl.textContent = "Copied!";
        setTimeout(() => {
          labelEl.textContent = prev;
        }, 1600);
      }
      showToast(successMsg || "Price link copied to clipboard");
    } catch {
      window.prompt("Copy this price link:", text);
    }
  };

  const syncInternalLinks = () => {
    document.querySelectorAll("a[href]").forEach((link) => {
      const rawHref = link.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("http") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      const [pathAndQuery, hash] = rawHref.split("#");
      const [filePath, queryStr] = pathAndQuery.split("?");
      if (!filePath.endsWith(".html")) return;

      const nextParams = new URLSearchParams(queryStr || "");
      nextParams.set("currency", activeCurrency);
      if (activeClientName) {
        nextParams.set("client", activeClientName);
      } else {
        nextParams.delete("client");
      }
      link.setAttribute(
        "href",
        `${filePath}?${nextParams.toString()}` + (hash ? `#${hash}` : "")
      );
    });
  };

  const applyCurrency = (currency) => {
    activeCurrency = currency === "usd" ? "usd" : "inr";
    sessionStorage.setItem("growautoai_currency", activeCurrency);

    document.querySelectorAll("[data-inr][data-usd]").forEach((el) => {
      el.textContent =
        activeCurrency === "usd" ? el.dataset.usd : el.dataset.inr;
    });

    document.querySelectorAll("[data-tax-note]").forEach((el) => {
      el.textContent =
        activeCurrency === "usd"
          ? "USD · *Flexible estimates (No Indian GST)"
          : "INR · *Flexible estimates (+18% GST applicable)";
    });

    document.querySelectorAll("[data-currency-btn]").forEach((btn) => {
      const active = btn.dataset.currencyBtn === activeCurrency;
      if (active) {
        btn.classList.add("bg-brand", "text-white", "shadow-xs");
        btn.classList.remove("text-slate-600", "hover:text-slate-900");
      } else {
        btn.classList.remove("bg-brand", "text-white", "shadow-xs");
        btn.classList.add("text-slate-600", "hover:text-slate-900");
      }
      btn.setAttribute("aria-pressed", String(active));
    });

    syncInternalLinks();
    updateLinkBuilder();
  };

  document.querySelectorAll("[data-currency-btn]").forEach((btn) => {
    btn.addEventListener("click", () => applyCurrency(btn.dataset.currencyBtn));
  });

  // 4. Interactive Category Tabs (on index.html Package Finder)
  document.querySelectorAll("[data-tab-group]").forEach((group) => {
    const buttons = group.querySelectorAll("[data-tab-btn]");
    const items = group.querySelectorAll("[data-tab-cats]");

    const setTab = (tabKey) => {
      buttons.forEach((btn) => {
        const active = btn.dataset.tabBtn === tabKey;
        btn.setAttribute("aria-pressed", String(active));
        if (active) {
          btn.classList.add("bg-brand", "text-white", "border-brand");
          btn.classList.remove("bg-white", "text-slate-700", "border-slate-200");
        } else {
          btn.classList.remove("bg-brand", "text-white", "border-brand");
          btn.classList.add("bg-white", "text-slate-700", "border-slate-200");
        }
      });

      items.forEach((item) => {
        const cats = (item.dataset.tabCats || "").split(/\s+/);
        const visible = tabKey === "all" || cats.includes(tabKey);
        item.classList.toggle("hidden", !visible);
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.dataset.tabBtn));
    });

    const initial = group.dataset.tabDefault || "popular";
    setTab(initial);
  });

  // 5. Inject Mobile App Bottom Navigation Bar + "More" Slide-Up Sheet
  const injectMobileAppShell = () => {
    if (document.querySelector("[data-mobile-bottom-nav]")) return;

    const aiGroup = [
      "ai-pricing.html",
      "pkg-whatsapp-automation.html",
      "pkg-ai-workflows.html",
      "pkg-whatsapp-ai-agent.html",
      "pkg-ai-voice.html",
      "pkg-custom-crm-rag.html"
    ];
    const socialGroup = [
      "marketing-pricing.html",
      "pkg-smo-starter.html",
      "pkg-smo-multiplatform.html",
      "pkg-smm-growth-scale.html",
      "pkg-meta-ads.html",
      "pkg-google-ads.html"
    ];
    const webGroup = [
      "web-pricing.html",
      "pkg-starter-website.html",
      "pkg-wordpress-pwa.html",
      "pkg-growth-cms.html",
      "pkg-ecommerce.html",
      "pkg-saas-webapp.html",
      "pkg-mobile-app.html"
    ];
    const moreGroup = [
      "starter-packs.html",
      "seo-pricing.html",
      "addons-pricing.html",
      "pkg-basic-seo-setup.html",
      "pkg-monthly-seo.html"
    ];

    const isHome = currentFile === "index.html";
    const isAi = aiGroup.includes(currentFile);
    const isSocial = socialGroup.includes(currentFile);
    const isWeb = webGroup.includes(currentFile);
    const isMore = moreGroup.includes(currentFile);

    const tabClass = (active) =>
      active
        ? "flex flex-col items-center justify-center gap-0.5 py-1.5 text-brand font-bold"
        : "flex flex-col items-center justify-center gap-0.5 py-1.5 text-slate-500 hover:text-slate-800 font-medium";

    const nav = document.createElement("nav");
    nav.setAttribute("data-mobile-bottom-nav", "");
    nav.setAttribute("aria-label", "Mobile App Navigation");
    nav.className =
      "lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-t border-slate-200 safe-bottom-nav print:hidden shadow-[0_-4px_16px_rgba(15,23,42,0.06)]";

    nav.innerHTML = `
      <div class="grid grid-cols-5 max-w-lg mx-auto text-[11px]">
        <a href="index.html" class="${tabClass(isHome)}">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"/>
          </svg>
          <span>All</span>
        </a>
        <a href="ai-pricing.html" class="${tabClass(isAi)}">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3v2.25M14.25 3v2.25M4.5 9.75h15v6.75a2.25 2.25 0 01-2.25 2.25h-10.5A2.25 2.25 0 014.5 16.5V9.75zM9 13.5h.008v.008H9V13.5zm6 0h.008v.008H15V13.5z"/>
          </svg>
          <span>AI &amp; Bots</span>
        </a>
        <a href="marketing-pricing.html" class="${tabClass(isSocial)}">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"/>
          </svg>
          <span>Social</span>
        </a>
        <a href="web-pricing.html" class="${tabClass(isWeb)}">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 6a2 2 0 012-2h14a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm5 14h8"/>
          </svg>
          <span>Web &amp; Apps</span>
        </a>
        <button type="button" data-open-more-sheet class="${tabClass(isMore)} cursor-pointer">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <span>More</span>
        </button>
      </div>
    `;

    const sheet = document.createElement("div");
    sheet.setAttribute("data-mobile-sheet", "");
    sheet.className =
      "hidden lg:hidden fixed inset-0 z-60 flex-col justify-end bg-slate-900/50 backdrop-blur-[1px] print:hidden";

    const sheetLinkClass = (file) =>
      currentFile === file
        ? "flex items-center justify-between px-3.5 py-3 rounded-xl bg-brand-soft text-brand font-bold text-sm"
        : "flex items-center justify-between px-3.5 py-3 rounded-xl bg-slate-50 text-slate-800 hover:bg-slate-100 font-medium text-sm";

    sheet.innerHTML = `
      <div data-sheet-backdrop class="flex-1"></div>
      <div class="bg-white rounded-t-3xl p-5 pb-7 shadow-2xl max-h-[85vh] overflow-y-auto space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-slate-400">More Categories &amp; Tools</div>
            <div class="text-base font-bold text-slate-900">Service Menu</div>
          </div>
          <button type="button" data-close-more-sheet aria-label="Close Menu" class="w-9 h-9 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center cursor-pointer">✕</button>
        </div>

        <div class="space-y-2">
          <a href="starter-packs.html" class="${sheetLinkClass("starter-packs.html")}">
            <span>Start Small / Trial Packs (From ₹599*)</span>
            <span class="text-xs text-slate-400">→</span>
          </a>
          <a href="seo-pricing.html" class="${sheetLinkClass("seo-pricing.html")}">
            <span>Google Maps, Basic SEO &amp; Monthly SEO</span>
            <span class="text-xs text-slate-400">→</span>
          </a>
          <a href="addons-pricing.html" class="${sheetLinkClass("addons-pricing.html")}">
            <span>Logo, Single Tasks, Gateways &amp; Terms</span>
            <span class="text-xs text-slate-400">→</span>
          </a>
        </div>

        <div class="pt-3 border-t border-slate-100 space-y-3">
          <div>
            <label for="mobile-client-name" class="block text-xs font-semibold text-slate-700 mb-1">Client Name for PDFs (Optional)</label>
            <input id="mobile-client-name" data-client-input type="text" placeholder="e.g. Patel Clinic" class="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white" />
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <button type="button" data-download-page-pdf class="px-3.5 py-2.5 rounded-xl bg-brand text-white text-xs font-bold cursor-pointer">Download Page PDF</button>
            <button type="button" data-copy-current-link class="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-semibold cursor-pointer">Copy Page Link</button>
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <a href="https://wa.me/917692885502?text=Hi%20GrowAutoAi%2C%20I%20would%20like%20to%20discuss%20a%20service%20package." target="_blank" rel="noopener" class="text-center px-3 py-2.5 rounded-xl bg-accent text-white text-xs font-bold">WhatsApp Us</a>
            <a href="mailto:hello@growautoai.com" class="text-center px-3 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold">Email Us</a>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(nav);
    document.body.appendChild(sheet);

    const footer = document.querySelector("footer");
    if (footer) {
      footer.classList.add("pb-24", "lg:pb-8");
    }

    const openBtn = nav.querySelector("[data-open-more-sheet]");
    const closeBtn = sheet.querySelector("[data-close-more-sheet]");
    const backdrop = sheet.querySelector("[data-sheet-backdrop]");

    const closeSheet = () => sheet.classList.remove("is-open");
    if (openBtn) {
      openBtn.addEventListener("click", () => sheet.classList.add("is-open"));
    }
    if (closeBtn) closeBtn.addEventListener("click", closeSheet);
    if (backdrop) backdrop.addEventListener("click", closeSheet);
    sheet.addEventListener("click", (ev) => {
      if (
        ev.target.closest(
          "button[data-download-page-pdf], button[data-copy-current-link]"
        )
      ) {
        closeSheet();
      }
    });
  };

  injectMobileAppShell();

  // 5b. Left Slide-Out Mobile App Drawer Controller
  const drawer = document.querySelector("[data-mobile-drawer]");
  if (drawer) {
    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      document.body.style.overflow = "";
    };
    const openDrawer = () => {
      drawer.classList.add("is-open");
      document.body.style.overflow = "hidden";
    };
    document.querySelectorAll("[data-open-drawer]").forEach((btn) =>
      btn.addEventListener("click", openDrawer)
    );
    drawer.querySelectorAll("[data-close-drawer], [data-drawer-backdrop]").forEach((el) =>
      el.addEventListener("click", closeDrawer)
    );
    drawer.addEventListener("click", (ev) => {
      if (
        ev.target.closest(
          "a, button[data-download-page-pdf], button[data-copy-current-link]"
        )
      ) {
        closeDrawer();
      }
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  document.querySelectorAll("[data-client-input]").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      applyClientName(e.target.value);
      syncInternalLinks();
    });
  });

  // 6. Delegated clicks for Copy Link, WhatsApp Share & Branded PDF Download
  document.addEventListener("click", async (e) => {
    const copyCurrentBtn = e.target.closest("[data-copy-current-link]");
    if (copyCurrentBtn) {
      const url = new URL(window.location.href);
      url.searchParams.set("currency", activeCurrency);
      if (activeClientName) {
        url.searchParams.set("client", activeClientName);
      } else {
        url.searchParams.delete("client");
      }
      copyToClipboard(url.toString(), copyCurrentBtn);
      return;
    }

    const shareHashBtn = e.target.closest("[data-share-hash]");
    if (shareHashBtn) {
      const url = new URL(window.location.href);
      url.searchParams.set("currency", activeCurrency);
      if (activeClientName) {
        url.searchParams.set("client", activeClientName);
      } else {
        url.searchParams.delete("client");
      }
      url.hash = shareHashBtn.dataset.shareHash;
      copyToClipboard(
        url.toString(),
        shareHashBtn,
        "Direct package link copied!"
      );
      return;
    }

    const waShareBtn = e.target.closest("[data-whatsapp-share]");
    if (waShareBtn) {
      const card =
        waShareBtn.closest("[data-package-card]") ||
        document.querySelector("main[data-package-card]");
      const url = new URL(window.location.href);
      url.searchParams.set("currency", activeCurrency);
      if (activeClientName) {
        url.searchParams.set("client", activeClientName);
      } else {
        url.searchParams.delete("client");
      }
      if (waShareBtn.dataset.shareHash) {
        url.hash = waShareBtn.dataset.shareHash;
      }

      let pkgLabel = document.title.split("—")[0].trim();
      let pkgPrice = "";
      if (card) {
        pkgLabel = card.dataset.pkgTitle || pkgLabel;
        const pEl =
          card.querySelector("[data-pkg-price]") ||
          card.querySelector("[data-inr][data-usd]");
        if (pEl) {
          pkgPrice =
            activeCurrency === "usd" ? pEl.dataset.usd : pEl.dataset.inr;
        }
      }

      const msgLines = [
        `*GrowAutoAi — ${pkgLabel}*`,
        pkgPrice ? `Indicative Price*: ${pkgPrice}` : "",
        `View package details & download PDF:`,
        url.toString()
      ].filter(Boolean);

      window.open(
        `https://wa.me/?text=${encodeURIComponent(msgLines.join("\n"))}`,
        "_blank",
        "noopener"
      );
      return;
    }

    const pkgPdfBtn = e.target.closest("[data-download-pdf]");
    if (pkgPdfBtn) {
      const card =
        pkgPdfBtn.closest("[data-package-card]") ||
        document.querySelector("main[data-package-card]");
      if (!card || !window.GrowPDF) {
        window.print();
        return;
      }
      showToast("Preparing package PDF...");
      const file = await window.GrowPDF.downloadPackagePDF(card, {
        currency: activeCurrency,
        clientName: activeClientName
      });
      if (file) showToast("Downloaded " + file);
      return;
    }

    const sectionPdfBtn = e.target.closest("[data-download-section-pdf]");
    if (sectionPdfBtn) {
      const section =
        sectionPdfBtn.closest("[data-pdf-section]") ||
        sectionPdfBtn.closest("section");
      const cards = section
        ? Array.from(
            section.querySelectorAll("[data-package-card]:not([data-pdf-skip])")
          )
        : [];
      const title =
        sectionPdfBtn.dataset.sectionTitle ||
        (section && section.querySelector("h2")
          ? section.querySelector("h2").textContent
          : document.title);

      if (cards.length > 0 && window.GrowPDF) {
        showToast("Preparing section PDF...");
        const file = await window.GrowPDF.downloadCollectionPDF(cards, title, {
          currency: activeCurrency,
          clientName: activeClientName
        });
        if (file) showToast("Downloaded " + file);
      } else {
        window.print();
      }
      return;
    }

    const pagePdfBtn = e.target.closest(
      "[data-download-page-pdf], [data-print-pdf]"
    );
    if (pagePdfBtn) {
      const singleMain = document.querySelector("main[data-package-card]");
      if (singleMain && window.GrowPDF) {
        showToast("Preparing package PDF...");
        const file = await window.GrowPDF.downloadPackagePDF(singleMain, {
          currency: activeCurrency,
          clientName: activeClientName
        });
        if (file) showToast("Downloaded " + file);
        return;
      }

      const cards = Array.from(
        document.querySelectorAll("main [data-package-card]:not([data-pdf-skip])")
      );
      const h1 = document.querySelector("main h1");
      const pageTitle = h1 ? h1.textContent.trim() : document.title;

      if (cards.length > 0 && window.GrowPDF) {
        showToast("Preparing full rate card PDF...");
        const file = await window.GrowPDF.downloadCollectionPDF(cards, pageTitle, {
          currency: activeCurrency,
          clientName: activeClientName
        });
        if (file) showToast("Downloaded " + file);
      } else {
        window.print();
      }
    }
  });

  // 7. Quick Client Price Link Builder (on index.html)
  const builderForm = document.querySelector("[data-link-builder]");
  const builderOutput = document.querySelector("[data-generated-link]");
  const builderCopyBtn = document.querySelector("[data-copy-generated-link]");
  const builderOpenBtn = document.querySelector("[data-open-generated-link]");

  function updateLinkBuilder() {
    if (!builderForm || !builderOutput) return;
    const pageSelect = builderForm.querySelector("[data-builder-page]");
    const currSelect = builderForm.querySelector("[data-builder-currency]");
    const clientInput = builderForm.querySelector("[data-builder-client]");

    const target = pageSelect ? pageSelect.value : "index.html";
    const curr = currSelect ? currSelect.value : activeCurrency;
    const cName = clientInput ? clientInput.value.trim() : "";

    const url = new URL(target, window.location.href);
    url.searchParams.set("currency", curr);
    if (cName) url.searchParams.set("client", cName);

    builderOutput.value = url.toString();
    if (builderOpenBtn) builderOpenBtn.setAttribute("href", url.toString());
  }

  if (builderForm) {
    builderForm.querySelectorAll("input, select").forEach((el) => {
      el.addEventListener("input", updateLinkBuilder);
      el.addEventListener("change", updateLinkBuilder);
    });
    if (builderCopyBtn && builderOutput) {
      builderCopyBtn.addEventListener("click", () =>
        copyToClipboard(
          builderOutput.value,
          builderCopyBtn,
          "Client link copied!"
        )
      );
    }
  }

  applyClientName(activeClientName);
  applyCurrency(activeCurrency);
});
