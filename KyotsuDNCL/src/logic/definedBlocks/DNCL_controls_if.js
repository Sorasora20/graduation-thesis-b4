import {
  StatementModel,
  BlockModel,
  MutatorModel,
} from "../../model/DNCLModel.js";
import { COLOUR7 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLControlsIfBlock = new StatementModel({
  type: "DNCL_controls_if",
  message: { message0: "もし %1 ならば：", message1: "%1" },
  args: {
    args0: [
      {
        type: "input_value",
        name: "CONDITION",
        check: "Boolean",
      },
    ],
    args1: [
      {
        type: "input_statement",
        name: "DO",
        check: "statement"
      },
    ],
  },
  inputsInline: true,
  mutator: "DNCL_ifelse_mutator",
  colour: COLOUR7,
  tooltip: "条件分岐文",
  previousStatement: "statement",
  nextStatement: "statement",
});

export const DNCLIfelseContainerBlock =
  MutatorModel.createDNCLBlockMutatorModel({
    type: "DNCL_ifelse_container",
    message: { message0: "もし", message1: "%1" },
    args: {
      args1: [
        {
          type: "input_statement",
          name: "STACK",
        },
      ],
    },
    colour: COLOUR7,
    tooltip: "",
  });

export const DNCLIfelseItemBlock = MutatorModel.createStatementMutatorModel(
  {
    type: "DNCL_ifelse_item",
    message: { message0: "そうでなくもし" },
    colour: COLOUR7,
    tooltip: "",
    previousStatement: null,
    nextStatement: null,
  },
  ["IF", "DO"]
);

export const DNCLElseBlock = MutatorModel.createStatementMutatorModel(
  {
    type: "DNCL_else",
    message: { message0: "そうでなければ" },
    colour: COLOUR7,
    tooltip: "",
    previousStatement: null,
    nextStatement: null,
  },
  ["ELSE"]
);

const fn = function (block, generator) {
  let code = "";

  // 最初の if 条件
  const condition0 = generator.valueToCode(
    block,
    DNCLControlsIfBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const statements0 = generator.statementToCode(
    block,
    DNCLControlsIfBlock.getArgs().args1[0].name
  );
  code += `もし ${condition0 || ""} ならば：\n    ${statements0.trim()}\n`;

  // elseif 条件の処理
  for (let i = 0; i < block.elseifCount_; i++) {
    const condition = generator.valueToCode(
      block,
      DNCLIfelseItemBlock.getItem(0) + i,
      Order.ATOMIC
    );
    const doInputName = DNCLIfelseItemBlock.getItem(1) + i;
    const statements = generator.statementToCode(block, doInputName);
    code += `そうでなくもし ${
      condition || ""
    } ならば：\n    ${statements.trim()}\n`;
  }

  // else 条件の処理
  if (block.elseCount_) {
    const elseStatements = generator.statementToCode(
      block,
      DNCLElseBlock.getItem(0)
    );
    code += `そうでなければ：\n    ${elseStatements.trim()}\n`;
  }

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const pythonFn = function (block, generator) {
  let code = "";

  // 最初の if 条件
  const condition0 = generator.valueToCode(
    block,
    DNCLControlsIfBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const statements0 = generator.statementToCode(
    block,
    DNCLControlsIfBlock.getArgs().args1[0].name
  );
  code += `if ${condition0 || ""}:\n    ${statements0.trim()}\n`;

  // elseif 条件の処理
  for (let i = 0; i < block.elseifCount_; i++) {
    const condition = generator.valueToCode(
      block,
      DNCLIfelseItemBlock.getItem(0) + i,
      Order.ATOMIC
    );
    const doInputName = DNCLIfelseItemBlock.getItem(1) + i;
    const statements = generator.statementToCode(block, doInputName);
    code += `elif ${condition || ""}:\n    ${statements.trim()}\n`;
  }

  // else 条件の処理
  if (block.elseCount_) {
    const elseStatements = generator.statementToCode(
      block,
      DNCLElseBlock.getItem(0)
    );
    code += `else:\n    ${elseStatements.trim()}\n`;
  }

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const jsFn = function (block, generator) {
  let code = "";

  // 最初の if 条件
  const condition0 = generator.valueToCode(
    block,
    DNCLControlsIfBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const statements0 = generator.statementToCode(
    block,
    DNCLControlsIfBlock.getArgs().args1[0].name
  );
  code += `if (${condition0 || ""}) {\n    ${statements0.trim()}\n}`;

  // elseif 条件の処理
  for (let i = 0; i < block.elseifCount_; i++) {
    const condition = generator.valueToCode(
      block,
      DNCLIfelseItemBlock.getItem(0) + i,
      Order.ATOMIC
    );
    const doInputName = DNCLIfelseItemBlock.getItem(1) + i;
    const statements = generator.statementToCode(block, doInputName);
    code += ` else if (${condition || ""}) {\n    ${statements.trim()}\n}`;
  }

  // else 条件の処理
  if (block.elseCount_) {
    const elseStatements = generator.statementToCode(
      block,
      DNCLElseBlock.getItem(0)
    );
    code += ` else {\n    ${elseStatements.trim()}\n}`;
  }

  code += `\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

import { DNCLLogicCompareBlock } from "./DNCL_logic_compare.js";
import { DNCLVariableBlock } from "./DNCL_variable.js";
import { DNCLMathNumberBlock } from "./DNCL_math_number.js";
const innerInputs = {};
innerInputs[DNCLLogicCompareBlock.getArgs().args0[0].name] = {
  shadow: DNCLVariableBlock.getInputBlockObject(),
};
innerInputs[DNCLLogicCompareBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberBlock.getInputBlockObject(),
};

const inputs = {};
inputs[DNCLControlsIfBlock.getArgs().args0[0].name] = {
  shadow: { type: DNCLLogicCompareBlock.getType(), inputs: innerInputs },
};

const blockWithGenerator = new BlockModel(
  DNCLControlsIfBlock,
  fn,
  pythonFn,
  jsFn,
  inputs
);

export function DNCL_controls_ifAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  builder.addBlock(DNCLElseBlock);
  builder.addBlock(DNCLIfelseContainerBlock);
  builder.addBlock(DNCLIfelseItemBlock);
  return builder;
}

const DNCL_IFELSE_MUTATOR_MIXIN = {
  saveExtraState: function () {
    return {
      elseif: this.elseifCount_,
      else: this.elseCount_,
    };
  },

  loadExtraState: function (state) {
    this.elseifCount_ = state["elseif"];
    this.elseCount_ = state["else"];
    this.updateShape_();
  },

  decompose: function (workspace) {
    const containerBlock = workspace.newBlock(
      DNCLIfelseContainerBlock.getType()
    );
    containerBlock.initSvg();
    let connection = containerBlock.getInput(
      DNCLIfelseContainerBlock.getArgs().args1[0].name
    ).connection;
    for (let i = 0; i < this.elseifCount_; i++) {
      const elseifBlock = workspace.newBlock(DNCLIfelseItemBlock.getType());
      elseifBlock.initSvg();
      connection.connect(elseifBlock.previousConnection);
      connection = elseifBlock.nextConnection;
    }

    if (this.elseCount_ > 0) {
      const elseBlock = workspace.newBlock(DNCLElseBlock.getType());
      elseBlock.initSvg();
      connection.connect(elseBlock.previousConnection);
    }
    return containerBlock;
  },

  compose: function (containerBlock) {
    let clauseBlock = containerBlock.getInputTargetBlock(
      DNCLIfelseContainerBlock.getArgs().args1[0].name
    );
    this.elseifCount_ = 0;
    let elseStatementConnection = null;
    const valueConnections = [];
    const statementConnections = [];
    while (clauseBlock) {
      if (clauseBlock.type === DNCLElseBlock.getType()) {
        // else ブロック
        this.elseCount_ = 1;
        elseStatementConnection = clauseBlock.statementConnection_;
      } else if (clauseBlock.type === DNCLIfelseItemBlock.getType()) {
        // else if ブロック
        valueConnections.push(clauseBlock.valueConnection_);
        statementConnections.push(clauseBlock.statementConnection_);
      }
      clauseBlock =
        clauseBlock.nextConnection && clauseBlock.nextConnection.targetBlock();
    }

    for (var i = 0; i < this.elseifCount_; i++) {
      var connection = this.getInput(DNCLIfelseItemBlock.getItem(0) + i)
        .connection.targetConnection;
      if (connection && valueConnections.indexOf(connection) == -1) {
        connection.disconnect();
      }
    }

    this.elseifCount_ = valueConnections.length;
    this.updateShape_();

    for (let i = 0; i <= this.elseifCount_; i++) {
      if (valueConnections[i]) {
        valueConnections[i].reconnect(this, DNCLIfelseItemBlock.getItem(0) + i);
      }
      if (statementConnections[i]) {
        statementConnections[i].reconnect(
          this,
          DNCLIfelseItemBlock.getItem(1) + i
        );
      }
    }

    if (elseStatementConnection) {
      elseStatementConnection.reconnect(this, DNCLElseBlock.getItem(0));
    }
  },

  updateShape_: function () {
    for (let i = 0; this.getInput(DNCLIfelseItemBlock.getItem(0) + i); i++) {
      this.removeInput(DNCLIfelseItemBlock.getItem(0) + i);
      this.removeInput(DNCLIfelseItemBlock.getItem(1) + i);
    }

    for (let i = 0; this.getInput("DUMMY" + i); i++) {
      this.removeInput("DUMMY" + i);
    }

    if (this.getInput(DNCLElseBlock.getItem(0))) {
      this.removeInput(DNCLElseBlock.getItem(0));
    }

    let j = 0;
    for (; j < this.elseifCount_; j++) {
      this.appendValueInput(DNCLIfelseItemBlock.getItem(0) + j)
        .setCheck("Boolean")
        .appendField("そうでなくもし");
      this.appendDummyInput("DUMMY" + j).appendField("ならば：");
      this.appendStatementInput(DNCLIfelseItemBlock.getItem(1) + j).setCheck("statement");
    }

    if (this.elseCount_ > 0) {
      this.appendStatementInput(DNCLElseBlock.getItem(0)).appendField(
        "そうでなければ："
      ).setCheck("statement");
    }

    this.appendDummyInput("DUMMY" + j);
  },

  saveConnections: function (topBlock) {
    // First we get the first sub-block (which represents an input on our main block).
    var itemBlock = topBlock.getInputTargetBlock(
      DNCLIfelseContainerBlock.getArgs().args1[0].name
    );

    // Then we go through and assign references to connections on our main block
    // (input.connection.targetConnection) to properties on our sub blocks
    // (itemBlock.valueConnection_).
    var i = 0;
    while (itemBlock) {
      if (itemBlock.type === DNCLElseBlock.getType()) {
        itemBlock =
          itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
        continue;
      }
      // `this` refers to the main block (which is being "mutated").
      var input = this.getInput(DNCLIfelseItemBlock.getItem(0) + i);
      // This is the important line of this function!
      itemBlock.valueConnection_ = input && input.connection.targetConnection;
      i++;
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }
  },
};

Blockly.Extensions.registerMutator(
  DNCLControlsIfBlock.getMutator(),
  DNCL_IFELSE_MUTATOR_MIXIN,
  function () {
    this.elseifCount_ = 0;
    this.elseCount_ = 0;
    this.updateShape_();
  },
  [DNCLIfelseItemBlock.getType(), DNCLElseBlock.getType()]
);
