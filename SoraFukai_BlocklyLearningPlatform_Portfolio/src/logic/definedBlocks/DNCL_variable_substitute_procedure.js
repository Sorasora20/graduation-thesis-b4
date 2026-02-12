import { StatementModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR10 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLVariableSubstituteProcedureBlock = new StatementModel({
  type: "DNCL_variable_substitute_procedure",
  message: { message0: "%1 = %2" },
  args: {
    args0: [
      { type: "input_value", name: "ARG1", check: ["Param", "ParamSExpr"] },
      { type: "input_value", name: "ARG2", check: ["Param", "ParamSExpr", "ParamNumber", "ParamBoolean", "ParamString", "ParamInitializer"] },
    ],
  },
  inputsInline: true,
  colour: COLOUR10,
  tooltip: "代入文",
  previousStatement: "statementProcedure",
  nextStatement: "statementProcedure",
});

const fn = function (block, generator) {
  const a1 =
    generator.valueToCode(
      block,
      DNCLVariableSubstituteProcedureBlock.getArgs().args0[0].name,
      Order.ATOMIC
    );
  const a2 =
    generator.valueToCode(
      block,
      DNCLVariableSubstituteProcedureBlock.getArgs().args0[1].name,
      Order.ATOMIC
    );
  let code = `${a1} = ${a2}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const pythonFn = function (block, generator) {
  const a1 =
    generator.valueToCode(
      block,
      DNCLVariableSubstituteProcedureBlock.getArgs().args0[0].name,
      Order.ATOMIC
    );
  const a2 =
    generator.valueToCode(
      block,
      DNCLVariableSubstituteProcedureBlock.getArgs().args0[1].name,
      Order.ATOMIC
    );
  let code = `${a1} = ${a2}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
}

const jsFn = function (block, generator) {
  const a1 =
    generator.valueToCode(
      block,
      DNCLVariableSubstituteProcedureBlock.getArgs().args0[0].name,
      Order.ATOMIC
    );
  const a2 =
    generator.valueToCode(
      block,
      DNCLVariableSubstituteProcedureBlock.getArgs().args0[1].name,
      Order.ATOMIC
    );
  let code = `${a1} = ${a2};\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
}

import { DNCLProcedureParameterBlock } from "./DNCL_procedure_parameter.js";
import { DNCLMathNumberProcedureBlock } from "./DNCL_math_number_procedure.js";
const inputs = {};
inputs[DNCLVariableSubstituteProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLProcedureParameterBlock.getInputBlockObject(),
};
inputs[DNCLVariableSubstituteProcedureBlock.getArgs().args0[1].name] = {
  shadow: DNCLMathNumberProcedureBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(DNCLVariableSubstituteProcedureBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_variable_substitute_procedureAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};
