import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR8 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLMathRandomBlock = new ExpressionModel({
  type: "DNCL_math_random",
  message: { message0: "乱数()" },
  colour: COLOUR8,
  tooltip: "乱数",
  output: "Number",
});

const fn = function (block, generator) {
  let code = `乱数()`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  let code = `random.random()`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  let code = `Math.random()`;
  return [code, Order.ATOMIC];
};

const blockWithGenerator = new BlockModel(
  DNCLMathRandomBlock,
  fn,
  pythonFn,
  jsFn,
  {}
);

export function DNCL_math_randomAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}

export function DNCLRandomListener(workspace, generator, toolbox) {
  const flag = [];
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
      (b) => b.type === DNCLMathRandomBlock.getType()
    );

    flag[0] = 0;
    if(targetBlocks.length > 0) flag[0] = 1;
  });
  return flag;
}
