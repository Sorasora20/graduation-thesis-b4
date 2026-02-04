/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from "blockly";
import { blocks } from "./blocks/DNCLBlocks.js";
import { DNCLGenerator } from "./generators/DNCLGenerator.js";
import { pythonGenerator } from "./generators/pythonGenerator.js";
import { jsGenerator } from "./generators/jsGenerator.js";
import { save, load } from "./serialization.js";
import { toolbox } from "./toolbox.js";
import "./style/index.css";
import { setOn } from "./buttonLogic/toggleButton.js";

Blockly.common.defineBlocks(blocks);

const codeDiv = document.getElementById("generatedCode").firstChild;
const outputDiv = document.getElementById("output");
const blocklyDiv = document.getElementById("blocklyDiv");
const workspace = Blockly.inject(blocklyDiv, {
  toolbox,
  zoom: {
    controls: true,
    startScale: 1.0,
    maxScale: 3,
    minScale: 0.3,
    scaleSpeed: 1.2,
  },
  move: {
    scrollbars: {
      horizontal: true,
      vertical: true,
    },
    drag: true,
  },
  grid: {
    spacing: 20,
    length: 3,
    colour: "#ccc",
    snap: true,
  },
  trashcan: true,
  theme: {
    startHats: true,
  },
});

import { addVariableDeclarationListener } from "./logic/blockDefenition.js";
export const variableList = addVariableDeclarationListener(
  workspace,
  jsGenerator,
  toolbox,
);
import { addArrayDeclarationListener } from "./logic/blockDefenition.js";
export const arrayList = addArrayDeclarationListener(
  workspace,
  jsGenerator,
  toolbox,
);
import { addRandomListener } from "./logic/blockDefenition.js";
const flag1 = addRandomListener(workspace, pythonGenerator, toolbox);
import { addRandomProcedureListener } from "./logic/blockDefenition.js";
const flag2 = addRandomProcedureListener(workspace, pythonGenerator, toolbox);
let flag = 0;

let hasChanged = false;
import { highlight } from "./buttonLogic/highlight.js";

// This function resets the code and output divs, shows the
// generated code from the workspace, and evals the code.
// In a real application, you probably shouldn't use `eval`.
export const runCode = () => {
  if (flag1[0] === 1 || flag2[0] === 1) {
    flag = 1;
  } else {
    flag = 0;
  }
  hasChanged = true;
  highlight(null, workspace);
  if (codeDiv.id === "DNCLCode") {
    const code = DNCLGenerator.workspaceToCode(workspace);
    codeDiv.innerText = code;
  } else if (codeDiv.id === "JavaScriptCode") {
    let code = "";
    if (variableList.length > 0) code += `let ${variableList.join(", ")};\n`;
    if (arrayList.length > 0) code += `let ${arrayList.join(", ")};\n`;
    code += jsGenerator.workspaceToCode(workspace);
    codeDiv.innerText = code;
  } else {
    let code = "";
    if (flag === 1) code += `import random\n`;
    code += pythonGenerator.workspaceToCode(workspace);
    codeDiv.innerText = code;
  }
};

// Load the initial state from storage and run the code.
localStorage.clear();
load(workspace);
runCode();

// Every time the workspace changes state, save the changes to storage.
workspace.addChangeListener((e) => {
  // UI events are things like scrolling, zooming, etc.
  // No need to save after one of these.
  if (e.isUiEvent) return;
  save(workspace);
});

// Whenever the workspace changes meaningfully, run the code again.
workspace.addChangeListener((e) => {
  // Don't run the code when the workspace finishes loading; we're
  // already running it once when the application starts.
  // Don't run the code during drags; we might have invalid state.
  if (
    e.isUiEvent ||
    e.type == Blockly.Events.FINISHED_LOADING ||
    workspace.isDragging()
  ) {
    return;
  }
  pageNumber = -1;
  outputDiv.innerText = "";
  firstBtn.disabled = true;
  prevBtn.disabled = true;
  nextBtn.disabled = true;
  lastBtn.disabled = true;
  highlight(null, workspace);
  drawBox({}, {});
  document.getElementById("pageNumber").innerText = `1/1`;

  runCode();
});

