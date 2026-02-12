import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR9 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";

export const DNCLProcedureParameterBlock = new ExpressionModel({
  type: "DNCL_procedure_parameter",
  message: { message0: "%1" },
  args: {
    args0: [
      {
        type: "field_variable",
        name: "NAME",
        variable: "x",
        variableTypes: ["Param"],
        defaultType: "Param",
      },
    ],
  },
  colour: COLOUR9,
  tooltip: "引数",
  output: "Param",
});

const fn = function (block, generator) {
  let code = `${block
    .getField(DNCLProcedureParameterBlock.getArgs().args0[0].name)
    .getText()}`;
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  let code = `${block
    .getField(DNCLProcedureParameterBlock.getArgs().args0[0].name)
    .getText()}`;
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  let code = `${block
    .getField(DNCLProcedureParameterBlock.getArgs().args0[0].name)
    .getText()}`;
  return [code, Order.ATOMIC];
};

const blockWithGenerator = new BlockModel(
  DNCLProcedureParameterBlock,
  fn,
  pythonFn,
  jsFn,
  {}
);

export function DNCL_procedure_parameterAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}
