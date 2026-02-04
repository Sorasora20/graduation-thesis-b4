import { StatementModel, BlockModel } from "../../model/DNCLModel.js";
import { COLOUR5 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

export const DNCLVariableSubstituteBlock = new StatementModel({
  type: "DNCL_variable_substitute",
  message: { message0: "%1 = %2" },
  args: {
    args0: [
      { type: "input_value", name: "ARG1", check: ["SExpr", "Array"] },
      { type: "input_value", name: "ARG2", check: ["SExpr", "Array", "Number", "Boolean", "String", "Initializer"] },
    ],
  },
  inputsInline: true,
  colour: COLOUR5,
  tooltip: "代入文",
  previousStatement: "statement",
  nextStatement: "statement",
});

const fn = function (block, generator) {
  const a1 =
    generator.valueToCode(
      block,
      DNCLVariableSubstituteBlock.getArgs().args0[0].name,
      Order.ATOMIC
    );
  const a2 =
    generator.valueToCode(
      block,
      DNCLVariableSubstituteBlock.getArgs().args0[1].name,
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
      DNCLVariableSubstituteBlock.getArgs().args0[0].name,
      Order.ATOMIC
    );
  const a2 =
    generator.valueToCode(
      block,
      DNCLVariableSubstituteBlock.getArgs().args0[1].name,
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
      DNCLVariableSubstituteBlock.getArgs().args0[0].name,
      Order.ATOMIC
    );
  const a2 =
    generator.valueToCode(
      block,
      DNCLVariableSubstituteBlock.getArgs().args0[1].name,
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

import { DNCLVariableBlock } from "./DNCL_variable.js";
import { DNCLMathNumberBlock } from "./DNCL_math_number.js";
const inputs = {};
inputs[DNCLVariableSubstituteBlock.getArgs().args0[0].name] = {
  shadow: DNCLVariableBlock.getInputBlockObject(),
};
inputs[DNCLVariableSubstituteBlock.getArgs().args0[1].name] = {
  shadow: DNCLMathNumberBlock.getInputBlockObject(),
};

const blockWithGenerator = new BlockModel(DNCLVariableSubstituteBlock, fn, pythonFn, jsFn, inputs);

export function DNCL_variable_substituteAddBlock (builder) {
  builder.addBlock(blockWithGenerator);
  return builder;
};

export function addValidatorSubstitution(workspace, generator, toolbox) {
  const previousMap = new Map();

  function updatePrevoiusMap(block) {
    if (block.type !== DNCLVariableSubstituteBlock.getType()) return;
    previousMap.set(block.id, {
      movedBlockId1:
        block
          .getInput(DNCLVariableSubstituteBlock.getArgs().args0[0].name)
          .connection.targetBlock()?.id || null,
      movedBlockId2:
        block
          .getInput(DNCLVariableSubstituteBlock.getArgs().args0[1].name)
          .connection.targetBlock()?.id || null,
    });
  }

  const compatibleTypes = {
    SExpr: ["SExpr", "Number", "String", "Boolean"],
    Array: ["Initializer", "Array"],
  };

  function isCompatible(typeA, typeB) {
    if (!typeA || !typeB || typeA.length === 0 || typeB.length === 0)
      return false;

    return typeA.some((a) =>
      typeB.some(
        (b) =>
          a === b ||
          compatibleTypes[a]?.includes(b) ||
          compatibleTypes[b]?.includes(a)
      )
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

    if (oldParent && oldParent.type === DNCLVariableSubstituteBlock.getType()) {
      if (
        event.oldInputName === DNCLVariableSubstituteBlock.getArgs().args0[0].name
      ) {
        previousMap.set(oldParent.id, {
          movedBlockId1: oldParent
            .getInput(DNCLVariableSubstituteBlock.getArgs().args0[0].name)
            .connection.targetBlock()
            ? event.blockId
            : null,
          movedBlockId2:
            oldParent
              .getInput(DNCLVariableSubstituteBlock.getArgs().args0[1].name)
              .connection.targetBlock()?.id || null,
        });
        if (
          oldParent
            .getInput(DNCLVariableSubstituteBlock.getArgs().args0[0].name)
            .connection.targetBlock()
            .isShadow()
        )
          previousMap.get(oldParent.id)["movedBlockId1"] = null;
      } else if (
        event.oldInputName === DNCLVariableSubstituteBlock.getArgs().args0[1].name
      ) {
        previousMap.set(oldParent.id, {
          movedBlockId1:
            oldParent
              .getInput(DNCLVariableSubstituteBlock.getArgs().args0[0].name)
              .connection.targetBlock()?.id || null,
          movedBlockId2: oldParent
            .getInput(DNCLVariableSubstituteBlock.getArgs().args0[1].name)
            .connection.targetBlock()
            ? event.blockId
            : null,
        });
        if (
          oldParent
            .getInput(DNCLVariableSubstituteBlock.getArgs().args0[1].name)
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
      if (block.type === DNCLVariableSubstituteBlock.getType()) {
        updatePrevoiusMap(block);
      }
      return;
    }

    if (targetConnection.type !== DNCLVariableSubstituteBlock.getType()) {
      return;
    }

    const connA = targetConnection.getInput(
      DNCLVariableSubstituteBlock.getArgs().args0[0].name
    ).connection;
    const connB = targetConnection.getInput(
      DNCLVariableSubstituteBlock.getArgs().args0[1].name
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
                previousMap.get(targetConnection.id)["movedBlockId1"]
              )?.outputConnection
            );
            Blockly.Events.enable();
          } else if (newBlock === blockB) {
            Blockly.Events.disable();
            connB.disconnect();
            connB.connect(
              workspace.getBlockById(
                previousMap.get(targetConnection.id)["movedBlockId2"]
              )?.outputConnection
            );
            Blockly.Events.enable();
          }
        }
      }

      updatePrevoiusMap(targetConnection);
    }
  });
}