import { registerVariableButton } from "./logic/definedBlocks/DNCL_variable_button.js";
registerVariableButton(workspace);

import { registerArrayButton } from "./logic/definedBlocks/DNCL_array_button.js";
registerArrayButton(workspace);

import { registerParameterButton } from "./logic/definedBlocks/DNCL_procedure_parameter_button.js";
registerParameterButton(workspace);

import { registerProcedureButton } from "./logic/definedBlocks/DNCL_procedure_button.js";
registerProcedureButton(workspace, toolbox);

import { addListenerToolboxProcedure } from "./logic/blockDefenition.js";
addListenerToolboxProcedure(workspace, DNCLGenerator, toolbox);
addListenerToolboxProcedure(workspace, pythonGenerator, toolbox);
addListenerToolboxProcedure(workspace, jsGenerator, toolbox);

import { addListenerChangeProcedure } from "./logic/blockDefenition.js";
addListenerChangeProcedure(
  workspace,
  [DNCLGenerator, pythonGenerator, jsGenerator],
  toolbox,
);

import { addListenerValidatorCompare } from "./logic/blockDefenition.js";
addListenerValidatorCompare(workspace, DNCLGenerator, toolbox);
addListenerValidatorCompare(workspace, pythonGenerator, toolbox);
addListenerValidatorCompare(workspace, jsGenerator, toolbox);

import { addListenerValidatorSubstitution } from "./logic/blockDefenition.js";
addListenerValidatorSubstitution(workspace, DNCLGenerator, toolbox);
addListenerValidatorSubstitution(workspace, pythonGenerator, toolbox);
addListenerValidatorSubstitution(workspace, jsGenerator, toolbox);

const pythonBtn = document.getElementById("PythonButton");
const jsBtn = document.getElementById("JavaScriptButton");
const dnclBtn = document.getElementById("DNCLButton");

pythonBtn.addEventListener("click", () => {
  setOn(pythonBtn, jsBtn, dnclBtn);
  codeDiv.id = "PythonCode";
  let code = "";
  if (flag === 1) code += `import random\n`;
  code += pythonGenerator.workspaceToCode(workspace);
  codeDiv.innerText = code;
});

dnclBtn.addEventListener("click", () => {
  setOn(dnclBtn, pythonBtn, jsBtn);
  codeDiv.id = "DNCLCode";
  const code = DNCLGenerator.workspaceToCode(workspace);
  codeDiv.innerText = code;
});

jsBtn.addEventListener("click", () => {
  setOn(jsBtn, pythonBtn, dnclBtn);
  codeDiv.id = "JavaScriptCode";
  let code = "";
  if (variableList.length > 0) code += `let ${variableList.join(", ")};\n`;
  if (arrayList.length > 0) code += `let ${arrayList.join(", ")};\n`;
  code += jsGenerator.workspaceToCode(workspace);
  codeDiv.innerText = code;
});

import { drawBox } from "./buttonLogic/drawBox.js";
import { runByStep } from "./buttonLogic/runByStep.js";
import { resolvePrompt, setWorkspace } from "./buttonLogic/runPrompt.js";
import { setWorkspaceInStep } from "./buttonLogic/runByStep.js";
const runBtn = document.getElementById("runButton");
const firstBtn = document.getElementById("firstButton");
const prevBtn = document.getElementById("prevButton");
const nextBtn = document.getElementById("nextButton");
const lastBtn = document.getElementById("lastButton");
let pages = [];
let pageNumber = -1;

