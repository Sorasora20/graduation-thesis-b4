import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLLogicNegateProcedureBlock = new ExpressionModel({
  type: "DNCL_logic_negate_procedure",
  message: { message0: "not %1" },
  args: { args0: [{ type: "input_value", name: "ARG1", check: ["Param", "ParamSExpr", "ParamBoolean"] }] },
  colour: COLOUR11,
  tooltip: "否定文",
  output: "ParamBoolean",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicNegateProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `not ${a1}`;
  if (block.getParent()) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicNegateProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `not ${a1}`;
  if (block.getParent()) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicNegateProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let code = `!(${a1})`;
  if (block.getParent()) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

import { DNCLLogicCompareProcedureBlock } from "./DNCL_logic_compare_procedure.js";
import { DNCLProcedureParameterBlock } from "./DNCL_procedure_parameter.js"
import { DNCLMathNumberProcedureBlock } from "./DNCL_math_number_procedure.js";
const innerInputs = {};
innerInputs[DNCLLogicCompareProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLProcedureParameterBlock.getInputBlockObject(),
};
innerInputs[DNCLLogicCompareProcedureBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberProcedureBlock.getInputBlockObject(),
};

const inputs = {};
inputs[DNCLLogicNegateProcedureBlock.getArgs().args0[0].name] = {
  shadow: { type: DNCLLogicCompareProcedureBlock.getType(), inputs: innerInputs },
};

const blockWithGenerator = new BlockModel(DNCLLogicNegateProcedureBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_logic_negate_procedureAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};