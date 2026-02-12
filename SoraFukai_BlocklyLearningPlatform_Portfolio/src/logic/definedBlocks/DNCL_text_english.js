import {
  ExpressionModel,
  BlockModel,
  MutatorModel,
} from "../../model/DNCLModel.js";
import { COLOUR4 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLTextEnglishBlock = new ExpressionModel({
  type: "DNCL_text_english",
  inputsInline: true,
  mutator: "DNCL_text_english_mutator",
  colour: COLOUR4,
  tooltip: "文字列",
  output: "String",
});

export const DNCLTextEnglishItemBlock =
  MutatorModel.createStatementMutatorModel(
    {
      type: "DNCL_text_english_item",
      message: { message0: "項目" },
      colour: COLOUR4,
      tooltip: "項目を追加",
      previousStatement: null,
      nextStatement: null,
    },
    ["TEXT"],
  );

export const DNCLTextEnglishContainerBlock =
  MutatorModel.createDNCLBlockMutatorModel({
    type: "DNCL_text_english_container",
    message: { message0: "項目の個数", message1: "%1" },
    args: { args1: [{ type: "input_statement", name: "STACK" }] },
    colour: COLOUR4,
    tooltip: "",
  });

const fn = function (block, generator) {
  const itemCount = block.itemCount_;
  const elements = [];
  for (let i = 0; i < itemCount; i++) {
    const raw = block
      .getField(DNCLTextEnglishItemBlock.getItem(0) + i)
      .getText();

    const escaped = raw.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

    elements.push(`"${escaped}"`);
  }

  const code = elements.length ? elements.join(" + ") : '""';
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const itemCount = block.itemCount_;
  const elements = [];
  for (let i = 0; i < itemCount; i++) {
    const raw = block
      .getField(DNCLTextEnglishItemBlock.getItem(0) + i)
      .getText();

    const escaped = raw.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

    elements.push(`"${escaped}"`);
  }

  const code = elements.length ? elements.join(" + ") : '""';
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const itemCount = block.itemCount_;
  const elements = [];
  for (let i = 0; i < itemCount; i++) {
    const raw = block
      .getField(DNCLTextEnglishItemBlock.getItem(0) + i)
      .getText();

    const escaped = raw.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

    elements.push(`"${escaped}"`);
  }

  const code = elements.length ? elements.join(" + ") : '""';
  return [code, Order.ATOMIC];
};

const blockWithGenerator = new BlockModel(
  DNCLTextEnglishBlock,
  fn,
  pythonFn,
  jsFn,
  {},
);

export function DNCL_text_englishAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  builder.addBlock(DNCLTextEnglishContainerBlock);
  builder.addBlock(DNCLTextEnglishItemBlock);
  return builder;
}

const DNCL_TEXT_ENGLISH_MUTATOR_MIXIN = {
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
      DNCLTextEnglishContainerBlock.getType(),
    );
    containerBlock.initSvg();
    let connection = containerBlock.getInput(
      DNCLTextEnglishContainerBlock.getArgs().args1[0].name,
    ).connection;
    for (let i = 0; i < this.itemCount_; i++) {
      const itemBlock = workspace.newBlock(DNCLTextEnglishItemBlock.getType());
      itemBlock.initSvg();
      connection.connect(itemBlock.previousConnection);
      connection = itemBlock.nextConnection;
    }
    return containerBlock;
  },

  compose: function (containerBlock) {
    let itemBlock = containerBlock.getInputTargetBlock(
      DNCLTextEnglishContainerBlock.getArgs().args1[0].name,
    );
    const connections = [];
    while (itemBlock) {
      connections.push(itemBlock.valueConnection_);
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }

    this.itemCount_ = connections.length;
    this.updateShape_();

    for (let i = 0; i < this.itemCount_; i++) {
      if (connections[i]) {
        connections[i].reconnect(this, DNCLTextEnglishItemBlock.getItem(0) + i);
      }
    }
  },

  updateShape_: function () {
    for (let i = 0; this.getInput("DUMMY" + i); i++) {
      this.removeInput("DUMMY" + i);
    }

    this.appendDummyInput("DUMMY0").appendField(`""`);
    for (let i = 0; i < this.itemCount_; i++) {
      if (i === 0) {
        this.removeInput("DUMMY0");
        this.appendDummyInput("DUMMY0")
          .appendField(`"`)
          .appendField(
            new Blockly.FieldTextInput("hello"),
            DNCLTextEnglishItemBlock.getItem(0) + i,
          )
          .appendField(`"`);
      } else {
        this.appendDummyInput("DUMMY" + i)
          .appendField(`+`)
          .appendField(`"`)
          .appendField(
            new Blockly.FieldTextInput("hello"),
            DNCLTextEnglishItemBlock.getItem(0) + i,
          )
          .appendField(`"`);
      }
    }
  },

  saveConnections: function (topBlock) {
    // First we get the first sub-block (which represents an input on our main block).
    var itemBlock = topBlock.getInputTargetBlock(
      DNCLTextEnglishContainerBlock.getArgs().args1[0].name,
    );

    // Then we go through and assign references to connections on our main block
    // (input.connection.targetConnection) to properties on our sub blocks
    // (itemBlock.valueConnection_).
    var i = 0;
    while (itemBlock) {
      // `this` refers to the main block (which is being "mutated").
      var input = this.getInput(DNCLTextEnglishItemBlock.getItem(0) + i);
      // This is the important line of this function!
      itemBlock.valueConnection_ = input && input.connection.targetConnection;
      i++;
      itemBlock =
        itemBlock.nextConnection && itemBlock.nextConnection.targetBlock();
    }
  },
};

Blockly.Extensions.registerMutator(
  DNCLTextEnglishBlock.getMutator(),
  DNCL_TEXT_ENGLISH_MUTATOR_MIXIN,
  function () {
    this.itemCount_ = 1;
    this.updateShape_();
  },
  [DNCLTextEnglishItemBlock.getType()],
);
