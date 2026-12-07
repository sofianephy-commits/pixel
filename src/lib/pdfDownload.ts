import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

/**
 * Render an exam's print HTML (the same markup previously sent to a popup
 * print window) into a real PDF file and download it directly, with no
 * popup window and no new tab.
 *
 * The HTML is loaded into a hidden same-origin iframe (an isolated document,
 * so the app's global styles can't interfere and the exam's own `body` rules
 * apply exactly as they did in the print window). The browser's text engine
 * shapes the Arabic, each .page-container becomes one A4 page, and jsPDF
 * saves the result.
 */

const A4_W_MM = 210;
const A4_H_MM = 297;
const A4_W_PX = 794; // 210mm at 96 CSS px/inch

function waitForImages(doc: Document): Promise<void> {
  const imgs = Array.from(doc.querySelectorAll("img"));
  return Promise.all(
    imgs.map((img) =>
      img.complete && img.naturalWidth > 0
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          })
    )
  ).then(() => undefined);
}

// foreignObject rendering re-fetches images from an isolated context, so inline them first.
function inlineImages(doc: Document) {
  doc.querySelectorAll("img").forEach((img) => {
    if (!img.complete || !img.naturalWidth) return;
    try {
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      c.getContext("2d")!.drawImage(img, 0, 0);
      img.src = c.toDataURL("image/png");
      img.removeAttribute("srcset");
    } catch {
      /* leave as is */
    }
  });
}

export async function downloadHtmlAsPdf(html: string): Promise<void> {
  const titleMatch = /<title>([^<]*)<\/title>/i.exec(html);
  const title = (titleMatch?.[1] ?? "").trim() || "exam";

  const iframe = document.createElement("iframe");
  iframe.setAttribute(
    "style",
    `position:fixed;left:-10000px;top:0;width:${A4_W_PX}px;height:1123px;border:0;`
  );
  document.body.appendChild(iframe);

  try {
    const loaded = new Promise<void>((resolve) => {
      iframe.onload = () => resolve();
    });
    iframe.srcdoc = html;
    await loaded;

    const doc = iframe.contentDocument;
    if (!doc || !doc.body) throw new Error("pdf-render-frame-unavailable");

    await waitForImages(doc);
    inlineImages(doc);
    const fix = doc.createElement("style");
    fix.textContent = ".page-break{break-before:auto!important;page-break-before:auto!important}";
    doc.head.appendChild(fix);
    await waitForImages(doc);
    // give web fonts / layout a beat
    await new Promise((r) => setTimeout(r, 150));

    const pageEls = doc.querySelectorAll<HTMLElement>(".page-container");
    const targets: HTMLElement[] = pageEls.length ? Array.from(pageEls) : [doc.body];

    const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait", compress: true });
    for (let i = 0; i < targets.length; i++) {
      const el = targets[i];
      // show only this page so it renders at the top of the document
      if (pageEls.length) targets.forEach((t, j) => (t.style.display = j === i ? "" : "none"));
      const canvas = await html2canvas(el, {
        scale: 2,
        backgroundColor: "#ffffff",
        logging: false,
        foreignObjectRendering: true,
        windowWidth: A4_W_PX,
        windowHeight: Math.max(doc.documentElement.scrollHeight, 1123),
      });
      const img = canvas.toDataURL("image/jpeg", 0.92);
      const ratio = canvas.height / canvas.width;
      let w = A4_W_MM;
      let h = w * ratio;
      if (h > A4_H_MM) {
        h = A4_H_MM;
        w = h / ratio;
      }
      if (i > 0) pdf.addPage();
      pdf.addImage(img, "JPEG", (A4_W_MM - w) / 2, 0, w, h);
    }

    const safe = title
      .replace(/[\\/:*?"<>|]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    pdf.save(`${safe || "exam"}.pdf`);
  } finally {
    iframe.remove();
  }
}
