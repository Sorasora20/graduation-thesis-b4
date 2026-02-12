import {
  ExpressionModel,
  BlockModel,
  MutatorModel,
} from "../../model/DNCLModel.js";
import { COLOUR3 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLArrayInitializerBlock = new ExpressionModel({
  type: "DNCL_array_initializer",
  message: { message0: "" },
  mutator: "array_initializer_mutator",
  colour: COLOUR3,
  tooltip: "配列の初期化子",
  output: "Initializer",
});

export const DNCLArrayInitializerItemBlock =
  MutatorModel.createStatementMutatorModel(
    {
      type: "array_initializer_item",
      message: { message0: "要素" },
      colour: COLOUR3,
      tooltip: "要素を追加",
      previousStatement: null,
      nextStatement: null,
    },
    ["INDEX"]
  );

export const DNCLArrayInitializerContainerBlock =
  MutatorModel.createDNCLBlockMutatorModel({
    type: "array_initializer_container",
    message: { message0: "要素の個数", message1: "%1" },
    args: { args1: [{ type: "input_statement", name: "STACK" }] },
    colour: COLOUR3,
    tooltip: "",
  });

const fn = function (block, generator) {
  const dimensions = [];
  for (let i = 0; i < block.dimensionCount_; i++) {
    dimensions.push(
      generator.valueToCode(
        block,
        DNCLArrayInitializerItemBlock.getItem(0) + i,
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
        DNCLArrayInitializerItemBlock.getItem(0) + i,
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
        DNCLArrayInitializerItemBlock.getItem(0) + i,
        Order.ATOMIC
      )
    );
  }

  let code = `[${dimensions.join(",")}]`;
  return [code, Order.ATOMIC];
};

import { DNCLMathNumberBlock } from "./DNCL_math_number.js";
const inputs = {};
inputs[DNCLArrayInitializerItemBlock.getItem(0) + 0] = {
  block: DNCLMathNumberBlock.getSpecialInput(
    DNCLMathNumberBlock.getArgs().args0[0].name,
    1
  ),
};
inputs[DNCLArrayInitializerItemBlock.getItem(0) + 1] = {
  block: DNCLMathNumberBlock.getSpecialInput(
    DNCLMathNumberBlock.getArgs().args0[0].name,
    2
  ),
};
inputs[DNCLArrayInitializerItemBlock.getItem(0) + 2] = {
  block: DNCLMathNumberBlock.getSpecialInput(
    DNCLMathNumberBlock.getArgs().args0[0].name,
    3
  ),
};
const blockWithGenerator = new BlockModel(
  DNCLArrayInitializerBlock,
  fn,
  pythonFn,
  jsFn,
  inputs
);

export function DNCL_array_initializerAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  builder.addBlock(DNCLArrayInitializerContainerBlock);
  builder.addBlock(DNCLArrayInitializerItemBlock);
  return builder;
}

const DNCL_INITIALIZER_MUTATOR_MIXIN = {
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
      DNCLArrayInitializerContainerBlock.getType()
    );
    containerBlock.initSvg();
    let connection = containerBlock.getInput(
      DNCLArrayInitializerContainerBlock.getArgs().args1[0].name
    ).connection;
    for (let i = 0; i < this.dimensionCount_; i++) {
      const itemBlock = workspace.newBlock(
        DNCLArrayInitializerItemBlock.getType()
      );
      itemBlock.initSvg();
      connection.connect(itemBlock.previousConnection);
      connection = itemBlock.nextConnection;
    }
    return containerBlock;
  },

  compose: function (containerBlock) {
    let itemBlock = containerBlock.getInputTargetBlock(
      DNCLArrayInitializerContainerBlock.getArgs().args1[0].name
    );
    const connections = [];
    while (itemBlock) {
      connections.push(itemBlock.valueConnection_);
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }

    for (var i = 0; i < this.dimensionCount_; i++) {
      var connection = this.getInput(
        DNCLArrayInitializerItemBlock.getItem(0) + i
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
          DNCLArrayInitializerItemBlock.getItem(0) + i
        );
      }
    }
  },

  updateShape_: function () {
    for (
      let i = 0;
      this.getInput(DNCLArrayInitializerItemBlock.getItem(0) + i);
      i++
    ) {
      this.removeInput(DNCLArrayInitializerItemBlock.getItem(0) + i);
    }

    for (let i = 0; this.getInput("DUMMY" + i); i++) {
      this.removeInput("DUMMY" + i);
    }

    this.appendDummyInput("DUMMY0").appendField("[]");
    for (let i = 0; i < this.dimensionCount_; i++) {
      if (i === 0) {
        this.removeInput("DUMMY0");
        this.appendDummyInput("DUMMY0").appendField("[");
        this.appendValueInput(DNCLArrayInitializerItemBlock.getItem(0) + i).setCheck(["SExpr", "Array", "Number", "String", "Boolean", "Initializer"]);
        this.appendDummyInput("DUMMY1").appendField("]");
      } else {
        this.removeInput("DUMMY1");
        this.appendValueInput(
          DNCLArrayInitializerItemBlock.getItem(0) + i
        ).appendField("，").setCheck(["SExpr", "Array", "Number", "String", "Boolean", "Initializer"]);
        this.appendDummyInput("DUMMY1").appendField("]");
      }
    }
  },

  saveConnections: function (topBlock) {
    // First we get the first sub-block (which represents an input on our main block).
    var itemBlock = topBlock.getInputTargetBlock(
      DNCLArrayInitializerContainerBlock.getArgs().args1[0].name
    );

    // Then we go through and assign references to connections on our main block
    // (input.connection.targetConnection) to properties on our sub blocks
    // (itemBlock.valueConnection_).
    var i = 0;
    while (itemBlock) {
      // `this` refers to the main block (which is being "mutated").
      var input = this.getInput(DNCLArrayInitializerItemBlock.getItem(0) + i);
      // This is the important line of this function!
      itemBlock.valueConnection_ = input && input.connection.targetConnection;
      i++;
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }
  },
};

Blockly.Extensions.registerMutator(
  DNCLArrayInitializerBlock.getMutator(),
  DNCL_INITIALIZER_MUTATOR_MIXIN,
  function () {
    this.dimensionCount_ = 3;
    this.updateShape_();
  },
  [DNCLArrayInitializerItemBlock.getType()]
);
