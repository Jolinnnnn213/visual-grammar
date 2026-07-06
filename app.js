const STORAGE_KEY = "jolin-slide-foundry-20260703-v2";

const layoutCatalog = [
  { id: "cover", name: "Cover", job: "Open the story" },
  { id: "section", name: "Section", job: "Introduce a chapter" },
  { id: "statement", name: "Statement", job: "Land one idea" },
  { id: "split", name: "Split", job: "Pair claim and proof" },
  { id: "horizontal", name: "Horizontal split", job: "Headline above details" },
  { id: "ratio", name: "Asymmetric split", job: "Lead with narrative" },
  { id: "trio", name: "Three columns", job: "One lead, two echoes" },
  { id: "hero", name: "Hero bento", job: "Image plus three beats" },
  { id: "gallery", name: "Media trio", job: "One statement, two receipts" },
  { id: "stats", name: "Stat field", job: "Make numbers speak" },
  { id: "quote", name: "Quote", job: "Change the voice" },
  { id: "sectionMedia", name: "Section + media", job: "Pivot with an image" },
  { id: "quoteMedia", name: "Quote + media", job: "Pair voice and witness" },
  { id: "splitStats", name: "Proof strip", job: "Argument, media, metrics" },
  { id: "textLead", name: "Text lead", job: "Explain, then show" },
  { id: "timeline", name: "Timeline", job: "Show progression" },
  { id: "fullBleed", name: "Full bleed", job: "Let one image take over" },
  { id: "mosaic", name: "Mosaic", job: "Four images to the edge" },
  { id: "imageSingle", name: "Image", job: "One edge-to-edge visual" },
  { id: "imageDuo", name: "Image duo", job: "Compare two visuals" },
  { id: "imageTrio", name: "Image trio", job: "Three equal witnesses" },
  { id: "master", name: "Master grid", job: "Compose a custom bento" },
  { id: "closing", name: "Closing", job: "End with direction" },
];

const slideDefaults = {
  cover: { eyebrow: "COVER · 2026", title: "A grammar for decks", subtitle: "A reusable system for clear visual stories.", meta: "JOLIN LI" },
  section: { eyebrow: "CHAPTER · 01", number: "01", title: "Why this exists", body: "Templates are opinionated layouts. Primitives are the escape hatch. Together they keep slides feeling authored." },
  statement: { eyebrow: "PRINCIPLE 01", title: "Design the rules once. Compose the story many times.", subtitle: "Templates create rhythm. Primitives give you room to make the exception feel intentional." },
  split: { eyebrow: "CLAIM + EVIDENCE", title: "One idea beside one proof", heading: "Keep the relationship obvious", body: "The left side explains what matters. The right side earns belief with an image, artifact, chart, or concrete example.", media: "" },
  horizontal: { eyebrow: "SPLITHALF", title: "Horizontal 50/50 — headline band, detail deck", heading: "Upper band", body: "Keep the top half flush-left so the slide inherits the same editorial rhythm as the rest of the deck.", notes: [["North star", "One decision or metric that anchors the story."], ["Constraint", "The tradeoff that keeps the narrative honest."]] },
  ratio: { eyebrow: "SPLIT · RATIO 2/1", title: "Narrative leads, aside supports", heading: "Main column · 8/12", body: "Use an asymmetric pair for long-form prose beside a pull stat, a thesis beside a crop, or a product note beside a mark.", bullets: ["Available ratios: 1/1, 2/1, 1/2, 3/1, 1/3.", "Spans resolve on the shared 12-column rhythm."], stat: "01", statLabel: "Aside · 4/12", asideBody: "Use for the one number or quote that anchors the read." },
  trio: { eyebrow: "TRIO · RATIO 2/1/1", title: "Lead beat, then two echoes", columns: [["Lead · 6/12", "The wide column carries the headline thought."], ["Echo · 3/12", "A clarification, caveat, or companion stat."], ["Echo · 3/12", "A second supporting beat in parallel rhythm."]] },
  hero: { eyebrow: "HEROBENTO", title: "Lead with one image, support with three beats", media: "", cards: [["Anchor", "The hero owns the emotional read."], ["Contrast", "Short clauses only—this column is for rhythm."], ["Restraint", "Three cards keep the grid legible."]] },
  gallery: { eyebrow: "MEDIATRIO", title: "One statement, two receipts", images: ["", "", ""] },
  stats: { eyebrow: "THE SYSTEM", title: "A few constraints create a lot of range", body: "Every layout inherits the same canvas, grid, type scale, spacing, and color roles.", stats: [["12", "Columns"], ["8", "Layout families"], ["3", "Padding modes"], ["1", "Shared system"], ["16:9", "Canvas"], ["∞", "Stories"]] },
  quote: { eyebrow: "ON RESTRAINT", title: "The grid is not a cage. It is the reason the exception reads as an exception.", attribution: "A useful rule", meta: "SLIDE FOUNDRY" },
  sectionMedia: { eyebrow: "CHAPTER · 02", number: "02", title: "Chapters without apology", body: "Use a section slide when the narrative pivots—new chapter, new problem, new voice.", media: "" },
  quoteMedia: { eyebrow: "QUOTEWITHMEDIA", title: "Pull quote, full-height witness", quote: "If the prototype cannot wear the same tokens as the deck, both are lying.", attribution: "Handoff", media: "" },
  splitStats: { eyebrow: "SPLITWITHSTAT", title: "Argument on the left, evidence on the right, proof strip below", heading: "Make the case", body: "The text cell holds the claim. Media is cropped, not coddled. The bottom row holds numbers that survive cross-examination.", media: "", stats: [["60", "FPS target"], ["WCAG", "Contrast"], ["CSS", "Tokens"], ["1:1", "Figma ↔ code"]] },
  textLead: { eyebrow: "TEXTLEAD", title: "Long lead, then three equal witnesses", heading: "Explain, then show", body: "Stack context first: the decision, the constraint, the tradeoff. Then let three crops argue in parallel.", images: ["", "", ""] },
  timeline: { eyebrow: "WORKFLOW", title: "Build the story in three passes", body: "Start with meaning, choose the right pattern, then tune the visual emphasis.", steps: [["01", "Frame", "Name the one job this slide must do."], ["02", "Compose", "Choose a layout that makes the relationship clear."], ["03", "Refine", "Adjust scale and spacing only after the story works."]] },
  fullBleed: { eyebrow: "FULLBLEEDSLIDE", title: "Still or motion to the edge; caption band optional", media: "" },
  mosaic: { eyebrow: "FULLBLEEDGALLERY", title: "Mosaic that ignores slide padding—use sparingly", images: ["", "", "", ""] },
  imageSingle: { eyebrow: "IMAGESLIDE", title: "One image, edge to edge", media: "" },
  imageDuo: { eyebrow: "IMAGEDUO", title: "Two images side by side", images: ["", ""] },
  imageTrio: { eyebrow: "IMAGETRIO", title: "Three equal columns", images: ["", "", ""] },
  master: { eyebrow: "GRID + CELL · 12 × 8 MASTER", title: "When no template fits, compose on the master grid", heading: "Custom bento", body: "Reach for the master only when a split or trio does not fit. Every custom slide still inherits the same vertical lines.", stats: [["12×8", "Master grid"], ["4 cols", "Span"], ["4 cols", "Span"], ["4 cols", "Outline"]] },
  closing: { eyebrow: "YOUR TURN", title: "Now make it yours.", subtitle: "Start with five slides. Keep the rules you love. Break one on purpose.", meta: "hello@example.com", secondary: "your-site.com" },
};

