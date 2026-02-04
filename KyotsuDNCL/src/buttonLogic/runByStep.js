import { runPrompt } from "./runPrompt.js";
import { jsGenerator } from "../generators/jsGenerator.js";
import { DNCLArraySubstituteAllBlock } from "../logic/definedBlocks/DNCL_array_substitute_all.js";
import { DNCLVariableSubstituteBlock } from "../logic/definedBlocks/DNCL_variable_substitute.js";
import { DNCLControlsIfBlock } from "../logic/definedBlocks/DNCL_controls_if.js";
import { DNCLIfelseItemBlock } from "../logic/definedBlocks/DNCL_controls_if.js";
import { DNCLElseBlock } from "../logic/definedBlocks/DNCL_controls_if.js";
import { DNCLControlsForBlock } from "../logic/definedBlocks/DNCL_controls_for.js";
import { DNCLControlsWhileBlock } from "../logic/definedBlocks/DNCL_controls_while.js";
import { DNCLTextPrintBlock } from "../logic/definedBlocks/DNCL_text_print.js";
import { DNCLTextPrintItemBlock } from "../logic/definedBlocks/DNCL_text_print.js";
import { DNCLArraySubstituteAllProcedureBlock } from "../logic/definedBlocks/DNCL_array_substitute_all_procedure.js";
import { DNCLVariableSubstituteProcedureBlock } from "../logic/definedBlocks/DNCL_variable_substitute_procedure.js";
import { DNCLControlsIfProcedureBlock } from "../logic/definedBlocks/DNCL_controls_if_procedure.js";
import { DNCLIfelseProcedureItemBlock } from "../logic/definedBlocks/DNCL_controls_if_procedure.js";
import { DNCLProcedureElseBlock } from "../logic/definedBlocks/DNCL_controls_if_procedure.js";
import { DNCLControlsForProcedureBlock } from "../logic/definedBlocks/DNCL_controls_for_procedure.js";
import { DNCLControlsWhileProcedureBlock } from "../logic/definedBlocks/DNCL_controls_while_procedure.js";
import { DNCLTextPrintProcedureBlock } from "../logic/definedBlocks/DNCL_text_print_procedure.js";
import { DNCLTextPrintProcedureItemBlock } from "../logic/definedBlocks/DNCL_text_print_procedure.js";
import { DNCLValueInputBlock } from "../logic/definedBlocks/DNCL_value_input.js";
import { DNCLValueInputProcedureBlock } from "../logic/definedBlocks/DNCL_value_input_procedure.js";
import {
  DNCLTextEnglishBlock,
  DNCLTextEnglishItemBlock,
} from "../logic/definedBlocks/DNCL_text_english.js";
import * as Blockly from "blockly";
import { DNCLArrayIndexBlock } from "../logic/definedBlocks/DNCL_array_index.js";
import { DNCLArrayIndexProcedureBlock } from "../logic/definedBlocks/DNCL_array_index_procedure.js";
import {
  DNCLTextEnglishProcedureBlock,
  DNCLTextEnglishProcedureItemBlock,
} from "../logic/definedBlocks/DNCL_text_english_procedure.js";

async function callRunPrompt(valueCount, pages) {
  let lastPage = pages.pop();
  if (lastPage) {
    pages.push(
      new PageModel(lastPage.getResultCode(), deepCopy(lastPage.getVars()), {
        ...lastPage.getProcedures(),
      }),
    );
    pages[pages.length - 1].setBlockId(lastPage.getBlockId());
    for (const [key, value] of Object.entries(
      pages[pages.length - 1].getProcedures(),
    )) {
      pages[pages.length - 1].setProcedure(
        key,
        value.block,
        deepCopy(value.obj),
      );
    }
  } else {
    lastPage = new PageModel("", {}, {});
  }

  const inputValue = await runPrompt(pages.concat([lastPage]), valueCount);
  return inputValue;
}

function getInputDescendants(block, includeShadow = true) {
  const result = [];

  function dfs(b) {
    if (b.outputConnection) {
      result.push(b);
    }

    for (const input of b.inputList) {
      if (input.type !== 1) {
        continue;
      }
      const child = input.connection?.targetBlock();
      if (child) {
        dfs(child);
      }
    }
  }

  dfs(block);

  return includeShadow ? result : result.filter((b) => !b.isShadow());
}

//式ブロックが代入される前提
function checkPerfection(block, includeShadow = true) {
  function dfs(b) {
    for (const input of b.inputList) {
      if (input.type !== 1) {
        continue;
      }
      const child = input.connection?.targetBlock();
      if (child) {
        if (child.isShadow() && !includeShadow) {
          throw new Error("プログラムが不完全です");
        }
        dfs(child);
      } else {
        throw new Error("プログラムが不完全です");
      }
    }
  }

  dfs(block);
}

function countInput(block) {
  let valueCount = 0;
  const allInputs = getInputDescendants(block);
  for (const input of allInputs) {
    if (
      input.type === DNCLValueInputBlock.getType() ||
      input.type === DNCLValueInputProcedureBlock.getType()
    ) {
      valueCount++;
    }
  }
  return valueCount;
}

function evalCondition(expr, vars) {
  return Function("vars", `with (vars) { return (${expr}); }`)(vars);
}

