/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

// Create a custom block called 'add_text' that adds
// text to the output div on the sample app.
// This is just an example and you should replace this with your
// own custom blocks.

import * as Blockly from "blockly/core";
const { blockList } = require("../logic/blockDefenition");

function makeDNCLBlocks() {
  let array = [];
  for (let category in blockList) {
    array.push(...blockList[category].getDNCLBlocksObj());
  }
  return array;
}

const blocksArray = makeDNCLBlocks();

export const blocks =
  Blockly.common.createBlockDefinitionsFromJsonArray(blocksArray);