const demoTypes = ["cover", "section", "statement", "split", "horizontal", "ratio", "trio", "hero", "gallery", "stats", "quote", "sectionMedia", "quoteMedia", "splitStats", "textLead", "timeline", "fullBleed", "mosaic", "imageSingle", "imageDuo", "imageTrio", "master", "closing"];
const demoSlides = demoTypes.map(type => ({ id: crypto.randomUUID(), type, ...structuredClone(slideDefaults[type]) }));

let state = normalizeState(loadState()) || {
  title: "A grammar for decks",
  topic: "",
  current: 0,
  settings: { padding: "md", scale: 1, theme: "ink", accent: "#ef4d9b", pageNumbers: true, grid: false },
  slides: demoSlides,
};
let history = [];
let future = [];
let saveTimer;
let editSnapshot = null;
let fontEditSnapshot = null;
let selectedTextField = null;
let selectedTextSlideId = null;

const $ = sel => document.querySelector(sel);
const els = {
  canvas: $("#slideCanvas"), thumbnails: $("#thumbnails"), count: $("#slideCount"), layout: $("#layoutName"),
  title: $("#deckTitle"), dialog: $("#layoutDialog"), library: $("#layoutLibrary"), toast: $("#toast"),
  eyebrow: $("#eyebrowInput"), mediaFields: $("#mediaFields"), undo: $("#undoBtn"), redo: $("#redoBtn"),
};

