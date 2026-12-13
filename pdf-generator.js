// GrowAutoAi Branded PDF Generator (Client-Side via jsPDF)
// Generates instant downloadable A4 PDFs with GrowAutoAi logo, Rs./USD pricing,
// weekly/monthly breakdown tables, deliverables, prerequisites, and flexible (*) notice.

(function () {
  const BRAND_NAVY = [11, 44, 92]; // #0b2c5c
  const BRAND_GREEN = [67, 176, 42]; // #43b02a
  const SLATE_900 = [15, 23, 42];
  const SLATE_600 = [71, 85, 105];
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
      .replace(/[→↗←]/g, "->")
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

  function cloneWithCurrency(node, currency) {
    const clone = node.cloneNode(true);
    clone.querySelectorAll("[data-inr][data-usd]").forEach((p) => {
      p.textContent = currency === "usd" ? p.dataset.usd : p.dataset.inr;
    });
    return clone;
  }

  function extractPackageData(card, currency) {
    const titleEl =
      card.querySelector("[data-pkg-title-el]") || card.querySelector("h1, h2, h3");
    const title = sanitizePdfText(
      card.dataset.pkgTitle || (titleEl ? titleEl.textContent : "Service Package")
    );
    const category = sanitizePdfText(card.dataset.pkgCategory || "GrowAutoAi Package");
    const timeline = sanitizePdfText(card.dataset.pkgTimeline || "");

    const priceEl =
      card.querySelector("[data-pkg-price]") ||
      card.querySelector("[data-inr][data-usd]");
    let price = "";
    if (priceEl) {
      price = currency === "usd" ? priceEl.dataset.usd : priceEl.dataset.inr;
    } else {
      price = currency === "usd" ? card.dataset.usd || "" : card.dataset.inr || "";
    }
    price = ensureStar(price);

    const descEl = card.querySelector("[data-pkg-desc]") || card.querySelector("p");
    const description = descEl
      ? sanitizePdfText(cloneWithCurrency(descEl, currency).textContent)
      : "";

    const bullets = [];
    const bulletSelector = card.querySelector("[data-pdf-list]")
      ? "[data-pdf-list] li"
      : "ul:not([data-pdf-notes]) li";
    card.querySelectorAll(bulletSelector).forEach((li) => {
      const txt = sanitizePdfText(cloneWithCurrency(li, currency).textContent).replace(
        /^-\s*/,
        ""
      );
      if (txt) bullets.push(txt);
    });

    const tables = [];
    card.querySelectorAll("[data-pdf-table]").forEach((tbl) => {
      const rows = [];
      tbl.querySelectorAll("tr").forEach((tr) => {
        const cells = Array.from(tr.querySelectorAll("th, td")).map((cell) =>
          sanitizePdfText(cloneWithCurrency(cell, currency).textContent)
        );
        if (cells.some(Boolean)) rows.push(cells);
      });
      if (rows.length > 0) {
        tables.push({
          title: sanitizePdfText(tbl.dataset.tableTitle || "Package Breakdown"),
          rows
        });
      }
    });

    const notes = [];
    card.querySelectorAll("[data-pdf-notes] li").forEach((li) => {
      const txt = sanitizePdfText(cloneWithCurrency(li, currency).textContent).replace(
        /^-\s*/,
        ""
      );
      if (txt) notes.push(txt);
    });

    const note = sanitizePdfText(card.dataset.pkgNote || "");
    return { title, category, timeline, price, description, bullets, tables, notes, note };
  }

  function drawHeader(doc, logoInfo, options) {
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 16;

    doc.setFillColor(...BRAND_NAVY);
    doc.rect(0, 0, pageW * 0.72, 4, "F");
    doc.setFillColor(...BRAND_GREEN);
    doc.rect(pageW * 0.72, 0, pageW * 0.28, 4, "F");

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

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...BRAND_NAVY);
    doc.text("OFFICIAL SERVICE ESTIMATE", pageW - margin, 12, { align: "right" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...SLATE_600);
    doc.text(
      "+91 8488075196  |  https://growautoai.com/  |  " + formatDate(),
      pageW - margin,
      17,
      { align: "right" }
    );

    let dividerY = 23.5;
    if (options && options.clientName) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...BRAND_GREEN);
      doc.text(
        "Prepared for: " + sanitizePdfText(options.clientName),
        pageW - margin,
        22,
        { align: "right" }
      );
      dividerY = 26;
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
        "GrowAutoAi | Rajesh Kumar Rajpoot | +91 8488075196 | rajeshrshiv@gmail.com | https://growautoai.com/",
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
      "* Estimated Price Only (Not a Fixed Quote): Prices shown above are indicative estimates and can be customized higher or lower based on your exact scope and our final deal discussion. " +
        taxSentence +
        " Third-party pass-through costs (paid ad spend, domain/hosting renewals, WhatsApp API fees) are separate unless stated.",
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

  function drawTableBlock(doc, tableObj, y) {
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 16;
    const width = pageW - margin * 2;

    if (y + 18 > pageH - 20) {
      doc.addPage();
      y = 18;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...SLATE_900);
    doc.text(tableObj.title, margin, y);
    y += 5;

    tableObj.rows.forEach((cells, rowIdx) => {
      const colCount = Math.max(cells.length, 1);
      const colW = width / colCount;
      const wrappedCols = cells.map((c) => doc.splitTextToSize(c, colW - 5));
      const maxLines = Math.max(...wrappedCols.map((w) => w.length), 1);
      const rowH = Math.max(7, maxLines * 4.2 + 3);

      if (y + rowH > pageH - 20) {
        doc.addPage();
        y = 18;
      }

      if (rowIdx === 0) {
        doc.setFillColor(...BRAND_NAVY);
        doc.rect(margin, y, width, rowH, "F");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(255, 255, 255);
      } else {
        doc.setFillColor(...(rowIdx % 2 === 1 ? [255, 255, 255] : SOFT_SLATE));
        doc.setDrawColor(...BORDER_GRAY);
        doc.rect(margin, y, width, rowH, "FD");
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(...SLATE_900);
      }

      wrappedCols.forEach((lines, cIdx) => {
        if (cIdx === 0 && rowIdx > 0) doc.setFont("helvetica", "bold");
        else if (rowIdx > 0) doc.setFont("helvetica", "normal");
        doc.text(lines, margin + cIdx * colW + 2.5, y + 4.8);
      });

      y += rowH;
    });

    return y + 6;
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

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...BRAND_GREEN);
    doc.text(pkg.category.toUpperCase(), margin, y);
    y += 6.5;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.setTextColor(...SLATE_900);
    const titleLines = doc.splitTextToSize(pkg.title, width);
    doc.text(titleLines, margin, y);
    y += titleLines.length * 7 + 1;

    if (pkg.timeline) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...SLATE_600);
      doc.text("Delivery / Cadence: " + pkg.timeline, margin, y);
      y += 5.5;
    }

    if (pkg.price) {
      const priceBoxH = 22;
      doc.setFillColor(...SOFT_BLUE);
      doc.roundedRect(margin, y, width, priceBoxH, 2.5, 2.5, "F");
      doc.setFillColor(...BRAND_NAVY);
      doc.rect(margin, y, 2.2, priceBoxH, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(...BRAND_NAVY);
      doc.text("ESTIMATED PACKAGE PRICE* (FLEXIBLE ON FINAL DEAL)", margin + 6, y + 6);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(15);
      doc.setTextColor(...BRAND_NAVY);
      doc.text(pkg.price, margin + 6, y + 14);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(...SLATE_600);
      const taxText =
        currency === "usd"
          ? "International USD Estimate | No Indian GST"
          : "India Estimate (INR) | +18% GST applicable | Adjustable based on final scope";
      doc.text(taxText, margin + 6, y + 19.5);

      y += priceBoxH + 7;
    }

    if (pkg.description) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(...SLATE_600);
      const descLines = doc.splitTextToSize(pkg.description, width);
      doc.text(descLines, margin, y);
      y += descLines.length * 4.6 + 5;
    }

    if (pkg.tables.length > 0) {
      pkg.tables.forEach((tbl) => {
        y = drawTableBlock(doc, tbl, y);
      });
    }

    if (pkg.bullets.length > 0) {
      if (y + 15 > pageH - 20) {
        doc.addPage();
        y = 18;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(...SLATE_900);
      doc.text("Included Scope & Deliverables", margin, y);
      y += 5.5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);

      pkg.bullets.forEach((b) => {
        const lines = doc.splitTextToSize(b, width - 8);
        const needed = lines.length * 4.5 + 2;
        if (y + needed > pageH - 20) {
          doc.addPage();
          y = 18;
        }
        doc.setFillColor(...BRAND_GREEN);
        doc.circle(margin + 2, y - 1.2, 0.9, "F");
        doc.setTextColor(...SLATE_900);
        doc.text(lines, margin + 6, y);
        y += needed;
      });
      y += 3;
    }

    if (pkg.notes.length > 0) {
      if (y + 15 > pageH - 20) {
        doc.addPage();
        y = 18;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(...SLATE_900);
      doc.text("Client Prerequisites & Separate Costs", margin, y);
      y += 5.5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(...SLATE_600);
      pkg.notes.forEach((n) => {
        const lines = doc.splitTextToSize("- " + n, width);
        if (y + lines.length * 4.3 > pageH - 20) {
          doc.addPage();
          y = 18;
        }
        doc.text(lines, margin, y);
        y += lines.length * 4.3 + 1.5;
      });
      y += 3;
    }

    if (pkg.note) {
      const noteLines = doc.splitTextToSize("Note: " + pkg.note, width);
      if (y + noteLines.length * 4.3 > pageH - 20) {
        doc.addPage();
        y = 18;
      }
      doc.setFont("helvetica", "italic");
      doc.setFontSize(8.5);
      doc.setTextColor(...SLATE_600);
      doc.text(noteLines, margin, y);
      y += noteLines.length * 4.3 + 4;
    }

    drawEstimatedDisclaimer(doc, y, currency);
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
    const headingLines = doc.splitTextToSize(
      sanitizePdfText(title || "GrowAutoAi Service Packages"),
      width
    );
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
      const descLines = pkg.description
        ? doc.splitTextToSize(pkg.description, width - 8)
        : [];
      const bulletCount = Math.min(pkg.bullets.length, 4);
      const estimatedH = 18 + descLines.length * 4.2 + bulletCount * 4.4 + 5;

      if (y + estimatedH > pageH - 22) {
        doc.addPage();
        y = 18;
      }

      doc.setFillColor(...SOFT_SLATE);
      doc.setDrawColor(...BORDER_GRAY);
      doc.roundedRect(margin, y, width, estimatedH, 2, 2, "FD");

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
          innerY += 4.3;
        }
      }

      y += estimatedH + 4;
    });

    drawEstimatedDisclaimer(doc, y + 2, currency);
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
