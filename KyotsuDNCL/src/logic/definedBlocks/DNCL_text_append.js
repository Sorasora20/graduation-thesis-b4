import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR4 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLTextAppendBlock = new ExpressionModel({
  type: "DNCL_text_append",
  message: { message0: "%1+%2" },
  args: {
    args0: [
      { type: "input_value", name: "ARG1", check: ["String", "SExpr"] },
      { type: "input_value", name: "ARG2", check: ["String", "SExpr"] },
    ],
  },
  inputsInline: true,
  colour: COLOUR4,
  tooltip: "文字列を結合",
  output: "String",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLTextAppendBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = generator.valueToCode(
    block,
    DNCLTextAppendBlock.getArgs().args0[1].name,
    Order.ATOMIC
  );
  let code = `${a1}+${a2}`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLTextAppendBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = generator.valueToCode(
    block,
    DNCLTextAppendBlock.getArgs().args0[1].name,
    Order.ATOMIC
  );
  let code = `${a1}+${a2}`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLTextAppendBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = generator.valueToCode(
    block,
    DNCLTextAppendBlock.getArgs().args0[1].name,
    Order.ATOMIC
  );
  let code = `${a1}+${a2}`;
  return [code, Order.ATOMIC];
};

import { DNCLTextEnglishBlock } from "./DNCL_text_english.js";
const inputs = {};
inputs[DNCLTextAppendBlock.getArgs().args0[0].name] = {
  shadow: DNCLTextEnglishBlock.getInputBlockObject(),
};
inputs[DNCLTextAppendBlock.getArgs().args0[1].name] = {
  shadow: DNCLTextEnglishBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(
  DNCLTextAppendBlock,
  fn,
  pythonFn,
  jsFn,
  inputs
);

export function DNCL_text_appendAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
