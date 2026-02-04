import { ButtonModel } from "../../model/DNCLModel.js";
import * as Blockly from "blockly";

const DNCLProcedureButtonBlock = new ButtonModel({
  text: "関数を作成する",
  callbackKey: "CREATE_PROCEDURE",
});

export function DNCL_procedure_buttonAddBlock(builder) {
  builder.addBlock(DNCLProcedureButtonBlock);
  return builder;
}

export function registerProcedureButton(workspace, toolbox) {
  workspace.registerButtonCallback(
    DNCLProcedureButtonBlock.getCallbackKey(),
    function (button) {
      const workspace = button.getTargetWorkspace();
      const validNameRegex = /^[A-Za-z][A-Za-z0-9_]*$/;

      const callback = function (name) {
        if (!name) return;
        const existingVars = workspace
          .getAllVariables()
          .filter(
            (v) =>
              v.type === "SExpr" ||
              v.type === "Array" ||
              v.type === "Procedure",
          )
          .map((v) => v.name);
        if (existingVars.includes(name)) {
          alert(`"${name}" は既に存在します`);
          setTimeout(() => {
            Blockly.Variables.promptName(
              "新しい関数名を入力してください",
              "myFunction",
              callback,
            );
          }, 0);
          return;
        }
        if (!validNameRegex.test(name)) {
          alert(`無効な関数名です`);
          setTimeout(() => {
            Blockly.Variables.promptName(
              "新しい関数名を入力してください",
              "myFunction",
              callback,
            );
          }, 0);
          return;
        }
        workspace.createVariable(name, "Procedure");
      };
      Blockly.Variables.promptName(
        "新しい関数名を入力してください",
        "myFunction",
        callback,
      );
    },
  );
}