runBtn.addEventListener("click", async () => {
  hasChanged = false;
  pages = [];
  pageNumber = -1;
  outputDiv.innerText = "";

  let blocks = workspace.getTopBlocks(true);
  setWorkspace(workspace);
  setWorkspaceInStep(workspace);

  try {
    for (const block of blocks) {
      pages = await runByStep(block, pages);
    }
    if (pageNumber < 0) {
      pageNumber = -1;
      outputDiv.innerText = "";
      firstBtn.disabled = true;
      prevBtn.disabled = true;
      nextBtn.disabled = false;
      lastBtn.disabled = false;
      highlight(null, workspace);
      drawBox({}, {});
      document.getElementById("pageNumber").innerText = `${pageNumber + 2}/${
        pages.length
      }`;
    } else if (pageNumber >= pages.length - 1) {
      pageNumber = pages.length - 1;
      outputDiv.innerText = pages[pageNumber].formatCode();
      firstBtn.disabled = false;
      prevBtn.disabled = false;
      nextBtn.disabled = true;
      lastBtn.disabled = true;
      highlight(pages[pageNumber].getBlockId(), workspace);
      drawBox(pages[pageNumber].getVars(), pages[pageNumber].getProcedures());
      document.getElementById("pageNumber").innerText = `Done`;
    } else {
      outputDiv.innerText = pages[pageNumber].formatCode();
      firstBtn.disabled = false;
      prevBtn.disabled = false;
      nextBtn.disabled = false;
      lastBtn.disabled = false;
      highlight(pages[pageNumber].getBlockId(), workspace);
      drawBox(pages[pageNumber].getVars(), pages[pageNumber].getProcedures());
      document.getElementById("pageNumber").innerText = `${pageNumber + 2}/${
        pages.length
      }`;
    }
  } catch (e) {
    alert(e.message);
    console.log(e);
    return;
  }

  if (pages.length <= 0) {
    pageNumber = -1;
    outputDiv.innerText = "";
    firstBtn.disabled = true;
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    lastBtn.disabled = true;
    highlight(null, workspace);
    drawBox({}, {});
    document.getElementById("pageNumber").innerText = `1/1`;
  }
});

firstBtn.addEventListener("click", () => {
  pageNumber = -1;
  outputDiv.innerText = "";
  firstBtn.disabled = true;
  prevBtn.disabled = true;
  nextBtn.disabled = false;
  lastBtn.disabled = false;
  if (!hasChanged) {
    highlight(null, workspace);
  }
  drawBox({}, {});
  document.getElementById("pageNumber").innerText = `${pageNumber + 2}/${
    pages.length
  }`;
});

prevBtn.addEventListener("click", () => {
  pageNumber--;
  if (pageNumber < 0) {
    pageNumber = -1;
    outputDiv.innerText = "";
    firstBtn.disabled = true;
    prevBtn.disabled = true;
    nextBtn.disabled = false;
    lastBtn.disabled = false;
    if (!hasChanged) {
      highlight(null, workspace);
    }
    drawBox({}, {});
  } else {
    outputDiv.innerText = pages[pageNumber].formatCode();
    nextBtn.disabled = false;
    lastBtn.disabled = false;
    if (!hasChanged) {
      highlight(pages[pageNumber].getBlockId(), workspace);
    }
    drawBox(pages[pageNumber].getVars(), pages[pageNumber].getProcedures());
  }
  document.getElementById("pageNumber").innerText = `${pageNumber + 2}/${
    pages.length
  }`;
});

nextBtn.addEventListener("click", async () => {
  pageNumber++;
  if (pageNumber >= pages.length - 1) {
    pageNumber = pages.length - 1;
    outputDiv.innerText = pages[pageNumber].formatCode();
    firstBtn.disabled = false;
    prevBtn.disabled = false;
    nextBtn.disabled = true;
    lastBtn.disabled = true;
    document.getElementById("pageNumber").innerText = `Done`;
  } else {
    outputDiv.innerText = pages[pageNumber].formatCode();
    firstBtn.disabled = false;
    prevBtn.disabled = false;
    document.getElementById("pageNumber").innerText = `${pageNumber + 2}/${
      pages.length
    }`;
  }
  if (!hasChanged) {
    highlight(pages[pageNumber].getBlockId(), workspace);
  }
  drawBox(pages[pageNumber].getVars(), pages[pageNumber].getProcedures());
  if (pageNumber === pages.length - 1) {
    resolvePrompt();
  }
});

