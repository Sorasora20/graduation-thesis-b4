const { blockList } = require("../logic/blockDefenition");

import * as Blockly from "blockly";

const jsGenerator = new Blockly.CodeGenerator("myJavaScript");
jsGenerator.INDENT = "    ";

function makeJsGenerator() {
  for (let category in blockList) {
    let forBlock = blockList[category].getJsGeneratorObj();
    if (Object.keys(forBlock).length === 0) {
      continue;
    }
    Object.assign(jsGenerator.forBlock, forBlock);
  }
}

makeJsGenerator();

export { jsGenerator };
