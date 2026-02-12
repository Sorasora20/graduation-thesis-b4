import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR1 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLVariableBlock = new ExpressionModel({
  type: "DNCL_variable",
  message: { message0: "%1" },
  args: {
    args0: [
      {
        type: "field_variable",
        name: "NAME",
        variable: "x",
        variableTypes: ["SExpr"],
        defaultType: "SExpr",
      },
    ],
  },
  colour: COLOUR1,
  tooltip: "変数",
  output: "SExpr",
});

const fn = function (block, generator) {
  let code = `${block
    .getField(DNCLVariableBlock.getArgs().args0[0].name)
    .getText()}`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  let code = `${block
    .getField(DNCLVariableBlock.getArgs().args0[0].name)
    .getText()}`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  let code = `${block
    .getField(DNCLVariableBlock.getArgs().args0[0].name)
    .getText()}`;
  return [code, Order.ATOMIC];
};

const blockWithGenerator = new BlockModel(
  DNCLVariableBlock,
  fn,
  pythonFn,
  jsFn,
  {}
);

export function DNCL_variableAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}

export function DNCLVariableDeclarationListener(workspace, generator, toolbox) {
  const variableList = [];
  workspace.addChangeListener((e) => {
    if (
      e.isUiEvent ||
      e.type == Blockly.Events.FINISHED_LOADING ||
      workspace.isDragging()
    ) {
      return;
    }

    const blocks = workspace.getAllBlocks();
    const targetBlocks = blocks.filter(
      (b) => b.type === DNCLVariableBlock.getType()
    );

    variableList.length = 0;
    for (const block of targetBlocks) {
      const name = block
        .getField(DNCLVariableBlock.getArgs().args0[0].name)
        .getText();
      if (!variableList.includes(name)) {
        variableList.push(name);
      }
    }
  });
  return variableList;
}
