import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLMathIntegerProcedureBlock = new ExpressionModel({
  type: "DNCL_math_integer_procedure",
  message: { message0: "整数(%1)" },
  args: {
    args0: [
      { type: "input_value", name: "ARG1", check: ["Param", "ParamSExpr", "ParamNumber", "ParamString"] },
    ],
  },
  colour: COLOUR11,
  tooltip: "整数",
  output: "ParamNumber",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathIntegerProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `整数(${a1})`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathIntegerProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `int(${a1})`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLMathIntegerProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `Math.floor(${a1})`;
  return [code, Order.ATOMIC];
};

import { DNCLMathNumberProcedureBlock } from "./DNCL_math_number_procedure.js";
const inputs = {};
inputs[DNCLMathIntegerProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLMathNumberProcedureBlock.getSpecialInput(DNCLMathNumberProcedureBlock.getArgs().args0[0].name, 1),
};

const blockWithGenerator = new BlockModel(DNCLMathIntegerProcedureBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_math_integer_procedureAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};