function execAssignment(name, index, expr, vars) {
  const value = evalCondition(expr, vars);

  if (index.length === 0) {
    vars[name] = value;
    return;
  }

  if (!vars[name]) {
    throw new Error("配列が初期化されていません");
  }

  let target = vars[name];

  for (let i = 0; i < index.length - 1; i++) {
    const idx = evalCondition(index[i], vars);

    if (target[idx] === undefined) {
      throw new Error("配列の要素が初期化されていません");
    }

    target = target[idx];
  }

  const lastIndex = evalCondition(index[index.length - 1], vars);

  target[lastIndex] = value;
}

class PageModel {
  #blockId;
  #resultCode;
  #vars;
  #procedures;

  constructor(resultCode, vars, procedures) {
    this.#resultCode = resultCode;
    this.#vars = vars;
    this.#procedures = procedures;
  }

  getBlockId() {
    return this.#blockId;
  }

  setBlockId(blockId) {
    this.#blockId = blockId;
  }

  getResultCode() {
    return this.#resultCode;
  }

  addResultCode(code) {
    this.#resultCode += code;
  }

  getVars() {
    return this.#vars;
  }

  setProcedure(name, block, obj) {
    this.#procedures[name] = { block: block, obj: obj };
  }

  getProcedures() {
    return this.#procedures;
  }

  getProcedureVars(name) {
    return this.#procedures[name]["obj"];
  }

  getProcedureBlock(name) {
    return this.#procedures[name]["block"];
  }

  formatCode() {
    return this.#resultCode;
  }
}

let workspace;

export function setWorkspaceInStep(target) {
  workspace = target;
}

function collectInputBlocks(block, list = []) {
  for (const input of block.inputList || []) {
    const target = input.connection?.targetBlock();
    if (!target) continue;

    collectInputBlocks(target, list);

    if (
      target.type === DNCLValueInputBlock.getType() ||
      target.type === DNCLValueInputProcedureBlock.getType()
    ) {
      list.push(target);
    }
  }
  return list;
}

function replaceInputWithString(workspace, inputBlocks, inputValues) {
  const replaced = [];

  inputBlocks.forEach((blk, i) => {
    const parent = blk.getParent();
    if (!parent) return;

    const input = parent.getInputWithBlock(blk);
    if (!input) return;

    // 新しい文字列ブロックを作る
    const strBlock = workspace.newBlock(DNCLTextEnglishBlock.getType()); // or DNCL_text
    // 1要素の文字列にする
    strBlock.itemCount_ = 1;
    strBlock.updateShape_();
    strBlock.setFieldValue(
      inputValues[i],
      DNCLTextEnglishItemBlock.getItem(0) + 0,
    );
    strBlock.initSvg();
    strBlock.render();

    // 接続を差し替える
    const conn = input.connection;
    conn.disconnect();
    conn.connect(strBlock.outputConnection);

    replaced.push({ old: blk, parent, input, strBlock });
  });

  return replaced; // 後で戻す用
}

function replaceInputWithStringProcedure(workspace, inputBlocks, inputValues) {
  const replaced = [];

  inputBlocks.forEach((blk, i) => {
    const parent = blk.getParent();
    if (!parent) return;

    const input = parent.getInputWithBlock(blk);
    if (!input) return;

    // 新しい文字列ブロックを作る
    const strBlock = workspace.newBlock(
      DNCLTextEnglishProcedureBlock.getType(),
    ); // or DNCL_text
    // 1要素の文字列にする
    strBlock.itemCount_ = 1;
    strBlock.updateShape_();
    strBlock.setFieldValue(
      inputValues[i],
      DNCLTextEnglishProcedureItemBlock.getItem(0) + 0,
    );
    strBlock.initSvg();
    strBlock.render();

    // 接続を差し替える
    const conn = input.connection;
    conn.disconnect();
    conn.connect(strBlock.outputConnection);

    replaced.push({ old: blk, parent, input, strBlock });
  });

  return replaced; // 後で戻す用
}

function restoreInputs(replacedInfo) {
  for (const r of replacedInfo) {
    const { parent, input, old, strBlock } = r;

    input.connection.disconnect();
    input.connection.connect(old.outputConnection);

    strBlock.dispose(false);
  }
}

function deepCopy(obj) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    if (Array.isArray(value)) {
      result[key] = structuredClone(value);
    } else {
      result[key] = value;
    }
  }
  return result;
}

function getNewPage(pages) {
  let lastPage = pages.pop();
  if (lastPage) {
    pages.push(
      new PageModel(lastPage.getResultCode(), deepCopy(lastPage.getVars()), {}),
    );
    pages[pages.length - 1].setBlockId(lastPage.getBlockId());
  } else {
    lastPage = new PageModel("", {}, {});
  }
  return lastPage;
}

function getNewPageProcedure(pages, block) {
  let lastPage = pages.pop();
  if (lastPage) {
    pages.push(
      new PageModel(lastPage.getResultCode(), deepCopy(lastPage.getVars()), {
        ...lastPage.getProcedures(),
      }),
    );
    pages[pages.length - 1].setBlockId(lastPage.getBlockId());
  } else {
    lastPage = new PageModel("", {}, {});
    return lastPage;
  }

  let params = deepCopy(
    pages[pages.length - 1].getProcedureVars(
      block.getRootBlock().getField("NAME").getValue(),
    ),
  );
  pages[pages.length - 1].setProcedure(
    block.getRootBlock().getField("NAME").getValue(),
    block.getRootBlock(),
    params,
  );

  return lastPage;
}

