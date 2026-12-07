import { htmlElement, widgetStyles, withCleanup } from "../shared.js";

function normalize(value) {
  return String(value)
    .toLowerCase()
    .replaceAll("−", "-")
    .replaceAll("²", "^2")
    .replaceAll("≠", "!=")
    .replaceAll(/\s+/g, "")
    .trim();
}

export function answerIsCorrect(question, value) {
  if (question.type === "checkbox") {
    const expected = [...(question.answer ?? [])].map(String).sort();
    const actual = [...(value ?? [])].map(String).sort();
    return expected.length === actual.length
      && expected.every((item, index) => item === actual[index]);
  }
  const accepted = question.accepted ?? [question.answer];
  return accepted.some((answer) => normalize(answer) === normalize(value));
}

function render({ model, el }) {
  return withCleanup(el, (signal) => {
    const questions = model.get("questions") ?? [];
    const style = htmlElement("style", {
      text: `${widgetStyles}
        .qz-list { display: grid; gap: 1rem; }
        .qz-item {
          min-width: 0;
          margin: 0;
          padding: .9rem;
          border: 1px solid var(--cw-border);
          border-radius: 9px;
        }
        .qz-item legend { padding: 0 .3rem; font-weight: 700; line-height: 1.45; }
        .qz-controls { display: grid; gap: .65rem; }
        .qz-controls select, .qz-controls input[type="text"] {
          box-sizing: border-box;
          width: 100%;
          min-height: 2.5rem;
          border: 1px solid #8c9aac;
          border-radius: 6px;
          padding: .45rem .6rem;
          color: inherit;
          background: var(--pst-color-background, #fff);
          font: inherit;
        }
        .qz-options { display: grid; gap: .45rem; }
        .qz-option { display: grid; grid-template-columns: auto 1fr; gap: .55rem; align-items: start; }
        .qz-option input { margin-top: .25rem; accent-color: var(--cw-blue); }
        .qz-actions { display: flex; flex-wrap: wrap; gap: .6rem; }
        .qz-list + .qz-actions { margin-top: 1rem; }
        .qz-actions button {
          min-height: 2.35rem;
          border: 1px solid #8c9aac;
          border-radius: 6px;
          padding: .4rem .7rem;
          color: inherit;
          background: var(--pst-color-background, #fff);
          font: inherit;
          font-weight: 650;
          cursor: pointer;
        }
        .qz-feedback { min-height: 1.5rem; margin: 0; font-weight: 650; }
        .qz-feedback:empty { display: none; }
        .qz-correct { color: var(--cw-green); }
        .qz-incorrect { color: var(--cw-red); }
        @media (prefers-color-scheme: dark) {
          .qz-controls select, .qz-controls input[type="text"], .qz-actions button {
            background: #202938;
            border-color: #617087;
          }
        }
      `,
    });
    const shell = htmlElement("section", {
      class: "calc-widget",
      "aria-label": model.get("label") ?? "Knowledge check",
    });
    const list = htmlElement("div", { class: "qz-list" });
    const entries = questions.map((question, index) => {
      const fieldset = htmlElement("fieldset", { class: "qz-item" });
      fieldset.append(htmlElement("legend", {
        text: `${index + 1}. ${question.prompt}`,
      }));
      const controls = htmlElement("div", { class: "qz-controls" });
      let readValue;

      if (question.type === "checkbox") {
        const options = htmlElement("div", { class: "qz-options" });
        const inputs = (question.options ?? []).map((option) => {
          const input = htmlElement("input", { type: "checkbox", value: option.value });
          const label = htmlElement("label", { class: "qz-option" }, [
            input,
            htmlElement("span", { text: option.label }),
          ]);
          options.append(label);
          return input;
        });
        controls.append(options);
        readValue = () => inputs.filter((input) => input.checked).map((input) => input.value);
      } else if (question.type === "select") {
        const select = htmlElement("select", {
          "aria-label": `Answer to question ${index + 1}`,
        });
        select.append(htmlElement("option", { value: "", text: "Choose an answer" }));
        for (const option of question.options ?? []) {
          select.append(htmlElement("option", { value: option.value, text: option.label }));
        }
        controls.append(select);
        readValue = () => select.value;
      } else {
        const input = htmlElement("input", {
          type: "text",
          placeholder: question.placeholder ?? "Type your answer",
          "aria-label": `Answer to question ${index + 1}`,
          autocomplete: "off",
        });
        controls.append(input);
        readValue = () => input.value;
      }

      const feedback = htmlElement("p", {
        class: "qz-feedback",
        "aria-live": "polite",
      });
      const check = htmlElement("button", { type: "button", text: "Check answer" });
      const evaluate = () => {
        const correct = answerIsCorrect(question, readValue());
        feedback.className = `qz-feedback ${correct ? "qz-correct" : "qz-incorrect"}`;
        feedback.textContent = correct
          ? `Correct. ${question.explanation ?? ""}`.trim()
          : (question.retry ?? "Not yet. Check your choices and try again.");
        return correct;
      };
      check.addEventListener("click", evaluate, { signal });
      controls.append(htmlElement("div", { class: "qz-actions" }, [check]), feedback);
      fieldset.append(controls);
      list.append(fieldset);
      return { evaluate, feedback };
    });

    const checkAll = htmlElement("button", { type: "button", text: "Check all answers" });
    const summary = htmlElement("p", { class: "qz-feedback", "aria-live": "polite" });
    checkAll.addEventListener("click", () => {
      const correct = entries.filter(({ evaluate }) => evaluate()).length;
      summary.textContent = `${correct} of ${entries.length} correct.`;
      summary.className = `qz-feedback ${correct === entries.length ? "qz-correct" : ""}`;
    }, { signal });

    shell.append(
      list,
      htmlElement("div", { class: "qz-actions" }, [checkAll]),
      summary,
    );
    el.append(style, shell);
  });
}

export default { render };
