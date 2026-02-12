import {
  ExpressionModel,
  BlockModel,
  MutatorModel,
} from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLArrayIndexProcedureBlock = new ExpressionModel({
  type: "DNCL_array_index_procedure",
  message: { message0: "%1" },
  args: {
    args0: [
      {
        type: "input_value",
        name: "ARG1",
        check: ["Param", "ParamSExpr"],
      },
    ],
  },
  mutator: "DNCL_array_index_procedure_mutator",
  inputsInline: true,
  colour: COLOUR11,
  tooltip: "配列にアクセス",
  output: "ParamSExpr",
});

export const DNCLArrayIndexProcedureItemBlock = MutatorModel.createStatementMutatorModel(
  {
    type: "DNCL_array_index_procedure_item",
    message: { message0: "インデックス" },
    colour: COLOUR11,
    tooltip: "インデックスを追加",
    previousStatement: null,
    nextStatement: null,
  },
  ["INDEX"],
);

export const DNCLArrayIndexProcedureContainerBlock =
  MutatorModel.createDNCLBlockMutatorModel({
    type: "DNCL_array_index_procedure_container",
    message: { message0: "インデックスの個数", message1: "%1" },
    args: { args1: [{ type: "input_statement", name: "STACK" }] },
    colour: COLOUR11,
    tooltip: "",
  });

