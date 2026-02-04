import { ButtonModel } from "../../model/DNCLModel.js";
import * as Blockly from "blockly";

const DNCLProcedureParameterButtonBlock = new ButtonModel({
  text: "引数を作成する",
  callbackKey: "CREATE_PARAMETER",
});

export function DNCL_procedure_parameter_buttonAddBlock(builder) {
  builder.addBlock(DNCLProcedureParameterButtonBlock);
  return builder;
}

export function registerParameterButton(ws) {
  ws.registerButtonCallback(
    DNCLProcedureParameterButtonBlock.getCallbackKey(),
    function (button) {
      const workspace = button.getTargetWorkspace();
      const validNameRegex = /^[A-Za-z][A-Za-z0-9_]*$/;

      const callback = function (name) {
        if (!name) return;
        const existingVars = workspace.getAllVariables().filter((v) => v.type === "Param").map((v) => v.name);
        if (existingVars.includes(name)) {
          alert(`"${name}" は既に存在します`);
          setTimeout(() => {
            Blockly.Variables.promptName(
              "新しい引数名を入力してください",
              "x",
              callback
            );
          }, 0);
          return;
        }
        if (!validNameRegex.test(name)) {
          alert(`無効な引数名です`);
          setTimeout(() => {
            Blockly.Variables.promptName(
              "新しい引数名を入力してください",
              "x",
              callback
            );
          }, 0);
          return;
        }
        workspace.createVariable(name, "Param");
      };

      Blockly.Variables.promptName(
        "新しい引数名を入力してください",
        "x",
        callback
      );
    }
  );
}
