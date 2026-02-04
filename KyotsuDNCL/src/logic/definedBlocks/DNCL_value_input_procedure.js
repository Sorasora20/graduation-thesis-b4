import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLValueInputProcedureBlock = new ExpressionModel({
  type: "DNCL_value_input_procedure",
  message: { message0: "【外部からの入力】" },
  colour: COLOUR11,
  tooltip: "外部からの入力",
  output: "ParamString",
});

const fn = function (block, generator) {
  let code = `【外部からの入力】`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  let code = `input()`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  let code = `prompt()`;
  return [code, Order.ATOMIC];
};

const blockWithGenerator = new BlockModel(DNCLValueInputProcedureBlock, fn, pythonFn, jsFn, {});

export function DNCL_value_input_procedureAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};