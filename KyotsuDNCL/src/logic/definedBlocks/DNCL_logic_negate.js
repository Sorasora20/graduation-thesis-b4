import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR6 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLLogicNegateBlock = new ExpressionModel({
  type: "DNCL_logic_negate",
  message: { message0: "not %1" },
  args: { args0: [{ type: "input_value", name: "ARG1", check: ["SExpr", "Boolean"] }] },
  colour: COLOUR6,
  tooltip: "否定文",
  output: "Boolean",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicNegateBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `not ${a1}`;
  if (block.getParent()) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicNegateBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `not ${a1}`;
  if (block.getParent()) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicNegateBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `!(${a1})`;
  if (block.getParent()) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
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
inputs[DNCLLogicNegateBlock.getArgs().args0[0].name] = {
  shadow: { type: DNCLLogicCompareBlock.getType(), inputs: innerInputs },
};

const blockWithGenerator = new BlockModel(DNCLLogicNegateBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_logic_negateAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};