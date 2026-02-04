import { StatementModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR10 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLArraySubstituteAllProcedureBlock = new StatementModel({
  type: "DNCL_array_substitute_all_procedure",
  message: { message0: "%1のすべての値を%2にする" },
  args: {
    args0: [
      {
        type: "input_value",
        name: "ARG1",
        check: ["Param", "ParamSExpr"],
      },
      { type: "input_value", name: "ARG2", check: ["Param", "ParamNumber", "ParamSExpr", "ParamBoolean", "ParamString", "ParamInitializer"] },
    ],
  },
  colour: COLOUR10,
  tooltip: "配列の各要素に同じ値をまとめて代入",
  previousStatement: "statementProcedure",
  nextStatement: "statementProcedure",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLArraySubstituteAllProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = generator.valueToCode(
    block,
    DNCLArraySubstituteAllProcedureBlock.getArgs().args0[1].name,
    Order.ATOMIC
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
    DNCLArraySubstituteAllProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = generator.valueToCode(
    block,
    DNCLArraySubstituteAllProcedureBlock.getArgs().args0[1].name,
    Order.ATOMIC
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
    DNCLArraySubstituteAllProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = generator.valueToCode(
    block,
    DNCLArraySubstituteAllProcedureBlock.getArgs().args0[1].name,
    Order.ATOMIC
  );
  let code = `${a1} = ${a1}.map(_ => ${a2});\n`;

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
inputs[DNCLArraySubstituteAllProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLProcedureParameterBlock.getInputBlockObject(),
};
inputs[DNCLArraySubstituteAllProcedureBlock.getArgs().args0[1].name] = {
  shadow: DNCLMathNumberProcedureBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(
  DNCLArraySubstituteAllProcedureBlock,
  fn,
  pythonFn,
  jsFn,
  inputs
);

export function DNCL_array_substitute_all_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
