import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js"

export const DNCLMathNumberProcedureBlock = new ExpressionModel({
  type: "DNCL_math_number_procedure",
  message: { message0: "%1" },
  args: { args0: [{ type: "field_number", name: "NUM" }] },
  colour: COLOUR11,
  tooltip: "値",
  output: "ParamNumber",
  fields: {"NUM": "123"}
});

const fn = function (block, generator) {
  let code = `${block.getFieldValue(
    DNCLMathNumberProcedureBlock.getArgs().args0[0].name
  )}`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  let code = `${block.getFieldValue(
    DNCLMathNumberProcedureBlock.getArgs().args0[0].name
  )}`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  let code = `${block.getFieldValue(
    DNCLMathNumberProcedureBlock.getArgs().args0[0].name
  )}`;
  return [code, Order.ATOMIC];
};

const blockWithGenerator = new BlockModel(DNCLMathNumberProcedureBlock, fn, pythonFn, jsFn, {});

export function DNCL_math_number_procedureAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};