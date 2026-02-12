import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR11 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLArrayLengthProcedureBlock = new ExpressionModel({
  type: "DNCL_array_length_procedure",
  message: { message0: "要素数(%1)" },
  args: {
    args0: [
      {
        type: "input_value",
        name: "ARRAY_NAME",
        check: ["Param", "ParamSExpr"],
      },
    ],
  },
  colour: COLOUR11,
  tooltip: "要素数",
  output: "ParamNumber",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLArrayLengthProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  let code = `要素数(${a1})`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLArrayLengthProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  let code = `len(${a1})`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLArrayLengthProcedureBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  let code = `${a1}.length`;
  return [code, Order.ATOMIC];
};

import { DNCLProcedureParameterBlock } from "./DNCL_procedure_parameter.js";
const inputs = {};
inputs[DNCLArrayLengthProcedureBlock.getArgs().args0[0].name] = {
  shadow: DNCLProcedureParameterBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(DNCLArrayLengthProcedureBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_array_length_procedureAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
