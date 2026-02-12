import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR3 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLArrayBlock = new ExpressionModel({
  type: "DNCL_array",
  message: { message0: "%1" },
  args: {
    args0: [
      {
        type: "field_variable",
        name: "NAME",
        variable: "Array",
        variableTypes: ["Array"],
        defaultType: "Array",
      },
    ],
  },
  colour: COLOUR3,
  tooltip: "配列",
  output: "Array",
});

const fn = function (block, generator) {
  let code = `${block
    .getField(DNCLArrayBlock.getArgs().args0[0].name)
    .getText()}`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  let code = `${block
    .getField(DNCLArrayBlock.getArgs().args0[0].name)
    .getText()}`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  let code = `${block
    .getField(DNCLArrayBlock.getArgs().args0[0].name)
    .getText()}`;
  return [code, Order.ATOMIC];
};

const blockWithGenerator = new BlockModel(
  DNCLArrayBlock,
  fn,
  pythonFn,
  jsFn,
  {},
);

export function DNCL_arrayAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}

export function DNCLArrayDeclarationListener(workspace, generator, toolbox) {
  const arrayList = [];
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
      (b) => b.type === DNCLArrayBlock.getType(),
    );

    arrayList.length = 0;
    for (const block of targetBlocks) {
      if (block.type === DNCLArrayBlock.getType()) {
        const name = block
          .getField(DNCLArrayBlock.getArgs().args0[0].name)
          .getText();
        if (!arrayList.includes(name)) {
          arrayList.push(name);
        }
      }
    }
  });
  return arrayList;
}
