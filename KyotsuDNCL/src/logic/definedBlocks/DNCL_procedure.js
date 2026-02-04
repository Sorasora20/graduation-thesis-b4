import { Order } from "../blockDefenition.js";
import * as Blockly from "blockly";
import { COLOUR9 } from "../../style/colour.js";
import { DNCLProcedureParameterBlock } from "./DNCL_procedure_parameter.js";

const fn = function (block, generator) {
  const procedureName = block.getField("NAME").getValue();
  let items = "(";
  for (let i = 0; i < block.itemCount_; i++) {
    if (i > 0) {
      items += "，";
    }
    items += generator.valueToCode(block, "ITEM" + i, Order.ATOMIC) || "";
  }
  items += ")";
  const body = generator.statementToCode(block, "BODY");

  let code = `関数 ${procedureName} ${items} を\n    ${body.trim()}\nと定義する\n`;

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
  for (let i = 0; i < block.itemCount_; i++) {
    if (i > 0) {
      items += ",";
    }
    items += generator.valueToCode(block, "ITEM" + i, Order.ATOMIC) || "";
  }
  items += ")";
  const body = generator.statementToCode(block, "BODY");

  let code = `def ${procedureName}${items}:\n    ${body.trim()}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

const jsFn = function (block, generator) {
  const procedureName = block.getField("NAME").getValue();
  const params = [];
  let items = "(";
  for (let i = 0; i < block.itemCount_; i++) {
    if (i > 0) {
      items += ",";
    }
    items += generator.valueToCode(block, "ITEM" + i, Order.ATOMIC) || "";

    const input = block.getInput("ITEM" + i);
    if (!input) continue;

    const target = input.connection?.targetBlock();
    if (target) {
      params.push(target.getField(DNCLProcedureParameterBlock.getArgs().args0[0].name).getText()
      );
    }
  }
  items += ")";
  let body = generator.statementToCode(block, "BODY");

  const first = block.getInputTargetBlock("BODY");
  const allDescendants = first ? first.getDescendants(false) : [];
  const paramNames = allDescendants.filter(
    (b) => b.type === DNCLProcedureParameterBlock.getType(),
  );
  const filteredParams = paramNames.filter(p => !params.includes(p.getField(DNCLProcedureParameterBlock.getArgs().args0[0].name).getText()));
  if(filteredParams.length > 0){
    body = "let " + filteredParams.join(", ") + ";\n" + body;
  }

  let code = `function ${procedureName}${items} {\n    ${body.trim()}\n}\n`;

  const nextBlock = block.getNextBlock();
  if (nextBlock) {
    const nextCode = generator.blockToCode(nextBlock);
    code += nextCode;
  }

  return code;
};

export function addChangeProcedure(workspace, generators, toolbox) {
  workspace.addChangeListener(function (event) {
    //関数定義の引数を増やすと呼び出し元の引数を増やす
    if (
      event.type === Blockly.Events.BLOCK_CHANGE &&
      event.element === "mutation"
    ) {
      const block = workspace.getBlockById(event.blockId);
      if (!block || !block.type.startsWith("DNCL_procedure")) return;

      const Name = block.getField("NAME").getValue();
      const itemCount = block.itemCount_;
      const allBlocks = workspace.getAllBlocks();
      for (let b of allBlocks) {
        if (b.type.startsWith("DNCL_procedure_call")) {
          const callField = b.getField("NAME");
          if (callField && callField.getValue() === Name) {
            while (b.inputList.length > 1) {
              const input = b.inputList[b.inputList.length - 1];
              b.removeInput(input.name);
            }

            b.appendDummyInput("DUMMY0").appendField("(");
            for (let i = 0; i < itemCount; i++) {
              if (i === 0) {
                b.appendValueInput("ITEM" + i).setCheck([
                  "SExpr",
                  "Array",
                  "Number",
                  "String",
                  "Boolean",
                  "Initializer",
                ]);
              } else {
                b.appendValueInput("ITEM" + i)
                  .appendField("，")
                  .setCheck([
                    "SExpr",
                    "Array",
                    "Number",
                    "String",
                    "Boolean",
                    "Initializer",
                  ]);
              }
            }
            b.appendDummyInput("DUMMY1").appendField(")");
          }
        }
      }
    }
    //関数定義が削除されたら呼び出し元も削除する
    else if (event.type === Blockly.Events.BLOCK_DELETE) {
      if (!event.oldXml) return;

      function deleteBlock(blockXml) {
        if (!blockXml) return;

        if (!blockXml.getAttribute("type").startsWith("DNCL_procedure")) {
          const statement = blockXml.querySelector(
            ":scope > statement > block",
          );
          deleteBlock(statement);
          const next = blockXml.querySelector(":scope > next > block");
          deleteBlock(next);
        } else {
          const oldName = blockXml.querySelector(":scope > field")?.textContent;
          if (!oldName) return;

          let isDefined = false;

          for (let b of workspace.getAllBlocks()) {
            if (b.type === "DNCL_procedure" + "_" + oldName) {
              const fieldName = "NAME";
              const functionName = b.getField(fieldName);
              if (functionName && functionName.getValue() === oldName) {
                isDefined = true;
              }
            }
          }

          if (!isDefined) {
            const thisVar = workspace.getVariable(oldName, "Procedure");
            if (thisVar) {
              workspace.deleteVariableById(thisVar.getId());
            }
            for (let b of workspace.getAllBlocks()) {
              if (b.type.startsWith("DNCL_procedure_call")) {
                const fieldName = "NAME";
                const callField = b.getField(fieldName);
                if (callField && callField.getValue() === oldName) {
                  b.dispose(true);
                }
              }
            }
          }

          const statement = blockXml.querySelector(
            ":scope > statement > block",
          );
          deleteBlock(statement);
          const next = blockXml.querySelector(":scope > next > block");
          deleteBlock(next);
        }
      }

      deleteBlock(event.oldXml);
    }
    //ボタンで関数を新しく定義する
    else if (
      event.type === Blockly.Events.VAR_CREATE &&
      event.varType === "Procedure"
    ) {
      for (const generator of generators) {
        if (generator.name_ === "DNCL") {
          generator.forBlock["DNCL_procedure" + "_" + event.varName] = fn;
        }
        if (generator.name_ === "myPython") {
          generator.forBlock["DNCL_procedure" + "_" + event.varName] = pythonFn;
        }
        if (generator.name_ === "myJavaScript") {
          generator.forBlock["DNCL_procedure" + "_" + event.varName] = jsFn;
        }
      }

      Blockly.Blocks["DNCL_procedure_item"] = {
        init: function () {
          this.appendDummyInput().appendField("引数");
          this.setPreviousStatement(true, null);
          this.setNextStatement(true, null);
          this.setColour(COLOUR9);
          this.setTooltip("関数の引数を追加");
        },
      };

      Blockly.Blocks["DNCL_procedure_container"] = {
        init: function () {
          this.appendDummyInput().appendField("引数の個数");
          this.appendStatementInput("STACK");
          this.setColour(COLOUR9);
        },
      };

      Blockly.Blocks["DNCL_procedure" + "_" + event.varName] = {
        init: function () {
          this.appendDummyInput().appendField("関数");
          this.appendDummyInput().appendField(
            new Blockly.FieldLabelSerializable(event.varName),
            "NAME",
          );
          this.appendDummyInput("DUMMY0").appendField("(");
          this.appendDummyInput("DUMMY1").appendField(")");
          this.appendDummyInput("PARAM").appendField("を");
          this.appendStatementInput("BODY").setCheck("statementProcedure");
          this.appendDummyInput().appendField("と定義する");
          this.setPreviousStatement(true, "statementDefinition");
          this.setNextStatement(true, ["statementDefinition", "statement"]);
          this.setInputsInline(true);
          this.setColour(COLOUR9);
          this.setTooltip("新しい関数を定義");
          this.setMutator(
            new Blockly.icons.MutatorIcon(["DNCL_procedure_item"], this),
          );
        },
        saveExtraState: function () {
          return {
            items: this.itemCount_,
          };
        },

        loadExtraState: function (state) {
          this.itemCount_ = state["items"];
          this.updateShape_();
        },

        decompose: function (workspace) {
          const containerBlock = workspace.newBlock("DNCL_procedure_container");
          containerBlock.initSvg();
          let connection = containerBlock.getInput("STACK").connection;
          for (let i = 0; i < this.itemCount_; i++) {
            const itemBlock = workspace.newBlock("DNCL_procedure_item");
            itemBlock.initSvg();
            connection.connect(itemBlock.previousConnection);
            connection = itemBlock.nextConnection;
          }
          return containerBlock;
        },

        compose: function (containerBlock) {
          let itemBlock = containerBlock.getInputTargetBlock("STACK");
          const connections = [];
          while (itemBlock) {
            connections.push(itemBlock.valueConnection_);
            itemBlock =
              itemBlock.nextConnection &&
              itemBlock.nextConnection.targetBlock();
          }

          for (var i = 0; i < this.itemCount_; i++) {
            var connection = this.getInput("ITEM" + i).connection
              .targetConnection;
            if (connection && connections.indexOf(connection) == -1) {
              connection.disconnect();
            }
          }

          this.itemCount_ = connections.length;
          this.updateShape_();

          for (let i = 0; i < this.itemCount_; i++) {
            if (connections[i]) {
              connections[i].reconnect(this, "ITEM" + i);
            }
          }
        },

        updateShape_: function () {
          for (let i = 0; this.getInput("ITEM" + i); i++) {
            this.removeInput("ITEM" + i);
          }

          for (let i = 0; this.getInput("DUMMY" + i); i++) {
            this.removeInput("DUMMY" + i);
          }

          this.appendDummyInput("DUMMY0").appendField("(");
          this.moveInputBefore("DUMMY0", "PARAM");
          for (let i = 0; i < this.itemCount_; i++) {
            if (i === 0) {
              this.appendValueInput("ITEM" + i).setCheck(["Param"]);
              this.moveInputBefore("ITEM" + i, "PARAM");
            } else {
              this.appendValueInput("ITEM" + i)
                .setCheck(["Param"])
                .appendField("，");
              this.moveInputBefore("ITEM" + i, "PARAM");
            }
          }
          this.appendDummyInput("DUMMY1").appendField(")");
          this.moveInputBefore("DUMMY1", "PARAM");
        },

        saveConnections: function (topBlock) {
          // First we get the first sub-block (which represents an input on our main block).
          var itemBlock = topBlock.getInputTargetBlock("STACK");

          // Then we go through and assign references to connections on our main block
          // (input.connection.targetConnection) to properties on our sub blocks
          // (itemBlock.valueConnection_).
          var i = 0;
          while (itemBlock) {
            // `this` refers to the main block (which is being "mutated").
            var input = this.getInput("ITEM" + i);
            // This is the important line of this function!
            itemBlock.valueConnection_ =
              input && input.connection.targetConnection;
            i++;
            itemBlock =
              itemBlock.nextConnection &&
              itemBlock.nextConnection.targetBlock();
          }
        },
      };

      workspace.getToolbox().getFlyout().setVisible(false);
      const data = {
        type: "DNCL_procedure" + "_" + event.varName,
        x: 10,
        y: 80,
      };
      const block = workspace.newBlock(data.type);
      block.initSvg();
      block.render();
      block.moveBy(data.x, data.y);
    } else {
      return;
    }
  });
}
