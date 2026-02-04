import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR6 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLMathArithmeticBlock = new ExpressionModel({
  type: "DNCL_math_arithmetic",
  message: { message0: "%1%2%3" },
  args: {
    args0: [
      { type: "input_value", name: "ARG1", check: ["SExpr", "Number"] },
      {
        type: "field_dropdown",
        name: "OP",
        options: [
          ["+", "+"],
          ["-", "-"],
          ["*", "*"],
          ["/", "/"],
          ["%", "％"],
          ["÷", "÷"],
          ["**", "**"],
        ],
      },
      { type: "input_value", name: "ARG3", check: ["SExpr", "Number"] },
    ],
  },
  inputsInline: true,
  colour: COLOUR6,
  tooltip: "算術演算",
  output: "Number",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathArithmeticBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = block.getFieldValue(
    DNCLMathArithmeticBlock.getArgs().args0[1].name
  );
  const a3 = generator.valueToCode(
    block,
    DNCLMathArithmeticBlock.getArgs().args0[2].name,
    Order.ATOMIC
  );
  let code = `${a1}${a2}${a3}`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLMathArithmeticBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathArithmeticBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let a2 = block.getFieldValue(DNCLMathArithmeticBlock.getArgs().args0[1].name);
  if (a2 === `％`) a2 = `%`;
  if (a2 === `÷`) a2 = `//`;
  const a3 = generator.valueToCode(
    block,
    DNCLMathArithmeticBlock.getArgs().args0[2].name,
    Order.ATOMIC
  );
  let code = `${a1}${a2}${a3}`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLMathArithmeticBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathArithmeticBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let a2 = block.getFieldValue(DNCLMathArithmeticBlock.getArgs().args0[1].name);
  if (a2 === `％`) a2 = `%`;
  const a3 = generator.valueToCode(
    block,
    DNCLMathArithmeticBlock.getArgs().args0[2].name,
    Order.ATOMIC
  );
  let code = `${a1}${a2}${a3}`;
  if (a2 === `÷`) code = `Math.floor(${a1}/${a3})`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLMathArithmeticBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

import { DNCLMathNumberBlock } from "./DNCL_math_number.js";
import { DNCLVariableBlock } from "./DNCL_variable.js";
const inputs = {};
inputs[DNCLMathArithmeticBlock.getArgs().args0[0].name] = {
  shadow: DNCLVariableBlock.getInputBlockObject(),
};
inputs[DNCLMathArithmeticBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(
  DNCLMathArithmeticBlock,
  fn,
  pythonFn,
  jsFn,
  inputs
);

export function DNCL_math_arithmeticAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
