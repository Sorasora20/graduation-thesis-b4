import { ButtonModel } from "../../model/DNCLModel.js";
import * as Blockly from "blockly";

const DNCLVariableButtonBlock = new ButtonModel({
  text: "変数を作成する",
  callbackKey: "CREATE_VARIABLE",
});

export function DNCL_variable_buttonAddBlock(builder) {
  builder.addBlock(DNCLVariableButtonBlock);
  return builder;
}

export function registerVariableButton(ws) {
  ws.registerButtonCallback(
    DNCLVariableButtonBlock.getCallbackKey(),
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
              "x",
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
              "x",
              callback
            );
          }, 0);
          return;
        }
        workspace.createVariable(name, "SExpr");
      };

      Blockly.Variables.promptName(
        "新しい変数名を入力してください",
        "x",
        callback
      );
    }
  );
}
