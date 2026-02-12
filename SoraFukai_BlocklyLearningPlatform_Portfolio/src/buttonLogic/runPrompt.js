import { getPageNumber, setHasChanged, setPages } from "../index.js";
const outputDiv = document.getElementById("output");
const firstBtn = document.getElementById("firstButton");
const prevBtn = document.getElementById("prevButton");
const nextBtn = document.getElementById("nextButton");
const lastBtn = document.getElementById("lastButton");
import { highlight } from "./highlight.js";
import { drawBox } from "./drawBox.js";

let promptResolver = null;
let valueCount = 0;
let workspace;

export function setWorkspace(target) {
  workspace = target;
}

function getInput() {
  return new Promise((resolve) => {
    promptResolver = resolve; //resolveを避難し、promptResolverが呼ばれるまで完了しない
  });
}

export async function runPrompt(pages, count) {
  valueCount = count;

  let pageNumber = getPageNumber();
  setPages(pages);
  setHasChanged(false);

  if (pageNumber < 0) {
    pageNumber = -1;
    outputDiv.innerText = "";
    firstBtn.disabled = true;
    prevBtn.disabled = true;
    nextBtn.disabled = false;
    lastBtn.disabled = false;
    highlight(null, workspace);
    drawBox({}, {});
  } else if (pageNumber >= pages.length - 1) {
    pageNumber = pages.length - 1;
    outputDiv.innerText = pages[pageNumber].formatCode();
    firstBtn.disabled = false;
    prevBtn.disabled = false;
    nextBtn.disabled = true;
    lastBtn.disabled = true;
    highlight(pages[pageNumber].getBlockId(), workspace);
    drawBox(pages[pageNumber].getVars(), pages[pageNumber].getProcedures());
  } else {
    outputDiv.innerText = pages[pageNumber].formatCode();
    firstBtn.disabled = false;
    prevBtn.disabled = false;
    nextBtn.disabled = false;
    lastBtn.disabled = false;
    highlight(pages[pageNumber].getBlockId(), workspace);
    drawBox(pages[pageNumber].getVars(), pages[pageNumber].getProcedures());
  }

  document.getElementById("pageNumber").innerText = `${pageNumber + 2}/${
    pages.length
  }`;

  const input = await getInput();
  return input;
}

export function resolvePrompt() {
  if (promptResolver) {
    const value = [];
    for (let i = 0; i < valueCount; i++) {
      value.push(window.prompt("入力してください"));
    }
    promptResolver(value);
    promptResolver = null;
  }
}
