import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR4 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLValueInputBlock = new ExpressionModel({
  type: "DNCL_value_input",
  message: { message0: "【外部からの入力】" },
  colour: COLOUR4,
  tooltip: "外部からの入力",
  output: "String",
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

const blockWithGenerator = new BlockModel(DNCLValueInputBlock, fn, pythonFn, jsFn, {});

export function DNCL_value_inputAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};