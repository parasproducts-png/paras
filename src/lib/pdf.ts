// Pure TypeScript PDF 1.4 generator with zero native dependencies
// Produces real, clean, downloadable branded Paras Products technical sheets & catalogues.

function escapePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if (!current) {
      current = w;
    } else if (current.length + 1 + w.length <= maxChars) {
      current += ` ${w}`;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export interface PdfLine {
  text: string;
  size?: number;
  bold?: boolean;
  color?: [number, number, number]; // 0..1 RGB
  gapAfter?: number;
  indent?: number;
}

export function buildBrandedPdf(options: {
  title: string;
  subtitle: string;
  docCode: string;
  email: string;
  phone: string;
  sections: { heading: string; lines: string[]; keyValues?: [string, string][] }[];
  footerNote?: string;
}): Uint8Array {
  const pageWidth = 595.28; // A4
  const pageHeight = 841.89;
  const marginX = 48;
  const usableWidth = pageWidth - marginX * 2;

  const commands: string[] = [];

  // Helper to push text draw
  const drawText = (
    x: number,
    y: number,
    str: string,
    size: number,
    bold = false,
    rgb: [number, number, number] = [0.05, 0.12, 0.23]
  ) => {
    const font = bold ? "/F2" : "/F1";
    commands.push(
      `BT ${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${escapePdfText(str)}) Tj ET`
    );
  };

  const pagesCommands: string[][] = [];

  const startNewPage = (isFirst: boolean) => {
    const cmds: string[] = [];
    if (isFirst) {
      // Navy Header Band
      cmds.push(`0.043 0.122 0.227 rg 0 ${(pageHeight - 118).toFixed(2)} ${pageWidth.toFixed(2)} 118 re f`);
      // Gold Accent Line
      cmds.push(`0.784 0.635 0.302 rg 0 ${(pageHeight - 122).toFixed(2)} ${pageWidth.toFixed(2)} 4 re f`);

      cmds.push(
        `BT /F2 10 Tf 0.784 0.635 0.302 rg ${marginX} ${(pageHeight - 40).toFixed(2)} Td (PARAS PRODUCTS  |  TECHNICAL DOCUMENT) Tj ET`
      );
      cmds.push(
        `BT /F1 9 Tf 0.85 0.89 0.94 rg ${(pageWidth - marginX - 135).toFixed(2)} ${(pageHeight - 40).toFixed(2)} Td (${escapePdfText(options.docCode)}) Tj ET`
      );
      const titleLines = wrapText(options.title, 48).slice(0, 2);
      titleLines.forEach((line, idx) => {
        cmds.push(
          `BT /F2 19 Tf 1 1 1 rg ${marginX} ${(pageHeight - 72 - idx * 22).toFixed(2)} Td (${escapePdfText(line)}) Tj ET`
        );
      });
      if (options.subtitle) {
        cmds.push(
          `BT /F1 9.5 Tf 0.78 0.84 0.91 rg ${marginX} ${(pageHeight - 108).toFixed(2)} Td (${escapePdfText(options.subtitle.slice(0, 90))}) Tj ET`
        );
      }
      pagesCommands.push(cmds);
      return pageHeight - 150;
    } else {
      // Slim continuation header
      cmds.push(`0.043 0.122 0.227 rg 0 ${(pageHeight - 42).toFixed(2)} ${pageWidth.toFixed(2)} 42 re f`);
      cmds.push(`0.784 0.635 0.302 rg 0 ${(pageHeight - 44).toFixed(2)} ${pageWidth.toFixed(2)} 2 re f`);
      cmds.push(
        `BT /F2 9 Tf 1 1 1 rg ${marginX} ${(pageHeight - 26).toFixed(2)} Td (PARAS PRODUCTS  -  ${escapePdfText(options.docCode)}) Tj ET`
      );
      pagesCommands.push(cmds);
      return pageHeight - 72;
    }
  };

  let y = startNewPage(true);

  const ensureSpace = (needed: number) => {
    if (y - needed < 68) {
      y = startNewPage(false);
    }
  };

  const active = () => pagesCommands[pagesCommands.length - 1];

  for (const section of options.sections) {
    ensureSpace(44);
    active().push(`0.784 0.635 0.302 rg ${marginX} ${(y + 2).toFixed(2)} 26 2.5 re f`);
    active().push(
      `BT /F2 11.5 Tf 0.043 0.122 0.227 rg ${(marginX + 34).toFixed(2)} ${(y).toFixed(2)} Td (${escapePdfText(section.heading.toUpperCase())}) Tj ET`
    );
    y -= 18;

    for (const para of section.lines) {
      const wrapped = wrapText(para, 90);
      for (const ln of wrapped) {
        ensureSpace(16);
        active().push(
          `BT /F1 9.5 Tf 0.20 0.26 0.34 rg ${marginX} ${y.toFixed(2)} Td (${escapePdfText(ln)}) Tj ET`
        );
        y -= 14;
      }
      y -= 4;
    }

    if (section.keyValues && section.keyValues.length > 0) {
      for (let i = 0; i < section.keyValues.length; i++) {
        const [k, v] = section.keyValues[i];
        ensureSpace(22);
        if (i % 2 === 0) {
          active().push(`0.96 0.97 0.985 rg ${marginX} ${(y - 6).toFixed(2)} ${usableWidth} 20 re f`);
        }
        active().push(
          `0.88 0.91 0.94 RG 0.5 w ${marginX} ${(y - 6).toFixed(2)} m ${(marginX + usableWidth).toFixed(2)} ${(y - 6).toFixed(2)} l S`
        );
        active().push(
          `BT /F2 9 Tf 0.043 0.122 0.227 rg ${(marginX + 8).toFixed(2)} ${(y + 1).toFixed(2)} Td (${escapePdfText(k.slice(0, 38))}) Tj ET`
        );
        active().push(
          `BT /F1 9 Tf 0.20 0.26 0.34 rg ${(marginX + 195).toFixed(2)} ${(y + 1).toFixed(2)} Td (${escapePdfText(v.slice(0, 62))}) Tj ET`
        );
        y -= 20;
      }
      y -= 8;
    }
    y -= 12;
  }

  // Silence unused local warning cleanly
  void drawText;
  void commands;

  // Footer on every page
  pagesCommands.forEach((cmds, idx) => {
    cmds.push(`0.85 0.88 0.92 RG 0.6 w ${marginX} 44 m ${(pageWidth - marginX).toFixed(2)} 44 l S`);
    const foot =
      options.footerNote ||
      `Paras Products | ${options.email} | ${options.phone} | Indicative B2B document — confirm final pricing via formal quote.`;
    cmds.push(
      `BT /F1 7.5 Tf 0.40 0.46 0.55 rg ${marginX} 30 Td (${escapePdfText(foot.slice(0, 108))}) Tj ET`
    );
    cmds.push(
      `BT /F1 7.5 Tf 0.40 0.46 0.55 rg ${(pageWidth - marginX - 45).toFixed(2)} 30 Td (Page ${idx + 1}/${pagesCommands.length}) Tj ET`
    );
  });

  // Assemble PDF objects
  const objects: string[] = [];
  const addObj = (body: string) => {
    objects.push(body);
    return objects.length;
  };

  const fontRegularId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const fontBoldId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

  const pageIds: number[] = [];
  const pagesPlaceholderIdx = objects.length;
  objects.push(""); // placeholder for /Pages

  for (const cmds of pagesCommands) {
    const streamData = cmds.join("\n");
    const contentId = addObj(
      `<< /Length ${Buffer.byteLength(streamData, "utf-8")} >>\nstream\n${streamData}\nendstream`
    );
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesPlaceholderIdx + 1} 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[pagesPlaceholderIdx] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;
  const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesPlaceholderIdx + 1} 0 R >>`);

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(pdf, "utf-8"));
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefPos = Buffer.byteLength(pdf, "utf-8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}
