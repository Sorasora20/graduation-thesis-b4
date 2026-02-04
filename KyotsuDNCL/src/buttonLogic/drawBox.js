const l = 20;
const w = 40;
const hl = 20;
const hw = 10;
const b = 10;
const nameSpace = 60;

export function drawBox(vars, procedures) {
  const wrapper = document.getElementById("svgWrapper");
  if (wrapper.firstChild) {
    wrapper.removeChild(wrapper.firstChild);
  }

  if (Object.keys(vars).length <= 0 && Object.keys(procedures).length <= 0) {
    return;
  }

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("id", "boxContainer");
  wrapper.appendChild(svg);

  let variableCount = 0;
  let arrayCount = 0;
  let block, text;
  for (const [key, value] of Object.entries(vars)) {
    if (!Array.isArray(vars[key])) {
      block = document.createElementNS("http://www.w3.org/2000/svg", "line");
      block.setAttribute("class", "boxLine");
      block.setAttribute("x1", `${b + hw + variableCount * (w + hw)}`);
      block.setAttribute("y1", `${b}`);
      block.setAttribute("x2", `${b + hw + w + variableCount * (w + hw)}`);
      block.setAttribute("y2", `${b}`);
      document.getElementById("boxContainer").appendChild(block);
      block = document.createElementNS("http://www.w3.org/2000/svg", "line");
      block.setAttribute("class", "boxLine");
      block.setAttribute("x1", `${b + w + variableCount * (w + hw)}`);
      block.setAttribute("y1", `${b + hl}`);
      block.setAttribute("x2", `${b + hw + w + variableCount * (w + hw)}`);
      block.setAttribute("y2", `${b}`);
      document.getElementById("boxContainer").appendChild(block);
      block = document.createElementNS("http://www.w3.org/2000/svg", "line");
      block.setAttribute("class", "boxLine");
      block.setAttribute("x1", `${b + variableCount * (w + hw)}`);
      block.setAttribute("y1", `${b + hl}`);
      block.setAttribute("x2", `${b + w + variableCount * (w + hw)}`);
      block.setAttribute("y2", `${b + hl}`);
      document.getElementById("boxContainer").appendChild(block);
      block = document.createElementNS("http://www.w3.org/2000/svg", "line");
      block.setAttribute("class", "boxLine");
      block.setAttribute("x1", `${b + variableCount * (w + hw)}`);
      block.setAttribute("y1", `${b + hl}`);
      block.setAttribute("x2", `${b + hw + variableCount * (w + hw)}`);
      block.setAttribute("y2", `${b}`);
      document.getElementById("boxContainer").appendChild(block);
      block = document.createElementNS("http://www.w3.org/2000/svg", "line");
      block.setAttribute("class", "boxLine");
      block.setAttribute("x1", `${b + variableCount * (w + hw)}`);
      block.setAttribute("y1", `${b + hl}`);
      block.setAttribute("x2", `${b + variableCount * (w + hw)}`);
      block.setAttribute("y2", `${b + hl + l}`);
      document.getElementById("boxContainer").appendChild(block);
      block = document.createElementNS("http://www.w3.org/2000/svg", "line");
      block.setAttribute("class", "boxLine");
      block.setAttribute("x1", `${b + w + variableCount * (w + hw)}`);
      block.setAttribute("y1", `${b + hl}`);
      block.setAttribute("x2", `${b + w + variableCount * (w + hw)}`);
      block.setAttribute("y2", `${b + hl + l}`);
      document.getElementById("boxContainer").appendChild(block);
      block = document.createElementNS("http://www.w3.org/2000/svg", "line");
      block.setAttribute("class", "boxLine");
      block.setAttribute("x1", `${b + hw + w + variableCount * (w + hw)}`);
      block.setAttribute("y1", `${b}`);
      block.setAttribute("x2", `${b + hw + w + variableCount * (w + hw)}`);
      block.setAttribute("y2", `${b + l}`);
      document.getElementById("boxContainer").appendChild(block);
      block = document.createElementNS("http://www.w3.org/2000/svg", "line");
      block.setAttribute("class", "boxLine");
      block.setAttribute("x1", `${b + variableCount * (w + hw)}`);
      block.setAttribute("y1", `${b + hl + l}`);
      block.setAttribute("x2", `${b + w + variableCount * (w + hw)}`);
      block.setAttribute("y2", `${b + hl + l}`);
      document.getElementById("boxContainer").appendChild(block);
      block = document.createElementNS("http://www.w3.org/2000/svg", "line");
      block.setAttribute("class", "boxLine");
      block.setAttribute("x1", `${b + w + variableCount * (w + hw)}`);
      block.setAttribute("y1", `${b + hl + l}`);
      block.setAttribute("x2", `${b + hw + w + variableCount * (w + hw)}`);
      block.setAttribute("y2", `${b + l}`);
      document.getElementById("boxContainer").appendChild(block);
      block = document.createElementNS("http://www.w3.org/2000/svg", "line");
      block.setAttribute("class", "boxLine");
      block.setAttribute("x1", `${b + hw + variableCount * (w + hw)}`);
      block.setAttribute("y1", `${b}`);
      block.setAttribute("x2", `${b + hw + variableCount * (w + hw)}`);
      block.setAttribute("y2", `${b + hl}`);
      document.getElementById("boxContainer").appendChild(block);

      text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", `${b + w / 2 + variableCount * (w + hw)}`);
      text.setAttribute("y", `${b + hl + l / 2}`);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "middle");
      text.setAttribute("font-family", "monospace");
      text.setAttribute("font-size", `10`);
      text.textContent = key;
      document.getElementById("boxContainer").appendChild(text);

      text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", `${b + (w + hw) / 2 + variableCount * (w + hw)}`);
      text.setAttribute("y", `${b + hl / 2}`);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "middle");
      text.setAttribute("font-family", "monospace");
      text.setAttribute("font-size", `10`);
      if (typeof value === "string") {
        text.textContent = `"${value}"`;
      } else {
        text.textContent = value;
      }
      document.getElementById("boxContainer").appendChild(text);

      variableCount++;
    }
  }

  for (const [key, value] of Object.entries(vars)) {
    if (Array.isArray(vars[key])) {
      let i = 0;
      for (; i < vars[key].length; i++) {
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute("x1", `${nameSpace + b + hw + i * w}`);
        block.setAttribute(
          "y1",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b
              : arrayCount * (l + hl + b) + b
          }`,
        );
        block.setAttribute("x2", `${nameSpace + b + hw + w + i * w}`);
        block.setAttribute(
          "y2",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b
              : arrayCount * (l + hl + b) + b
          }`,
        );
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute("x1", `${nameSpace + b + i * w}`);
        block.setAttribute(
          "y1",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + hl + b
              : arrayCount * (l + hl + b) + hl + b
          }`,
        );
        block.setAttribute("x2", `${nameSpace + b + w + i * w}`);
        block.setAttribute(
          "y2",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + hl + b
              : arrayCount * (l + hl + b) + hl + b
          }`,
        );
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute("x1", `${nameSpace + b + i * w}`);
        block.setAttribute(
          "y1",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + hl + l + b
              : arrayCount * (l + hl + b) + hl + l + b
          }`,
        );
        block.setAttribute("x2", `${nameSpace + b + w + i * w}`);
        block.setAttribute(
          "y2",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + hl + l + b
              : arrayCount * (l + hl + b) + hl + l + b
          }`,
        );
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute("x1", `${nameSpace + b + i * w}`);
        block.setAttribute(
          "y1",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + hl
              : arrayCount * (l + hl + b) + b + hl
          }`,
        );
        block.setAttribute("x2", `${nameSpace + b + i * w}`);
        block.setAttribute(
          "y2",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + hl + l
              : arrayCount * (l + hl + b) + b + hl + l
          }`,
        );
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute("x1", `${nameSpace + b + i * w}`);
        block.setAttribute(
          "y1",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + hl
              : arrayCount * (l + hl + b) + b + hl
          }`,
        );
        block.setAttribute("x2", `${nameSpace + b + hw + i * w}`);
        block.setAttribute(
          "y2",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b
              : arrayCount * (l + hl + b) + b
          }`,
        );
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute("x1", `${nameSpace + b + hw + i * w}`);
        block.setAttribute(
          "y1",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b
              : arrayCount * (l + hl + b) + b
          }`,
        );
        block.setAttribute("x2", `${nameSpace + b + hw + i * w}`);
        block.setAttribute(
          "y2",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + hl
              : arrayCount * (l + hl + b) + b + hl
          }`,
        );
        document.getElementById("boxContainer").appendChild(block);
      }
      if (vars[key].length !== 0) {
        i--;
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute("x1", `${nameSpace + b + w + i * w}`);
        block.setAttribute(
          "y1",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + hl
              : arrayCount * (l + hl + b) + b + hl
          }`,
        );
        block.setAttribute("x2", `${nameSpace + b + w + i * w}`);
        block.setAttribute(
          "y2",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + hl + l
              : arrayCount * (l + hl + b) + b + hl + l
          }`,
        );
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute("x1", `${nameSpace + b + hw + w + i * w}`);
        block.setAttribute(
          "y1",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b
              : arrayCount * (l + hl + b) + b
          }`,
        );
        block.setAttribute("x2", `${nameSpace + b + hw + w + i * w}`);
        block.setAttribute(
          "y2",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + l
              : arrayCount * (l + hl + b) + b + l
          }`,
        );
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute("x1", `${nameSpace + b + w + i * w}`);
        block.setAttribute(
          "y1",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + hl
              : arrayCount * (l + hl + b) + b + hl
          }`,
        );
        block.setAttribute("x2", `${nameSpace + b + hw + w + i * w}`);
        block.setAttribute(
          "y2",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b
              : arrayCount * (l + hl + b) + b
          }`,
        );
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute("x1", `${nameSpace + b + w + i * w}`);
        block.setAttribute(
          "y1",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + hl + l
              : arrayCount * (l + hl + b) + b + hl + l
          }`,
        );
        block.setAttribute("x2", `${nameSpace + b + hw + w + i * w}`);
        block.setAttribute(
          "y2",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + l
              : arrayCount * (l + hl + b) + b + l
          }`,
        );
        document.getElementById("boxContainer").appendChild(block);
      }

      text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("x", `${b + nameSpace / 2}`);
      text.setAttribute(
        "y",
        `${
          variableCount > 0
            ? (1 + arrayCount) * (l + hl + b) + b + hl + l / 2
            : arrayCount * (l + hl + b) + b + hl + l / 2
        }`,
      );
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "middle");
      text.setAttribute("font-family", "monospace");
      text.setAttribute("font-size", "10");
      text.textContent = key;
      document.getElementById("boxContainer").appendChild(text);

      for (i = 0; i < vars[key].length; i++) {
        text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", `${nameSpace + b + w / 2 + i * w}`);
        text.setAttribute(
          "y",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + hl + l / 2
              : arrayCount * (l + hl + b) + b + hl + l / 2
          }`,
        );
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("font-family", "monospace");
        text.setAttribute("font-size", "10");
        text.textContent = i;
        document.getElementById("boxContainer").appendChild(text);

        text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", `${nameSpace + b + (hw + w) / 2 + i * w}`);
        text.setAttribute(
          "y",
          `${
            variableCount > 0
              ? (1 + arrayCount) * (l + hl + b) + b + hl / 2
              : arrayCount * (l + hl + b) + b + hl / 2
          }`,
        );
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("font-family", "monospace");
        text.setAttribute("font-size", "10");
        if (typeof vars[key][i] === "string") {
          text.textContent = `"${vars[key][i]}"`;
        } else if (Array.isArray(vars[key][i])) {
          text.textContent = JSON.stringify(vars[key][i]);
        } else {
          text.textContent = vars[key][i];
        }
        document.getElementById("boxContainer").appendChild(text);
      }

      arrayCount++;
    }
  }

  if (Object.keys(procedures).length <= 0) {
    let width = variableCount * (w + hw) + b * 2;
    for (const [key, value] of Object.entries(vars)) {
      if (Array.isArray(vars[key])) {
        width = Math.max(width, vars[key].length * w + nameSpace + hw + b * 2);
      }
    }

    document.getElementById("boxContainer").setAttribute("width", `${width}px`);

    document
      .getElementById("boxContainer")
      .setAttribute(
        "height",
        `${
          variableCount > 0
            ? (1 + arrayCount) * (l + hl + b) + b
            : arrayCount * (l + hl + b) + b
        }px`,
      );
    return;
  }

  let procedureVariableCount = 0;
  let procedureArrayCount = 0;
  for (const [name, obj] of Object.entries(procedures)) {
    text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", `${b + nameSpace / 2}`);
    text.setAttribute(
      "y",
      `${
        variableCount > 0
          ? (1 + arrayCount) * (l + hl + b) + b + hl + l / 2
          : arrayCount * (l + hl + b) + b + hl + l / 2
      }`,
    );
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "middle");
    text.setAttribute("font-family", "monospace");
    text.setAttribute("font-size", "10");
    text.textContent = name;
    document.getElementById("boxContainer").appendChild(text);

    const params = obj["obj"];
    const baseHeight =
      variableCount > 0
        ? (1 + arrayCount) * (l + hl + b)
        : arrayCount * (l + hl + b);
    for (const [key, value] of Object.entries(params)) {
      if (!Array.isArray(params[key])) {
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute(
          "x1",
          `${nameSpace + b + hw + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y1", `${baseHeight + b}`);
        block.setAttribute(
          "x2",
          `${nameSpace + b + hw + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y2", `${baseHeight + b}`);
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute(
          "x1",
          `${nameSpace + b + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y1", `${baseHeight + b + hl}`);
        block.setAttribute(
          "x2",
          `${nameSpace + b + hw + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y2", `${baseHeight + b}`);
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute(
          "x1",
          `${nameSpace + b + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y1", `${baseHeight + b + hl}`);
        block.setAttribute(
          "x2",
          `${nameSpace + b + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y2", `${baseHeight + b + hl}`);
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute(
          "x1",
          `${nameSpace + b + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y1", `${baseHeight + b + hl}`);
        block.setAttribute(
          "x2",
          `${nameSpace + b + hw + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y2", `${baseHeight + b}`);
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute(
          "x1",
          `${nameSpace + b + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y1", `${baseHeight + b + hl}`);
        block.setAttribute(
          "x2",
          `${nameSpace + b + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y2", `${baseHeight + b + hl + l}`);
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute(
          "x1",
          `${nameSpace + b + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y1", `${baseHeight + b + hl}`);
        block.setAttribute(
          "x2",
          `${nameSpace + b + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y2", `${baseHeight + b + hl + l}`);
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute(
          "x1",
          `${nameSpace + b + hw + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y1", `${baseHeight + b}`);
        block.setAttribute(
          "x2",
          `${nameSpace + b + hw + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y2", `${baseHeight + b + l}`);
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute(
          "x1",
          `${nameSpace + b + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y1", `${baseHeight + b + hl + l}`);
        block.setAttribute(
          "x2",
          `${nameSpace + b + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y2", `${baseHeight + b + hl + l}`);
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute(
          "x1",
          `${nameSpace + b + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y1", `${baseHeight + b + hl + l}`);
        block.setAttribute(
          "x2",
          `${nameSpace + b + hw + w + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y2", `${baseHeight + b + l}`);
        document.getElementById("boxContainer").appendChild(block);
        block = document.createElementNS("http://www.w3.org/2000/svg", "line");
        block.setAttribute("class", "boxLine");
        block.setAttribute(
          "x1",
          `${nameSpace + b + hw + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y1", `${baseHeight + b}`);
        block.setAttribute(
          "x2",
          `${nameSpace + b + hw + procedureVariableCount * (w + hw)}`,
        );
        block.setAttribute("y2", `${baseHeight + b + hl}`);
        document.getElementById("boxContainer").appendChild(block);

        text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute(
          "x",
          `${nameSpace + b + w / 2 + procedureVariableCount * (w + hw)}`,
        );
        text.setAttribute("y", `${baseHeight + b + hl + l / 2}`);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("font-family", "monospace");
        text.setAttribute("font-size", `10`);
        text.textContent = key;
        document.getElementById("boxContainer").appendChild(text);

        text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute(
          "x",
          `${nameSpace + b + (w + hw) / 2 + procedureVariableCount * (w + hw)}`,
        );
        text.setAttribute("y", `${baseHeight + b + hl / 2}`);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("font-family", "monospace");
        text.setAttribute("font-size", `10`);
        if (typeof value === "string") {
          text.textContent = `"${value}"`;
        } else {
          text.textContent = value;
        }
        document.getElementById("boxContainer").appendChild(text);

        procedureVariableCount++;
      }
    }

    for (const [key, value] of Object.entries(params)) {
      if (Array.isArray(params[key])) {
        let i = 0;
        for (; i < params[key].length; i++) {
          block = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          block.setAttribute("class", "boxLine");
          block.setAttribute("x1", `${nameSpace * 2 + b + hw + i * w}`);
          block.setAttribute(
            "y1",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b
                : baseHeight + procedureArrayCount * (l + hl + b) + b
            }`,
          );
          block.setAttribute("x2", `${nameSpace * 2 + b + hw + w + i * w}`);
          block.setAttribute(
            "y2",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b
                : baseHeight + procedureArrayCount * (l + hl + b) + b
            }`,
          );
          document.getElementById("boxContainer").appendChild(block);
          block = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          block.setAttribute("class", "boxLine");
          block.setAttribute("x1", `${nameSpace * 2 + b + i * w}`);
          block.setAttribute(
            "y1",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + hl + b
                : baseHeight + procedureArrayCount * (l + hl + b) + hl + b
            }`,
          );
          block.setAttribute("x2", `${nameSpace * 2 + b + w + i * w}`);
          block.setAttribute(
            "y2",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + hl + b
                : baseHeight + procedureArrayCount * (l + hl + b) + hl + b
            }`,
          );
          document.getElementById("boxContainer").appendChild(block);
          block = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          block.setAttribute("class", "boxLine");
          block.setAttribute("x1", `${nameSpace * 2 + b + i * w}`);
          block.setAttribute(
            "y1",
            `${
              procedureVariableCount > 0
                ? baseHeight +
                  (1 + procedureArrayCount) * (l + hl + b) +
                  hl +
                  l +
                  b
                : baseHeight + procedureArrayCount * (l + hl + b) + hl + l + b
            }`,
          );
          block.setAttribute("x2", `${nameSpace * 2 + b + w + i * w}`);
          block.setAttribute(
            "y2",
            `${
              procedureVariableCount > 0
                ? baseHeight +
                  (1 + procedureArrayCount) * (l + hl + b) +
                  hl +
                  l +
                  b
                : baseHeight + procedureArrayCount * (l + hl + b) + hl + l + b
            }`,
          );
          document.getElementById("boxContainer").appendChild(block);
          block = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          block.setAttribute("class", "boxLine");
          block.setAttribute("x1", `${nameSpace * 2 + b + i * w}`);
          block.setAttribute(
            "y1",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b + hl
                : baseHeight + procedureArrayCount * (l + hl + b) + b + hl
            }`,
          );
          block.setAttribute("x2", `${nameSpace * 2 + b + i * w}`);
          block.setAttribute(
            "y2",
            `${
              procedureVariableCount > 0
                ? baseHeight +
                  (1 + procedureArrayCount) * (l + hl + b) +
                  b +
                  hl +
                  l
                : baseHeight + procedureArrayCount * (l + hl + b) + b + hl + l
            }`,
          );
          document.getElementById("boxContainer").appendChild(block);
          block = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          block.setAttribute("class", "boxLine");
          block.setAttribute("x1", `${nameSpace * 2 + b + i * w}`);
          block.setAttribute(
            "y1",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b + hl
                : baseHeight + procedureArrayCount * (l + hl + b) + b + hl
            }`,
          );
          block.setAttribute("x2", `${nameSpace * 2 + b + hw + i * w}`);
          block.setAttribute(
            "y2",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b
                : baseHeight + procedureArrayCount * (l + hl + b) + b
            }`,
          );
          document.getElementById("boxContainer").appendChild(block);
          block = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          block.setAttribute("class", "boxLine");
          block.setAttribute("x1", `${nameSpace * 2 + b + hw + i * w}`);
          block.setAttribute(
            "y1",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b
                : baseHeight + procedureArrayCount * (l + hl + b) + b
            }`,
          );
          block.setAttribute("x2", `${nameSpace * 2 + b + hw + i * w}`);
          block.setAttribute(
            "y2",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b + hl
                : baseHeight + procedureArrayCount * (l + hl + b) + b + hl
            }`,
          );
          document.getElementById("boxContainer").appendChild(block);
        }
        if (params[key].length !== 0) {
          i--;
          block = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          block.setAttribute("class", "boxLine");
          block.setAttribute("x1", `${nameSpace * 2 + b + w + i * w}`);
          block.setAttribute(
            "y1",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b + hl
                : baseHeight + procedureArrayCount * (l + hl + b) + b + hl
            }`,
          );
          block.setAttribute("x2", `${nameSpace * 2 + b + w + i * w}`);
          block.setAttribute(
            "y2",
            `${
              procedureVariableCount > 0
                ? baseHeight +
                  (1 + procedureArrayCount) * (l + hl + b) +
                  b +
                  hl +
                  l
                : baseHeight + procedureArrayCount * (l + hl + b) + b + hl + l
            }`,
          );
          document.getElementById("boxContainer").appendChild(block);
          block = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          block.setAttribute("class", "boxLine");
          block.setAttribute("x1", `${nameSpace * 2 + b + hw + w + i * w}`);
          block.setAttribute(
            "y1",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b
                : baseHeight + procedureArrayCount * (l + hl + b) + b
            }`,
          );
          block.setAttribute("x2", `${nameSpace * 2 + b + hw + w + i * w}`);
          block.setAttribute(
            "y2",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b + l
                : baseHeight + procedureArrayCount * (l + hl + b) + b + l
            }`,
          );
          document.getElementById("boxContainer").appendChild(block);
          block = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          block.setAttribute("class", "boxLine");
          block.setAttribute("x1", `${nameSpace * 2 + b + w + i * w}`);
          block.setAttribute(
            "y1",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b + hl
                : baseHeight + procedureArrayCount * (l + hl + b) + b + hl
            }`,
          );
          block.setAttribute("x2", `${nameSpace * 2 + b + hw + w + i * w}`);
          block.setAttribute(
            "y2",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b
                : baseHeight + procedureArrayCount * (l + hl + b) + b
            }`,
          );
          document.getElementById("boxContainer").appendChild(block);
          block = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line",
          );
          block.setAttribute("class", "boxLine");
          block.setAttribute("x1", `${nameSpace * 2 + b + w + i * w}`);
          block.setAttribute(
            "y1",
            `${
              procedureVariableCount > 0
                ? baseHeight +
                  (1 + procedureArrayCount) * (l + hl + b) +
                  b +
                  hl +
                  l
                : baseHeight + procedureArrayCount * (l + hl + b) + b + hl + l
            }`,
          );
          block.setAttribute("x2", `${nameSpace * 2 + b + hw + w + i * w}`);
          block.setAttribute(
            "y2",
            `${
              procedureVariableCount > 0
                ? baseHeight + (1 + procedureArrayCount) * (l + hl + b) + b + l
                : baseHeight + procedureArrayCount * (l + hl + b) + b + l
            }`,
          );
          document.getElementById("boxContainer").appendChild(block);
        }

        text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", `${nameSpace + b + nameSpace / 2}`);
        text.setAttribute(
          "y",
          `${
            procedureVariableCount > 0
              ? baseHeight +
                (1 + procedureArrayCount) * (l + hl + b) +
                b +
                hl +
                l / 2
              : baseHeight + procedureArrayCount * (l + hl + b) + b + hl + l / 2
          }`,
        );
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("font-family", "monospace");
        text.setAttribute("font-size", "10");
        text.textContent = key;
        document.getElementById("boxContainer").appendChild(text);

        for (i = 0; i < params[key].length; i++) {
          text = document.createElementNS("http://www.w3.org/2000/svg", "text");
          text.setAttribute("x", `${nameSpace * 2 + b + w / 2 + i * w}`);
          text.setAttribute(
            "y",
            `${
              procedureVariableCount > 0
                ? baseHeight +
                  (1 + procedureArrayCount) * (l + hl + b) +
                  b +
                  hl +
                  l / 2
                : baseHeight +
                  procedureArrayCount * (l + hl + b) +
                  b +
                  hl +
                  l / 2
            }`,
          );
          text.setAttribute("text-anchor", "middle");
          text.setAttribute("dominant-baseline", "middle");
          text.setAttribute("font-family", "monospace");
          text.setAttribute("font-size", "10");
          text.textContent = i;
          document.getElementById("boxContainer").appendChild(text);

          text = document.createElementNS("http://www.w3.org/2000/svg", "text");
          text.setAttribute("x", `${nameSpace * 2 + b + (hw + w) / 2 + i * w}`);
          text.setAttribute(
            "y",
            `${
              procedureVariableCount > 0
                ? baseHeight +
                  (1 + procedureArrayCount) * (l + hl + b) +
                  b +
                  hl / 2
                : baseHeight + procedureArrayCount * (l + hl + b) + b + hl / 2
            }`,
          );
          text.setAttribute("text-anchor", "middle");
          text.setAttribute("dominant-baseline", "middle");
          text.setAttribute("font-family", "monospace");
          text.setAttribute("font-size", "10");
          if (typeof params[key][i] === "string") {
            text.textContent = `"${params[key][i]}"`;
          } else if (Array.isArray(params[key][i])) {
            text.textContent = JSON.stringify(params[key][i]);
          } else {
            text.textContent = params[key][i];
          }
          document.getElementById("boxContainer").appendChild(text);
        }

        procedureArrayCount++;
      }
    }
  }

  let width =
    (variableCount * (w + hw) + b * 2,
    nameSpace + procedureVariableCount * (w + hw) + b * 2);
  for (const [key, value] of Object.entries(vars)) {
    if (Array.isArray(vars[key])) {
      width = Math.max(width, vars[key].length * w + nameSpace + hw + b * 2);
    }
  }
  for (const [name, obj] of Object.entries(procedures)) {
    const params = obj.obj;
    for (const [key, value] of Object.entries(params)) {
      if (Array.isArray(value)) {
        width = Math.max(width, value.length * w + nameSpace * 2 + hw + b * 2);
      }
    }
  }

  document.getElementById("boxContainer").setAttribute("width", `${width}px`);

  let height =
    variableCount > 0
      ? (1 + arrayCount) * (l + hl + b)
      : arrayCount * (l + hl + b);
  document
    .getElementById("boxContainer")
    .setAttribute(
      "height",
      `${
        procedureVariableCount > 0
          ? height + (1 + procedureArrayCount) * (l + hl + b) + b
          : height + procedureArrayCount * (l + hl + b) + b
      }px`,
    );
}
