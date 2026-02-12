import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR6 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLLogicOperationBlock = new ExpressionModel({
  type: "DNCL_logic_operation",
  message: { message0: "%1 %2 %3" },
  args: {
    args0: [
      { type: "input_value", name: "ARG1", check: ["SExpr", "Boolean"] },
      {
        type: "field_dropdown",
        name: "OP",
        options: [
          ["and", "and"],
          ["or", "or"],
        ],
      },
      { type: "input_value", name: "ARG3", check: ["SExpr", "Boolean"] },
    ],
  },
  inputsInline: true,
  colour: COLOUR6,
  tooltip: "論理演算",
  output: "Boolean",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicOperationBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = block.getFieldValue(
    DNCLLogicOperationBlock.getArgs().args0[1].name
  );
  const a3 = generator.valueToCode(
    block,
    DNCLLogicOperationBlock.getArgs().args0[2].name,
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
    DNCLLogicOperationBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  const a2 = block.getFieldValue(
    DNCLLogicOperationBlock.getArgs().args0[1].name
  );
  const a3 = generator.valueToCode(
    block,
    DNCLLogicOperationBlock.getArgs().args0[2].name,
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
    DNCLLogicOperationBlock.getArgs().args0[0].name,
    Order.ATOMIC
  );
  let a2 = block.getFieldValue(
    DNCLLogicOperationBlock.getArgs().args0[1].name
  );
  if (a2 === "and") a2 = `&&`;
  if (a2 === "or") a2 = `||`;
  const a3 = generator.valueToCode(
    block,
    DNCLLogicOperationBlock.getArgs().args0[2].name,
    Order.ATOMIC
  );
  let code = `${a1} ${a2} ${a3}`;
  if (block.getParent()) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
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
inputs[DNCLLogicOperationBlock.getArgs().args0[0].name] = {
  shadow: { type: DNCLLogicCompareBlock.getType(), inputs: innerInputs },
};
inputs[DNCLLogicOperationBlock.getArgs().args0[2].name] = {
  shadow: { type: DNCLLogicCompareBlock.getType(), inputs: innerInputs },
};

const blockWithGenerator = new BlockModel(DNCLLogicOperationBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_logic_operationAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};