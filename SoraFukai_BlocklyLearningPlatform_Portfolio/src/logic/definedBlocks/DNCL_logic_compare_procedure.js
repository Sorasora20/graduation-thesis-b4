import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLLogicCompareProcedureBlock = new ExpressionModel({
  type: "DNCL_logic_compare_procedure",
  message: { message0: "%1%2%3" },
  args: {
    args0: [
      {
        type: "input_value",
        name: "ARG1",
        check: ["Param", "ParamSExpr", "ParamNumber", "ParamString", "ParamBoolean", "ParamInitializer"],
      },
      {
        type: "field_dropdown",
        name: "OP",
        options: [
          ["==", "=="],
          ["!=", "!="],
          [">", ">"],
          ["<", "<"],
          [">=", ">="],
          ["<=", "<="],
        ],
      },
      {
        type: "input_value",
        name: "ARG3",
        check: ["Param", "ParamSExpr", "ParamNumber", "ParamString", "ParamBoolean", "ParamInitializer"],
      },
    ],
  },
  inputsInline: true,
  colour: COLOUR11,
  tooltip: "比較演算",
  output: "ParamBoolean",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicCompareProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = block.getFieldValue(DNCLLogicCompareProcedureBlock.getArgs().args0[1].name);
  const a3 = generator.valueToCode(
    block,
    DNCLLogicCompareProcedureBlock.getArgs().args0[2].name,
    Order.ATOMIC,
  );
  let code = `${a1}${a2}${a3}`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLLogicCompareProcedureBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicCompareProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = block.getFieldValue(DNCLLogicCompareProcedureBlock.getArgs().args0[1].name);
  const a3 = generator.valueToCode(
    block,
    DNCLLogicCompareProcedureBlock.getArgs().args0[2].name,
    Order.ATOMIC,
  );
  let code = `${a1}${a2}${a3}`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLLogicCompareProcedureBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicCompareProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = block.getFieldValue(DNCLLogicCompareProcedureBlock.getArgs().args0[1].name);
  const a3 = generator.valueToCode(
    block,
    DNCLLogicCompareProcedureBlock.getArgs().args0[2].name,
    Order.ATOMIC,
  );
  let code = `${a1}${a2}${a3}`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLLogicCompareProcedureBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

import { DNCLProcedureParameterBlock } from "./DNCL_procedure_parameter.js"; 
import { DNCLMathNumberProcedureBlock } from "./DNCL_math_number_procedure.js";
const inputs = {};
inputs[DNCLLogicCompareProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLProcedureParameterBlock.getInputBlockObject(),
};
inputs[DNCLLogicCompareProcedureBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberProcedureBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(
  DNCLLogicCompareProcedureBlock,
  fn,
  pythonFn,
  jsFn,
  inputs,
);

export function DNCL_logic_compare_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}