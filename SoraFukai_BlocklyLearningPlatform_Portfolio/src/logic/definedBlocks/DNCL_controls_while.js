import { StatementModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR7 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLControlsWhileBlock = new StatementModel({
  type: "DNCL_controls_while",
  message: { message0: "%1 の間繰り返す：", message1: "%1"},
  args: {
    args0: [
      {
        type: "input_value",
        name: "CONDITION",
        check: "Boolean",
      },
    ],
    args1: [
      {
        type: "input_statement",
        name: "DO",
        check: "statement",
      },
    ],
  },
  colour: COLOUR7,
  tooltip: "条件繰り返し文",
  previousStatement: "statement",
  nextStatement: "statement",
});

const fn = function (block, generator) {
  const condition =
    generator.valueToCode(
      block,
      DNCLControlsWhileBlock.getArgs().args0[0].name,
      Order.ATOMIC
    );
  const statements = generator.statementToCode(
    block,
    DNCLControlsWhileBlock.getArgs().args1[0].name
  );
  let code = `${condition} の間繰り返す：\n    ${statements.trim()}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const pythonFn = function (block, generator) {
  const condition =
    generator.valueToCode(
      block,
      DNCLControlsWhileBlock.getArgs().args0[0].name,
      Order.ATOMIC
    );
  const statements = generator.statementToCode(
    block,
    DNCLControlsWhileBlock.getArgs().args1[0].name
  );
  let code = `while ${condition}:\n    ${statements.trim()}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const jsFn = function (block, generator) {
  const condition =
    generator.valueToCode(
      block,
      DNCLControlsWhileBlock.getArgs().args0[0].name,
      Order.ATOMIC
    );
  const statements = generator.statementToCode(
    block,
    DNCLControlsWhileBlock.getArgs().args1[0].name
  );
  let code = `while (${condition}) {\n    ${statements.trim()}\n}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

import { DNCLLogicCompareBlock } from "./DNCL_logic_compare.js";
import { DNCLVariableBlock } from "./DNCL_variable.js";
import { DNCLMathNumberBlock } from "./DNCL_math_number.js";
const innerInputs = {};
innerInputs[DNCLLogicCompareBlock.getArgs().args0[0].name] = {
  shadow: DNCLVariableBlock.getInputBlockObject(),
};
innerInputs[DNCLLogicCompareBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberBlock.getInputBlockObject(),
};

const inputs = {};
inputs[DNCLControlsWhileBlock.getArgs().args0[0].name] = {
  shadow: { type: DNCLLogicCompareBlock.getType(), inputs: innerInputs },
};

const blockWithGenerator = new BlockModel(DNCLControlsWhileBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_controls_whileAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};