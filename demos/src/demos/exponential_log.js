import {
  drawAxes,
  htmlElement,
  makePlot,
  pathForFunction,
  svgElement,
  widgetStyles,
  withCleanup,
} from "../shared.js";

const BASES = {
  "2": { value: 2, label: "2" },
  e: { value: Math.E, label: "e" },
  "3": { value: 3, label: "3" },
};

export function exponentialLogPoints(baseKey, x) {
  const base = (BASES[baseKey] ?? BASES["2"]).value;
  const input = Number(x);
  const output = base ** input;
  return {
    exponential: [input, output],
    logarithm: [output, input],
  };
}

function render({ model, el }) {
  return withCleanup(el, (signal) => {
    const style = htmlElement("style", { text: widgetStyles });
    const shell = htmlElement("section", {
      class: "calc-widget",
      "aria-label": "Exponential and logarithm graph explorer",
    });
    const layout = htmlElement("div", { class: "cw-layout" });
    const plot = makePlot(
      "Exponential and logarithm graphs",
      "An exponential graph and its logarithm graph are shown with matching points.",
    );
    const panel = htmlElement("div", { class: "cw-panel" });
    panel.append(htmlElement("h3", { text: "Compare an exponential with its logarithm" }));

    const baseLabel = htmlElement("label", { text: "Base" });
    const baseSelect = htmlElement("select");
    for (const [value, base] of Object.entries(BASES)) {
      baseSelect.append(htmlElement("option", {
        value,
        text: value === "e" ? "e (natural base)" : base.label,
      }));
    }
    baseSelect.value = BASES[model.get("base")] ? model.get("base") : "2";
    baseLabel.append(baseSelect);

    const xOutput = htmlElement("output");
    const xInput = htmlElement("input", {
      type: "range",
      min: "-2",
      max: "1.5",
      step: "0.1",
      value: String(model.get("x") ?? 1),
    });
    const xLabel = htmlElement("label");
    xLabel.append(
      htmlElement("span", { class: "cw-row" }, [
        htmlElement("span", { text: "Exponential input x" }),
        xOutput,
      ]),
      xInput,
    );

    const readout = htmlElement("div", { class: "cw-readout", "aria-live": "polite" });
    panel.append(
      baseLabel,
      xLabel,
      readout,
      htmlElement("p", {
        class: "cw-help",
        text: "Blue shows bˣ. Green shows log base b. Their highlighted points swap coordinates.",
      }),
    );

    const bounds = { xMin: -4, xMax: 6, yMin: -4, yMax: 6 };
    const { sx, sy } = drawAxes(plot, bounds);
    plot.append(svgElement("line", {
      class: "cw-base",
      x1: sx(bounds.xMin),
      y1: sy(bounds.xMin),
      x2: sx(bounds.xMax),
      y2: sy(bounds.xMax),
    }));

    const update = () => {
      const base = BASES[baseSelect.value] ?? BASES["2"];
      const x = Number(xInput.value);
      const points = exponentialLogPoints(baseSelect.value, x);
      xOutput.textContent = x.toFixed(1);
      plot.querySelectorAll("[data-dynamic]").forEach((node) => node.remove());
      plot.append(
        svgElement("path", {
          class: "cw-curve",
          d: pathForFunction((value) => base.value ** value, sx, sy, bounds.xMin, bounds.xMax),
          "data-dynamic": "true",
        }),
        svgElement("path", {
          class: "cw-secondary",
          d: pathForFunction(
            (value) => (value > 0 ? Math.log(value) / Math.log(base.value) : Number.NaN),
            sx,
            sy,
            bounds.xMin,
            bounds.xMax,
          ),
          "data-dynamic": "true",
        }),
      );
      for (const point of [points.exponential, points.logarithm]) {
        plot.append(svgElement("circle", {
          class: "cw-point",
          cx: sx(point[0]),
          cy: sy(point[1]),
          r: 6,
          "data-dynamic": "true",
        }));
      }
      readout.innerHTML =
        `<strong>Matching points:</strong> (${points.exponential[0].toFixed(1)}, ` +
        `${points.exponential[1].toFixed(2)}) and ` +
        `(${points.logarithm[0].toFixed(2)}, ${points.logarithm[1].toFixed(1)}).<br>` +
        `<strong>bˣ:</strong> any real input, positive output.<br>` +
        `<strong>log base b:</strong> positive input, any real output.`;
    };

    baseSelect.addEventListener("change", update, { signal });
    xInput.addEventListener("input", update, { signal });
    layout.append(plot, panel);
    shell.append(layout);
    el.append(style, shell);
    update();
  });
}

export default { render };