const execRun = {
  [DNCLControlsIfBlock.getType()]: async (block, pages) => {
    const input1 = block.getInput(DNCLControlsIfBlock.getArgs().args0[0].name);
    const cond = input1.connection?.targetBlock();
    const input2 = block.getInput(DNCLControlsIfBlock.getArgs().args1[0].name);
    const state = input2.connection?.targetBlock();

    if (!cond || !state) {
      throw new Error("プログラムが不完全です");
    }
    checkPerfection(cond);

    let lastPage = getNewPage(pages);

    const count = countInput(cond);
    let result = false;
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(cond);

      const replacedInfo = replaceInputWithString(
        workspace,
        inputs,
        inputValue,
      );

      const code = jsGenerator.blockToCode(cond)[0];
      result = evalCondition(code, lastPage.getVars());
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      const code = jsGenerator.blockToCode(cond)[0];
      result = evalCondition(code, lastPage.getVars());
    }

    //ifに入るかどうか
    lastPage.setBlockId(cond.id);
    pages.push(lastPage);

    if (result) {
      await runByStep(state, pages);
      return;
    }

    lastPage = getNewPage(pages);

    let i = 0;
    let input3 = block.getInput(DNCLIfelseItemBlock.getItem(0) + i);
    while (input3) {
      const c = input3.connection?.targetBlock();
      const input4 = block.getInput(DNCLIfelseItemBlock.getItem(1) + i);
      const s = input4.connection?.targetBlock();
      if (!c || !s) {
        throw new Error("プログラムが不完全です");
      }
      checkPerfection(c);
      const count2 = countInput(c);
      let result2 = false;
      if (count2 > 0) {
        let inputValue2 = await callRunPrompt(count2, pages);
        Blockly.Events.disable();
        const inputs2 = collectInputBlocks(c);

        const replacedInfo2 = replaceInputWithString(
          workspace,
          inputs2,
          inputValue2,
        );

        const code2 = jsGenerator.blockToCode(c)[0];
        result2 = evalCondition(code2, lastPage.getVars());
        restoreInputs(replacedInfo2);
        Blockly.Events.enable();
      } else {
        const code2 = jsGenerator.blockToCode(c)[0];
        result2 = evalCondition(code2, lastPage.getVars());
      }

      //ifに入るかどうか
      lastPage.setBlockId(c.id);
      pages.push(lastPage);

      if (result2) {
        await runByStep(s, pages);
        return;
      }

      lastPage = getNewPage(pages);
      i++;
      input3 = block.getInput(DNCLIfelseItemBlock.getItem(0) + i);
    }

    const input5 = block.getInput(DNCLElseBlock.getItem(0));
    if (input5) {
      const s = input5.connection?.targetBlock();
      if (!s) {
        throw new Error("プログラムが不完全です");
      }
      await runByStep(s, pages);
    }
  },

  [DNCLControlsWhileBlock.getType()]: async (block, pages) => {
    const input1 = block.getInput(
      DNCLControlsWhileBlock.getArgs().args0[0].name,
    );
    const cond = input1.connection?.targetBlock();
    const input2 = block.getInput(
      DNCLControlsWhileBlock.getArgs().args1[0].name,
    );
    const state = input2.connection?.targetBlock();

    if (!cond || !state) {
      throw new Error("プログラムが不完全です");
    }
    checkPerfection(cond);

    let lastPage = getNewPage(pages);

    const count = countInput(cond);
    let result = false;
    if (count > 0) {
      const inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(cond);

      const replacedInfo = replaceInputWithString(
        workspace,
        inputs,
        inputValue,
      );

      const code = jsGenerator.blockToCode(cond)[0];
      result = evalCondition(code, lastPage.getVars());
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      const code = jsGenerator.blockToCode(cond)[0];
      result = evalCondition(code, lastPage.getVars());
    }

    //whileに入るかどうか
    lastPage.setBlockId(block.id);
    pages.push(lastPage);

    while (result) {
      if (pages.length > 1000) {
        throw new Error("実行時間が長すぎます");
      }

      await runByStep(state, pages);

      //whileを続けるか
      lastPage = getNewPage(pages);

      result = false;
      if (count > 0) {
        const inputValue = await callRunPrompt(count, pages);
        Blockly.Events.disable();
        const inputs = collectInputBlocks(cond);

        const replacedInfo = replaceInputWithString(
          workspace,
          inputs,
          inputValue,
        );

        const code = jsGenerator.blockToCode(cond)[0];
        result = evalCondition(code, lastPage.getVars());
        restoreInputs(replacedInfo);
        Blockly.Events.enable();
      } else {
        const code = jsGenerator.blockToCode(cond)[0];
        result = evalCondition(code, lastPage.getVars());
      }

      lastPage.setBlockId(block.id);
      pages.push(lastPage);
    }
  },

  [DNCLControlsForBlock.getType()]: async (block, pages) => {
    const input1 = block.getInput(DNCLControlsForBlock.getArgs().args0[0].name);
    const cond = input1.connection?.targetBlock();
    const input2 = block.getInput(DNCLControlsForBlock.getArgs().args0[1].name);
    const f = input2.connection?.targetBlock();
    const input3 = block.getInput(DNCLControlsForBlock.getArgs().args0[2].name);
    const t = input3.connection?.targetBlock();
    const input4 = block.getInput(DNCLControlsForBlock.getArgs().args0[3].name);
    const s = input4.connection?.targetBlock();
    const input5 = block.getInput(DNCLControlsForBlock.getArgs().args1[0].name);
    const state = input5.connection?.targetBlock();

    if (!cond || !f || !t || !s || !state) {
      throw new Error("プログラムが不完全です");
    }
    checkPerfection(cond);
    checkPerfection(f);
    checkPerfection(t);
    checkPerfection(s);

    let lastPage = getNewPage(pages);

    const count = countInput(block);
    let name, from, to, step;
    let index = [];
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(block);

      const replacedInfo = replaceInputWithString(
        workspace,
        inputs,
        inputValue,
      );

      if (cond.type === DNCLArrayIndexBlock.getType()) {
        const childList = cond.inputList.map((v) =>
          v.connection?.targetBlock(),
        );
        index = childList
          .map((v) => jsGenerator.blockToCode(v)[0])
          .filter((v) => v !== undefined);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(cond)[0];
      }
      from = jsGenerator.blockToCode(f)[0];
      to = jsGenerator.blockToCode(t)[0];
      step = jsGenerator.blockToCode(s)[0];
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      if (cond.type === DNCLArrayIndexBlock.getType()) {
        const childList = cond.inputList.map((v) =>
          v.connection?.targetBlock(),
        );
        index = childList
          .map((v) => jsGenerator.blockToCode(v)[0])
          .filter((v) => v !== undefined);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(cond)[0];
      }
      from = jsGenerator.blockToCode(f)[0];
      to = jsGenerator.blockToCode(t)[0];
      step = jsGenerator.blockToCode(s)[0];
    }

    //forの最初の代入
    execAssignment(name, index, from, lastPage.getVars());
    lastPage.setBlockId(block.id);
    pages.push(lastPage);

    while (evalCondition(`${name} <= ${to}`, lastPage.getVars())) {
      if (pages.length > 1000) {
        throw new Error("実行時間が長すぎます");
      }

      await runByStep(state, pages);
      lastPage = getNewPage(pages);
      let indexName = `${name}`;
      for (const element of index) {
        indexName += `[${element}]`;
      }
      //forの変数を増やす
      execAssignment(name, index, `${indexName} + ${step}`, lastPage.getVars());
      lastPage.setBlockId(block.id);
      pages.push(lastPage);
    }
  },

  [DNCLTextPrintBlock.getType()]: async (block, pages) => {
    let lastPage = getNewPage(pages);

    const count = countInput(block);
    const codeList = [];
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(block);

      const replacedInfo = replaceInputWithString(
        workspace,
        inputs,
        inputValue,
      );

      let i = 0;
      let input = block.getInput(DNCLTextPrintItemBlock.getItem(0) + i);
      while (input) {
        const value = input.connection?.targetBlock();
        if (!value) {
          throw new Error("プログラムが不完全です");
        }
        checkPerfection(value);

        const code = jsGenerator.blockToCode(value)[0];
        codeList.push(code);
        i++;
        input = block.getInput(DNCLTextPrintItemBlock.getItem(0) + i);
      }
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      let i = 0;
      let input = block.getInput(DNCLTextPrintItemBlock.getItem(0) + i);
      while (input) {
        const value = input.connection?.targetBlock();
        if (!value) {
          throw new Error("プログラムが不完全です");
        }
        checkPerfection(value);

        const code = jsGenerator.blockToCode(value)[0];
        codeList.push(code);
        i++;
        input = block.getInput(DNCLTextPrintItemBlock.getItem(0) + i);
      }
    }

    for (const k in codeList) {
      const inputValue = evalCondition(codeList[k], lastPage.getVars());
      codeList[k] = Array.isArray(inputValue)
        ? JSON.stringify(inputValue)
        : String(inputValue);
    }

    if (codeList.length === 0) {
      codeList.push('""');
    }

    lastPage.addResultCode(codeList.join(" ") + "\n");
    lastPage.setBlockId(block.id);
    pages.push(lastPage);
  },

  [DNCLVariableSubstituteBlock.getType()]: async (block, pages) => {
    const input1 = block.getInput(
      DNCLVariableSubstituteBlock.getArgs().args0[0].name,
    );
    const cond = input1.connection?.targetBlock();
    const input2 = block.getInput(
      DNCLVariableSubstituteBlock.getArgs().args0[1].name,
    );
    const value = input2.connection?.targetBlock();

    if (!cond || !value) {
      throw new Error("プログラムが不完全です");
    }
    checkPerfection(cond);
    checkPerfection(value);

    let lastPage = getNewPage(pages);
    for (const [key, parameters] of Object.entries(lastPage.getProcedures())) {
      lastPage.setProcedure(key, parameters.block, {});
    }

    const count = countInput(block);
    let name, expr;
    let index = [];
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(block);

      const replacedInfo = replaceInputWithString(
        workspace,
        inputs,
        inputValue,
      );

      const c = input1.connection?.targetBlock();
      const v = input2.connection?.targetBlock();
      expr = jsGenerator.blockToCode(v)[0];
      if (c.type === DNCLArrayIndexBlock.getType()) {
        const childList = c.inputList
          .map((v) => v.connection?.targetBlock())
          .filter((v) => v !== undefined);
        index = childList.map((v) => jsGenerator.blockToCode(v)[0]);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(c)[0];
      }
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      expr = jsGenerator.blockToCode(value)[0];
      if (cond.type === DNCLArrayIndexBlock.getType()) {
        const childList = cond.inputList.map((v) =>
          v.connection?.targetBlock(),
        );
        index = childList
          .map((v) => jsGenerator.blockToCode(v)[0])
          .filter((v) => v !== undefined);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(cond)[0];
      }
    }

    execAssignment(name, index, expr, lastPage.getVars());
    lastPage.setBlockId(block.id);
    pages.push(lastPage);
  },

  [DNCLArraySubstituteAllBlock.getType()]: async (block, pages) => {
    const input1 = block.getInput(
      DNCLArraySubstituteAllBlock.getArgs().args0[0].name,
    );
    const cond = input1.connection?.targetBlock();
    const input2 = block.getInput(
      DNCLArraySubstituteAllBlock.getArgs().args0[1].name,
    );
    const value = input2.connection?.targetBlock();

    if (!cond || !value) {
      throw new Error("プログラムが不完全です");
    }
    checkPerfection(cond);
    checkPerfection(value);

    let lastPage = getNewPage(pages);
    for (const [key, parameters] of Object.entries(lastPage.getProcedures())) {
      lastPage.setProcedure(key, parameters.block, {});
    }

    const count = countInput(block);
    let name, expr;
    let index = [];
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(block);

      const replacedInfo = replaceInputWithString(
        workspace,
        inputs,
        inputValue,
      );

      const c = input1.connection?.targetBlock();
      const v = input2.connection?.targetBlock();
      expr = jsGenerator.blockToCode(v)[0];
      if (c.type === DNCLArrayIndexBlock.getType()) {
        const childList = c.inputList
          .map((v) => v.connection?.targetBlock())
          .filter((v) => v !== undefined);
        index = childList.map((v) => jsGenerator.blockToCode(v)[0]);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(c)[0];
      }
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      expr = jsGenerator.blockToCode(value)[0];
      if (cond.type === DNCLArrayIndexBlock.getType()) {
        const childList = cond.inputList
          .map((v) => v.connection?.targetBlock())
          .filter((v) => v !== undefined);
        index = childList.map((v) => jsGenerator.blockToCode(v)[0]);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(cond)[0];
      }
    }

    let indexName = `${name}`;
    for (const element of index) {
      indexName += `[${element}]`;
    }
    execAssignment(
      name,
      index,
      `${indexName}.map(_ => ${expr})`,
      lastPage.getVars(),
    );
    lastPage.setBlockId(block.id);
    pages.push(lastPage);
  },

  [DNCLControlsIfProcedureBlock.getType()]: async (block, pages) => {
    const functionName = block.getRootBlock().getField("NAME").getValue();
    const input1 = block.getInput(
      DNCLControlsIfProcedureBlock.getArgs().args0[0].name,
    );
    const cond = input1.connection?.targetBlock();
    const input2 = block.getInput(
      DNCLControlsIfProcedureBlock.getArgs().args1[0].name,
    );
    const state = input2.connection?.targetBlock();

    if (!cond || !state) {
      throw new Error("プログラムが不完全です");
    }
    checkPerfection(cond);

    let lastPage = getNewPageProcedure(pages, block);

    const count = countInput(cond);
    let result = false;
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(cond);

      const replacedInfo = replaceInputWithStringProcedure(
        workspace,
        inputs,
        inputValue,
      );

      const code = jsGenerator.blockToCode(cond)[0];
      result = evalCondition(code, lastPage.getProcedureVars(functionName));
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      const code = jsGenerator.blockToCode(cond)[0];
      result = evalCondition(code, lastPage.getProcedureVars(functionName));
    }

    //ifに入るかどうか
    lastPage.setBlockId(cond.id);
    pages.push(lastPage);

    if (result) {
      await runByStep(state, pages);
      return;
    }

    lastPage = getNewPageProcedure(pages, block);

    let i = 0;
    let input3 = block.getInput(DNCLIfelseProcedureItemBlock.getItem(0) + i);
    while (input3) {
      const c = input3.connection?.targetBlock();
      const input4 = block.getInput(
        DNCLIfelseProcedureItemBlock.getItem(1) + i,
      );
      const s = input4.connection?.targetBlock();
      if (!c || !s) {
        throw new Error("プログラムが不完全です");
      }
      checkPerfection(c);
      const count2 = countInput(c);
      let result2 = false;
      if (count2 > 0) {
        let inputValue2 = await callRunPrompt(count2, pages);
        Blockly.Events.disable();
        const inputs2 = collectInputBlocks(c);

        const replacedInfo2 = replaceInputWithStringProcedure(
          workspace,
          inputs2,
          inputValue2,
        );

        const code2 = jsGenerator.blockToCode(c)[0];
        result2 = evalCondition(code2, lastPage.getProcedureVars(functionName));
        restoreInputs(replacedInfo2);
        Blockly.Events.enable();
      } else {
        const code2 = jsGenerator.blockToCode(c)[0];
        result2 = evalCondition(code2, lastPage.getProcedureVars(functionName));
      }

      //ifに入るかどうか
      lastPage.setBlockId(c.id);
      pages.push(lastPage);

      if (result2) {
        await runByStep(s, pages);
        return;
      }

      lastPage = getNewPageProcedure(pages, block);
      i++;
      input3 = block.getInput(DNCLIfelseProcedureItemBlock.getItem(0) + i);
    }

    const input5 = block.getInput(DNCLProcedureElseBlock.getItem(0));
    if (input5) {
      const s = input5.connection?.targetBlock();
      if (!s) {
        throw new Error("プログラムが不完全です");
      }
      await runByStep(s, pages);
    }
  },

  [DNCLControlsWhileProcedureBlock.getType()]: async (block, pages) => {
    const functionName = block.getRootBlock().getField("NAME").getValue();
    const input1 = block.getInput(
      DNCLControlsWhileProcedureBlock.getArgs().args0[0].name,
    );
    const cond = input1.connection?.targetBlock();
    const input2 = block.getInput(
      DNCLControlsWhileProcedureBlock.getArgs().args1[0].name,
    );
    const state = input2.connection?.targetBlock();

    if (!cond || !state) {
      throw new Error("プログラムが不完全です");
    }
    checkPerfection(cond);

    let lastPage = getNewPageProcedure(pages, block);

    const count = countInput(cond);
    let result = false;
    if (count > 0) {
      const inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(cond);

      const replacedInfo = replaceInputWithStringProcedure(
        workspace,
        inputs,
        inputValue,
      );

      const code = jsGenerator.blockToCode(cond)[0];
      result = evalCondition(code, lastPage.getProcedureVars(functionName));
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      const code = jsGenerator.blockToCode(cond)[0];
      result = evalCondition(code, lastPage.getProcedureVars(functionName));
    }

    //whileに入るかどうか
    lastPage.setBlockId(block.id);
    pages.push(lastPage);

    while (result) {
      if (pages.length > 1000) {
        throw new Error("実行時間が長すぎます");
      }

      await runByStep(state, pages);

      //whileを続けるか
      lastPage = getNewPageProcedure(pages, block);

      lastPage.setBlockId(block.id);
      pages.push(lastPage);

      result = false;
      if (count > 0) {
        const inputValue = await callRunPrompt(count, pages);
        Blockly.Events.disable();
        const inputs = collectInputBlocks(cond);

        const replacedInfo = replaceInputWithStringProcedure(
          workspace,
          inputs,
          inputValue,
        );

        const code = jsGenerator.blockToCode(cond)[0];
        result = evalCondition(code, lastPage.getProcedureVars(functionName));
        restoreInputs(replacedInfo);
        Blockly.Events.enable();
      } else {
        const code = jsGenerator.blockToCode(cond)[0];
        result = evalCondition(code, lastPage.getProcedureVars(functionName));
      }
    }
  },

  [DNCLControlsForProcedureBlock.getType()]: async (block, pages) => {
    const functionName = block.getRootBlock().getField("NAME").getValue();
    const input1 = block.getInput(
      DNCLControlsForProcedureBlock.getArgs().args0[0].name,
    );
    const cond = input1.connection?.targetBlock();
    const input2 = block.getInput(
      DNCLControlsForProcedureBlock.getArgs().args0[1].name,
    );
    const f = input2.connection?.targetBlock();
    const input3 = block.getInput(
      DNCLControlsForProcedureBlock.getArgs().args0[2].name,
    );
    const t = input3.connection?.targetBlock();
    const input4 = block.getInput(
      DNCLControlsForProcedureBlock.getArgs().args0[3].name,
    );
    const s = input4.connection?.targetBlock();
    const input5 = block.getInput(
      DNCLControlsForProcedureBlock.getArgs().args1[0].name,
    );
    const state = input5.connection?.targetBlock();

    if (!cond || !f || !t || !s || !state) {
      throw new Error("プログラムが不完全です");
    }
    checkPerfection(cond);
    checkPerfection(f);
    checkPerfection(t);
    checkPerfection(s);

    let lastPage = getNewPageProcedure(pages, block);

    const count = countInput(block);
    let name, from, to, step;
    let index = [];
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(block);

      const replacedInfo = replaceInputWithStringProcedure(
        workspace,
        inputs,
        inputValue,
      );

      if (cond.type === DNCLArrayIndexProcedureBlock.getType()) {
        const childList = cond.inputList.map((v) =>
          v.connection?.targetBlock(),
        );
        index = childList
          .map((v) => jsGenerator.blockToCode(v)[0])
          .filter((v) => v !== undefined);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(cond)[0];
      }
      from = jsGenerator.blockToCode(f)[0];
      to = jsGenerator.blockToCode(t)[0];
      step = jsGenerator.blockToCode(s)[0];
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      if (cond.type === DNCLArrayIndexProcedureBlock.getType()) {
        const childList = cond.inputList.map((v) =>
          v.connection?.targetBlock(),
        );
        index = childList
          .map((v) => jsGenerator.blockToCode(v)[0])
          .filter((v) => v !== undefined);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(cond)[0];
      }
      from = jsGenerator.blockToCode(f)[0];
      to = jsGenerator.blockToCode(t)[0];
      step = jsGenerator.blockToCode(s)[0];
    }

    //forの最初の代入
    execAssignment(name, index, from, lastPage.getProcedureVars(functionName));
    lastPage.setBlockId(block.id);
    pages.push(lastPage);

    while (
      evalCondition(`${name} <= ${to}`, lastPage.getProcedureVars(functionName))
    ) {
      if (pages.length > 1000) {
        throw new Error("実行時間が長すぎます");
      }

      await runByStep(state, pages);
      lastPage = getNewPageProcedure(pages, block);
      let indexName = `${name}`;
      for (const element of index) {
        indexName += `[${element}]`;
      }
      //forの変数を増やす
      execAssignment(
        name,
        index,
        `${indexName} + ${step}`,
        lastPage.getProcedureVars(functionName),
      );
      lastPage.setBlockId(block.id);
      pages.push(lastPage);
    }
  },

  [DNCLTextPrintProcedureBlock.getType()]: async (block, pages) => {
    const functionName = block.getRootBlock().getField("NAME").getValue();
    let lastPage = getNewPageProcedure(pages, block);

    const count = countInput(block);
    const codeList = [];
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(block);

      const replacedInfo = replaceInputWithStringProcedure(
        workspace,
        inputs,
        inputValue,
      );

      let i = 0;
      let input = block.getInput(
        DNCLTextPrintProcedureItemBlock.getItem(0) + i,
      );
      while (input) {
        const value = input.connection?.targetBlock();
        if (!value) {
          throw new Error("プログラムが不完全です");
        }
        checkPerfection(value);

        const code = jsGenerator.blockToCode(value)[0];
        codeList.push(code);
        i++;
        input = block.getInput(DNCLTextPrintProcedureItemBlock.getItem(0) + i);
      }
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      let i = 0;
      let input = block.getInput(
        DNCLTextPrintProcedureItemBlock.getItem(0) + i,
      );
      while (input) {
        const value = input.connection?.targetBlock();
        if (!value) {
          throw new Error("プログラムが不完全です");
        }
        checkPerfection(value);

        const code = jsGenerator.blockToCode(value)[0];
        codeList.push(code);
        i++;
        input = block.getInput(DNCLTextPrintProcedureItemBlock.getItem(0) + i);
      }
    }

    for (const k in codeList) {
      const inputValue = evalCondition(
        codeList[k],
        lastPage.getProcedureVars(functionName),
      );
      codeList[k] = Array.isArray(inputValue)
        ? JSON.stringify(inputValue)
        : String(inputValue);
    }

    if (codeList.length === 0) {
      codeList.push('""');
    }

    lastPage.addResultCode(codeList.join(" ") + "\n");
    lastPage.setBlockId(block.id);
    pages.push(lastPage);
  },

  [DNCLVariableSubstituteProcedureBlock.getType()]: async (block, pages) => {
    const functionName = block.getRootBlock().getField("NAME").getValue();
    const input1 = block.getInput(
      DNCLVariableSubstituteProcedureBlock.getArgs().args0[0].name,
    );
    const cond = input1.connection?.targetBlock();
    const input2 = block.getInput(
      DNCLVariableSubstituteProcedureBlock.getArgs().args0[1].name,
    );
    const value = input2.connection?.targetBlock();

    if (!cond || !value) {
      throw new Error("プログラムが不完全です");
    }
    checkPerfection(cond);
    checkPerfection(value);

    let lastPage = getNewPageProcedure(pages, block);

    const count = countInput(block);
    let name, expr;
    let index = [];
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(block);

      const replacedInfo = replaceInputWithStringProcedure(
        workspace,
        inputs,
        inputValue,
      );

      const c = input1.connection?.targetBlock();
      const v = input2.connection?.targetBlock();
      expr = jsGenerator.blockToCode(v)[0];
      if (c.type === DNCLArrayIndexProcedureBlock.getType()) {
        const childList = c.inputList
          .map((v) => v.connection?.targetBlock())
          .filter((v) => v !== undefined);
        index = childList.map((v) => jsGenerator.blockToCode(v)[0]);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(c)[0];
      }
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      expr = jsGenerator.blockToCode(value)[0];
      if (cond.type === DNCLArrayIndexProcedureBlock.getType()) {
        const childList = cond.inputList.map((v) =>
          v.connection?.targetBlock(),
        );
        index = childList
          .map((v) => jsGenerator.blockToCode(v)[0])
          .filter((v) => v !== undefined);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(cond)[0];
      }
    }

    execAssignment(name, index, expr, lastPage.getProcedureVars(functionName));
    lastPage.setBlockId(block.id);
    pages.push(lastPage);
  },

  [DNCLArraySubstituteAllProcedureBlock.getType()]: async (block, pages) => {
    const functionName = block.getRootBlock().getField("NAME").getValue();
    const input1 = block.getInput(
      DNCLArraySubstituteAllProcedureBlock.getArgs().args0[0].name,
    );
    const cond = input1.connection?.targetBlock();
    const input2 = block.getInput(
      DNCLArraySubstituteAllProcedureBlock.getArgs().args0[1].name,
    );
    const value = input2.connection?.targetBlock();

    if (!cond || !value) {
      throw new Error("プログラムが不完全です");
    }
    checkPerfection(cond);
    checkPerfection(value);

    let lastPage = getNewPageProcedure(pages, block);

    const count = countInput(block);
    let name, expr;
    let index = [];
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(block);

      const replacedInfo = replaceInputWithStringProcedure(
        workspace,
        inputs,
        inputValue,
      );

      const c = input1.connection?.targetBlock();
      const v = input2.connection?.targetBlock();
      expr = jsGenerator.blockToCode(v)[0];
      if (c.type === DNCLArrayIndexProcedureBlock.getType()) {
        const childList = c.inputList
          .map((v) => v.connection?.targetBlock())
          .filter((v) => v !== undefined);
        index = childList.map((v) => jsGenerator.blockToCode(v)[0]);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(c)[0];
      }
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      expr = jsGenerator.blockToCode(value)[0];
      if (cond.type === DNCLArrayIndexProcedureBlock.getType()) {
        const childList = cond.inputList
          .map((v) => v.connection?.targetBlock())
          .filter((v) => v !== undefined);
        index = childList.map((v) => jsGenerator.blockToCode(v)[0]);
        name = index[0];
        index.shift();
      } else {
        name = jsGenerator.blockToCode(cond)[0];
      }
    }

    let indexName = `${name}`;
    for (const element of index) {
      indexName += `[${element}]`;
    }
    execAssignment(
      name,
      index,
      `${indexName}.map(_ => ${expr})`,
      lastPage.getProcedureVars(functionName),
    );
    lastPage.setBlockId(block.id);
    pages.push(lastPage);
  },

  ["DNCL_procedure"]: async (block, pages) => {
    let lastPage = getNewPage(pages);

    const name = block.getField("NAME").getValue();
    const vars = {};
    let i = 0;
    let input = block.getInput("ITEM" + i);
    while (input) {
      const value = input.connection?.targetBlock();
      if (!value) {
        throw new Error("プログラムが不完全です");
      }
      checkPerfection(value);
      const argName = jsGenerator.blockToCode(value)[0];
      vars[argName] = undefined;
      i++;
      input = block.getInput("ITEM" + i);
    }

    const state = block.getInput("BODY")?.connection?.targetBlock();
    if (!state) {
      throw new Error("プログラムが不完全です");
    }

    lastPage.setProcedure(name, block, vars);
    lastPage.setBlockId(block.id);
    pages.push(lastPage);
  },

  ["DNCL_procedure_call"]: async (block, pages) => {
    let lastPage = getNewPage(pages);
    const name = block.getField("NAME").getValue();
    const procedureDefinition = lastPage.getProcedureBlock(name);
    if (!procedureDefinition) {
      throw new Error("定義されていない関数が呼び出されました");
    }

    const count = countInput(block);
    const codeList = [];
    if (count > 0) {
      let inputValue = await callRunPrompt(count, pages);
      Blockly.Events.disable();
      const inputs = collectInputBlocks(block);

      const replacedInfo = replaceInputWithString(
        workspace,
        inputs,
        inputValue,
      );

      let i = 0;
      let input = block.getInput("ITEM" + i);
      while (input) {
        const value = input.connection?.targetBlock();
        if (!value) {
          throw new Error("プログラムが不完全です");
        }
        checkPerfection(value);

        const code = jsGenerator.blockToCode(value)[0];
        codeList.push(code);
        i++;
        input = block.getInput("ITEM" + i);
      }
      restoreInputs(replacedInfo);
      Blockly.Events.enable();
    } else {
      let i = 0;
      let input = block.getInput("ITEM" + i);
      while (input) {
        const value = input.connection?.targetBlock();
        if (!value) {
          throw new Error("プログラムが不完全です");
        }
        checkPerfection(value);

        const code = jsGenerator.blockToCode(value)[0];
        codeList.push(code);
        i++;
        input = block.getInput("ITEM" + i);
      }
    }

    lastPage.setBlockId(block.id);
    pages.push(lastPage);

    lastPage = getNewPage(pages);

    for (const k in codeList) {
      execAssignment(
        jsGenerator.blockToCode(
          procedureDefinition.getInput("ITEM" + k).connection?.targetBlock(),
        )[0],
        [],
        codeList[k],
        lastPage.getProcedureVars(name),
      );
    }

    lastPage.setBlockId(procedureDefinition.id);
    pages.push(lastPage);

    const state = procedureDefinition
      .getInput("BODY")
      .connection?.targetBlock();
    if (!state) {
      throw new Error("プログラムが不完全です");
    }
    await runByStep(state, pages);
  },
};

export async function runByStep(block, pages = []) {
  if (block?.outputConnection) {
    return pages;
  }

  while (block) {
    let type = block.type;
    if (type.startsWith("DNCL_procedure")) {
      if (block.getInput("BODY")) {
        type = "DNCL_procedure";
      } else {
        type = "DNCL_procedure_call";
      }
    }
    await execRun[type](block, pages);
    block = block.getNextBlock();
  }

  return pages;
}
