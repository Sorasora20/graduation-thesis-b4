import { StatementModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR3 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLArraySubstituteAllBlock = new StatementModel({
  type: "DNCL_array_substitute_all",
  message: { message0: "%1のすべての値を%2にする" },
  args: {
    args0: [
      {
        type: "input_value",
        name: "ARG1",
        check: ["Array"],
      },
      {
        type: "input_value",
        name: "ARG2",
        check: ["Number", "SExpr", "Array", "Boolean", "String", "Initializer"],
      },
    ],
  },
  colour: COLOUR3,
  tooltip: "配列の各要素に同じ値をまとめて代入",
  previousStatement: "statement",
  nextStatement: "statement",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLArraySubstituteAllBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = generator.valueToCode(
    block,
    DNCLArraySubstituteAllBlock.getArgs().args0[1].name,
    Order.ATOMIC,
  );
  let code = `${a1}のすべての値を${a2}にする\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLArraySubstituteAllBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = generator.valueToCode(
    block,
    DNCLArraySubstituteAllBlock.getArgs().args0[1].name,
    Order.ATOMIC,
  );
  let code = `${a1} = [${a2} for _ in ${a1}]\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLArraySubstituteAllBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = generator.valueToCode(
    block,
    DNCLArraySubstituteAllBlock.getArgs().args0[1].name,
    Order.ATOMIC,
  );
  let code = `${a1} = ${a1}.map(_ => ${a2});\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

import { DNCLArrayBlock } from "./DNCL_array.js";
import { DNCLMathNumberBlock } from "./DNCL_math_number.js";
const inputs = {};
inputs[DNCLArraySubstituteAllBlock.getArgs().args0[0].name] = {
  shadow: DNCLArrayBlock.getInputBlockObject(),
};
inputs[DNCLArraySubstituteAllBlock.getArgs().args0[1].name] = {
  shadow: DNCLMathNumberBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(
  DNCLArraySubstituteAllBlock,
  fn,
  pythonFn,
  jsFn,
  inputs,
);

export function DNCL_array_substitute_allAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
