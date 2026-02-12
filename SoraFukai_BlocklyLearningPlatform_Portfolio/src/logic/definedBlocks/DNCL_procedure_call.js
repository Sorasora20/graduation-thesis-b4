import { COLOUR9 } from "../../style/colour.js";
import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";

const fn = function (block, generator) {
  const procedureName = block.getField("NAME").getValue();
  let items = "(";
  let i = 0;
  let itemInput = block.getInput("ITEM" + i);
  while (itemInput) {
    if (i > 0) {
      items += "，";
    }
    items += generator.valueToCode(block, "ITEM" + i, Order.ATOMIC) || "";
    i++;
    itemInput = block.getInput("ITEM" + i);
  }
  items += ")";

  let code = `${procedureName}${items}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const pythonFn = function (block, generator) {
  const procedureName = block.getField("NAME").getValue();
  let items = "(";
  let i = 0;
  let itemInput = block.getInput("ITEM" + i);
  while (itemInput) {
    if (i > 0) {
      items += ",";
    }
    items += generator.valueToCode(block, "ITEM" + i, Order.ATOMIC) || "";
    i++;
    itemInput = block.getInput("ITEM" + i);
  }
  items += ")";

  let code = `${procedureName}${items}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const jsFn = function (block, generator) {
  const procedureName = block.getField("NAME").getValue();
  let items = "(";
  let i = 0;
  let itemInput = block.getInput("ITEM" + i);
  while (itemInput) {
    if (i > 0) {
      items += ",";
    }
    items += generator.valueToCode(block, "ITEM" + i, Order.ATOMIC) || "";
    i++;
    itemInput = block.getInput("ITEM" + i);
  }
  items += ")";

  let code = `${procedureName}${items};\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

export function DNCLProcedureAddListener(workspace, generator, toolbox) {
  workspace.addChangeListener((e) => {
    if (
      e.isUiEvent ||
      e.type === Blockly.Events.FINISHED_LOADING ||
      workspace.isDragging()
    ) {
      return;
    }

    const blocks = workspace.getAllBlocks();
    const procedureBlocks = blocks.filter((b) =>
      b.type.startsWith("DNCL_procedure") && b.getInput("BODY"),
    );

    // 「新しい関数」カテゴリ取得
    let index = -1;
    for (let i = 0; i < toolbox["contents"].length; i++) {
      if (toolbox["contents"][i]["name"] === "新しい関数") {
        index = i;
        break;
      }
    }
    if (index === -1) return;

    const category = toolbox["contents"][index];

    // 既存の call ブロック削除
    category["contents"] = category["contents"].filter(
      (c) => !c.type?.startsWith("DNCL_procedure_call"),
    );

    // --- 関数名の重複を配列で防ぐ ---
    const usedNames = [];

    for (let value of procedureBlocks) {
      const functionName = value.getField("NAME").getValue();

      if (usedNames.indexOf(functionName) !== -1) continue;
      usedNames.push(functionName);

      const blockType = "DNCL_procedure_call" + "_" + functionName;

      if (generator.name_ === "DNCL") {
        generator.forBlock[blockType] = fn;
      }
      if (generator.name_ === "myPython") {
        generator.forBlock[blockType] = pythonFn;
      }
      if (generator.name_ === "myJavaScript") {
        generator.forBlock[blockType] = jsFn;
      }

      Blockly.Blocks[blockType] = {
        init: function () {
          this.appendDummyInput().appendField(
            new Blockly.FieldLabelSerializable(functionName),
            "NAME",
          );
          this.setPreviousStatement(true, "statement");
          this.setNextStatement(true, "statement");
          this.setInputsInline(true);
          this.setColour(COLOUR9);
          this.setTooltip("新しい関数");

          this.itemCount_ = value.itemCount_;
          this.updateShape_();
        },

        updateShape_: function () {
          let i = 0;
          while (this.getInput("ITEM" + i)) {
            this.removeInput("ITEM" + i);
            i++;
          }
          if (this.getInput("DUMMY0")) this.removeInput("DUMMY0");
          if (this.getInput("DUMMY1")) this.removeInput("DUMMY1");

          this.appendDummyInput("DUMMY0").appendField("(");

          for (let i = 0; i < this.itemCount_; i++) {
            if (i === 0) {
              this.appendValueInput("ITEM" + i).setCheck(["SExpr", "Array", "Number", "String", "Boolean", "Initializer"]);
            } else {
              this.appendValueInput("ITEM" + i).appendField("，").setCheck(["SExpr", "Array", "Number", "String", "Boolean", "Initializer"]);
            }
          }

          this.appendDummyInput("DUMMY1").appendField(")");
        },
      };

      category["contents"].push({
        kind: "block",
        type: blockType,
      });
    }

    workspace.updateToolbox(toolbox);
  });
}