const fn = function (block, generator) {
  const arrayName = generator.valueToCode(
    block,
    DNCLArrayIndexProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const dimensions = [];
  for (let i = 0; i < block.dimensionCount_; i++) {
    dimensions.push(
      generator.valueToCode(
        block,
        DNCLArrayIndexProcedureItemBlock.getItem(0) + i,
        Order.ATOMIC,
      ),
    );
  }

  let code = `${arrayName}[${dimensions.join("，")}]`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const arrayName = generator.valueToCode(
    block,
    DNCLArrayIndexProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const dimensions = [];
  for (let i = 0; i < block.dimensionCount_; i++) {
    dimensions.push(
      generator.valueToCode(
        block,
        DNCLArrayIndexProcedureItemBlock.getItem(0) + i,
        Order.ATOMIC,
      ),
    );
  }

  let code = `${arrayName}[${dimensions.join("][")}]`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const arrayName = generator.valueToCode(
    block,
    DNCLArrayIndexProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const dimensions = [];
  for (let i = 0; i < block.dimensionCount_; i++) {
    dimensions.push(
      generator.valueToCode(
        block,
        DNCLArrayIndexProcedureItemBlock.getItem(0) + i,
        Order.ATOMIC,
      ),
    );
  }

  let code = `${arrayName}[${dimensions.join("][")}]`;
  return [code, Order.ATOMIC];
};

import { DNCLProcedureParameterBlock } from "./DNCL_procedure_parameter.js";
import { DNCLMathNumberProcedureBlock } from "./DNCL_math_number_procedure.js";
const inputs = {};
inputs[DNCLArrayIndexProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLProcedureParameterBlock.getInputBlockObject(),
};
inputs[DNCLArrayIndexProcedureItemBlock.getItem(0) + "0"] = {
  block: DNCLMathNumberProcedureBlock.getSpecialInput(
    DNCLMathNumberProcedureBlock.getArgs().args0[0].name,
    1,
  ),
};

const blockWithGenerator = new BlockModel(
  DNCLArrayIndexProcedureBlock,
  fn,
  pythonFn,
  jsFn,
  inputs,
);

export function DNCL_array_index_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  builder.addBlock(DNCLArrayIndexProcedureContainerBlock);
  builder.addBlock(DNCLArrayIndexProcedureItemBlock);
  return builder;
}

const DNCL_ARRAY_ACCESS_PROCEDURE_MUTATOR_MIXIN = {
  saveExtraState: function () {
    return {
      dimensions: this.dimensionCount_,
    };
  },

  loadExtraState: function (state) {
    this.dimensionCount_ = state["dimensions"];
    this.updateShape_();
  },

  decompose: function (workspace) {
    const containerBlock = workspace.newBlock(
      DNCLArrayIndexProcedureContainerBlock.getType(),
    );
    containerBlock.initSvg();
    let connection = containerBlock.getInput(
      DNCLArrayIndexProcedureContainerBlock.getArgs().args1[0].name,
    ).connection;
    for (let i = 0; i < this.dimensionCount_; i++) {
      const itemBlock = workspace.newBlock(DNCLArrayIndexProcedureItemBlock.getType());
      itemBlock.initSvg();
      connection.connect(itemBlock.previousConnection);
      connection = itemBlock.nextConnection;
    }
    return containerBlock;
  },

  compose: function (containerBlock) {
    let itemBlock = containerBlock.getInputTargetBlock(
      DNCLArrayIndexProcedureContainerBlock.getArgs().args1[0].name,
    );
    const connections = [];
    while (itemBlock) {
      connections.push(itemBlock.valueConnection_);
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }

    if (connections.length === 0) {
      connections.push(null);
    }

    for (var i = 0; i < this.dimensionCount_; i++) {
      var connection = this.getInput(DNCLArrayIndexProcedureItemBlock.getItem(0) + i)
        .connection.targetConnection;
      if (connection && connections.indexOf(connection) == -1) {
        connection.disconnect();
      }
    }

    this.dimensionCount_ = connections.length;
    this.updateShape_();

    for (let i = 0; i < connections.length; i++) {
      if (connections[i]) {
        connections[i].reconnect(this, DNCLArrayIndexProcedureItemBlock.getItem(0) + i);
      }
    }
  },

  updateShape_: function () {
    for (
      let i = 0;
      this.getInput(DNCLArrayIndexProcedureItemBlock.getItem(0) + i);
      i++
    ) {
      this.removeInput(DNCLArrayIndexProcedureItemBlock.getItem(0) + i);
    }

    for (let i = 0; this.getInput("DUMMY" + i); i++) {
      this.removeInput("DUMMY" + i);
    }

    this.appendDummyInput("DUMMY0").appendField("[");
    for (let i = 0; i < this.dimensionCount_; i++) {
      if (i === 0) {
        this.appendValueInput(DNCLArrayIndexProcedureItemBlock.getItem(0) + i).setCheck([
          "ParamNumber",
          "Param",
          "ParamSExpr"
        ]);
      } else {
        this.appendValueInput(DNCLArrayIndexProcedureItemBlock.getItem(0) + i)
          .setCheck(["ParamNumber", "Param", "ParamSExpr"])
          .appendField("，");
      }
    }

    this.appendDummyInput("DUMMY1").appendField("]");
  },

  saveConnections: function (topBlock) {
    // First we get the first sub-block (which represents an input on our main block).
    var itemBlock = topBlock.getInputTargetBlock(
      DNCLArrayIndexProcedureContainerBlock.getArgs().args1[0].name,
    );

    // Then we go through and assign references to connections on our main block
    // (input.connection.targetConnection) to properties on our sub blocks
    // (itemBlock.valueConnection_).
    var i = 0;
    while (itemBlock) {
      // `this` refers to the main block (which is being "mutated").
      var input = this.getInput(DNCLArrayIndexProcedureItemBlock.getItem(0) + i);
      // This is the important line of this function!
      itemBlock.valueConnection_ = input && input.connection.targetConnection;
      i++;
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }
  },
};

Blockly.Extensions.registerMutator(
  DNCLArrayIndexProcedureBlock.getMutator(),
  DNCL_ARRAY_ACCESS_PROCEDURE_MUTATOR_MIXIN,
  function () {
    this.dimensionCount_ = 1;
    this.updateShape_();
  },
  [DNCLArrayIndexProcedureItemBlock.getType()],
);
