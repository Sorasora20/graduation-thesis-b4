import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLMathArithmeticProcedureBlock = new ExpressionModel({
  type: "DNCL_math_arithmetic_procedure",
  message: { message0: "%1%2%3" },
  args: {
    args0: [
      { type: "input_value", name: "ARG1", check: ["Param", "ParamSExpr", "ParamNumber"] },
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
      { type: "input_value", name: "ARG3", check: ["Param", "ParamSExpr", "ParamNumber"] },
    ],
  },
  inputsInline: true,
  colour: COLOUR11,
  tooltip: "算術演算",
  output: "ParamNumber",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathArithmeticProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = block.getFieldValue(
    DNCLMathArithmeticProcedureBlock.getArgs().args0[1].name
  );
  const a3 = generator.valueToCode(
    block,
    DNCLMathArithmeticProcedureBlock.getArgs().args0[2].name,
    Order.ATOMIC
  );
  let code = `${a1}${a2}${a3}`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLMathArithmeticProcedureBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathArithmeticProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let a2 = block.getFieldValue(DNCLMathArithmeticProcedureBlock.getArgs().args0[1].name);
  if (a2 === `％`) a2 = `%`;
  if (a2 === `÷`) a2 = `//`;
  const a3 = generator.valueToCode(
    block,
    DNCLMathArithmeticProcedureBlock.getArgs().args0[2].name,
    Order.ATOMIC
  );
  let code = `${a1}${a2}${a3}`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLMathArithmeticProcedureBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathArithmeticProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let a2 = block.getFieldValue(DNCLMathArithmeticProcedureBlock.getArgs().args0[1].name);
  if (a2 === `％`) a2 = `%`;
  const a3 = generator.valueToCode(
    block,
    DNCLMathArithmeticProcedureBlock.getArgs().args0[2].name,
    Order.ATOMIC
  );
  let code = `${a1}${a2}${a3}`;
  if (a2 === `÷`) code = `Math.floor(${a1}/${a3})`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLMathArithmeticProcedureBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

import { DNCLMathNumberProcedureBlock } from "./DNCL_math_number_procedure.js";
import { DNCLProcedureParameterBlock } from "./DNCL_procedure_parameter.js";
const inputs = {};
inputs[DNCLMathArithmeticProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLProcedureParameterBlock.getInputBlockObject(),
};
inputs[DNCLMathArithmeticProcedureBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberProcedureBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(
  DNCLMathArithmeticProcedureBlock,
  fn,
  pythonFn,
  jsFn,
  inputs
);

export function DNCL_math_arithmetic_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
