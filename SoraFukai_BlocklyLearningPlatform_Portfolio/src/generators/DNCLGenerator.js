const { blockList } = require("../logic/blockDefenition");

import * as Blockly from "blockly";

const DNCLGenerator = new Blockly.CodeGenerator("DNCL");
DNCLGenerator.INDENT = "    ";

function makeDNCLGenerator() {
  for (let category in blockList) {
    let forBlock = blockList[category].getGeneratorObj();
    if (Object.keys(forBlock).length === 0) {
      continue;
    }
    Object.assign(DNCLGenerator.forBlock, forBlock);
  }
}

makeDNCLGenerator();

export { DNCLGenerator };
