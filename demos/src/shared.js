export function htmlElement(tag, attributes = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  for (const child of children) node.append(child);
  return node;
}

export function svgElement(tag, attributes = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attributes)) {
    node.setAttribute(key, value);
  }
  return node;
}

export const widgetStyles = `
  .calc-widget {
    --cw-blue: #1557a0;
    --cw-blue-soft: #eaf2fb;
    --cw-red: #b6414a;
    --cw-green: #08756b;
    --cw-ink: #172033;
    --cw-muted: #566070;
    --cw-border: #cbd5e1;
    color: var(--pst-color-text-base, var(--cw-ink));
    background: var(--pst-color-background, #fff);
    border: 1px solid var(--pst-color-border, var(--cw-border));
    border-radius: 12px;
    padding: 1rem;
    min-width: 0;
    container-type: inline-size;
    font-family: var(--pst-font-family-base, system-ui, sans-serif);
  }
  .cw-toolbar { display: flex; justify-content: flex-end; margin-bottom: .35rem; }
  .cw-expand {
    min-height: 2.2rem;
    border: 1px solid #8c9aac;
    border-radius: 6px;
    padding: .35rem .65rem;
    color: inherit;
    background: var(--pst-color-background, #fff);
    font: inherit;
    font-weight: 650;
    cursor: pointer;
  }
  .cw-expand:hover { border-color: var(--cw-blue); }
  .cw-expand:focus-visible { outline: 3px solid #f0a202; outline-offset: 2px; }
  .calc-widget:fullscreen,
  .calc-widget.cw-expanded {
    box-sizing: border-box;
    width: auto;
    height: auto;
    margin: 0;
    max-width: none;
    overflow: auto;
    border-radius: 0;
    padding: 1.5rem;
    background: var(--pst-color-background, #fff);
  }
  .calc-widget.cw-expanded {
    position: fixed;
    inset: 1rem;
    z-index: 1000;
  }
  .cw-layout {
    display: grid;
    grid-template-columns: minmax(300px, 1.4fr) minmax(220px, .8fr);
    gap: 1.1rem;
    align-items: center;
  }
  .cw-layout > * { min-width: 0; }
  .cw-panel { display: grid; gap: .8rem; align-content: start; }
  .cw-panel h3 { margin: 0; font-size: 1.05rem; }
  .cw-panel label { display: grid; gap: .3rem; font-weight: 650; }
  .cw-panel select, .cw-panel button {
    min-height: 2.4rem;
    border: 1px solid #8c9aac;
    border-radius: 6px;
    padding: .4rem .55rem;
    color: inherit;
    background: var(--pst-color-background, #fff);
    font: inherit;
    max-width: 100%;
  }
  .cw-panel button { cursor: pointer; font-weight: 650; }
  .cw-panel button:hover, .cw-panel select:hover { border-color: var(--cw-blue); }
  .cw-panel input[type="range"] { width: 100%; accent-color: var(--cw-blue); }
  .cw-panel button:focus-visible, .cw-panel select:focus-visible,
  .cw-panel input:focus-visible {
    outline: 3px solid #f0a202;
    outline-offset: 2px;
  }
  .cw-plot { width: 100%; min-height: 320px; overflow: hidden; }
  .cw-axis { stroke: #8190a5; stroke-width: 1.25; }
  .cw-grid { stroke: #d8e0ea; stroke-width: .7; }
  .cw-base { fill: none; stroke: #8190a5; stroke-width: 2; stroke-dasharray: 6 5; }
  .cw-curve { fill: none; stroke: var(--cw-blue); stroke-width: 3; }
  .cw-accent { fill: none; stroke: var(--cw-red); stroke-width: 2.5; }
  .cw-secondary { fill: none; stroke: var(--cw-green); stroke-width: 2.5; }
  .cw-point { fill: var(--cw-red); stroke: white; stroke-width: 2.5; }
  .cw-label, .cw-tick { fill: currentColor; font-size: 12px; }
  .cw-tick { font-size: 10px; font-variant-numeric: tabular-nums; }
  .cw-readout {
    padding: .75rem;
    border-radius: 8px;
    background: var(--cw-blue-soft);
    line-height: 1.55;
    font-variant-numeric: tabular-nums;
  }
  .cw-help { margin: 0; color: var(--pst-color-text-muted, var(--cw-muted)); font-size: .9rem; }
  .cw-row { display: grid; grid-template-columns: 1fr auto; gap: .6rem; align-items: center; }
  @container (max-width: 650px) {
    .cw-layout { grid-template-columns: 1fr; }
    .cw-plot { min-height: 300px; }
  }
  @media (max-width: 700px) {
    .cw-layout { grid-template-columns: 1fr; }
    .cw-plot { min-height: 280px; }
  }
  @media (prefers-color-scheme: dark) {
    .calc-widget {
      --cw-blue-soft: #1d3148;
      --cw-ink: #e8edf5;
      --cw-muted: #b4c0d0;
      --cw-border: #3a4658;
      background: #151b26;
    }
    .cw-grid { stroke: #303c4e; }
    .cw-panel select, .cw-panel button { background: #202938; border-color: #617087; }
    .cw-expand { background: #202938; border-color: #617087; }
    .calc-widget:fullscreen, .calc-widget.cw-expanded { background: #151b26; }
  }
`;

