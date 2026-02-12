import {
  StatementModel,
  BlockModel,
  MutatorModel,
} from "../../model/DNCLModel.js";
import { COLOUR8 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLTextPrintBlock = new StatementModel({
  type: "DNCL_text_print",
  inputsInline: true,
  mutator: "DNCL_text_print_mutator",
  colour: COLOUR8,
  tooltip: "文字列を表示",
  previousStatement: "statement",
  nextStatement: "statement",
});

export const DNCLTextPrintItemBlock = MutatorModel.createStatementMutatorModel(
  {
    type: "DNCL_text_print_item",
    message: { message0: "項目" },
    colour: COLOUR8,
    tooltip: "表示する項目を追加",
    previousStatement: null,
    nextStatement: null,
  },
  ["TEXT"]
);

export const DNCLTextPrintContainerBlock =
  MutatorModel.createDNCLBlockMutatorModel({
    type: "DNCL_text_print_container",
    message: { message0: "項目の個数", message1: "%1" },
    args: { args1: [{ type: "input_statement", name: "STACK" }] },
    colour: COLOUR8,
    tooltip: "",
  });

const fn = function (block, generator) {
  const itemCount = block.itemCount_;
  const elements = [];
  for (let i = 0; i < itemCount; i++) {
    elements.push(
      generator.valueToCode(
        block,
        DNCLTextPrintItemBlock.getItem(0) + i,
        Order.ATOMIC
      ) || '""'
    );
  }

  let code = `表示する(${elements.join("，")})\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const pythonFn = function (block, generator) {
  const itemCount = block.itemCount_;
  const elements = [];
  for (let i = 0; i < itemCount; i++) {
    elements.push(
      generator.valueToCode(
        block,
        DNCLTextPrintItemBlock.getItem(0) + i,
        Order.ATOMIC
      ) || '""'
    );
  }

  let code = `print(${elements.join(",")})\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const jsFn = function (block, generator) {
  const itemCount = block.itemCount_;
  const elements = [];
  for (let i = 0; i < itemCount; i++) {
    elements.push(
      generator.valueToCode(
        block,
        DNCLTextPrintItemBlock.getItem(0) + i,
        Order.ATOMIC
      ) || '""'
    );
  }

  let code = `console.log(${elements.join(",")});\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

import { DNCLTextEnglishBlock } from "./DNCL_text_english.js";
const inputs = {};
inputs["TEXT0"] = {
  block: DNCLTextEnglishBlock.getInputBlockObject(),
};
const blockWithGenerator = new BlockModel(DNCLTextPrintBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_add_textAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  builder.addBlock(DNCLTextPrintContainerBlock);
  builder.addBlock(DNCLTextPrintItemBlock);
  return builder;
}

const DNCL_TEXT_PRINT_MUTATOR_MIXIN = {
  saveExtraState: function () {
    return {
      items: this.itemCount_,
    };
  },

  loadExtraState: function (state) {
    this.itemCount_ = state["items"];
    this.updateShape_();
  },

  decompose: function (workspace) {
    const containerBlock = workspace.newBlock(
      DNCLTextPrintContainerBlock.getType()
    );
    containerBlock.initSvg();
    let connection = containerBlock.getInput(
      DNCLTextPrintContainerBlock.getArgs().args1[0].name
    ).connection;
    for (let i = 0; i < this.itemCount_; i++) {
      const itemBlock = workspace.newBlock(DNCLTextPrintItemBlock.getType());
      itemBlock.initSvg();
      connection.connect(itemBlock.previousConnection);
      connection = itemBlock.nextConnection;
    }
    return containerBlock;
  },

  compose: function (containerBlock) {
    let itemBlock = containerBlock.getInputTargetBlock(
      DNCLTextPrintContainerBlock.getArgs().args1[0].name
    );
    const connections = [];
    while (itemBlock) {
      connections.push(itemBlock.valueConnection_);
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }

    for (var i = 0; i < this.itemCount_; i++) {
      var connection = this.getInput(DNCLTextPrintItemBlock.getItem(0) + i)
        .connection.targetConnection;
      if (connection && connections.indexOf(connection) == -1) {
        connection.disconnect();
      }
    }

    this.itemCount_ = connections.length;
    this.updateShape_();

    for (let i = 0; i < this.itemCount_; i++) {
      if (connections[i]) {
        connections[i].reconnect(this, DNCLTextPrintItemBlock.getItem(0) + i);
      }
    }
  },

  updateShape_: function () {
    for (let i = 0; this.getInput(DNCLTextPrintItemBlock.getItem(0) + i); i++) {
      this.removeInput(DNCLTextPrintItemBlock.getItem(0) + i);
    }

    for (let i = 0; this.getInput("DUMMY" + i); i++) {
      this.removeInput("DUMMY" + i);
    }

    this.appendDummyInput("DUMMY0").appendField("表示する()");
    for (let i = 0; i < this.itemCount_; i++) {
      if (i === 0) {
        this.removeInput("DUMMY0");
        this.appendDummyInput("DUMMY0").appendField("表示する(");
        this.appendValueInput(DNCLTextPrintItemBlock.getItem(0) + i).setCheck(["SExpr", "Array", "Number", "String", "Boolean", "Initializer"]);
        this.appendDummyInput("DUMMY1").appendField(")");
      } else {
        this.removeInput("DUMMY1");
        this.appendValueInput(DNCLTextPrintItemBlock.getItem(0) + i)
        .appendField("，").setCheck(["SExpr", "Array", "Number", "String", "Boolean", "Initializer"]);
        this.appendDummyInput("DUMMY1").appendField(")");
      }
    }
  },

    saveConnections: function (topBlock) {
      // First we get the first sub-block (which represents an input on our main block).
      var itemBlock = topBlock.getInputTargetBlock(
        DNCLTextPrintContainerBlock.getArgs().args1[0].name
      );
  
      // Then we go through and assign references to connections on our main block
      // (input.connection.targetConnection) to properties on our sub blocks
      // (itemBlock.valueConnection_).
      var i = 0;
      while (itemBlock) {
        // `this` refers to the main block (which is being "mutated").
        var input = this.getInput(DNCLTextPrintItemBlock.getItem(0) + i);
        // This is the important line of this function!
        itemBlock.valueConnection_ = input && input.connection.targetConnection;
        i++;
        itemBlock =
          itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
      }
    },
};

Blockly.Extensions.registerMutator(
  DNCLTextPrintBlock.getMutator(),
  DNCL_TEXT_PRINT_MUTATOR_MIXIN,
  function () {
    this.itemCount_ = 1;
    this.updateShape_();
  },
  [DNCLTextPrintItemBlock.getType()]
);
