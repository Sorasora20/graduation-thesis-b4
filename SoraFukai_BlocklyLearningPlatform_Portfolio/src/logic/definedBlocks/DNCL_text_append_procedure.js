import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLTextAppendProcedureBlock = new ExpressionModel({
  type: "DNCL_text_append_procedure",
  message: { message0: "%1+%2" },
  args: {
    args0: [
      { type: "input_value", name: "ARG1", check: ["ParamString", "Param", "ParamSExpr"] },
      { type: "input_value", name: "ARG2", check: ["ParamString", "Param", "ParamSExpr"] },
    ],
  },
  inputsInline: true,
  colour: COLOUR11,
  tooltip: "文字列を結合",
  output: "ParamString",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLTextAppendProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = generator.valueToCode(
    block,
    DNCLTextAppendProcedureBlock.getArgs().args0[1].name,
    Order.ATOMIC
  );
  let code = `${a1}+${a2}`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLTextAppendProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = generator.valueToCode(
    block,
    DNCLTextAppendProcedureBlock.getArgs().args0[1].name,
    Order.ATOMIC
  );
  let code = `${a1}+${a2}`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLTextAppendProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = generator.valueToCode(
    block,
    DNCLTextAppendProcedureBlock.getArgs().args0[1].name,
    Order.ATOMIC
  );
  let code = `${a1}+${a2}`;
  return [code, Order.ATOMIC];
};

import { DNCLTextEnglishProcedureBlock } from "./DNCL_text_english_procedure.js";
const inputs = {};
inputs[DNCLTextAppendProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLTextEnglishProcedureBlock.getInputBlockObject(),
};
inputs[DNCLTextAppendProcedureBlock.getArgs().args0[1].name] = {
  shadow: DNCLTextEnglishProcedureBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(
  DNCLTextAppendProcedureBlock,
  fn,
  pythonFn,
  jsFn,
  inputs
);

export function DNCL_text_append_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
