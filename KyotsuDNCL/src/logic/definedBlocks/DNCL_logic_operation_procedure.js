import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLLogicOperationProcedureBlock = new ExpressionModel({
  type: "DNCL_logic_operation_procedure",
  message: { message0: "%1 %2 %3" },
  args: {
    args0: [
      { type: "input_value", name: "ARG1", check: ["Param", "ParamSExpr", "ParamBoolean"] },
      {
        type: "field_dropdown",
        name: "OP",
        options: [
          ["and", "and"],
          ["or", "or"],
        ],
      },
      { type: "input_value", name: "ARG3", check: ["Param", "ParamSExpr","ParamBoolean"] },
    ],
  },
  inputsInline: true,
  colour: COLOUR11,
  tooltip: "論理演算",
  output: "ParamBoolean",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicOperationProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = block.getFieldValue(
    DNCLLogicOperationProcedureBlock.getArgs().args0[1].name
  );
  const a3 = generator.valueToCode(
    block,
    DNCLLogicOperationProcedureBlock.getArgs().args0[2].name,
    Order.ATOMIC
  );
  let code = `${a1} ${a2} ${a3}`;
  if (block.getParent()) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicOperationProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = block.getFieldValue(
    DNCLLogicOperationProcedureBlock.getArgs().args0[1].name
  );
  const a3 = generator.valueToCode(
    block,
    DNCLLogicOperationProcedureBlock.getArgs().args0[2].name,
    Order.ATOMIC
  );
  let code = `${a1} ${a2} ${a3}`;
  if (block.getParent()) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicOperationProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let a2 = block.getFieldValue(
    DNCLLogicOperationProcedureBlock.getArgs().args0[1].name
  );
  if (a2 === "and") a2 = `&&`;
  if (a2 === "or") a2 = `||`;
  const a3 = generator.valueToCode(
    block,
    DNCLLogicOperationProcedureBlock.getArgs().args0[2].name,
    Order.ATOMIC
  );
  let code = `${a1} ${a2} ${a3}`;
  if (block.getParent()) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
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
inputs[DNCLLogicOperationProcedureBlock.getArgs().args0[0].name] = {
  shadow: { type: DNCLLogicCompareProcedureBlock.getType(), inputs: innerInputs },
};
inputs[DNCLLogicOperationProcedureBlock.getArgs().args0[2].name] = {
  shadow: { type: DNCLLogicCompareProcedureBlock.getType(), inputs: innerInputs },
};

const blockWithGenerator = new BlockModel(DNCLLogicOperationProcedureBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_logic_operation_procedureAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};