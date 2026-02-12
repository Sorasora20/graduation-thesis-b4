const { blockList } = require("../logic/blockDefenition");

import * as Blockly from "blockly";

const pythonGenerator = new Blockly.CodeGenerator("myPython");
pythonGenerator.INDENT = "    ";

function makePythonGenerator() {
  for (let category in blockList) {
    let forBlock = blockList[category].getPythonGeneratorObj();
    if (Object.keys(forBlock).length === 0) {
      continue;
    }
    Object.assign(pythonGenerator.forBlock, forBlock);
  }
}

makePythonGenerator();

export { pythonGenerator };
