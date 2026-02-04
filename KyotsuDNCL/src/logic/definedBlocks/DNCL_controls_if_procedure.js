import {
  StatementModel,
  BlockModel,
  MutatorModel,
} from "../../model/DNCLModel.js";
import { COLOUR10 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLControlsIfProcedureBlock = new StatementModel({
  type: "DNCL_controls_if_procedure",
  message: { message0: "もし %1 ならば：", message1: "%1" },
  args: {
    args0: [
      {
        type: "input_value",
        name: "CONDITION",
        check: "ParamBoolean",
      },
    ],
    args1: [
      {
        type: "input_statement",
        name: "DO",
        check: "statementProcedure"
      },
    ],
  },
  inputsInline: true,
  mutator: "DNCL_ifelse_procedure_mutator",
  colour: COLOUR10,
  tooltip: "条件分岐文",
  previousStatement: "statementProcedure",
  nextStatement: "statementProcedure",
});

export const DNCLIfelseProcedureContainerBlock =
  MutatorModel.createDNCLBlockMutatorModel({
    type: "DNCL_ifelse_procedure_container",
    message: { message0: "もし", message1: "%1" },
    args: {
      args1: [
        {
          type: "input_statement",
          name: "STACK",
        },
      ],
    },
    colour: COLOUR10,
    tooltip: "",
  });

export const DNCLIfelseProcedureItemBlock = MutatorModel.createStatementMutatorModel(
  {
    type: "DNCL_ifelse_procedure_item",
    message: { message0: "そうでなくもし" },
    colour: COLOUR10,
    tooltip: "",
    previousStatement: null,
    nextStatement: null,
  },
  ["IF", "DO"]
);

export const DNCLProcedureElseBlock = MutatorModel.createStatementMutatorModel(
  {
    type: "DNCL_else_procedure",
    message: { message0: "そうでなければ" },
    colour: COLOUR10,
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
    DNCLControlsIfProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const statements0 = generator.statementToCode(
    block,
    DNCLControlsIfProcedureBlock.getArgs().args1[0].name
  );
  code += `もし ${condition0 || ""} ならば：\n    ${statements0.trim()}\n`;

  // elseif 条件の処理
  for (let i = 0; i < block.elseifCount_; i++) {
    const condition = generator.valueToCode(
      block,
      DNCLIfelseProcedureItemBlock.getItem(0) + i,
      Order.ATOMIC
    );
    const doInputName = DNCLIfelseProcedureItemBlock.getItem(1) + i;
    const statements = generator.statementToCode(block, doInputName);
    code += `そうでなくもし ${
      condition || ""
    } ならば：\n    ${statements.trim()}\n`;
  }

  // else 条件の処理
  if (block.elseCount_) {
    const elseStatements = generator.statementToCode(
      block,
      DNCLProcedureElseBlock.getItem(0)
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
    DNCLControlsIfProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const statements0 = generator.statementToCode(
    block,
    DNCLControlsIfProcedureBlock.getArgs().args1[0].name
  );
  code += `if ${condition0 || ""}:\n    ${statements0.trim()}\n`;

  // elseif 条件の処理
  for (let i = 0; i < block.elseifCount_; i++) {
    const condition = generator.valueToCode(
      block,
      DNCLIfelseProcedureItemBlock.getItem(0) + i,
      Order.ATOMIC
    );
    const doInputName = DNCLIfelseProcedureItemBlock.getItem(1) + i;
    const statements = generator.statementToCode(block, doInputName);
    code += `elif ${condition || ""}:\n    ${statements.trim()}\n`;
  }

  // else 条件の処理
  if (block.elseCount_) {
    const elseStatements = generator.statementToCode(
      block,
      DNCLProcedureElseBlock.getItem(0)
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
    DNCLControlsIfProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const statements0 = generator.statementToCode(
    block,
    DNCLControlsIfProcedureBlock.getArgs().args1[0].name
  );
  code += `if (${condition0 || ""}) {\n    ${statements0.trim()}\n}`;

  // elseif 条件の処理
  for (let i = 0; i < block.elseifCount_; i++) {
    const condition = generator.valueToCode(
      block,
      DNCLIfelseProcedureItemBlock.getItem(0) + i,
      Order.ATOMIC
    );
    const doInputName = DNCLIfelseProcedureItemBlock.getItem(1) + i;
    const statements = generator.statementToCode(block, doInputName);
    code += ` else if (${condition || ""}) {\n    ${statements.trim()}\n}`;
  }

  // else 条件の処理
  if (block.elseCount_) {
    const elseStatements = generator.statementToCode(
      block,
      DNCLProcedureElseBlock.getItem(0)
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

import { DNCLLogicCompareProcedureBlock } from "./DNCL_logic_compare_procedure.js";
import { DNCLProcedureParameterBlock } from "./DNCL_procedure_parameter.js";
import { DNCLMathNumberProcedureBlock } from "./DNCL_math_number_procedure.js";
const innerInputs = {};
innerInputs[DNCLLogicCompareProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLProcedureParameterBlock.getInputBlockObject(),
};
innerInputs[DNCLLogicCompareProcedureBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberProcedureBlock.getInputBlockObject(),
};

const inputs = {};
inputs[DNCLControlsIfProcedureBlock.getArgs().args0[0].name] = {
  shadow: { type: DNCLLogicCompareProcedureBlock.getType(), inputs: innerInputs },
};

const blockWithGenerator = new BlockModel(
  DNCLControlsIfProcedureBlock,
  fn,
  pythonFn,
  jsFn,
  inputs
);

export function DNCL_controls_if_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  builder.addBlock(DNCLProcedureElseBlock);
  builder.addBlock(DNCLIfelseProcedureContainerBlock);
  builder.addBlock(DNCLIfelseProcedureItemBlock);
  return builder;
}

const DNCL_IFELSE_PROCEDURE_MUTATOR_MIXIN = {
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
      DNCLIfelseProcedureContainerBlock.getType()
    );
    containerBlock.initSvg();
    let connection = containerBlock.getInput(
      DNCLIfelseProcedureContainerBlock.getArgs().args1[0].name
    ).connection;
    for (let i = 0; i < this.elseifCount_; i++) {
      const elseifBlock = workspace.newBlock(DNCLIfelseProcedureItemBlock.getType());
      elseifBlock.initSvg();
      connection.connect(elseifBlock.previousConnection);
      connection = elseifBlock.nextConnection;
    }

    if (this.elseCount_ > 0) {
      const elseBlock = workspace.newBlock(DNCLProcedureElseBlock.getType());
      elseBlock.initSvg();
      connection.connect(elseBlock.previousConnection);
    }
    return containerBlock;
  },

  compose: function (containerBlock) {
    let clauseBlock = containerBlock.getInputTargetBlock(
      DNCLIfelseProcedureContainerBlock.getArgs().args1[0].name
    );
    this.elseifCount_ = 0;
    let elseStatementConnection = null;
    const valueConnections = [];
    const statementConnections = [];
    while (clauseBlock) {
      if (clauseBlock.type === DNCLProcedureElseBlock.getType()) {
        // else ブロック
        this.elseCount_ = 1;
        elseStatementConnection = clauseBlock.statementConnection_;
      } else if (clauseBlock.type === DNCLIfelseProcedureItemBlock.getType()) {
        // else if ブロック
        valueConnections.push(clauseBlock.valueConnection_);
        statementConnections.push(clauseBlock.statementConnection_);
      }
      clauseBlock =
        clauseBlock.nextConnection && clauseBlock.nextConnection.targetBlock();
    }

    for (var i = 0; i < this.elseifCount_; i++) {
      var connection = this.getInput(DNCLIfelseProcedureItemBlock.getItem(0) + i)
        .connection.targetConnection;
      if (connection && valueConnections.indexOf(connection) == -1) {
        connection.disconnect();
      }
    }

    this.elseifCount_ = valueConnections.length;
    this.updateShape_();

    for (let i = 0; i <= this.elseifCount_; i++) {
      if (valueConnections[i]) {
        valueConnections[i].reconnect(this, DNCLIfelseProcedureItemBlock.getItem(0) + i);
      }
      if (statementConnections[i]) {
        statementConnections[i].reconnect(
          this,
          DNCLIfelseProcedureItemBlock.getItem(1) + i
        );
      }
    }

    if (elseStatementConnection) {
      elseStatementConnection.reconnect(this, DNCLProcedureElseBlock.getItem(0));
    }
  },

  updateShape_: function () {
    for (let i = 0; this.getInput(DNCLIfelseProcedureItemBlock.getItem(0) + i); i++) {
      this.removeInput(DNCLIfelseProcedureItemBlock.getItem(0) + i);
      this.removeInput(DNCLIfelseProcedureItemBlock.getItem(1) + i);
    }

    for (let i = 0; this.getInput("DUMMY" + i); i++) {
      this.removeInput("DUMMY" + i);
    }

    if (this.getInput(DNCLProcedureElseBlock.getItem(0))) {
      this.removeInput(DNCLProcedureElseBlock.getItem(0));
    }

    let j = 0;
    for (; j < this.elseifCount_; j++) {
      this.appendValueInput(DNCLIfelseProcedureItemBlock.getItem(0) + j)
        .setCheck("ParamBoolean")
        .appendField("そうでなくもし");
      this.appendDummyInput("DUMMY" + j).appendField("ならば：");
      this.appendStatementInput(DNCLIfelseProcedureItemBlock.getItem(1) + j).setCheck("statementProcedure");
    }

    if (this.elseCount_ > 0) {
      this.appendStatementInput(DNCLProcedureElseBlock.getItem(0)).appendField(
        "そうでなければ："
      ).setCheck("statementProcedure");
    }

    this.appendDummyInput("DUMMY" + j);
  },

  saveConnections: function (topBlock) {
    // First we get the first sub-block (which represents an input on our main block).
    var itemBlock = topBlock.getInputTargetBlock(
      DNCLIfelseProcedureContainerBlock.getArgs().args1[0].name
    );

    // Then we go through and assign references to connections on our main block
    // (input.connection.targetConnection) to properties on our sub blocks
    // (itemBlock.valueConnection_).
    var i = 0;
    while (itemBlock) {
      if (itemBlock.type === DNCLProcedureElseBlock.getType()) {
        itemBlock =
          itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
        continue;
      }
      // `this` refers to the main block (which is being "mutated").
      var input = this.getInput(DNCLIfelseProcedureItemBlock.getItem(0) + i);
      // This is the important line of this function!
      itemBlock.valueConnection_ = input && input.connection.targetConnection;
      i++;
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }
  },
};

Blockly.Extensions.registerMutator(
  DNCLControlsIfProcedureBlock.getMutator(),
  DNCL_IFELSE_PROCEDURE_MUTATOR_MIXIN,
  function () {
    this.elseifCount_ = 0;
    this.elseCount_ = 0;
    this.updateShape_();
  },
  [DNCLIfelseProcedureItemBlock.getType(), DNCLProcedureElseBlock.getType()]
);
