import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR8 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLMathIntegerBlock = new ExpressionModel({
  type: "DNCL_math_integer",
  message: { message0: "整数(%1)" },
  args: {
    args0: [
      { type: "input_value", name: "ARG1", check: ["SExpr", "Number", "String"] },
    ],
  },
  colour: COLOUR8,
  tooltip: "整数",
  output: "Number",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathIntegerBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `整数(${a1})`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathIntegerBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `int(${a1})`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathIntegerBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `Math.floor(${a1})`;
  return [code, Order.ATOMIC];
};

import { DNCLMathNumberBlock } from "./DNCL_math_number.js";
const inputs = {};
inputs[DNCLMathIntegerBlock.getArgs().args0[0].name] = {
  shadow: DNCLMathNumberBlock.getSpecialInput(DNCLMathNumberBlock.getArgs().args0[0].name, 1),
};

const blockWithGenerator = new BlockModel(DNCLMathIntegerBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_math_integerAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};