function esc(value = "") { return String(value).replace(/[&<>'"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "'":"&#39;", '"':"&quot;" }[c])); }
function fitClass(value = "") {
  const length = String(value).trim().length;
  if (length > 105) return "copy-xlong";
  if (length > 62) return "copy-long";
  if (length > 34) return "copy-medium";
  return "copy-short";
}
function fieldStyle(slide, field) { const size = slide.textStyles?.[field]?.fontSize; return size ? ` style="font-size:${Number(size)}px"` : ""; }
function editable(slide, field, value, className, tag = "div") { return `<${tag} class="${className} ${fitClass(value)}" contenteditable="true" data-field="${field}" spellcheck="true"${fieldStyle(slide, field)}>${esc(value)}</${tag}>`; }
function mediaStyle(url) { return url ? `style="background-image:url('${esc(url).replace(/'/g, "%27")}')"` : ""; }

function renderSlide(slide, index, interactive = true) {
  const e = interactive ? (field, value, cls, tag) => editable(slide, field, value, cls, tag) : (field, value, cls, tag = "div") => `<${tag} class="${cls} ${fitClass(value)}"${fieldStyle(slide, field)}>${esc(value)}</${tag}>`;
  let content = "";
  switch (slide.type) {
    case "cover": content = `<div class="cover-top">${e("eyebrow", slide.eyebrow, "eyebrow")}<div class="cover-mark"></div></div>${e("title", slide.title, "title", "h1")}<div class="cover-bottom">${e("subtitle", slide.subtitle, "subtitle")} ${e("meta", slide.meta, "label")}</div>`; break;
    case "section": content = `<div class="section-axis">${e("eyebrow", slide.eyebrow, "eyebrow")}</div><div class="section-number">${e("number", slide.number, "")}</div><div class="section-copy"><div class="rule"></div>${e("title", slide.title, "title", "h1")}${e("body", slide.body, "body")}</div>`; break;
    case "statement": content = `${e("eyebrow", slide.eyebrow, "eyebrow")}${e("title", slide.title, "title", "h1")}${e("subtitle", slide.subtitle, "subtitle")}`; break;
    case "split": content = `<div class="slide-header">${e("eyebrow", slide.eyebrow, "eyebrow")}${e("title", slide.title, "title", "h1")}</div><div class="split-grid"><div class="split-copy">${e("heading", slide.heading, "", "h3")}${e("body", slide.body, "body")}</div><div class="media" ${mediaStyle(slide.media)}></div></div>`; break;
    case "horizontal": content = `<div class="slide-header">${e("eyebrow", slide.eyebrow, "eyebrow")}${e("title", slide.title, "title", "h1")}</div><div class="horizontal-grid"><div class="horizontal-lead">${e("heading", slide.heading, "", "h3")}${e("body", slide.body, "body")}</div><div class="horizontal-notes">${slide.notes.map((n,i)=>`<div class="note">${e(`notes.${i}.0`,n[0],"label")}${e(`notes.${i}.1`,n[1],"body")}</div>`).join("")}</div></div>`; break;
    case "ratio": content = `<div class="section-tag">■ ASYMMETRIC SPLITS</div><div class="slide-header">${e("eyebrow", slide.eyebrow, "eyebrow")}${e("title", slide.title, "title", "h1")}</div><div class="ratio-grid"><div class="ratio-main">${e("heading",slide.heading,"", "h3")}${e("body",slide.body,"body")}<div class="dash-list">${slide.bullets.map((item,i)=>e(`bullets.${i}`,item,"body")).join("")}</div></div><div class="ratio-aside">${e("statLabel",slide.statLabel,"label")}${e("stat",slide.stat,"ratio-stat")}${e("asideBody",slide.asideBody,"body")}</div></div>`; break;
    case "trio": content = `<div class="slide-header">${e("eyebrow", slide.eyebrow, "eyebrow")}${e("title", slide.title, "title", "h1")}</div><div class="trio-grid">${slide.columns.map((c,i)=>`<div class="trio-cell">${e(`columns.${i}.0`,c[0],"", "h3")}${e(`columns.${i}.1`,c[1],"body")}</div>`).join("")}</div>`; break;
    case "hero": content = `<div class="slide-header">${e("eyebrow", slide.eyebrow, "eyebrow")}${e("title", slide.title, "title", "h1")}</div><div class="hero-grid"><div class="media" ${mediaStyle(slide.media)}></div><div class="hero-cards">${slide.cards.map((c,i)=>`<div class="hero-card">${e(`cards.${i}.0`,c[0],"", "h3")}${e(`cards.${i}.1`,c[1],"body")}</div>`).join("")}</div></div>`; break;
    case "stats": content = `<div class="slide-header">${e("eyebrow", slide.eyebrow, "eyebrow")}${e("title", slide.title, "title", "h1")}</div><div class="stats-intro">${e("body", slide.body, "body")}<div></div></div><div class="stats-grid">${slide.stats.map((s,i) => `<div class="stat">${e(`stats.${i}.0`, s[0], "", "strong")}${e(`stats.${i}.1`, s[1], "label")}</div>`).join("")}</div>`; break;
    case "quote": content = `<div>${e("eyebrow", slide.eyebrow, "eyebrow")}<div class="quote-mark">“</div></div>${e("title", slide.title, "", "blockquote")}<div class="attribution">${e("attribution", slide.attribution, "label")}${e("meta", slide.meta, "label")}</div>`; break;
    case "sectionMedia": content = `<div class="section-media-copy">${e("eyebrow",slide.eyebrow,"eyebrow")}${e("title",slide.title,"title","h1")}${e("body",slide.body,"body")}</div><div class="media" ${mediaStyle(slide.media)}></div>`; break;
    case "quoteMedia": content = `<div class="slide-header">${e("eyebrow",slide.eyebrow,"eyebrow")}${e("title",slide.title,"title","h1")}</div><div class="quote-media-grid"><div class="quote-copy">${e("quote",slide.quote,"", "blockquote")}${e("attribution",slide.attribution,"label")}</div><div class="media" ${mediaStyle(slide.media)}></div></div>`; break;
    case "splitStats": content = `<div class="slide-header">${e("eyebrow",slide.eyebrow,"eyebrow")}${e("title",slide.title,"title","h1")}</div><div class="proof-grid"><div class="proof-copy">${e("heading",slide.heading,"", "h3")}${e("body",slide.body,"body")}</div><div class="media" ${mediaStyle(slide.media)}></div><div class="proof-stats">${slide.stats.map((s,i)=>`<div>${e(`stats.${i}.0`,s[0],"", "strong")}${e(`stats.${i}.1`,s[1],"label")}</div>`).join("")}</div></div>`; break;
    case "textLead": content = `<div class="slide-header">${e("eyebrow",slide.eyebrow,"eyebrow")}${e("title",slide.title,"title","h1")}</div><div class="textlead-copy">${e("heading",slide.heading,"", "h3")}${e("body",slide.body,"body")}</div><div class="textlead-media">${slide.images.map((url,i)=>`<div class="media" ${mediaStyle(url)}><span>${i+1}</span></div>`).join("")}</div>`; break;
    case "timeline": content = `<div class="slide-header">${e("eyebrow", slide.eyebrow, "eyebrow")}${e("title", slide.title, "title", "h1")}</div><div class="timeline-grid"><div class="timeline-cell intro">${e("body", slide.body, "body")}</div>${slide.steps.map((s,i) => `<div class="timeline-cell"><div class="step">${e(`steps.${i}.0`, s[0], "")}</div><div>${e(`steps.${i}.1`, s[1], "", "h3")}${e(`steps.${i}.2`, s[2], "body")}</div></div>`).join("")}</div>`; break;
    case "gallery": content = `<div class="slide-header">${e("eyebrow", slide.eyebrow, "eyebrow")}${e("title", slide.title, "title", "h1")}</div><div class="gallery-grid">${slide.images.map((url, i) => `<div class="media gallery-image-${i + 1}" ${mediaStyle(url)}><span>${i + 1}</span></div>`).join("")}</div>`; break;
    case "fullBleed": content = `<div class="media full-media" ${mediaStyle(slide.media)}></div><div class="caption-band">${e("eyebrow",slide.eyebrow,"eyebrow")}${e("title",slide.title,"title","h1")}</div>`; break;
    case "mosaic": content = `<div class="mosaic-grid">${slide.images.map((url,i)=>`<div class="media" ${mediaStyle(url)}><span>${i+1}</span></div>`).join("")}</div><div class="mosaic-caption">${e("eyebrow",slide.eyebrow,"eyebrow")}${e("title",slide.title,"title","h1")}</div>`; break;
    case "imageSingle": content = `<div class="media image-only" ${mediaStyle(slide.media)}></div><div class="image-caption">${e("eyebrow",slide.eyebrow,"eyebrow")}${e("title",slide.title,"label")}</div>`; break;
    case "imageDuo": content = `<div class="image-grid image-grid-2">${slide.images.map((url,i)=>`<div class="media" ${mediaStyle(url)}><span>${i+1}</span></div>`).join("")}</div><div class="image-caption">${e("eyebrow",slide.eyebrow,"eyebrow")}${e("title",slide.title,"label")}</div>`; break;
    case "imageTrio": content = `<div class="image-grid image-grid-3">${slide.images.map((url,i)=>`<div class="media" ${mediaStyle(url)}><span>${i+1}</span></div>`).join("")}</div><div class="image-caption">${e("eyebrow",slide.eyebrow,"eyebrow")}${e("title",slide.title,"label")}</div>`; break;
    case "master": content = `<div class="slide-header">${e("eyebrow",slide.eyebrow,"eyebrow")}${e("title",slide.title,"title","h1")}</div><div class="master-grid"><div class="master-copy">${e("heading",slide.heading,"", "h3")}${e("body",slide.body,"body")}</div><div class="master-accent">${e("stats.0.0",slide.stats[0][0],"", "strong")}${e("stats.0.1",slide.stats[0][1],"label")}</div><div class="master-bottom">${slide.stats.slice(1).map((s,i)=>`<div>${e(`stats.${i+1}.0`,s[0],"", "strong")}${e(`stats.${i+1}.1`,s[1],"label")}</div>`).join("")}</div></div>`; break;
    case "closing": content = `${e("eyebrow", slide.eyebrow, "eyebrow")}${e("title", slide.title, "title", "h1")}<div>${e("subtitle", slide.subtitle, "subtitle")}</div><div class="closing-meta">${e("meta", slide.meta, "label")}${e("secondary", slide.secondary, "label")}<span class="label">END</span></div>`; break;
  }
  const page = state.settings.pageNumbers ? `<span class="page-number">${String(index + 1).padStart(2, "0")} / ${String(state.slides.length).padStart(2, "0")}</span>` : "";
  return `<article class="slide layout-${slide.type} ${state.settings.grid ? "grid-on" : ""}" data-layout="${slide.type}">${content}${page}</article>`;
}

function applyTheme() {
  const themes = {
    ink: ["#111210", "#f5f4ef", "#a5a59e", "#20211e", "#363732"],
    paper: ["#f0eee8", "#171816", "#65665f", "#dedcd5", "#c5c2b9"],
    cobalt: ["#1739d1", "#f7f4ea", "#c3ccff", "#2648df", "#5770e8"],
  };
  const [bg, text, muted, panel, line] = themes[state.settings.theme];
  const root = document.documentElement.style;
  root.setProperty("--slide-bg", bg); root.setProperty("--slide-text", text); root.setProperty("--slide-muted", muted); root.setProperty("--slide-panel", panel); root.setProperty("--slide-line", line);
  root.setProperty("--accent", state.settings.accent);
  root.setProperty("--type-scale", state.settings.scale);
  const frames = { sm:["1.35cqw","1.88cqw"], md:["2.1cqw","2.7cqw"], lg:["4.2cqw","3.66cqw"] };
  const [frameX, frameY] = frames[state.settings.padding];
  root.setProperty("--frame-x", frameX);
  root.setProperty("--frame-y", frameY);
}

function render() {
  applyTheme();
  const slide = state.slides[state.current];
  els.canvas.innerHTML = renderSlide(slide, state.current, true);
  els.thumbnails.innerHTML = state.slides.map((s, i) => `<div class="thumbnail-row ${i === state.current ? "active" : ""}" data-index="${i}"><span class="thumbnail-number">${i + 1}</span><div class="thumbnail-frame"><div class="thumbnail-slide">${renderSlide(s, i, false)}</div></div></div>`).join("");
  requestAnimationFrame(() => document.querySelectorAll(".thumbnail-frame").forEach(frame => { const inner = frame.firstElementChild; inner.style.transform = `scale(${frame.clientWidth / 960})`; }));
  els.count.textContent = `${state.current + 1} / ${state.slides.length}`;
  els.layout.textContent = layoutCatalog.find(x => x.id === slide.type)?.name || slide.type;
  els.title.value = state.title;
  $("#topicInput").value = state.topic || "";
  els.eyebrow.value = slide.eyebrow || "";
  renderMediaFields(slide);
  updateTextSizeControls();
  document.querySelectorAll("#paddingControl button").forEach(b => b.classList.toggle("active", b.dataset.value === state.settings.padding));
  document.querySelectorAll("#scaleControl button").forEach(b => b.classList.toggle("active", Number(b.dataset.value) === Number(state.settings.scale)));
  document.querySelectorAll("#themeControl button").forEach(b => b.classList.toggle("active", b.dataset.value === state.settings.theme));
  $("#accentControl").value = state.settings.accent; $("#accentValue").textContent = state.settings.accent;
  $("#pageNumbers").checked = state.settings.pageNumbers; $("#gridOverlay").checked = state.settings.grid;
  els.undo.disabled = history.length === 0; els.redo.disabled = future.length === 0;
  queueSave();
}

function snapshot() { history.push(JSON.stringify(state)); if (history.length > 60) history.shift(); future = []; }
function mutate(fn) { snapshot(); fn(); render(); }
function setDeep(obj, path, value) { const keys = path.split("."); let ref = obj; keys.slice(0,-1).forEach(k => ref = ref[k]); ref[keys.at(-1)] = value; }
function queueSave() { clearTimeout(saveTimer); saveTimer = setTimeout(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(state)), 150); }
function loadState() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { return null; } }
function toast(message) { els.toast.textContent = message; els.toast.classList.add("show"); setTimeout(() => els.toast.classList.remove("show"), 1800); }
function normalizeState(data) {
  if (!data) return null;
  data.slides?.forEach(slide => {
    slide.textStyles ||= {};
    if (slide.type === "cover" && ["YOUR NAME", "YOUR NAME · STUDIO", "A REUSABLE DECK SYSTEM"].includes(slide.meta)) slide.meta = "JOLIN LI";
    if (slide.type === "gallery") {
      const prior = Array.isArray(slide.images) ? slide.images : [slide.media || ""];
      slide.images = [...prior.slice(0, 3), "", "", ""].slice(0, 3);
      if (slide.title === "Let the work occupy the room") slide.title = "One statement, two receipts";
      if (slide.eyebrow === "VISUAL PROOF") slide.eyebrow = "MEDIATRIO";
    }
    if (slide.type === "ratio") {
      slide.bullets ||= structuredClone(slideDefaults.ratio.bullets);
      slide.asideBody ||= slideDefaults.ratio.asideBody;
    }
    if (slide.type === "master") {
      slide.stats ||= [];
      while (slide.stats.length < 4) slide.stats.push(structuredClone(slideDefaults.master.stats[slide.stats.length]));
    }
    const counts = { textLead:3, mosaic:4, imageDuo:2, imageTrio:3 };
    if (counts[slide.type]) {
      const prior = Array.isArray(slide.images) ? slide.images : [];
      slide.images = [...prior, ...Array(counts[slide.type]).fill("")].slice(0, counts[slide.type]);
    }
  });
  data.topic ||= "";
  return data;
}
function mediaConfig(slide) {
  const arrayCounts = { gallery:3, textLead:3, mosaic:4, imageDuo:2, imageTrio:3 };
  const singleTypes = new Set(["split", "hero", "sectionMedia", "quoteMedia", "splitStats", "fullBleed", "imageSingle"]);
  if (arrayCounts[slide.type]) return { kind:"images", count:arrayCounts[slide.type], values:slide.images || Array(arrayCounts[slide.type]).fill("") };
  if (singleTypes.has(slide.type)) return { kind:"media", count:1, values:[slide.media || ""] };
  return null;
}
function renderMediaFields(slide) {
  const config = mediaConfig(slide);
  $("#mediaHint").textContent = slide.type === "gallery" ? "3 images · 7/5 grid" : config ? `${config.count} image${config.count > 1 ? "s" : ""}` : "optional";
  if (!config) {
    els.mediaFields.innerHTML = `<span class="field-note">This layout has no image area.</span>`;
    $("#mediaApply").hidden = true;
    return;
  }
  $("#mediaApply").hidden = false;
  els.mediaFields.innerHTML = config.values.map((url, i) => `<label class="media-field"><span>${config.count > 1 ? `Image ${i + 1}` : "Image"}</span><input class="text-input" data-media-index="${i}" type="url" value="${esc(url)}" placeholder="https://…" /></label>`).join("");
}
function updateTextSizeControls(sizeOverride) {
  const active = selectedTextField && selectedTextSlideId === state.slides[state.current].id;
  const input = $("#fontSizeInput");
  [input, $("#fontDecrease"), $("#fontIncrease"), $("#fontReset")].forEach(el => el.disabled = !active);
  $("#selectedTextLabel").textContent = active ? selectedTextField.split(".").at(-1) : "Click text on the slide";
  if (!active) { input.value = ""; return; }
  const styled = state.slides[state.current].textStyles?.[selectedTextField]?.fontSize;
  const target = els.canvas.querySelector(`[data-field="${CSS.escape(selectedTextField)}"]`);
  input.value = Math.round(sizeOverride || styled || (target ? parseFloat(getComputedStyle(target).fontSize) : 16));
}
function applySelectedFontSize(size) {
  if (!selectedTextField || selectedTextSlideId !== state.slides[state.current].id) return toast("Select text on the slide first");
  const value = Math.max(8, Math.min(120, Number(size) || 16));
  mutate(() => {
    const slide = state.slides[state.current];
    slide.textStyles ||= {};
    slide.textStyles[selectedTextField] = { fontSize: value };
  });
}

els.canvas.addEventListener("focusin", event => {
  const target = event.target.closest("[data-field]");
  if (target) {
    editSnapshot = JSON.stringify(state);
    selectedTextField = target.dataset.field;
    selectedTextSlideId = state.slides[state.current].id;
    updateTextSizeControls(parseFloat(getComputedStyle(target).fontSize));
  }
});
els.canvas.addEventListener("input", event => {
  const target = event.target.closest("[data-field]"); if (!target) return;
  setDeep(state.slides[state.current], target.dataset.field, target.innerText.trim());
  queueSave();
});
els.canvas.addEventListener("focusout", event => {
  const target = event.target.closest("[data-field]"); if (!target) return;
  if (editSnapshot && editSnapshot !== JSON.stringify(state)) {
    history.push(editSnapshot);
    if (history.length > 60) history.shift();
    future = [];
  }
  editSnapshot = null;
  render();
});
els.canvas.addEventListener("keydown", event => { if (event.target.matches("[contenteditable]" ) && event.key === "Enter" && !event.shiftKey) { event.preventDefault(); event.target.blur(); } });
els.thumbnails.addEventListener("click", e => { const row = e.target.closest(".thumbnail-row"); if (row) { state.current = Number(row.dataset.index); selectedTextField = null; selectedTextSlideId = null; render(); } });

function bindSegment(id, key, transform = x => x) { $(id).addEventListener("click", e => { const b = e.target.closest("button[data-value]"); if (b && transform(b.dataset.value) !== state.settings[key]) mutate(() => state.settings[key] = transform(b.dataset.value)); }); }
bindSegment("#paddingControl", "padding"); bindSegment("#scaleControl", "scale", Number); bindSegment("#themeControl", "theme");
$("#accentControl").addEventListener("change", e => mutate(() => state.settings.accent = e.target.value));
$("#pageNumbers").addEventListener("change", e => mutate(() => state.settings.pageNumbers = e.target.checked));
$("#gridOverlay").addEventListener("change", e => mutate(() => state.settings.grid = e.target.checked));
els.title.addEventListener("change", e => mutate(() => { state.title = e.target.value; if (state.slides[0]?.type === "cover") state.slides[0].title = e.target.value; }));
els.eyebrow.addEventListener("change", e => mutate(() => state.slides[state.current].eyebrow = e.target.value));
$("#mediaApply").addEventListener("click", () => mutate(() => {
  const slide = state.slides[state.current];
  const values = [...els.mediaFields.querySelectorAll("input")].map(input => input.value.trim());
  const config = mediaConfig(slide);
  if (config?.kind === "images") slide.images = values;
  if (config?.kind === "media") slide.media = values[0] || "";
}));
function randomSeed() {
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  return values[0].toString(36);
}
$("#randomImagesBtn").addEventListener("click", () => mutate(() => {
  let filled = 0;
  state.slides.forEach((slide, slideIndex) => {
    const config = mediaConfig(slide);
    if (config?.kind === "media") {
      slide.media = `https://picsum.photos/seed/${randomSeed()}-${slideIndex}/1600/1000`;
      filled++;
    }
    if (config?.kind === "images") {
      slide.images = Array.from({length:config.count}, (_, imageIndex) => `https://picsum.photos/seed/${randomSeed()}-${slideIndex}-${imageIndex}/1600/1000`);
      filled += config.count;
    }
  });
  setTimeout(() => toast(`Filled ${filled} image slots · click again to reshuffle`), 0);
}));

const topicProfiles = {
  design: { outcome:"clarity people can feel", evidence:"prototypes, usability signals, and visible decisions", phases:["Observe","Shape","Refine"], lens:"people, purpose, and craft", artifact:"prototype" },
  ai: { outcome:"useful intelligence people can trust", evidence:"evaluations, real workflows, and human feedback", phases:["Frame","Evaluate","Deploy"], lens:"capability, reliability, and human judgment", artifact:"working model" },
  business: { outcome:"a decision the organization can act on", evidence:"customer signals, operating data, and clear tradeoffs", phases:["Diagnose","Choose","Execute"], lens:"value, feasibility, and focus", artifact:"operating plan" },
  education: { outcome:"learning that transfers beyond the room", evidence:"learner work, reflection, and observable progress", phases:["Engage","Practice","Apply"], lens:"learners, context, and mastery", artifact:"learning experience" },
  climate: { outcome:"measurable progress within real constraints", evidence:"emissions data, community impact, and implementation evidence", phases:["Measure","Reduce","Adapt"], lens:"impact, equity, and durability", artifact:"climate action" },
  healthcare: { outcome:"safer care and better human outcomes", evidence:"clinical evidence, patient experience, and operational signals", phases:["Understand","Intervene","Learn"], lens:"patients, evidence, and access", artifact:"care pathway" },
  technology: { outcome:"technology that earns its place", evidence:"working software, adoption signals, and system behavior", phases:["Discover","Build","Scale"], lens:"utility, reliability, and reach", artifact:"product" },
};
function titleCase(value) { return value.trim().replace(/\b\w/g, char => char.toUpperCase()); }
function profileFor(topic) {
  const key = Object.keys(topicProfiles).find(name => topic.toLowerCase().includes(name));
  return key ? topicProfiles[key] : { outcome:`a clearer way to understand and act on ${topic}`, evidence:`examples, observable signals, and concrete decisions`, phases:["Understand","Shape","Apply"], lens:"purpose, evidence, and action", artifact:`working approach to ${topic}` };
}
function topicCopy(type, rawTopic) {
  const topic = rawTopic.trim().toLowerCase();
  const T = titleCase(topic);
  const p = profileFor(topic);
  const copies = {
    cover: { eyebrow:`${T.toUpperCase()} · FIELD GUIDE`, title:`${T}, made clear`, subtitle:`A visual story about turning ${topic} into ${p.outcome}.`, meta:"JOLIN LI" },
    section: { eyebrow:`${T.toUpperCase()} · CHAPTER 01`, number:"01", title:`Why ${topic} matters now`, body:`The opportunity is not simply to discuss ${topic}. It is to make the choices, evidence, and consequences easier to see.` },
    statement: { eyebrow:`${T.toUpperCase()} · PRINCIPLE`, title:`The strongest ${topic} work makes the next decision obvious.`, subtitle:`Focus on ${p.lens}. Everything else should support that central judgment.` },
    split: { eyebrow:`${T.toUpperCase()} · CLAIM + EVIDENCE`, title:`One claim about ${topic}, one proof`, heading:`Make ${topic} tangible`, body:`State what should change, then earn belief with ${p.evidence}.` },
    horizontal: { eyebrow:`${T.toUpperCase()} · DECISIONS`, title:`The ${topic} thesis above, the decisions below`, heading:`The central idea`, body:`Treat ${topic} as a system of choices—not a collection of isolated activities.`, notes:[["Desired outcome",p.outcome],["Real constraint",`Keep ${topic} grounded in evidence and real-world limits.`]] },
    ratio: { eyebrow:`${T.toUpperCase()} · RATIO 2/1`, title:`Let the ${topic} argument lead`, heading:`The ${topic} narrative · 8/12`, body:`Explain the context, the important tension, and the consequence before asking the room to act.`, bullets:[`Use ${p.evidence} to support the central claim.`,`Keep the conclusion connected to ${p.outcome}.`], stat:"01", statLabel:`${T} signal · 4/12`, asideBody:`The one ${topic} signal the room should remember.` },
    trio: { eyebrow:`${T.toUpperCase()} · THREE LENSES`, title:`Three lenses on ${topic}`, columns:[["Purpose · 6/12",`Define what better ${topic} should make possible.`],["Evidence · 3/12",`Look for ${p.evidence}.`],["Action · 3/12",`Name the decision that moves ${topic} forward.`]] },
    hero: { eyebrow:`${T.toUpperCase()} · HERO`, title:`See ${topic} as one system`, cards:[["Human outcome",`Lead with ${p.outcome}.`],["Critical tradeoff",`Show the tension that makes the ${topic} decision real.`],["Decisive proof",`Keep only the evidence that changes the conclusion.`]] },
    gallery: { eyebrow:`${T.toUpperCase()} · VISUAL PROOF`, title:`${T} in practice, from three angles` },
    stats: { eyebrow:`${T.toUpperCase()} · SIGNALS`, title:`A few signals reveal whether ${topic} is working`, body:`Use measures that connect activity to ${p.outcome}.`, stats:[["01","Core outcome"],["03","Key signals"],["12","Inputs"],["1","Shared goal"],["Now","Time horizon"],["→","Next decision"]] },
    quote: { eyebrow:`${T.toUpperCase()} · WORKING PRINCIPLE`, title:`Good ${topic} does not add noise. It makes the essential easier to see.`, attribution:`A principle for ${topic}`, meta:T.toUpperCase() },
    sectionMedia: { eyebrow:`${T.toUpperCase()} · CHAPTER 02`, number:"02", title:`What better ${topic} looks like`, body:`A concrete picture of ${p.outcome}, supported by ${p.evidence}.` },
    quoteMedia: { eyebrow:`${T.toUpperCase()} · POINT OF VIEW`, title:`A point of view on ${topic}`, quote:`If ${topic} cannot improve a real decision or experience, it is still only an idea.`, attribution:`A ${topic} working principle` },
    splitStats: { eyebrow:`${T.toUpperCase()} · PROOF`, title:`The ${topic} argument, evidence, and proof`, heading:`Make the ${topic} case`, body:`Connect the claim to ${p.evidence}. The proof strip keeps the conclusion honest.`, stats:[["3","Signals"],["1","Outcome"],["12","Inputs"],["Next","Decision"]] },
    textLead: { eyebrow:`${T.toUpperCase()} · EXPLAIN + SHOW`, title:`Explain ${topic}, then show the evidence`, heading:`Context before ${p.artifact}`, body:`Start with the decision, constraint, and tradeoff. Then let three examples show how ${topic} behaves in practice.` },
    timeline: { eyebrow:`${T.toUpperCase()} · PATH`, title:`Move ${topic} forward in three deliberate beats`, body:`Each phase creates the evidence needed for the next.`, steps:[["01",p.phases[0],`Clarify the context and current floor for ${topic}.`],["02",p.phases[1],`Turn the central idea into a testable ${p.artifact}.`],["03",p.phases[2],`Use evidence to improve the next ${topic} decision.`]] },
    fullBleed: { eyebrow:`${T.toUpperCase()} · FULL BLEED`, title:`Let one image carry the emotional truth of ${topic}` },
    mosaic: { eyebrow:`${T.toUpperCase()} · MOSAIC`, title:`Four fragments of ${topic}, one larger pattern` },
    imageSingle: { eyebrow:`${T.toUpperCase()} · DEFINING IMAGE`, title:`${T} · one defining image` },
    imageDuo: { eyebrow:`${T.toUpperCase()} · TWO STATES`, title:`${T} · compare two states` },
    imageTrio: { eyebrow:`${T.toUpperCase()} · THREE WITNESSES`, title:`${T} · three parallel witnesses` },
    master: { eyebrow:`${T.toUpperCase()} · 12 × 8 CUSTOM GRID`, title:`When ${topic} needs a custom composition`, heading:`A custom ${topic} bento`, body:`Use the shared grid to combine the claim, ${p.evidence}, and the next decision without losing the deck's visual rhythm.`, stats:[["12×8","Master grid"],["4 cols","Evidence"],["4 cols","Action"],["4 cols","Outline"]] },
    closing: { eyebrow:`${T.toUpperCase()} · NEXT STEP`, title:`Make ${topic} useful.`, subtitle:`Choose one decision, build one ${p.artifact}, and learn from the evidence.`, meta:"NEXT: START SMALL", secondary:T.toUpperCase() },
  };
  return copies[type] || {};
}
function applyTopic() {
  const topic = $("#topicInput").value.trim();
  if (!topic) return toast("Enter a topic first");
  mutate(() => {
    state.topic = topic;
    state.title = `${titleCase(topic)} · visual field guide`;
    state.slides.forEach(slide => Object.assign(slide, topicCopy(slide.type, topic)));
  });
  toast(`Rewrote ${state.slides.length} slides around “${topic}”`);
}
$("#applyTopicBtn").addEventListener("click", applyTopic);
$("#topicInput").addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); applyTopic(); } });
$("#fontSizeInput").addEventListener("focusin", () => { fontEditSnapshot = JSON.stringify(state); });
$("#fontSizeInput").addEventListener("input", e => {
  if (!selectedTextField || selectedTextSlideId !== state.slides[state.current].id) return;
  const value = Math.max(8, Math.min(120, Number(e.target.value) || 8));
  const slide = state.slides[state.current];
  slide.textStyles ||= {};
  slide.textStyles[selectedTextField] = { fontSize: value };
  const target = els.canvas.querySelector(`[data-field="${CSS.escape(selectedTextField)}"]`);
  if (target) target.style.fontSize = `${value}px`;
  queueSave();
});
$("#fontSizeInput").addEventListener("focusout", () => {
  if (fontEditSnapshot && fontEditSnapshot !== JSON.stringify(state)) {
    history.push(fontEditSnapshot);
    if (history.length > 60) history.shift();
    future = [];
  }
  fontEditSnapshot = null;
  render();
});
$("#fontDecrease").addEventListener("click", () => applySelectedFontSize(Number($("#fontSizeInput").value) - 2));
$("#fontIncrease").addEventListener("click", () => applySelectedFontSize(Number($("#fontSizeInput").value) + 2));
$("#fontReset").addEventListener("click", () => {
  if (!selectedTextField || selectedTextSlideId !== state.slides[state.current].id) return;
  mutate(() => delete state.slides[state.current].textStyles?.[selectedTextField]);
});

