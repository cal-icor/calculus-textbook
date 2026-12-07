import {
  drawAxes,
  htmlElement,
  makePlot,
  pathForFunction,
  svgElement,
  widgetStyles,
  withCleanup,
} from "../shared.js";

const FAMILIES = {
  quadratic: {
    label: "Quadratic: f(x) = x²",
    fn: (x) => x ** 2,
    domain: "all real x",
    range: "y ≥ 0",
    behavior: "Even symmetry; both ends rise.",
  },
  cubic: {
    label: "Cubic: f(x) = x³",
    fn: (x) => x ** 3,
    domain: "all real x",
    range: "all real y",
    behavior: "Odd symmetry; the ends move in opposite directions.",
  },
  exponential: {
    label: "Exponential: f(x) = 2ˣ",
    fn: (x) => 2 ** x,
    domain: "all real x",
    range: "y > 0",
    behavior: "Equal x-steps multiply the output by 2.",
  },
  sine: {
    label: "Trigonometric: f(x) = 2 sin(x)",
    fn: (x) => 2 * Math.sin(x),
    domain: "all real x",
    range: "−2 ≤ y ≤ 2",
    behavior: "The outputs repeat every 2π.",
  },
};

export function familyValue(family, x) {
  return (FAMILIES[family] ?? FAMILIES.quadratic).fn(Number(x));
}

function render({ model, el }) {
  return withCleanup(el, (signal) => {
    const style = htmlElement("style", { text: widgetStyles });
    const shell = htmlElement("section", {
      class: "calc-widget",
      "aria-label": "Function family visualizer",
    });
    const layout = htmlElement("div", { class: "cw-layout" });
    const plot = makePlot(
      "Graph of a selected function family",
      "The graph shows the shape, domain, range, and long-run behavior of a familiar function.",
    );
    const panel = htmlElement("div", { class: "cw-panel" });
    panel.append(htmlElement("h3", { text: "Compare familiar function shapes" }));
    const familyLabel = htmlElement("label", { text: "Function family" });
    const select = htmlElement("select");
    for (const [value, family] of Object.entries(FAMILIES)) {
      select.append(htmlElement("option", { value, text: family.label }));
    }
    select.value = FAMILIES[model.get("family")] ? model.get("family") : "exponential";
    familyLabel.append(select);
    const xOutput = htmlElement("output");
    const xInput = htmlElement("input", {
      type: "range",
      min: "-2",
      max: "2",
      step: "0.1",
      value: String(model.get("x") ?? 1),
    });
    const xLabel = htmlElement("label");
    xLabel.append(
      htmlElement("span", { class: "cw-row" }, [
        htmlElement("span", { text: "Inspect at x" }),
        xOutput,
      ]),
      xInput,
    );
    const readout = htmlElement("div", { class: "cw-readout", "aria-live": "polite" });
    panel.append(
      familyLabel,
      xLabel,
      readout,
      htmlElement("p", {
        class: "cw-help",
        text: "Switch families and compare symmetry, end behavior, and repeated patterns.",
      }),
    );
    const bounds = { xMin: -4, xMax: 4, yMin: -5, yMax: 9 };
    const { sx, sy } = drawAxes(plot, bounds);

    const update = () => {
      const family = FAMILIES[select.value];
      const x = Number(xInput.value);
      const y = family.fn(x);
      xOutput.textContent = x.toFixed(1);
      plot.querySelectorAll("[data-dynamic]").forEach((node) => node.remove());
      plot.append(
        svgElement("path", {
          class: "cw-curve",
          d: pathForFunction(family.fn, sx, sy, bounds.xMin, bounds.xMax, 0.02),
          "data-dynamic": "true",
        }),
        svgElement("circle", {
          class: "cw-point",
          cx: sx(x),
          cy: sy(y),
          r: 6,
          "data-dynamic": "true",
        }),
      );
      readout.innerHTML =
        `<strong>Point:</strong> (${x.toFixed(1)}, ${y.toFixed(3)})<br>` +
        `<strong>Domain:</strong> ${family.domain}<br>` +
        `<strong>Range:</strong> ${family.range}<br>${family.behavior}`;
    };

    select.addEventListener("change", update, { signal });
    xInput.addEventListener("input", update, { signal });
    layout.append(plot, panel);
    shell.append(layout);
    el.append(style, shell);
    update();
  });
}

export default { render };
