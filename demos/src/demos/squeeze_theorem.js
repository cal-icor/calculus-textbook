import {
  drawAxes,
  htmlElement,
  makePlot,
  pathForFunction,
  svgElement,
  widgetStyles,
  withCleanup,
} from "../shared.js";

export function squeezedValue(x) {
  const value = Number(x);
  return value === 0 ? 0 : value * Math.sin(1 / value);
}

function render({ model, el }) {
  return withCleanup(el, (signal) => {
    const style = htmlElement("style", {
      text: `${widgetStyles}
        .sq-bound { fill: none; stroke: var(--cw-green); stroke-width: 2.5; }
        .sq-region { fill: color-mix(in srgb, var(--cw-green) 12%, transparent); }
      `,
    });
    const shell = htmlElement("section", {
      class: "calc-widget",
      "aria-label": "Squeeze theorem visualizer",
    });
    const layout = htmlElement("div", { class: "cw-layout" });
    const plot = makePlot(
      "An oscillating function squeezed between two bounds",
      "The graph of x sine one over x stays between negative absolute x and absolute x.",
    );
    const panel = htmlElement("div", { class: "cw-panel" });
    panel.append(htmlElement("h3", { text: "Zoom toward x = 0" }));
    const output = htmlElement("output");
    const windowInput = htmlElement("input", {
      type: "range",
      min: "0.25",
      max: "3",
      step: "0.05",
      value: String(model.get("window") ?? 2),
    });
    const windowLabel = htmlElement("label");
    windowLabel.append(
      htmlElement("span", { class: "cw-row" }, [
        htmlElement("span", { text: "Horizontal window" }),
        output,
      ]),
      windowInput,
    );
    const readout = htmlElement("div", { class: "cw-readout", "aria-live": "polite" });
    panel.append(
      windowLabel,
      readout,
      htmlElement("p", {
        class: "cw-help",
        text: "Green shows ±|x|. Blue shows x sin(1/x), which cannot leave the green envelope.",
      }),
    );

    const update = () => {
      const windowSize = Number(windowInput.value);
      output.textContent = `−${windowSize.toFixed(2)} to ${windowSize.toFixed(2)}`;
      plot.querySelector("[data-plot-group]")?.remove();
      const group = svgElement("g", { "data-plot-group": "true" });
      plot.append(group);
      const bounds = {
        xMin: -windowSize,
        xMax: windowSize,
        yMin: -windowSize,
        yMax: windowSize,
      };
      const { sx, sy } = drawAxes(group, bounds);
      const samples = 240;
      const region = [`M ${sx(-windowSize)} ${sy(windowSize)}`];
      for (let index = 0; index <= samples; index += 1) {
        const x = -windowSize + (2 * windowSize * index) / samples;
        region.push(`L ${sx(x)} ${sy(Math.abs(x))}`);
      }
      for (let index = samples; index >= 0; index -= 1) {
        const x = -windowSize + (2 * windowSize * index) / samples;
        region.push(`L ${sx(x)} ${sy(-Math.abs(x))}`);
      }
      region.push("Z");
      group.append(
        svgElement("path", { class: "sq-region", d: region.join(" ") }),
        svgElement("path", {
          class: "sq-bound",
          d: pathForFunction(Math.abs, sx, sy, bounds.xMin, bounds.xMax, windowSize / 300),
        }),
        svgElement("path", {
          class: "sq-bound",
          d: pathForFunction((x) => -Math.abs(x), sx, sy, bounds.xMin, bounds.xMax, windowSize / 300),
        }),
        svgElement("path", {
          class: "cw-curve",
          d: pathForFunction(squeezedValue, sx, sy, bounds.xMin, bounds.xMax, windowSize / 1000),
        }),
      );
      readout.innerHTML =
        `<strong>For every x in view:</strong> −|x| ≤ x sin(1/x) ≤ |x|.<br>` +
        `As the window shrinks, both bounds force the middle graph toward 0.`;
    };

    windowInput.addEventListener("input", update, { signal });
    layout.append(plot, panel);
    shell.append(layout);
    el.append(style, shell);
    update();
  });
}

export default { render };