function addSlide(type) { mutate(() => { state.slides.splice(state.current + 1, 0, { id: crypto.randomUUID(), type, ...structuredClone(slideDefaults[type]) }); state.current++; }); els.dialog.close(); toast(`${layoutCatalog.find(x => x.id === type).name} slide added`); }
els.library.innerHTML = layoutCatalog.map((l, i) => `<button class="layout-card" data-layout="${l.id}"><span class="layout-icon icon-${l.id}"><i></i><i></i><i></i></span><strong>${l.name}</strong><span>${l.job}</span></button>`).join("");
els.library.addEventListener("click", e => { const card = e.target.closest("[data-layout]"); if (card) addSlide(card.dataset.layout); });
$("#addSlideBtn").addEventListener("click", () => els.dialog.showModal()); $("#closeDialog").addEventListener("click", () => els.dialog.close());
$("#duplicateBtn").addEventListener("click", () => mutate(() => { const copy = structuredClone(state.slides[state.current]); copy.id = crypto.randomUUID(); state.slides.splice(state.current + 1, 0, copy); state.current++; }));
$("#deleteBtn").addEventListener("click", () => { if (state.slides.length === 1) return toast("A deck needs at least one slide"); mutate(() => { state.slides.splice(state.current, 1); state.current = Math.min(state.current, state.slides.length - 1); }); });