export function makePlot(titleText, descriptionText) {
  const svg = svgElement("svg", {
    class: "cw-plot",
    viewBox: "0 0 480 340",
    role: "img",
  });
  const titleId = `cw-title-${Math.random().toString(36).slice(2)}`;
  const descriptionId = `cw-desc-${Math.random().toString(36).slice(2)}`;
  svg.setAttribute("aria-labelledby", `${titleId} ${descriptionId}`);
  const title = svgElement("title", { id: titleId });
  title.textContent = titleText;
  const description = svgElement("desc", { id: descriptionId });
  description.textContent = descriptionText;
  svg.append(title, description);
  return svg;
}

export function drawAxes(svg, bounds = { xMin: -5, xMax: 5, yMin: -5, yMax: 5 }) {
  const { xMin, xMax, yMin, yMax } = bounds;
  const sx = (x) => 40 + ((x - xMin) / (xMax - xMin)) * 400;
  const sy = (y) => 300 - ((y - yMin) / (yMax - yMin)) * 260;

  for (let value = Math.ceil(xMin); value <= Math.floor(xMax); value += 1) {
    svg.append(svgElement("line", {
      class: "cw-grid",
      x1: sx(value),
      y1: 40,
      x2: sx(value),
      y2: 300,
    }));
  }
  for (let value = Math.ceil(yMin); value <= Math.floor(yMax); value += 1) {
    svg.append(svgElement("line", {
      class: "cw-grid",
      x1: 40,
      y1: sy(value),
      x2: 440,
      y2: sy(value),
    }));
  }
  if (xMin <= 0 && xMax >= 0) {
    svg.append(svgElement("line", { class: "cw-axis", x1: sx(0), y1: 35, x2: sx(0), y2: 305 }));
  }
  if (yMin <= 0 && yMax >= 0) {
    svg.append(svgElement("line", { class: "cw-axis", x1: 35, y1: sy(0), x2: 445, y2: sy(0) }));
  }
  const xAxisY = yMin <= 0 && yMax >= 0 ? sy(0) : 300;
  const yAxisX = xMin <= 0 && xMax >= 0 ? sx(0) : 40;
  for (let value = Math.ceil(xMin); value <= Math.floor(xMax); value += 1) {
    if (value === 0) continue;
    const label = svgElement("text", {
      class: "cw-tick",
      x: sx(value),
      y: Math.min(324, xAxisY + 15),
      "text-anchor": "middle",
    });
    label.textContent = String(value);
    svg.append(label);
  }
  for (let value = Math.ceil(yMin); value <= Math.floor(yMax); value += 1) {
    if (value === 0) continue;
    const label = svgElement("text", {
      class: "cw-tick",
      x: Math.max(12, yAxisX - 7),
      y: sy(value) + 3,
      "text-anchor": "end",
    });
    label.textContent = String(value);
    svg.append(label);
  }
  const xLabel = svgElement("text", { class: "cw-label", x: 448, y: xAxisY - 7 });
  xLabel.textContent = "x";
  const yLabel = svgElement("text", { class: "cw-label", x: yAxisX + 8, y: 30 });
  yLabel.textContent = "y";
  svg.append(xLabel, yLabel);
  return { sx, sy };
}

export function pathForFunction(fn, sx, sy, xMin, xMax, step = 0.03) {
  const parts = [];
  let drawing = false;
  for (let x = xMin; x <= xMax + step / 2; x += step) {
    const y = fn(x);
    if (Number.isFinite(y) && y > -100 && y < 100) {
      parts.push(`${drawing ? "L" : "M"} ${sx(x).toFixed(2)} ${sy(y).toFixed(2)}`);
      drawing = true;
    } else {
      drawing = false;
    }
  }
  return parts.join(" ");
}

export function withCleanup(el, build) {
  const controller = new AbortController();
  const { signal } = controller;
  el.replaceChildren();
  build(signal);
  const shell = el.querySelector(".calc-widget");
  if (shell) {
    const toolbar = htmlElement("div", { class: "cw-toolbar" });
    const expand = htmlElement("button", {
      class: "cw-expand",
      type: "button",
      text: "Expand demo",
      "aria-pressed": "false",
    });
    toolbar.append(expand);
    shell.prepend(toolbar);
    const enterFallback = () => {
      shell.classList.add("cw-expanded");
      if (typeof shell.showPopover === "function") {
        shell.setAttribute("popover", "manual");
        try {
          shell.showPopover();
        } catch {
          // Fixed positioning remains available when the top layer is unavailable.
        }
      }
    };
    const exitFallback = () => {
      if (typeof shell.hidePopover === "function" && shell.matches(":popover-open")) {
        shell.hidePopover();
      }
      shell.removeAttribute("popover");
      shell.classList.remove("cw-expanded");
    };
    const updateButton = () => {
      const expanded = document.fullscreenElement === shell || shell.classList.contains("cw-expanded");
      expand.textContent = expanded ? "Exit expanded view" : "Expand demo";
      expand.setAttribute("aria-pressed", String(expanded));
    };
    expand.addEventListener("click", async () => {
      if (document.fullscreenElement === shell) {
        await document.exitFullscreen();
      } else if (shell.classList.contains("cw-expanded")) {
        exitFallback();
      } else if (shell.requestFullscreen) {
        try {
          await shell.requestFullscreen();
        } catch {
          enterFallback();
        }
      } else {
        enterFallback();
      }
      updateButton();
    }, { signal });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && shell.classList.contains("cw-expanded")) {
        exitFallback();
        updateButton();
      }
    }, { signal });
    signal.addEventListener("abort", exitFallback, { once: true });
    document.addEventListener("fullscreenchange", updateButton, { signal });
  }
  return () => controller.abort();
}
