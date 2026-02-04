import { StatementModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR7 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLControlsForBlock = new StatementModel({
  type: "DNCL_controls_for",
  message: {
    message0: "%1 を %2 から %3 まで %4 ずつ増やしながら繰り返す：",
    message1: "%1",
  },
  args: {
    args0: [
      {
        type: "input_value",
        name: "VAR",
        check: "SExpr",
      },
      {
        type: "input_value",
        name: "FROM",
        check: ["Number", "SExpr"],
      },
      {
        type: "input_value",
        name: "TO",
        check: ["Number", "SExpr"],
      },
      {
        type: "input_value",
        name: "STEP",
        check: ["Number", "SExpr"],
      },
    ],
    args1: [
      {
        type: "input_statement",
        name: "DO",
        check: "statement"
      },
    ],
  },
  colour: COLOUR7,
  tooltip: "順次繰り返し文",
  previousStatement: "statement",
  nextStatement: "statement",
});

const fn = function (block, generator) {
  const variable = generator.valueToCode(
    block,
    DNCLControlsForBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const from =
    generator.valueToCode(
      block,
      DNCLControlsForBlock.getArgs().args0[1].name,
      Order.ATOMIC
    );
  const to =
    generator.valueToCode(
      block,
      DNCLControlsForBlock.getArgs().args0[2].name,
      Order.ATOMIC
    );
  const step =
    generator.valueToCode(
      block,
      DNCLControlsForBlock.getArgs().args0[3].name,
      Order.ATOMIC
    );
  const statements = generator.statementToCode(
    block,
    DNCLControlsForBlock.getArgs().args1[0].name
  );

  let code = `${variable} を ${from} から ${to} まで ${step} ずつ増やしながら繰り返す：\n    ${statements.trim()}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const pythonFn = function (block, generator) {
  const variable = generator.valueToCode(
    block,
    DNCLControlsForBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const from =
    generator.valueToCode(
      block,
      DNCLControlsForBlock.getArgs().args0[1].name,
      Order.ATOMIC
    );
  const to =
    generator.valueToCode(
      block,
      DNCLControlsForBlock.getArgs().args0[2].name,
      Order.ATOMIC
    );
  const step =
    generator.valueToCode(
      block,
      DNCLControlsForBlock.getArgs().args0[3].name,
      Order.ATOMIC
    );
  const statements = generator.statementToCode(
    block,
    DNCLControlsForBlock.getArgs().args1[0].name
  );

  let code = `for ${variable} in range(${from}, ${to}+1, ${step}):\n    ${statements.trim()}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const jsFn = function (block, generator) {
  const variable = generator.valueToCode(
    block,
    DNCLControlsForBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const from =
    generator.valueToCode(
      block,
      DNCLControlsForBlock.getArgs().args0[1].name,
      Order.ATOMIC
    );
  const to =
    generator.valueToCode(
      block,
      DNCLControlsForBlock.getArgs().args0[2].name,
      Order.ATOMIC
    );
  const step =
    generator.valueToCode(
      block,
      DNCLControlsForBlock.getArgs().args0[3].name,
      Order.ATOMIC
    );
  const statements = generator.statementToCode(
    block,
    DNCLControlsForBlock.getArgs().args1[0].name
  );

  let code = `for (${variable}=${from}; ${variable}<=${to}; ${variable}=${variable}+${step}) {\n    ${statements.trim()}\n}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

import { DNCLVariableBlock } from "./DNCL_variable.js";
import { DNCLMathNumberBlock } from "./DNCL_math_number.js";
const inputs = {};
inputs[DNCLControlsForBlock.getArgs().args0[0].name] = {
  shadow: DNCLVariableBlock.getInputBlockObject(),
};
inputs[DNCLControlsForBlock.getArgs().args0[1].name] = {
  shadow: DNCLMathNumberBlock.getSpecialInput(
    DNCLMathNumberBlock.getArgs().args0[0].name,
    1
  ),
};
inputs[DNCLControlsForBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberBlock.getSpecialInput(
    DNCLMathNumberBlock.getArgs().args0[0].name,
    5
  ),
};
inputs[DNCLControlsForBlock.getArgs().args0[3].name] = {
  shadow: DNCLMathNumberBlock.getSpecialInput(
    DNCLMathNumberBlock.getArgs().args0[0].name,
    1
  ),
};

const blockWithGenerator = new BlockModel(DNCLControlsForBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_controls_forAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
