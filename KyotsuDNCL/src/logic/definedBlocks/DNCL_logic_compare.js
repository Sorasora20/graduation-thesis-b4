import { ExpressionModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR6 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLLogicCompareBlock = new ExpressionModel({
  type: "DNCL_logic_compare",
  message: { message0: "%1%2%3" },
  args: {
    args0: [
      {
        type: "input_value",
        name: "ARG1",
        check: ["SExpr", "Array", "Number", "String", "Boolean", "Initializer"],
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
        check: ["SExpr", "Array", "Number", "String", "Boolean", "Initializer"],
      },
    ],
  },
  inputsInline: true,
  colour: COLOUR6,
  tooltip: "比較演算",
  output: "Boolean",
});

const fn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicCompareBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = block.getFieldValue(DNCLLogicCompareBlock.getArgs().args0[1].name);
  const a3 = generator.valueToCode(
    block,
    DNCLLogicCompareBlock.getArgs().args0[2].name,
    Order.ATOMIC,
  );
  let code = `${a1}${a2}${a3}`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLLogicCompareBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const pythonFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicCompareBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = block.getFieldValue(DNCLLogicCompareBlock.getArgs().args0[1].name);
  const a3 = generator.valueToCode(
    block,
    DNCLLogicCompareBlock.getArgs().args0[2].name,
    Order.ATOMIC,
  );
  let code = `${a1}${a2}${a3}`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLLogicCompareBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

const jsFn = function (block, generator) {
  const a1 = generator.valueToCode(
    block,
    DNCLLogicCompareBlock.getArgs().args0[0].name,
    Order.ATOMIC,
  );
  const a2 = block.getFieldValue(DNCLLogicCompareBlock.getArgs().args0[1].name);
  const a3 = generator.valueToCode(
    block,
    DNCLLogicCompareBlock.getArgs().args0[2].name,
    Order.ATOMIC,
  );
  let code = `${a1}${a2}${a3}`;
  if (
    block.getParent() &&
    block.getParent().type === DNCLLogicCompareBlock.getType()
  ) {
    code = "(" + code + ")";
  }
  return [code, Order.ATOMIC];
};

import { DNCLVariableBlock } from "./DNCL_variable.js";
import { DNCLMathNumberBlock } from "./DNCL_math_number.js";
const inputs = {};
inputs[DNCLLogicCompareBlock.getArgs().args0[0].name] = {
  shadow: DNCLVariableBlock.getInputBlockObject(),
};
inputs[DNCLLogicCompareBlock.getArgs().args0[2].name] = {
  shadow: DNCLMathNumberBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(
  DNCLLogicCompareBlock,
  fn,
  pythonFn,
  jsFn,
  inputs,
);

export function DNCL_logic_compareAddBlock(builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
}

export function addValidatorCompare(workspace, generator, toolbox) {
  const previousMap = new Map();

  function updatePrevoiusMap(block) {
    if (block.type !== DNCLLogicCompareBlock.getType()) return;
    previousMap.set(block.id, {
      movedBlockId1:
        block
          .getInput(DNCLLogicCompareBlock.getArgs().args0[0].name)
          .connection.targetBlock()?.id || null,
      movedBlockId2:
        block
          .getInput(DNCLLogicCompareBlock.getArgs().args0[2].name)
          .connection.targetBlock()?.id || null,
    });
  }

  const compatibleTypes = {
    SExpr: ["SExpr", "Number", "String", "Boolean"],
    Number: ["SExpr", "Number"],
    Array: ["Array", "Initializer"],
    Initializer: ["Array", "Initializer"],
    String: ["SExpr", "String"],
    Boolean: ["SExpr", "Boolean"],
  };

  function isCompatible(typeA, typeB) {
    if (!typeA || !typeB || typeA.length === 0 || typeB.length === 0)
      return false;

    return typeA.some((a) =>
      typeB.some(
        (b) =>
          a === b ||
          compatibleTypes[a]?.includes(b) ||
          compatibleTypes[b]?.includes(a),
      ),
    );
  }

  workspace.addChangeListener(function (event) {
    if (event.type !== Blockly.Events.BLOCK_MOVE) {
      return;
    }

    const block = workspace.getBlockById(event.blockId);
    if (!block) {
      return;
    }

    const oldParent = event.oldParentId
      ? workspace.getBlockById(event.oldParentId)
      : null;

    if (oldParent && oldParent.type === DNCLLogicCompareBlock.getType()) {
      if (
        event.oldInputName === DNCLLogicCompareBlock.getArgs().args0[0].name
      ) {
        previousMap.set(oldParent.id, {
          movedBlockId1: oldParent
            .getInput(DNCLLogicCompareBlock.getArgs().args0[0].name)
            .connection.targetBlock()
            ? event.blockId
            : null,
          movedBlockId2:
            oldParent
              .getInput(DNCLLogicCompareBlock.getArgs().args0[2].name)
              .connection.targetBlock()?.id || null,
        });
        if (
          oldParent
            .getInput(DNCLLogicCompareBlock.getArgs().args0[0].name)
            .connection.targetBlock()
            .isShadow()
        )
          previousMap.get(oldParent.id)["movedBlockId1"] = null;
      } else if (
        event.oldInputName === DNCLLogicCompareBlock.getArgs().args0[2].name
      ) {
        previousMap.set(oldParent.id, {
          movedBlockId1:
            oldParent
              .getInput(DNCLLogicCompareBlock.getArgs().args0[0].name)
              .connection.targetBlock()?.id || null,
          movedBlockId2: oldParent
            .getInput(DNCLLogicCompareBlock.getArgs().args0[2].name)
            .connection.targetBlock()
            ? event.blockId
            : null,
        });
        if (
          oldParent
            .getInput(DNCLLogicCompareBlock.getArgs().args0[2].name)
            .connection.targetBlock()
            .isShadow()
        )
          previousMap.get(oldParent.id)["movedBlockId2"] = null;
      }
      return;
    }

    const targetConnection = event.newParentId
      ? workspace.getBlockById(event.newParentId)
      : null;
    if (!targetConnection) {
      if (block.type === DNCLLogicCompareBlock.getType()) {
        updatePrevoiusMap(block);
      }
      return;
    }

    if (targetConnection.type !== DNCLLogicCompareBlock.getType()) {
      return;
    }

    const connA = targetConnection.getInput(
      DNCLLogicCompareBlock.getArgs().args0[0].name,
    ).connection;
    const connB = targetConnection.getInput(
      DNCLLogicCompareBlock.getArgs().args0[2].name,
    ).connection;

    const blockA = connA.targetBlock();
    const blockB = connB.targetBlock();

    if (blockA && blockB) {
      const typeA = blockA.outputConnection?.check;
      const typeB = blockB.outputConnection?.check;

      if (!isCompatible(typeA, typeB)) {
        if (blockA.isShadow()) {
          blockA.dispose(true);
        } else if (blockB.isShadow()) {
          blockB.dispose(true);
        } else {
          const newBlock = workspace.getBlockById(event.blockId);

          if (newBlock === blockA) {
            Blockly.Events.disable();
            connA.disconnect();
            connA.connect(
              workspace.getBlockById(
                previousMap.get(targetConnection.id)["movedBlockId1"],
              )?.outputConnection,
            );
            Blockly.Events.enable();
          } else if (newBlock === blockB) {
            Blockly.Events.disable();
            connB.disconnect();
            connB.connect(
              workspace.getBlockById(
                previousMap.get(targetConnection.id)["movedBlockId2"],
              )?.outputConnection,
            );
            Blockly.Events.enable();
          }
        }
      }

      updatePrevoiusMap(targetConnection);
    }
  });
}
