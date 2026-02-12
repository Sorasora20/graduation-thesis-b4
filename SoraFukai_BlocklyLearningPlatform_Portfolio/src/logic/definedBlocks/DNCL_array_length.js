import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR8 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLArrayLengthBlock = new ExpressionModel({
  type: "DNCL_array_length",
  message: { message0: "要素数(%1)" },
  args: {
    args0: [
      {
        type: "input_value",
        name: "ARRAY_NAME",
        check: ["Array"],
      },
    ],
  },
  colour: COLOUR8,
  tooltip: "要素数",
  output: "Number",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLArrayLengthBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  let code = `要素数(${a1})`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLArrayLengthBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  let code = `len(${a1})`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLArrayLengthBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  let code = `${a1}.length`;
  return [code, Order.ATOMIC];
};

import { DNCLArrayBlock } from "./DNCL_array.js";
const inputs = {};
inputs[DNCLArrayLengthBlock.getArgs().args0[0].name] = {
  shadow: DNCLArrayBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(DNCLArrayLengthBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_array_lengthAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
