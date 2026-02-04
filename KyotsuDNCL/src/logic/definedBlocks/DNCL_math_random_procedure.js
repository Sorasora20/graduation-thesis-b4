import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLMathRandomProcedureBlock = new ExpressionModel({
  type: "DNCL_math_random_procedure",
  message: { message0: "乱数()" },
  colour: COLOUR11,
  tooltip: "乱数",
  output: "ParamNumber",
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
  DNCLMathRandomProcedureBlock,
  fn,
  pythonFn,
  jsFn,
  {}
);

export function DNCL_math_random_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}

export function DNCLRandomProcedureListener(workspace, generator, toolbox) {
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
      (b) => b.type === DNCLMathRandomProcedureBlock.getType()
    );

    flag[0] = 0;
    if(targetBlocks.length > 0) flag[0] = 1;
  });
  return flag;
}
