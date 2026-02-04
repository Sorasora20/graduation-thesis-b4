import {
  ExpressionModel,
  BlockModel,
  MutatorModel,
} from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLArrayInitializerProcedureBlock = new ExpressionModel({
  type: "DNCL_array_initializer_procedure",
  message: { message0: "" },
  mutator: "array_initializer_procedure_mutator",
  colour: COLOUR11,
  tooltip: "配列の初期化子",
  output: "ParamInitializer",
});

export const DNCLArrayInitializerProcedureItemBlock =
  MutatorModel.createStatementMutatorModel(
    {
      type: "array_initializer_procedure_item",
      message: { message0: "要素" },
      colour: COLOUR11,
      tooltip: "要素を追加",
      previousStatement: null,
      nextStatement: null,
    },
    ["INDEX"]
  );

export const DNCLArrayInitializerProcedureContainerBlock =
  MutatorModel.createDNCLBlockMutatorModel({
    type: "array_initializer_procedure_container",
    message: { message0: "要素の個数", message1: "%1" },
    args: { args1: [{ type: "input_statement", name: "STACK" }] },
    colour: COLOUR11,
    tooltip: "",
  });

const fn = function (block, generator) {
  const dimensions = [];
  for (let i = 0; i < block.dimensionCount_; i++) {
    dimensions.push(
      generator.valueToCode(
        block,
        DNCLArrayInitializerProcedureItemBlock.getItem(0) + i,
        Order.ATOMIC
      )
    );
  }

  let code = `[${dimensions.join("，")}]`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const dimensions = [];
  for (let i = 0; i < block.dimensionCount_; i++) {
    dimensions.push(
      generator.valueToCode(
        block,
        DNCLArrayInitializerProcedureItemBlock.getItem(0) + i,
        Order.ATOMIC
      )
    );
  }

  let code = `[${dimensions.join(",")}]`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const dimensions = [];
  for (let i = 0; i < block.dimensionCount_; i++) {
    dimensions.push(
      generator.valueToCode(
        block,
        DNCLArrayInitializerProcedureItemBlock.getItem(0) + i,
        Order.ATOMIC
      )
    );
  }

  let code = `[${dimensions.join(",")}]`;
  return [code, Order.ATOMIC];
};

import { DNCLMathNumberProcedureBlock } from "./DNCL_math_number_procedure.js";
const inputs = {};
inputs[DNCLArrayInitializerProcedureItemBlock.getItem(0) + 0] = {
  block: DNCLMathNumberProcedureBlock.getSpecialInput(
    DNCLMathNumberProcedureBlock.getArgs().args0[0].name,
    1
  ),
};
inputs[DNCLArrayInitializerProcedureItemBlock.getItem(0) + 1] = {
  block: DNCLMathNumberProcedureBlock.getSpecialInput(
    DNCLMathNumberProcedureBlock.getArgs().args0[0].name,
    2
  ),
};
inputs[DNCLArrayInitializerProcedureItemBlock.getItem(0) + 2] = {
  block: DNCLMathNumberProcedureBlock.getSpecialInput(
    DNCLMathNumberProcedureBlock.getArgs().args0[0].name,
    3
  ),
};
const blockWithGenerator = new BlockModel(
  DNCLArrayInitializerProcedureBlock,
  fn,
  pythonFn,
  jsFn,
  inputs
);

export function DNCL_array_initializer_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  builder.addBlock(DNCLArrayInitializerProcedureContainerBlock);
  builder.addBlock(DNCLArrayInitializerProcedureItemBlock);
  return builder;
}

const DNCL_INITIALIZER_PROCEDURE_MUTATOR_MIXIN = {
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
      DNCLArrayInitializerProcedureContainerBlock.getType()
    );
    containerBlock.initSvg();
    let connection = containerBlock.getInput(
      DNCLArrayInitializerProcedureContainerBlock.getArgs().args1[0].name
    ).connection;
    for (let i = 0; i < this.dimensionCount_; i++) {
      const itemBlock = workspace.newBlock(
        DNCLArrayInitializerProcedureItemBlock.getType()
      );
      itemBlock.initSvg();
      connection.connect(itemBlock.previousConnection);
      connection = itemBlock.nextConnection;
    }
    return containerBlock;
  },

  compose: function (containerBlock) {
    let itemBlock = containerBlock.getInputTargetBlock(
      DNCLArrayInitializerProcedureContainerBlock.getArgs().args1[0].name
    );
    const connections = [];
    while (itemBlock) {
      connections.push(itemBlock.valueConnection_);
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }

    for (var i = 0; i < this.dimensionCount_; i++) {
      var connection = this.getInput(
        DNCLArrayInitializerProcedureItemBlock.getItem(0) + i
      ).connection.targetConnection;
      if (connection && connections.indexOf(connection) == -1) {
        connection.disconnect();
      }
    }

    this.dimensionCount_ = connections.length;
    this.updateShape_();

    for (let i = 0; i < connections.length; i++) {
      if (connections[i]) {
        connections[i].reconnect(
          this,
          DNCLArrayInitializerProcedureItemBlock.getItem(0) + i
        );
      }
    }
  },

  updateShape_: function () {
    for (
      let i = 0;
      this.getInput(DNCLArrayInitializerProcedureItemBlock.getItem(0) + i);
      i++
    ) {
      this.removeInput(DNCLArrayInitializerProcedureItemBlock.getItem(0) + i);
    }

    for (let i = 0; this.getInput("DUMMY" + i); i++) {
      this.removeInput("DUMMY" + i);
    }

    this.appendDummyInput("DUMMY0").appendField("[]");
    for (let i = 0; i < this.dimensionCount_; i++) {
      if (i === 0) {
        this.removeInput("DUMMY0");
        this.appendDummyInput("DUMMY0").appendField("[");
        this.appendValueInput(DNCLArrayInitializerProcedureItemBlock.getItem(0) + i).setCheck(["Param", "ParamSExpr", "ParamNumber", "ParamBoolean", "ParamString", "ParamInitializer"]);
        this.appendDummyInput("DUMMY1").appendField("]");
      } else {
        this.removeInput("DUMMY1");
        this.appendValueInput(
          DNCLArrayInitializerProcedureItemBlock.getItem(0) + i
        ).appendField("，").setCheck(["Param", "ParamSExpr", "ParamNumber", "ParamBoolean", "ParamString", "ParamInitializer"]);
        this.appendDummyInput("DUMMY1").appendField("]");
      }
    }
  },

  saveConnections: function (topBlock) {
    // First we get the first sub-block (which represents an input on our main block).
    var itemBlock = topBlock.getInputTargetBlock(
      DNCLArrayInitializerProcedureContainerBlock.getArgs().args1[0].name
    );

    // Then we go through and assign references to connections on our main block
    // (input.connection.targetConnection) to properties on our sub blocks
    // (itemBlock.valueConnection_).
    var i = 0;
    while (itemBlock) {
      // `this` refers to the main block (which is being "mutated").
      var input = this.getInput(DNCLArrayInitializerProcedureItemBlock.getItem(0) + i);
      // This is the important line of this function!
      itemBlock.valueConnection_ = input && input.connection.targetConnection;
      i++;
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }
  },
};

Blockly.Extensions.registerMutator(
  DNCLArrayInitializerProcedureBlock.getMutator(),
  DNCL_INITIALIZER_PROCEDURE_MUTATOR_MIXIN,
  function () {
    this.dimensionCount_ = 3;
    this.updateShape_();
  },
  [DNCLArrayInitializerProcedureItemBlock.getType()]
);