lastBtn.addEventListener("click", async () => {
  pageNumber = pages.length - 1;
  outputDiv.innerText = pages[pageNumber].formatCode();
  firstBtn.disabled = false;
  prevBtn.disabled = false;
  nextBtn.disabled = true;
  lastBtn.disabled = true;
  if (!hasChanged) {
    highlight(pages[pageNumber].getBlockId(), workspace);
  }
  drawBox(pages[pageNumber].getVars(), pages[pageNumber].getProcedures());
  document.getElementById("pageNumber").innerText = `Done`;
  if (pageNumber === pages.length - 1) {
    resolvePrompt();
  }
});

export function setHasChanged(bool) {
  hasChanged = bool;
}

export function getPageNumber() {
  return pageNumber;
}

export function setPages(arr) {
  pages = arr;
}

const onlineBtn = document.getElementById("onlineButton");
const overlay = document.getElementById("pythonTutorOverlay");
const container = document.getElementById("pythonTutor");
const closeBtn = document.getElementById("closeTutor");

onlineBtn.addEventListener("click", () => {
  let code = "";
  if (flag === 1) code += `import random\n`;
  let blocks = workspace.getTopBlocks(true);
  for (const block of blocks) {
    if (block?.outputConnection) {
      continue;
    }
    code += pythonGenerator.blockToCode(block) + "\n";
  }

  const encoded = encodeURIComponent(code);
  const url = `https://pythontutor.com/iframe-embed.html#code=${encoded}&py=3&curInstr=0`;

  container.innerHTML = `
    <iframe src="${url}" allowfullscreen></iframe>
  `;

  overlay.style.display = "block";
});

closeBtn.addEventListener("click", () => {
  overlay.style.display = "none";
  container.innerHTML = ""; // iframe破棄（メモリ対策）
});

const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", (e) => {
  e.stopPropagation();
  menu.classList.toggle("active");
});

document.addEventListener("click", () => {
  menu.classList.remove("active");
});

import { setQuestion1, printAnswer1 } from "./logic/exam/setQuestion1.js";
const listener1 = (event) => printAnswer1(workspace, event);
import { setQuestion2, printAnswer2 } from "./logic/exam/setQuestion2.js";
const listener2 = (event) => printAnswer2(workspace, event);
import { setQuestion3, printAnswer3 } from "./logic/exam/setQuestion3.js";
const listener3 = (event) => printAnswer3(workspace, event);

const toolboxDiv = document.querySelector(".blocklyToolboxDiv");
const q1Btn = document.getElementById("question1");
q1Btn.addEventListener("click", () => {
  toolboxDiv.classList.add("hidden");
  setQuestion1(workspace);
  workspace.addChangeListener(listener1);
});

const q2Btn = document.getElementById("question2");
q2Btn.addEventListener("click", () => {
  toolboxDiv.classList.add("hidden");
  setQuestion2(workspace);
  workspace.addChangeListener(listener2);
});

const q3Btn = document.getElementById("question3");
q3Btn.addEventListener("click", () => {
  toolboxDiv.classList.add("hidden");
  setQuestion3(workspace);
  workspace.addChangeListener(listener3);
});

const home = document.getElementById("home");

home.addEventListener("click", () => {
  toolboxDiv.classList.remove("hidden");
  workspace.options.moveOptions.scrollbars = true;
  workspace.options.moveOptions.drag = true;
  workspace.options.moveOptions.wheel = true;
  workspace.options.zoomOptions.controls = true;
  workspace.options.zoomOptions.wheel = true;
  workspace.options.zoomOptions.pinch = true;
  workspace.options.zoomOptions.minScale = 0.3;
  workspace.options.zoomOptions.maxScale = 3;
  workspace.clear();
  workspace.setScale(1);
  Blockly.svgResize(workspace);
  workspace.removeChangeListener(listener1);
  workspace.removeChangeListener(listener2);
  workspace.removeChangeListener(listener3);
});
