// GrowAutoAi Branded PDF Generator (Client-Side via jsPDF)
// Generates instant downloadable A4 PDFs with GrowAutoAi logo, Rs./USD pricing,
// deliverables, and flexible estimated-price (*) notice.

(function () {
  const BRAND_NAVY = [11, 44, 92]; // #0b2c5c
  const BRAND_GREEN = [67, 176, 42]; // #43b02a
  const SLATE_900 = [15, 23, 42];
  const SLATE_600 = [71, 85, 105];
  const SLATE_400 = [148, 163, 184];
  const SOFT_BLUE = [238, 244, 251];
  const SOFT_SLATE = [248, 250, 252];
  const BORDER_GRAY = [226, 232, 240];

  let cachedLogoPromise = null;

  function loadLogoDataUrl() {
    if (cachedLogoPromise) return cachedLogoPromise;
    cachedLogoPromise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          const natW = img.naturalWidth || 400;
          const natH = img.naturalHeight || 100;
          const maxW = 480;
          const scale = natW > maxW ? maxW / natW : 1;
          const w = Math.round(natW * scale);
          const h = Math.round(natH * scale);
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve({
            dataUrl: canvas.toDataURL("image/png"),
            ratio: natW / natH
          });
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = "logo.webp";
    });
    return cachedLogoPromise;
  }

  function sanitizePdfText(raw) {
    if (!raw) return "";
    return String(raw)
      .replace(/₹\s*/g, "Rs. ")
      .replace(/[✓✔]/g, "-")
      .replace(/★/g, "(Popular)")
      .replace(/[→↗]/g, "->")
      .replace(/[—–]/g, "-")
      .replace(/·/g, "|")
      .replace(/•/g, "-")
      .replace(/…/g, "...")
      .replace(/\s+/g, " ")
      .replace(/[^\x20-\x7E]/g, "")
      .trim();
  }

  function slugify(text) {
    return String(text || "package")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);
  }

  function formatDate() {
    return new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }

  function ensureStar(priceStr) {
    const clean = sanitizePdfText(priceStr);
    if (!clean) return "";
    return clean.includes("*") ? clean : clean + "*";
  }

  function extractPackageData(card, currency) {
    const titleEl = card.querySelector("[data-pkg-title-el]") || card.querySelector("h2, h3");
    const title = sanitizePdfText(card.dataset.pkgTitle || (titleEl ? titleEl.textContent : "Service Package"));
    const category = sanitizePdfText(card.dataset.pkgCategory || "GrowAutoAi Package");
    const timeline = sanitizePdfText(card.dataset.pkgTimeline || "");

    const priceEl = card.querySelector("[data-pkg-price]") || card.querySelector("[data-inr][data-usd]");
    let price = "";
    if (priceEl) {
      price = currency === "usd" ? priceEl.dataset.usd : priceEl.dataset.inr;
    } else {
      price = currency === "usd" ? card.dataset.usd || "" : card.dataset.inr || "";
    }
    price = ensureStar(price);

    const descEl = card.querySelector("[data-pkg-desc]") || card.querySelector("p");
    const description = descEl ? sanitizePdfText(descEl.textContent) : "";

    const bullets = [];
    card.querySelectorAll("ul li").forEach((li) => {
      const strongOrPrice = li.querySelector("[data-inr][data-usd]");
      let txt = "";
      if (strongOrPrice) {
        // Clone to swap active currency cleanly
        const clone = li.cloneNode(true);
        clone.querySelectorAll("[data-inr][data-usd]").forEach((p) => {
          p.textContent = currency === "usd" ? p.dataset.usd : p.dataset.inr;
        });
        txt = sanitizePdfText(clone.textContent);
      } else {
        txt = sanitizePdfText(li.textContent);
      }
      if (txt) {
        bullets.push(txt.replace(/^-\s*/, ""));
      }
    });

    const note = sanitizePdfText(card.dataset.pkgNote || "");
    return { title, category, timeline, price, description, bullets, note };
  }

  function drawHeader(doc, logoInfo, options) {
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 16;

    // Top accent bar
    doc.setFillColor(...BRAND_NAVY);
    doc.rect(0, 0, pageW * 0.72, 4, "F");
    doc.setFillColor(...BRAND_GREEN);
    doc.rect(pageW * 0.72, 0, pageW * 0.28, 4, "F");

    // Logo
    if (logoInfo && logoInfo.dataUrl) {
      const logoH = 9.5;
      const logoW = Math.min(58, logoH * (logoInfo.ratio || 4));
      doc.addImage(logoInfo.dataUrl, "PNG", margin, 10, logoW, logoH);
    } else {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.setTextColor(...BRAND_NAVY);
      doc.text("GrowAutoAi", margin, 17);
    }

    // Right metadata
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...BRAND_NAVY);
    doc.text("OFFICIAL SERVICE ESTIMATE", pageW - margin, 12.5, { align: "right" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...SLATE_600);
    doc.text("https://growautoai.com/  |  Date: " + formatDate(), pageW - margin, 17.5, {
      align: "right"
    });

    let dividerY = 24;
    if (options && options.clientName) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...BRAND_GREEN);
      doc.text(
        "Prepared for: " + sanitizePdfText(options.clientName),
        pageW - margin,
        22.5,
        { align: "right" }
      );
      dividerY = 26.5;
    }

    doc.setDrawColor(...BORDER_GRAY);
    doc.setLineWidth(0.4);
    doc.line(margin, dividerY, pageW - margin, dividerY);

    return dividerY + 7;
  }

  function drawFooters(doc) {
    const totalPages = doc.internal.getNumberOfPages();
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 16;

    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setDrawColor(...BORDER_GRAY);
      doc.setLineWidth(0.3);
      doc.line(margin, pageH - 14, pageW - margin, pageH - 14);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(...SLATE_600);
      doc.text(
        "GrowAutoAi  |  Ahmedabad, India - Australia - Worldwide  |  https://growautoai.com/",
        margin,
        pageH - 9
      );
      doc.text("Page " + i + " of " + totalPages, pageW - margin, pageH - 9, {
        align: "right"
      });
    }
  }

  function drawEstimatedDisclaimer(doc, y, currency) {
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 16;
    const width = pageW - margin * 2;

    const taxSentence =
      currency === "usd"
        ? "International USD pricing (No Indian GST)."
        : "India INR pricing (+18% GST applicable where billed under GST).";

    const lines = doc.splitTextToSize(
      "* Estimated Price Only (Not a Fixed Quote): Prices shown above are indicative estimates. Depending on your exact business requirements, project scope, and our final mutual deal discussion, pricing can be adjusted up or down. " +
        taxSentence +
        " Third-party pass-through costs (paid ad spend, domain/hosting renewals, WhatsApp/API fees) are separate unless stated.",
      width - 10
    );
    const boxH = 11 + lines.length * 4.1;

    if (y + boxH > pageH - 20) {
      doc.addPage();
      y = 18;
    }

    doc.setFillColor(...SOFT_SLATE);
    doc.setDrawColor(...BORDER_GRAY);
    doc.roundedRect(margin, y, width, boxH, 2.5, 2.5, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...BRAND_NAVY);
    doc.text("* IMPORTANT PRICING & DEAL FLEXIBILITY NOTE", margin + 5, y + 6.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...SLATE_600);
    doc.text(lines, margin + 5, y + 11.5);

    return y + boxH + 6;
  }

  function drawTermsSummary(doc, y) {
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 16;
    const width = pageW - margin * 2;

    if (y + 28 > pageH - 20) {
      doc.addPage();
      y = 18;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...SLATE_900);
    doc.text("Standard Terms & Ownership", margin, y);
    y += 5;

    const items = [
      "- 100% Client Ownership: Domains, hosting, ad accounts, and code/analytics remain in your name.",
      "- Payment Structure: One-time builds follow 30% kickoff / 40% staging / 30% go-live; monthly plans are billed in advance.",
      "- Bundle Savings: Save 10% on management fees when combining 2 or more monthly retainers."
    ];

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...SLATE_600);
    items.forEach((line) => {
      const wrapped = doc.splitTextToSize(line, width);
      doc.text(wrapped, margin, y);
      y += wrapped.length * 4.3 + 1;
    });

    return y + 2;
  }

  async function downloadPackagePDF(cardEl, options) {
    const opts = options || {};
    const currency = opts.currency === "usd" ? "usd" : "inr";

    if (!window.jspdf || !window.jspdf.jsPDF) {
      window.print();
      return false;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
    const logoInfo = await loadLogoDataUrl();
    const pkg = extractPackageData(cardEl, currency);

    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 16;
    const width = pageW - margin * 2;

    let y = drawHeader(doc, logoInfo, opts);

    // Category pill text
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...BRAND_GREEN);
    doc.text(pkg.category.toUpperCase(), margin, y);
    y += 6.5;

    // Package Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(...SLATE_900);
    const titleLines = doc.splitTextToSize(pkg.title, width);
    doc.text(titleLines, margin, y);
    y += titleLines.length * 7.2 + 1;

    if (pkg.timeline) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(...SLATE_600);
      doc.text("Estimated Delivery / Cadence: " + pkg.timeline, margin, y);
      y += 6;
    }

    // Price Highlight Box
    if (pkg.price) {
      const priceBoxH = 23;
      doc.setFillColor(...SOFT_BLUE);
      doc.roundedRect(margin, y, width, priceBoxH, 2.5, 2.5, "F");
      doc.setFillColor(...BRAND_NAVY);
      doc.rect(margin, y, 2.2, priceBoxH, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(...BRAND_NAVY);
      doc.text("ESTIMATED PACKAGE PRICE* (FLEXIBLE ON FINAL DEAL)", margin + 6, y + 6.5);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.setTextColor(...BRAND_NAVY);
      doc.text(pkg.price, margin + 6, y + 14.5);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(...SLATE_600);
      const taxText =
        currency === "usd"
          ? "International USD Estimate | No Indian GST"
          : "India Estimate (INR) | +18% GST applicable | Adjustable based on final scope";
      doc.text(taxText, margin + 6, y + 20);

      y += priceBoxH + 8;
    }

    // Description
    if (pkg.description) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(...SLATE_900);
      doc.text("Package Overview", margin, y);
      y += 5.5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(...SLATE_600);
      const descLines = doc.splitTextToSize(pkg.description, width);
      doc.text(descLines, margin, y);
      y += descLines.length * 4.8 + 5;
    }

    // Deliverables / Scope Bullets
    if (pkg.bullets.length > 0) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(...SLATE_900);
      doc.text("What Is Included", margin, y);
      y += 6;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);

      pkg.bullets.forEach((b) => {
        const lines = doc.splitTextToSize(b, width - 8);
        const needed = lines.length * 4.8 + 2.5;
        if (y + needed > pageH - 22) {
          doc.addPage();
          y = 18;
        }
        doc.setFillColor(...BRAND_GREEN);
        doc.circle(margin + 2, y - 1.2, 1, "F");
        doc.setTextColor(...SLATE_900);
        doc.text(lines, margin + 6, y);
        y += needed;
      });
      y += 4;
    }

    if (pkg.note) {
      const noteLines = doc.splitTextToSize("Note: " + pkg.note, width);
      if (y + noteLines.length * 4.5 + 4 > pageH - 22) {
        doc.addPage();
        y = 18;
      }
      doc.setFont("helvetica", "italic");
      doc.setFontSize(8.5);
      doc.setTextColor(...SLATE_600);
      doc.text(noteLines, margin, y);
      y += noteLines.length * 4.5 + 5;
    }

    y = drawEstimatedDisclaimer(doc, y, currency);
    drawTermsSummary(doc, y);
    drawFooters(doc);

    const filename = "GrowAutoAi-" + slugify(pkg.title) + ".pdf";
    doc.save(filename);
    return filename;
  }

  async function downloadCollectionPDF(cards, title, options) {
    const opts = options || {};
    const currency = opts.currency === "usd" ? "usd" : "inr";

    if (!window.jspdf || !window.jspdf.jsPDF || !cards || cards.length === 0) {
      window.print();
      return false;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
    const logoInfo = await loadLogoDataUrl();

    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 16;
    const width = pageW - margin * 2;

    let y = drawHeader(doc, logoInfo, opts);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.setTextColor(...SLATE_900);
    const headingLines = doc.splitTextToSize(sanitizePdfText(title || "GrowAutoAi Service Packages"), width);
    doc.text(headingLines, margin, y);
    y += headingLines.length * 6.5 + 2;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...SLATE_600);
    doc.text(
      currency === "usd"
        ? "All prices are estimated USD ranges* (International | No Indian GST)."
        : "All prices are estimated INR (Rs.) ranges* (+18% GST applicable) and adjustable per final deal.",
      margin,
      y
    );
    y += 7;

    cards.forEach((card) => {
      const pkg = extractPackageData(card, currency);
      const descLines = pkg.description ? doc.splitTextToSize(pkg.description, width - 8) : [];
      const bulletCount = Math.min(pkg.bullets.length, 5);
      const estimatedH = 18 + descLines.length * 4.2 + bulletCount * 4.5 + 6;

      if (y + estimatedH > pageH - 22) {
        doc.addPage();
        y = 18;
      }

      doc.setFillColor(...SOFT_SLATE);
      doc.setDrawColor(...BORDER_GRAY);
      doc.roundedRect(margin, y, width, estimatedH, 2, 2, "FD");

      // Title + Price Row
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(...SLATE_900);
      const maxTitleW = width * 0.58;
      const tLines = doc.splitTextToSize(pkg.title, maxTitleW);
      doc.text(tLines[0], margin + 4, y + 6.5);

      if (pkg.price) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10.5);
        doc.setTextColor(...BRAND_NAVY);
        doc.text(pkg.price, pageW - margin - 4, y + 6.5, { align: "right" });
      }

      let innerY = y + 11.5;
      if (pkg.category || pkg.timeline) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.setTextColor(...BRAND_GREEN);
        const meta = [pkg.category, pkg.timeline].filter(Boolean).join(" | ");
        doc.text(meta.toUpperCase(), margin + 4, innerY);
        innerY += 4.5;
      }

      if (descLines.length > 0) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.2);
        doc.setTextColor(...SLATE_600);
        doc.text(descLines, margin + 4, innerY);
        innerY += descLines.length * 4.2 + 1;
      }

      if (bulletCount > 0) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(...SLATE_900);
        for (let i = 0; i < bulletCount; i++) {
          const bLine = doc.splitTextToSize("- " + pkg.bullets[i], width - 8)[0];
          doc.text(bLine, margin + 4, innerY);
          innerY += 4.4;
        }
      }

      y += estimatedH + 4.5;
    });

    y = drawEstimatedDisclaimer(doc, y + 2, currency);
    drawTermsSummary(doc, y);
    drawFooters(doc);

    const filename = "GrowAutoAi-" + slugify(title || "packages") + ".pdf";
    doc.save(filename);
    return filename;
  }

  window.GrowPDF = {
    downloadPackagePDF,
    downloadCollectionPDF
  };
})();
