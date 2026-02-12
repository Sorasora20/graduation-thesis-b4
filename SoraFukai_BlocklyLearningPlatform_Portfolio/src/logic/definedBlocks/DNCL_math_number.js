import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR2 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js"

export const DNCLMathNumberBlock = new ExpressionModel({
  type: "DNCL_math_number",
  message: { message0: "%1" },
  args: { args0: [{ type: "field_number", name: "NUM" }] },
  colour: COLOUR2,
  tooltip: "値",
  output: "Number",
  fields: {"NUM": "123"}
});

const fn = function (block, generator) {
  let code = `${block.getFieldValue(
    DNCLMathNumberBlock.getArgs().args0[0].name
  )}`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  let code = `${block.getFieldValue(
    DNCLMathNumberBlock.getArgs().args0[0].name
  )}`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  let code = `${block.getFieldValue(
    DNCLMathNumberBlock.getArgs().args0[0].name
  )}`;
  return [code, Order.ATOMIC];
};

const blockWithGenerator = new BlockModel(DNCLMathNumberBlock, fn, pythonFn, jsFn, {});

export function DNCL_math_numberAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};