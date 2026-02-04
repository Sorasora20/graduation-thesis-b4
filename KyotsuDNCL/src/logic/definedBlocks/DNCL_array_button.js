import { ButtonModel } from "../../model/DNCLModel.js";
import * as Blockly from "blockly";

const DNCLArrayButtonBlock = new ButtonModel({
  text: "配列を作成する",
  callbackKey: "CREATE_ARRAY",
});

export function DNCL_array_buttonAddBlock(builder) {
  builder.addBlock(DNCLArrayButtonBlock);
  return builder;
}

export function registerArrayButton(ws) {
  ws.registerButtonCallback(
    DNCLArrayButtonBlock.getCallbackKey(),
    function (button) {
      const workspace = button.getTargetWorkspace();
      const validNameRegex = /^[A-Za-z][A-Za-z0-9_]*$/;

      const callback = function (name) {
        if (!name) return;
        const existingVars = workspace.getAllVariables().filter((v) => v.type === "SExpr" || v.type === "Array" || v.type === "Procedure").map((v) => v.name);
        if (existingVars.includes(name)) {
          alert(`"${name}" は既に存在します`);
          setTimeout(() => {
            Blockly.Variables.promptName(
              "新しい変数名を入力してください",
              "Array",
              callback
            );
          }, 0);
          return;
        }
        if (!validNameRegex.test(name)) {
          alert(`無効な変数名です`);
          setTimeout(() => {
            Blockly.Variables.promptName(
              "新しい変数名を入力してください",
              "Array",
              callback
            );
          }, 0);
          return;
        }
        workspace.createVariable(name, "Array");
      };

      Blockly.Variables.promptName(
        "新しい変数名を入力してください",
        "Array",
        callback
      );
    }
  );
}
