/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

/*
This toolbox contains nearly every single built-in block that Blockly offers,
in addition to the custom block 'add_text' this sample app adds.
You probably don't need every single block, and should consider either rewriting
your toolbox from scratch, or carefully choosing whether you need each block
listed here.
*/

const { blockList } = require("./logic/blockDefenition");

function makeToolbox() {
  let toolboxObj = { kind: "categoryToolbox" };
  let categoryArr = []; 
  for (let category in blockList) {
    let categoryObj = blockList[category].getToolboxObj();
    categoryArr.push(categoryObj);
  }
  toolboxObj["contents"] = categoryArr;
  return toolboxObj;
}

// ツールボックス（定義したブロックを表示する画面左の領域）
export const toolbox = makeToolbox();