function undo() { if (!history.length) return; future.push(JSON.stringify(state)); state = JSON.parse(history.pop()); render(); }
function redo() { if (!future.length) return; history.push(JSON.stringify(state)); state = JSON.parse(future.pop()); render(); }
els.undo.addEventListener("click", undo); els.redo.addEventListener("click", redo);

$("#exportBtn").addEventListener("click", () => { const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${state.title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"") || "deck"}.json`; a.click(); URL.revokeObjectURL(a.href); toast("Deck data exported"); });
function preloadImage(url) {
  return new Promise(resolve => {
    if (!url) return resolve();
    const image = new Image();
    image.onload = image.onerror = resolve;
    image.src = url;
  });
}
$("#pdfBtn").addEventListener("click", async () => {
  $("#printDeck").innerHTML = state.slides.map((slide, i) => `<section class="print-page">${renderSlide(slide, i, false)}</section>`).join("");
  const imageUrls = state.slides.flatMap(slide => mediaConfig(slide)?.values || []).filter(Boolean);
  toast("Preparing every slide for PDF…");
  await Promise.race([Promise.all(imageUrls.map(preloadImage)), new Promise(resolve => setTimeout(resolve, 2500))]);
  document.body.classList.add("printing");
  requestAnimationFrame(() => setTimeout(() => {
    window.print();
    setTimeout(cleanupPrintDeck, 1500);
  }, 80));
});
function cleanupPrintDeck() { document.body.classList.remove("printing"); $("#printDeck").innerHTML = ""; }
window.addEventListener("afterprint", cleanupPrintDeck);
$("#importBtn").addEventListener("click", () => $("#fileInput").click());
$("#fileInput").addEventListener("change", async e => { try { const data = JSON.parse(await e.target.files[0].text()); if (!Array.isArray(data.slides) || !data.settings) throw Error(); snapshot(); state = normalizeState(data); state.current = 0; render(); toast("Deck imported"); } catch { toast("That file is not a Slide Foundry deck"); } e.target.value = ""; });
$("#resetBtn").addEventListener("click", () => { if (confirm("Reset this deck to the original demo?")) { snapshot(); state = { title: "A grammar for decks", topic:"", current: 0, settings: { padding: "md", scale: 1, theme: "ink", accent: "#ef4d9b", pageNumbers: true, grid: false }, slides: demoTypes.map(type => ({ id: crypto.randomUUID(), type, ...structuredClone(slideDefaults[type]) })) }; render(); } });

async function present() { document.body.classList.add("presenting"); try { await document.documentElement.requestFullscreen(); } catch {} }
$("#presentBtn").addEventListener("click", present);
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) document.body.classList.remove("presenting"); });
document.addEventListener("keydown", e => {
  const editing = e.target.matches("input, [contenteditable]");
  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") { e.preventDefault(); present(); }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") { e.preventDefault(); e.shiftKey ? redo() : undo(); }
  if (!editing && (e.key === "ArrowRight" || e.key === "PageDown")) { state.current = Math.min(state.slides.length - 1, state.current + 1); render(); }
  if (!editing && (e.key === "ArrowLeft" || e.key === "PageUp")) { state.current = Math.max(0, state.current - 1); render(); }
  if (!editing && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "d") { e.preventDefault(); $("#duplicateBtn").click(); }
  if (e.key === "Escape" && document.body.classList.contains("presenting")) { document.body.classList.remove("presenting"); }
});

window.addEventListener("resize", () => render());
render();
