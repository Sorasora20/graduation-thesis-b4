import { StatementModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR10 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLControlsWhileProcedureBlock = new StatementModel({
  type: "DNCL_controls_while_procedure",
  message: { message0: "%1 の間繰り返す：", message1: "%1" },
  args: {
    args0: [
      {
        type: "input_value",
        name: "CONDITION",
        check: "ParamBoolean",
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
  tooltip: "条件繰り返し文",
  previousStatement: "statementProcedure",
  nextStatement: "statementProcedure",
});

const fn = function (block, generator) {
  const condition = generator.valueToCode(
    block,
    DNCLControlsWhileProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const statements = generator.statementToCode(
    block,
    DNCLControlsWhileProcedureBlock.getArgs().args1[0].name,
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
  const condition = generator.valueToCode(
    block,
    DNCLControlsWhileProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const statements = generator.statementToCode(
    block,
    DNCLControlsWhileProcedureBlock.getArgs().args1[0].name,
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
  const condition = generator.valueToCode(
    block,
    DNCLControlsWhileProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const statements = generator.statementToCode(
    block,
    DNCLControlsWhileProcedureBlock.getArgs().args1[0].name,
  );
  let code = `while (${condition}) {\n    ${statements.trim()}\n}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

import { DNCLLogicCompareProcedureBlock } from "./DNCL_logic_compare_procedure.js";
import { DNCLProcedureParameterBlock } from "./DNCL_procedure_parameter.js";
import { DNCLMathNumberProcedureBlock } from "./DNCL_math_number_procedure.js";
const innerInputs = {};
innerInputs[DNCLLogicCompareProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLProcedureParameterBlock.getInputBlockObject(),
};
innerInputs[DNCLLogicCompareProcedureBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberProcedureBlock.getInputBlockObject(),
};

const inputs = {};
inputs[DNCLControlsWhileProcedureBlock.getArgs().args0[0].name] = {
  shadow: { type: DNCLLogicCompareProcedureBlock.getType(), inputs: innerInputs },
};

const blockWithGenerator = new BlockModel(
  DNCLControlsWhileProcedureBlock,
  fn,
  pythonFn,
  jsFn,
  inputs,
);

export function DNCL_controls_while_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
