(function (global) {
  "use strict";

  const SW = 13.333;
  const SH = 7.5;
  const FONT = "Arial";

  function cleanColor(value, fallback = "FFFFFF") {
    const match = String(value || "").match(/[0-9a-f]{6}/i);
    return match ? match[0].toUpperCase() : fallback;
  }

  function themeFor(settings = {}) {
    const themes = {
      ink: { bg: "111210", text: "F5F4EF", muted: "A5A59E", panel: "20211E", line: "363732" },
      paper: { bg: "F0EEE8", text: "171816", muted: "65665F", panel: "DEDCD5", line: "C5C2B9" },
      cobalt: { bg: "1739D1", text: "F7F4EA", muted: "C3CCFF", panel: "2648DF", line: "5770E8" },
    };
    return { ...(themes[settings.theme] || themes.ink), accent: cleanColor(settings.accent, "EF4D9B") };
  }

  function frameFor(settings = {}) {
    const frames = { sm: [0.46, 0.38], md: [0.7, 0.56], lg: [1.15, 0.92] };
    const [x, y] = frames[settings.padding] || frames.md;
    return { x, y, w: SW - x * 2, h: SH - y * 2 };
  }

  function typeScale(settings = {}) { return Number(settings.scale) || 1; }
  function textValue(value) { return value == null ? "" : String(value); }

  function addText(slide, value, box, opts = {}) {
    const text = textValue(value);
    if (!text) return;
    slide.addText(text, {
      x: box.x, y: box.y, w: box.w, h: box.h,
      margin: 0,
      fontFace: FONT,
      fontSize: opts.fontSize || 18,
      bold: Boolean(opts.bold),
      italic: Boolean(opts.italic),
      color: opts.color || "FFFFFF",
      breakLine: false,
      valign: opts.valign || "top",
      align: opts.align || "left",
      fit: "shrink",
      paraSpaceAfterPt: 0,
      isTextBox: true,
      objectName: opts.name || undefined,
    });
  }

  function addLine(slide, pptx, x, y, w, color) {
    slide.addShape(pptx.ShapeType.line, { x, y, w, h: 0, line: { color, width: 0.7 } });
  }

  function addPanel(slide, pptx, box, fill, line) {
    slide.addShape(pptx.ShapeType.rect, {
      x: box.x, y: box.y, w: box.w, h: box.h,
      fill: { color: fill }, line: { color: line, width: 0.7 },
    });
  }

  function dataExtn(data, fallback) {
    const match = String(data || "").match(/^data:[^/]+\/([^;,]+)/i);
    const ext = match?.[1]?.toLowerCase();
    if (ext === "quicktime") return "mov";
    if (ext === "jpeg") return "jpg";
    return ext || fallback;
  }

  function addMedia(slide, pptx, item, box, visible, theme, slotNumber) {
    addPanel(slide, pptx, box, theme.panel, theme.line);
    if (!visible || !item?.url) return;
    const source = item.resolved || item.url;
    try {
      if (item.type === "video") {
        const media = { type: "video", x: box.x, y: box.y, w: box.w, h: box.h, objectName: `Video ${slotNumber + 1}` };
        if (/^data:/i.test(source)) { media.data = source; media.extn = dataExtn(source, "mp4"); }
        else media.path = source;
        slide.addMedia(media);
      } else {
        const image = { x: box.x, y: box.y, w: box.w, h: box.h, altText: `Media slot ${slotNumber + 1}`, objectName: `Image ${slotNumber + 1}` };
        if (/^data:/i.test(source)) image.data = source;
        else image.path = source;
        slide.addImage(image);
      }
    } catch (error) {
      addText(slide, "Media retained in the Slide Foundry JSON export", { x: box.x + 0.18, y: box.y + box.h / 2 - 0.18, w: box.w - 0.36, h: 0.36 }, { fontSize: 10, color: theme.muted, align: "center" });
    }
  }

  function mediaItems(slide) {
    const values = Array.isArray(slide.images) ? slide.images : Object.prototype.hasOwnProperty.call(slide, "media") ? [slide.media] : [];
    return values.map((url, index) => ({
      url: url || "",
      type: (Array.isArray(slide.mediaTypes) ? slide.mediaTypes[index] : slide.mediaType) || (/^data:video\//i.test(url || "") || /\.(mp4|webm|mov|m4v|og[gv])(\?.*)?$/i.test(url || "") ? "video" : "image"),
    }));
  }

  function mediaBoxes(type, frame) {
    const x = frame.x, y = frame.y, w = frame.w, h = frame.h;
    const headerY = y + 1.78;
    const bodyH = h - 1.9;
    const gap = 0.12;
    if (["cover", "closing"].includes(type)) {
      return [{ x: x + w * 7 / 12, y: y + h * 2 / 8, w: w * 5 / 12, h: h * 5 / 8 }];
    }
    if (["split", "hero", "sectionMedia", "quoteMedia"].includes(type)) return [{ x: x + w * 0.5, y: headerY, w: w * 0.5, h: bodyH }];
    if (type === "splitStats") return [{ x: x + w * 0.5, y: headerY, w: w * 0.5, h: bodyH - 0.78 }];
    if (type === "gallery") return [
      { x, y: headerY, w: w * 0.58, h: bodyH },
      { x: x + w * 0.58 + gap, y: headerY, w: w * 0.42 - gap, h: bodyH / 2 - gap / 2 },
      { x: x + w * 0.58 + gap, y: headerY + bodyH / 2 + gap / 2, w: w * 0.42 - gap, h: bodyH / 2 - gap / 2 },
    ];
    if (type === "textLead") return [0, 1, 2].map(i => ({ x: x + i * (w + gap) / 3, y: y + h * 0.62, w: (w - gap * 2) / 3, h: h * 0.38 }));
    if (type === "fullBleed" || type === "imageSingle") return [{ x: 0, y: 0, w: SW, h: SH }];
    if (type === "mosaic") return [0, 1, 2, 3].map(i => ({ x: (i % 2) * SW / 2, y: Math.floor(i / 2) * SH / 2, w: SW / 2, h: SH / 2 }));
    if (type === "imageDuo") return [0, 1].map(i => ({ x: i * SW / 2, y: 0, w: SW / 2, h: SH }));
    if (type === "imageTrio") return [0, 1, 2].map(i => ({ x: i * SW / 3, y: 0, w: SW / 3, h: SH }));
    return [];
  }

  function addHeader(slide, data, frame, theme, scale, titleSize = 29) {
    addText(slide, data.eyebrow, { x: frame.x, y: frame.y, w: frame.w * 0.75, h: 0.25 }, { fontSize: 9 * scale, bold: true, color: theme.muted, name: "Eyebrow" });
    addText(slide, data.title, { x: frame.x, y: frame.y + 0.38, w: frame.w * 0.84, h: 1.06 }, { fontSize: titleSize * scale, bold: true, color: theme.text, name: "Slide title" });
  }

  function addCommonText(slide, pptx, data, frame, theme, scale) {
    const x = frame.x, y = frame.y, w = frame.w, h = frame.h;
    const body = { fontSize: 15 * scale, color: theme.muted };
    const heading = { fontSize: 22 * scale, bold: true, color: theme.text };
    switch (data.type) {
      case "cover":
        addText(slide, data.eyebrow, { x, y, w: w * 0.7, h: 0.3 }, { fontSize: 10, bold: true, color: theme.muted });
        addText(slide, data.title, { x, y: y + 1.65, w: w * 0.54, h: 2.0 }, { fontSize: 46 * scale, bold: true, color: theme.text });
        addLine(slide, pptx, x, y + h - 1.0, w, theme.line);
        addText(slide, data.subtitle, { x, y: y + h - 0.78, w: w * 0.66, h: 0.62 }, { fontSize: 15 * scale, color: theme.muted });
        addText(slide, data.meta, { x: x + w * 0.76, y: y + h - 0.7, w: w * 0.24, h: 0.35 }, { fontSize: 9, bold: true, color: theme.muted, align: "right" });
        return;
      case "section":
        addText(slide, data.eyebrow, { x, y, w: 1.5, h: 0.3 }, { fontSize: 9, bold: true, color: theme.muted });
        addText(slide, data.number, { x, y: y + h - 1.45, w: 3.3, h: 1.25 }, { fontSize: 72 * scale, color: theme.text });
        addLine(slide, pptx, x + w * 0.34, y + h - 2.2, w * 0.66, theme.line);
        addText(slide, data.title, { x: x + w * 0.34, y: y + h - 1.9, w: w * 0.58, h: 0.85 }, { fontSize: 34 * scale, bold: true, color: theme.text });
        addText(slide, data.body, { x: x + w * 0.34, y: y + h - 0.92, w: w * 0.58, h: 0.72 }, body);
        return;
      case "statement":
        addText(slide, data.eyebrow, { x, y, w: w, h: 0.3 }, { fontSize: 9, bold: true, color: theme.muted });
        addText(slide, data.title, { x, y: y + 1.7, w: w * 0.76, h: 2.0 }, { fontSize: 43 * scale, bold: true, color: theme.text });
        addText(slide, data.subtitle, { x, y: y + 4.1, w: w * 0.68, h: 0.8 }, { fontSize: 18 * scale, color: theme.muted });
        return;
      case "quote":
        addText(slide, data.eyebrow, { x, y, w, h: 0.3 }, { fontSize: 9, bold: true, color: theme.muted });
        addText(slide, "“", { x, y: y + 0.35, w: 1, h: 0.7 }, { fontSize: 52, bold: true, color: theme.accent });
        addText(slide, data.title, { x, y: y + 1.35, w: w * 0.84, h: 3.2 }, { fontSize: 34 * scale, italic: true, color: theme.text });
        addLine(slide, pptx, x, y + h - 0.65, w, theme.line);
        addText(slide, data.attribution, { x, y: y + h - 0.45, w: w / 2, h: 0.3 }, { fontSize: 9, bold: true, color: theme.muted });
        addText(slide, data.meta, { x: x + w / 2, y: y + h - 0.45, w: w / 2, h: 0.3 }, { fontSize: 9, bold: true, color: theme.muted, align: "right" });
        return;
      case "closing":
        addText(slide, data.eyebrow, { x, y, w, h: 0.3 }, { fontSize: 9, bold: true, color: theme.muted });
        addText(slide, data.title, { x, y: y + 1.65, w: w * 0.54, h: 1.7 }, { fontSize: 46 * scale, bold: true, color: theme.text });
        addText(slide, data.subtitle, { x, y: y + 3.65, w: w * 0.5, h: 0.8 }, { fontSize: 16 * scale, color: theme.muted });
        addLine(slide, pptx, x, y + h - 0.7, w, theme.line);
        addText(slide, data.meta, { x, y: y + h - 0.48, w: w / 2, h: 0.3 }, { fontSize: 9, bold: true, color: theme.muted });
        addText(slide, data.secondary, { x: x + w / 2, y: y + h - 0.48, w: w / 2, h: 0.3 }, { fontSize: 9, bold: true, color: theme.muted, align: "right" });
        return;
    }

    addHeader(slide, data, frame, theme, scale, ["fullBleed", "mosaic", "imageSingle", "imageDuo", "imageTrio"].includes(data.type) ? 16 : 29);
    if (data.type === "gallery") {
      addText(slide, data.body, { x, y: y + 1.45, w: w * 0.68, h: 0.28 }, { fontSize: 10 * scale, color: theme.muted, name: "Supporting text" });
    }
    if (["split", "hero", "sectionMedia", "quoteMedia", "splitStats"].includes(data.type)) {
      const mainText = data.quote || data.heading || data.body;
      addText(slide, mainText, { x, y: y + 2.18, w: w * 0.43, h: 1.5 }, data.quote ? { ...heading, italic: true } : heading);
      if (data.heading && data.body) addText(slide, data.body, { x, y: y + 3.25, w: w * 0.43, h: 1.25 }, body);
      if (data.attribution) addText(slide, data.attribution, { x, y: y + h - 0.4, w: w * 0.42, h: 0.28 }, { fontSize: 9, bold: true, color: theme.muted });
    } else if (data.type === "horizontal") {
      addText(slide, data.heading, { x, y: y + 2.0, w: w * 0.56, h: 0.55 }, heading);
      addText(slide, data.body, { x, y: y + 2.72, w: w * 0.56, h: 0.9 }, body);
      addLine(slide, pptx, x, y + 4.05, w, theme.line);
      (data.notes || []).forEach((note, i) => {
        addText(slide, note[0], { x: x + i * w / 2, y: y + 4.3, w: w / 2 - 0.25, h: 0.28 }, { fontSize: 9, bold: true, color: theme.muted });
        addText(slide, note[1], { x: x + i * w / 2, y: y + 4.72, w: w / 2 - 0.25, h: 0.72 }, body);
      });
    } else if (data.type === "ratio") {
      addText(slide, data.heading, { x, y: y + 2.05, w: w * 0.62, h: 0.5 }, heading);
      addText(slide, data.body, { x, y: y + 2.72, w: w * 0.62, h: 0.82 }, body);
      (data.bullets || []).forEach((item, i) => addText(slide, `— ${item}`, { x, y: y + 3.72 + i * 0.55, w: w * 0.62, h: 0.4 }, { fontSize: 13 * scale, color: theme.muted }));
      addText(slide, data.statLabel, { x: x + w * 0.7, y: y + 2.05, w: w * 0.3, h: 0.3 }, { fontSize: 9, bold: true, color: theme.muted });
      addText(slide, data.stat, { x: x + w * 0.7, y: y + 2.5, w: w * 0.3, h: 0.9 }, { fontSize: 40, bold: true, color: theme.accent });
      addText(slide, data.asideBody, { x: x + w * 0.7, y: y + 3.55, w: w * 0.28, h: 1.0 }, body);
    } else if (data.type === "trio") {
      (data.columns || []).forEach((col, i) => {
        const widths = [0.5, 0.25, 0.25], starts = [0, 0.5, 0.75];
        addLine(slide, pptx, x + w * starts[i], y + 2.55, w * widths[i] - 0.16, theme.line);
        addText(slide, col[0], { x: x + w * starts[i], y: y + 2.8, w: w * widths[i] - 0.22, h: 0.5 }, heading);
        addText(slide, col[1], { x: x + w * starts[i], y: y + 3.55, w: w * widths[i] - 0.22, h: 1.0 }, body);
      });
    } else if (data.type === "stats") {
      addText(slide, data.body, { x, y: y + 1.65, w: w * 0.52, h: 0.6 }, body);
      (data.stats || []).forEach((stat, i) => {
        const col = i % 3, row = Math.floor(i / 3), bx = x + col * w / 3, by = y + 2.5 + row * 1.55;
        addLine(slide, pptx, bx, by, w / 3 - 0.18, theme.line);
        addText(slide, stat[0], { x: bx, y: by + 0.28, w: w / 3 - 0.22, h: 0.58 }, { fontSize: 27 * scale, bold: true, color: theme.text });
        addText(slide, stat[1], { x: bx, y: by + 0.98, w: w / 3 - 0.22, h: 0.27 }, { fontSize: 9, bold: true, color: theme.muted });
      });
    } else if (data.type === "timeline") {
      addText(slide, data.body, { x, y: y + 1.8, w: w * 0.23, h: 1.0 }, body);
      (data.steps || []).forEach((step, i) => {
        const bx = x + w * (0.25 + i * 0.25);
        addLine(slide, pptx, bx, y + 1.75, w * 0.23, theme.line);
        addText(slide, step[0], { x: bx, y: y + 1.95, w: w * 0.22, h: 0.45 }, { fontSize: 18, bold: true, color: theme.accent });
        addText(slide, step[1], { x: bx, y: y + 3.75, w: w * 0.22, h: 0.45 }, heading);
        addText(slide, step[2], { x: bx, y: y + 4.35, w: w * 0.22, h: 0.9 }, body);
      });
    } else if (data.type === "master") {
      addPanel(slide, pptx, { x, y: y + 1.8, w: w * 0.66, h: 2.6 }, theme.panel, theme.line);
      addText(slide, data.heading, { x: x + 0.28, y: y + 2.12, w: w * 0.58, h: 0.5 }, heading);
      addText(slide, data.body, { x: x + 0.28, y: y + 2.8, w: w * 0.56, h: 1.0 }, body);
      (data.stats || []).forEach((stat, i) => {
        const bx = i === 0 ? x + w * 0.66 : x + (i - 1) * w / 3;
        const by = i === 0 ? y + 1.8 : y + 4.55;
        const bw = i === 0 ? w * 0.34 : w / 3 - 0.08;
        addPanel(slide, pptx, { x: bx, y: by, w: bw, h: i === 0 ? 2.6 : 1.1 }, i === 0 ? theme.accent : theme.bg, theme.line);
        addText(slide, stat[0], { x: bx + 0.22, y: by + 0.22, w: bw - 0.44, h: 0.55 }, { fontSize: i === 0 ? 31 : 20, bold: true, color: theme.text });
        addText(slide, stat[1], { x: bx + 0.22, y: by + (i === 0 ? 1.85 : 0.72), w: bw - 0.44, h: 0.25 }, { fontSize: 8, bold: true, color: theme.text });
      });
    } else if (data.type === "textLead") {
      addText(slide, data.heading, { x, y: y + 1.65, w: w * 0.5, h: 0.48 }, heading);
      addText(slide, data.body, { x, y: y + 2.28, w: w * 0.5, h: 0.85 }, body);
    }
  }

  function addPageNumber(slide, index, total, theme) {
    addText(slide, `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`, { x: SW - 1.35, y: 0.16, w: 1.05, h: 0.22 }, { fontSize: 7, bold: true, color: theme.muted, align: "right" });
  }

  function buildSteps(slide) {
    const count = mediaItems(slide).length;
    return slide.mediaReveal === "sequence" && count > 1 ? Array.from({ length: count + 1 }, (_, i) => i) : [count];
  }

  async function resolveMedia(items) {
    const cache = new Map();
    await Promise.all(items.map(async item => {
      if (!item.url || /^data:/i.test(item.url) || cache.has(item.url)) return;
      try {
        const response = await fetch(item.url, { mode: "cors" });
        if (!response.ok) return;
        const blob = await response.blob();
        const data = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        cache.set(item.url, data);
      } catch {}
    }));
    return cache;
  }

  async function buildPptx(state) {
    if (!global.PptxGenJS) throw new Error("PowerPoint exporter did not load");
    const pptx = new global.PptxGenJS();
    pptx.layout = "LAYOUT_WIDE";
    pptx.author = "Slide Foundry";
    pptx.company = "Slide Foundry";
    pptx.subject = "Editable deck exported from Slide Foundry";
    pptx.title = state.title || "Slide Foundry deck";
    pptx.lang = "en-US";
    pptx.theme = { headFontFace: FONT, bodyFontFace: FONT, lang: "en-US" };
    pptx.defineSlideMaster({
      title: "SLIDE_FOUNDRY",
      background: { color: themeFor(state.settings).bg },
      objects: [],
    });

    const allItems = state.slides.flatMap(mediaItems);
    const resolved = await resolveMedia(allItems);
    const theme = themeFor(state.settings);
    const frame = frameFor(state.settings);
    const scale = typeScale(state.settings);
    const originalTotal = state.slides.length;

    state.slides.forEach((data, originalIndex) => {
      const items = mediaItems(data).map(item => ({ ...item, resolved: resolved.get(item.url) || item.url }));
      buildSteps(data).forEach((visibleCount, buildIndex) => {
        const slide = pptx.addSlide("SLIDE_FOUNDRY");
        slide.background = { color: theme.bg };
        addCommonText(slide, pptx, data, frame, theme, scale);
        const boxes = mediaBoxes(data.type, frame);
        boxes.forEach((box, index) => addMedia(slide, pptx, items[index], box, index < visibleCount, theme, index));
        if (["fullBleed", "mosaic", "imageSingle", "imageDuo", "imageTrio"].includes(data.type)) {
          addPanel(slide, pptx, { x: 0.22, y: SH - 0.56, w: SW - 0.44, h: 0.38 }, theme.bg, theme.line);
          addText(slide, data.eyebrow, { x: 0.35, y: SH - 0.46, w: 4.2, h: 0.18 }, { fontSize: 7, bold: true, color: theme.text });
          addText(slide, data.title, { x: 4.6, y: SH - 0.46, w: SW - 5.0, h: 0.18 }, { fontSize: 8, bold: true, color: theme.text, align: "right" });
        }
        if (state.settings?.pageNumbers) addPageNumber(slide, originalIndex, originalTotal, theme);
        if (data.mediaReveal === "sequence" && items.length > 1) {
          slide.addNotes(`Build ${buildIndex + 1} of ${items.length + 1} for original slide ${originalIndex + 1}. Consecutive pages preserve click-to-reveal behavior in PowerPoint and Canva.`);
        }
      });
    });
    return pptx;
  }

  function fileNameFor(title) {
    return `${String(title || "slide-foundry-deck").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "slide-foundry-deck"}.pptx`;
  }

  async function exportDeck(state) {
    const pptx = await buildPptx(state);
    await pptx.writeFile({ fileName: fileNameFor(state.title) });
  }

  global.SlideFoundryPptx = { buildPptx, exportDeck, fileNameFor, mediaItems, mediaBoxes };
})(typeof window !== "undefined" ? window : globalThis);
