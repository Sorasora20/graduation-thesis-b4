import { StatementModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR10 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLControlsForProcedureBlock = new StatementModel({
  type: "DNCL_controls_for_procedure",
  message: {
    message0: "%1 を %2 から %3 まで %4 ずつ増やしながら繰り返す：",
    message1: "%1",
  },
  args: {
    args0: [
      {
        type: "input_value",
        name: "VAR",
        check: ["Param", "ParamSExpr"],
      },
      {
        type: "input_value",
        name: "FROM",
        check: ["ParamNumber", "Param", "ParamSExpr"],
      },
      {
        type: "input_value",
        name: "TO",
        check: ["ParamNumber", "Param", "ParamSExpr"],
      },
      {
        type: "input_value",
        name: "STEP",
        check: ["ParamNumber", "Param", "ParamSExpr"],
      },
    ],
    args1: [
      {
        type: "input_statement",
        name: "DO",
        check: "statementProcedure",
      },
    ],
  },
  colour: COLOUR10,
  tooltip: "順次繰り返し文",
  previousStatement: "statementProcedure",
  nextStatement: "statementProcedure",
});

const fn = function (block, generator) {
  const variable = generator.valueToCode(
    block,
    DNCLControlsForProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const from =
    generator.valueToCode(
      block,
      DNCLControlsForProcedureBlock.getArgs().args0[1].name,
      Order.ATOMIC
    );
  const to =
    generator.valueToCode(
      block,
      DNCLControlsForProcedureBlock.getArgs().args0[2].name,
      Order.ATOMIC
    );
  const step =
    generator.valueToCode(
      block,
      DNCLControlsForProcedureBlock.getArgs().args0[3].name,
      Order.ATOMIC
    );
  const statements = generator.statementToCode(
    block,
    DNCLControlsForProcedureBlock.getArgs().args1[0].name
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
    DNCLControlsForProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const from =
    generator.valueToCode(
      block,
      DNCLControlsForProcedureBlock.getArgs().args0[1].name,
      Order.ATOMIC
    );
  const to =
    generator.valueToCode(
      block,
      DNCLControlsForProcedureBlock.getArgs().args0[2].name,
      Order.ATOMIC
    );
  const step =
    generator.valueToCode(
      block,
      DNCLControlsForProcedureBlock.getArgs().args0[3].name,
      Order.ATOMIC
    );
  const statements = generator.statementToCode(
    block,
    DNCLControlsForProcedureBlock.getArgs().args1[0].name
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
    DNCLControlsForProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const from =
    generator.valueToCode(
      block,
      DNCLControlsForProcedureBlock.getArgs().args0[1].name,
      Order.ATOMIC
    );
  const to =
    generator.valueToCode(
      block,
      DNCLControlsForProcedureBlock.getArgs().args0[2].name,
      Order.ATOMIC
    );
  const step =
    generator.valueToCode(
      block,
      DNCLControlsForProcedureBlock.getArgs().args0[3].name,
      Order.ATOMIC
    );
  const statements = generator.statementToCode(
    block,
    DNCLControlsForProcedureBlock.getArgs().args1[0].name
  );

  let code = `for (${variable}=${from}; ${variable}<=${to}; ${variable}=${variable}+${step}) {\n    ${statements.trim()}\n}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

import { DNCLProcedureParameterBlock } from "./DNCL_procedure_parameter.js";
import { DNCLMathNumberProcedureBlock } from "./DNCL_math_number_procedure.js";
const inputs = {};
inputs[DNCLControlsForProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLProcedureParameterBlock.getInputBlockObject(),
};
inputs[DNCLControlsForProcedureBlock.getArgs().args0[1].name] = {
  shadow: DNCLMathNumberProcedureBlock.getSpecialInput(
    DNCLMathNumberProcedureBlock.getArgs().args0[0].name,
    1
  ),
};
inputs[DNCLControlsForProcedureBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberProcedureBlock.getSpecialInput(
    DNCLMathNumberProcedureBlock.getArgs().args0[0].name,
    5
  ),
};
inputs[DNCLControlsForProcedureBlock.getArgs().args0[3].name] = {
  shadow: DNCLMathNumberProcedureBlock.getSpecialInput(
    DNCLMathNumberProcedureBlock.getArgs().args0[0].name,
    1
  ),
};

const blockWithGenerator = new BlockModel(DNCLControlsForProcedureBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_controls_for_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
