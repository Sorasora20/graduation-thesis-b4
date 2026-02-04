import { DNCLMathNumberBlock } from "../definedBlocks/DNCL_math_number.js";
import * as Blockly from "blockly";
import { DNCLVariableSubstituteBlock } from "../definedBlocks/DNCL_variable_substitute.js";
import { DNCLArrayBlock } from "../definedBlocks/DNCL_array.js";
import {
  DNCLArrayInitializerBlock,
  DNCLArrayInitializerItemBlock,
} from "../definedBlocks/DNCL_array_initializer.js";
import { DNCLVariableBlock } from "../definedBlocks/DNCL_variable.js";
import { DNCLControlsForBlock } from "../definedBlocks/DNCL_controls_for.js";
import { DNCLControlsIfBlock } from "../definedBlocks/DNCL_controls_if.js";
import {
  DNCLTextPrintBlock,
  DNCLTextPrintItemBlock,
} from "../definedBlocks/DNCL_text_print.js";
import {
  DNCLTextEnglishBlock,
  DNCLTextEnglishItemBlock,
} from "../definedBlocks/DNCL_text_english.js";
import { DNCLLogicCompareBlock } from "../definedBlocks/DNCL_logic_compare.js";
import {
  DNCLArrayIndexBlock,
  DNCLArrayIndexItemBlock,
} from "../definedBlocks/DNCL_array_index.js";

function finalize(block) {
  block.initSvg();
  block.render();
  block.setMovable(false);
  block.setDeletable(false);
  block.setEditable(false);
}

let problemBlock, answerBlock;

export function setQuestion3(workspace) {
  workspace.clear();
  workspace.setScale(0.7);

  const examBlock = workspace.newBlock(DNCLTextEnglishBlock.getType());
  examBlock.itemCount_ = 1;
  examBlock.updateShape_();
  examBlock.setFieldValue(
    "配列 Akibi の要素のうち、最小値をもつ要素の添字を求めるプログラムを完成させよ。",
    DNCLTextEnglishItemBlock.getItem(0) + 0,
  );
  finalize(examBlock);
  examBlock.moveTo(new Blockly.utils.Coordinate(50, 0));

  const subBlock1 = workspace.newBlock(DNCLVariableSubstituteBlock.getType());
  finalize(subBlock1);

  const examXY = examBlock.getRelativeToSurfaceXY();
  subBlock1.moveTo(new Blockly.utils.Coordinate(examXY.x, examXY.y + 80));

  const arrBlock1 = workspace.newBlock(DNCLArrayBlock.getType());
  const array1 = workspace.getVariableMap().createVariable("Akibi", "Array");
  arrBlock1.setFieldValue(
    array1.getId(),
    DNCLArrayBlock.getArgs().args0[0].name,
  );
  finalize(arrBlock1);
  subBlock1
    .getInput(DNCLVariableSubstituteBlock.getArgs().args0[0].name)
    .connection.connect(arrBlock1.outputConnection);

  const iniBlock = workspace.newBlock(DNCLArrayInitializerBlock.getType());
  iniBlock.dimmensionCount_ = 3;
  iniBlock.updateShape_();
  finalize(iniBlock);
  subBlock1
    .getInput(DNCLVariableSubstituteBlock.getArgs().args0[1].name)
    .connection.connect(iniBlock.outputConnection);

  const numBlock1 = workspace.newBlock(DNCLMathNumberBlock.getType());
  numBlock1.setFieldValue(5, DNCLMathNumberBlock.getArgs().args0[0].name);
  finalize(numBlock1);
  iniBlock
    .getInput(DNCLArrayInitializerItemBlock.getItem(0) + "0")
    .connection.connect(numBlock1.outputConnection);

  const numBlock2 = workspace.newBlock(DNCLMathNumberBlock.getType());
  numBlock2.setFieldValue(3, DNCLMathNumberBlock.getArgs().args0[0].name);
  finalize(numBlock2);
  iniBlock
    .getInput(DNCLArrayInitializerItemBlock.getItem(0) + "1")
    .connection.connect(numBlock2.outputConnection);

  const numBlock3 = workspace.newBlock(DNCLMathNumberBlock.getType());
  numBlock3.setFieldValue(4, DNCLMathNumberBlock.getArgs().args0[0].name);
  finalize(numBlock3);
  iniBlock
    .getInput(DNCLArrayInitializerItemBlock.getItem(0) + "2")
    .connection.connect(numBlock3.outputConnection);

  const subBlock2 = workspace.newBlock(DNCLVariableSubstituteBlock.getType());
  finalize(subBlock2);
  subBlock1.nextConnection.connect(subBlock2.previousConnection);

  const varBlock1 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable1 = workspace
    .getVariableMap()
    .createVariable("buinsu", "SExpr");
  varBlock1.setFieldValue(
    variable1.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock1);
  subBlock2
    .getInput(DNCLVariableSubstituteBlock.getArgs().args0[0].name)
    .connection.connect(varBlock1.outputConnection);

  const numBlock4 = workspace.newBlock(DNCLMathNumberBlock.getType());
  numBlock4.setFieldValue(2, DNCLMathNumberBlock.getArgs().args0[0].name);
  finalize(numBlock4);
  subBlock2
    .getInput(DNCLVariableSubstituteBlock.getArgs().args0[1].name)
    .connection.connect(numBlock4.outputConnection);

  const subBlock3 = workspace.newBlock(DNCLVariableSubstituteBlock.getType());
  finalize(subBlock3);
  subBlock2.nextConnection.connect(subBlock3.previousConnection);

  const varBlock2 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable2 = workspace
    .getVariableMap()
    .createVariable("tantou", "SExpr");
  varBlock2.setFieldValue(
    variable2.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock2);
  subBlock3
    .getInput(DNCLVariableSubstituteBlock.getArgs().args0[0].name)
    .connection.connect(varBlock2.outputConnection);

  const numBlock5 = workspace.newBlock(DNCLMathNumberBlock.getType());
  numBlock5.setFieldValue(0, DNCLMathNumberBlock.getArgs().args0[0].name);
  finalize(numBlock5);
  subBlock3
    .getInput(DNCLVariableSubstituteBlock.getArgs().args0[1].name)
    .connection.connect(numBlock5.outputConnection);

  const forBlock = workspace.newBlock(DNCLControlsForBlock.getType());
  finalize(forBlock);
  subBlock3.nextConnection.connect(forBlock.previousConnection);

  const varBlock3 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable3 = workspace.getVariableMap().createVariable("buin", "SExpr");
  varBlock3.setFieldValue(
    variable3.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock3);
  forBlock
    .getInput(DNCLControlsForBlock.getArgs().args0[0].name)
    .connection.connect(varBlock3.outputConnection);

  const numBlock6 = workspace.newBlock(DNCLMathNumberBlock.getType());
  numBlock6.setFieldValue(1, DNCLMathNumberBlock.getArgs().args0[0].name);
  finalize(numBlock6);
  forBlock
    .getInput(DNCLControlsForBlock.getArgs().args0[1].name)
    .connection.connect(numBlock6.outputConnection);

  const varBlock4 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable4 = workspace
    .getVariableMap()
    .createVariable("buinsu", "SExpr");
  varBlock4.setFieldValue(
    variable4.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock4);
  forBlock
    .getInput(DNCLControlsForBlock.getArgs().args0[2].name)
    .connection.connect(varBlock4.outputConnection);

  const numBlock7 = workspace.newBlock(DNCLMathNumberBlock.getType());
  numBlock7.setFieldValue(1, DNCLMathNumberBlock.getArgs().args0[0].name);
  finalize(numBlock7);
  forBlock
    .getInput(DNCLControlsForBlock.getArgs().args0[3].name)
    .connection.connect(numBlock7.outputConnection);

  const ifBlock = workspace.newBlock(DNCLControlsIfBlock.getType());
  finalize(ifBlock);
  forBlock
    .getInput(DNCLControlsForBlock.getArgs().args1[0].name)
    .connection.connect(ifBlock.previousConnection);
  problemBlock = ifBlock;

  const subBlock4 = workspace.newBlock(DNCLVariableSubstituteBlock.getType());
  finalize(subBlock4);
  ifBlock
    .getInput(DNCLControlsIfBlock.getArgs().args1[0].name)
    .connection.connect(subBlock4.previousConnection);

  const varBlock5 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable5 = workspace
    .getVariableMap()
    .createVariable("tantou", "SExpr");
  varBlock5.setFieldValue(
    variable5.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock5);
  subBlock4
    .getInput(DNCLVariableSubstituteBlock.getArgs().args0[0].name)
    .connection.connect(varBlock5.outputConnection);

  const varBlock6 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable6 = workspace.getVariableMap().createVariable("buin", "SExpr");
  varBlock6.setFieldValue(
    variable6.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock6);
  subBlock4
    .getInput(DNCLVariableSubstituteBlock.getArgs().args0[1].name)
    .connection.connect(varBlock6.outputConnection);

  const priBlock = workspace.newBlock(DNCLTextPrintBlock.getType());
  priBlock.itemCount_ = 3;
  priBlock.updateShape_();
  finalize(priBlock);
  forBlock.nextConnection.connect(priBlock.previousConnection);

  const textBlock1 = workspace.newBlock(DNCLTextEnglishBlock.getType());
  textBlock1.itemCount_ = 1;
  textBlock1.updateShape_();
  textBlock1.setFieldValue(
    "次の工芸品の担当は部員",
    DNCLTextEnglishItemBlock.getItem(0) + "0",
  );
  finalize(textBlock1);
  priBlock
    .getInput(DNCLTextEnglishItemBlock.getItem(0) + "0")
    .connection.connect(textBlock1.outputConnection);

  const varBlock7 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable7 = workspace
    .getVariableMap()
    .createVariable("tantou", "SExpr");
  varBlock7.setFieldValue(
    variable7.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock7);
  priBlock
    .getInput(DNCLTextPrintItemBlock.getItem(0) + "1")
    .connection.connect(varBlock7.outputConnection);

  const textBlock2 = workspace.newBlock(DNCLTextEnglishBlock.getType());
  textBlock2.itemCount_ = 1;
  textBlock2.updateShape_();
  textBlock2.setFieldValue("です。", DNCLTextEnglishItemBlock.getItem(0) + "0");
  finalize(textBlock2);
  priBlock
    .getInput(DNCLTextPrintItemBlock.getItem(0) + "2")
    .connection.connect(textBlock2.outputConnection);

  const optBlock1 = workspace.newBlock(DNCLLogicCompareBlock.getType());
  optBlock1.setFieldValue("<", DNCLLogicCompareBlock.getArgs().args0[1].name);
  optBlock1.initSvg();
  optBlock1.render();
  optBlock1.setDeletable(false);
  optBlock1.setEditable(false);

  const varBlock8 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable8 = workspace.getVariableMap().createVariable("buin", "SExpr");
  varBlock8.setFieldValue(
    variable8.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock8);
  optBlock1
    .getInput(DNCLLogicCompareBlock.getArgs().args0[0].name)
    .connection.connect(varBlock8.outputConnection);

  const varBlock9 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable9 = workspace
    .getVariableMap()
    .createVariable("tantou", "SExpr");
  varBlock9.setFieldValue(
    variable9.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock9);
  optBlock1
    .getInput(DNCLLogicCompareBlock.getArgs().args0[2].name)
    .connection.connect(varBlock9.outputConnection);

  const priXY = priBlock.getRelativeToSurfaceXY();
  optBlock1.moveTo(new Blockly.utils.Coordinate(priXY.x, priXY.y + 80));

  const optBlock2 = workspace.newBlock(DNCLLogicCompareBlock.getType());
  optBlock2.setFieldValue(">", DNCLLogicCompareBlock.getArgs().args0[1].name);
  optBlock2.initSvg();
  optBlock2.render();
  optBlock2.setDeletable(false);
  optBlock2.setEditable(false);

  const varBlock10 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable10 = workspace.getVariableMap().createVariable("buin", "SExpr");
  varBlock10.setFieldValue(
    variable10.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock10);
  optBlock2
    .getInput(DNCLLogicCompareBlock.getArgs().args0[0].name)
    .connection.connect(varBlock10.outputConnection);

  const varBlock11 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable11 = workspace
    .getVariableMap()
    .createVariable("tantou", "SExpr");
  varBlock11.setFieldValue(
    variable11.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock11);
  optBlock2
    .getInput(DNCLLogicCompareBlock.getArgs().args0[2].name)
    .connection.connect(varBlock11.outputConnection);

  const optXY1 = optBlock1.getRelativeToSurfaceXY();
  optBlock2.moveTo(new Blockly.utils.Coordinate(optXY1.x + 300, optXY1.y));

  const optBlock3 = workspace.newBlock(DNCLLogicCompareBlock.getType());
  optBlock3.setFieldValue("<", DNCLLogicCompareBlock.getArgs().args0[1].name);
  optBlock3.initSvg();
  optBlock3.render();
  optBlock3.setDeletable(false);
  optBlock3.setEditable(false);
  answerBlock = optBlock3;

  const indBlock1 = workspace.newBlock(DNCLArrayIndexBlock.getType());
  indBlock1.dimensionCount_ = 1;
  indBlock1.updateShape_();
  finalize(indBlock1);
  optBlock3
    .getInput(DNCLLogicCompareBlock.getArgs().args0[0].name)
    .connection.connect(indBlock1.outputConnection);

  const arrBlock2 = workspace.newBlock(DNCLArrayBlock.getType());
  const array2 = workspace.getVariableMap().createVariable("Akibi", "Array");
  arrBlock2.setFieldValue(
    array2.getId(),
    DNCLArrayBlock.getArgs().args0[0].name,
  );
  finalize(arrBlock2);
  indBlock1
    .getInput(DNCLArrayIndexBlock.getArgs().args0[0].name)
    .connection.connect(arrBlock2.outputConnection);

  const varBlock12 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable12 = workspace.getVariableMap().createVariable("buin", "SExpr");
  varBlock12.setFieldValue(
    variable12.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock12);
  indBlock1
    .getInput(DNCLArrayIndexItemBlock.getItem(0) + "0")
    .connection.connect(varBlock12.outputConnection);

  const indBlock2 = workspace.newBlock(DNCLArrayIndexBlock.getType());
  indBlock2.dimensionCount_ = 1;
  indBlock2.updateShape_();
  finalize(indBlock2);
  optBlock3
    .getInput(DNCLLogicCompareBlock.getArgs().args0[2].name)
    .connection.connect(indBlock2.outputConnection);

  const arrBlock3 = workspace.newBlock(DNCLArrayBlock.getType());
  const array3 = workspace.getVariableMap().createVariable("Akibi", "Array");
  arrBlock3.setFieldValue(
    array3.getId(),
    DNCLArrayBlock.getArgs().args0[0].name,
  );
  finalize(arrBlock3);
  indBlock2
    .getInput(DNCLArrayIndexBlock.getArgs().args0[0].name)
    .connection.connect(arrBlock3.outputConnection);

  const varBlock13 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable13 = workspace
    .getVariableMap()
    .createVariable("tantou", "SExpr");
  varBlock13.setFieldValue(
    variable13.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock13);
  indBlock2
    .getInput(DNCLArrayIndexItemBlock.getItem(0) + "0")
    .connection.connect(varBlock13.outputConnection);

  optBlock3.moveTo(new Blockly.utils.Coordinate(optXY1.x, optXY1.y + 80));

  const optBlock4 = workspace.newBlock(DNCLLogicCompareBlock.getType());
  optBlock4.setFieldValue(">", DNCLLogicCompareBlock.getArgs().args0[1].name);
  optBlock4.initSvg();
  optBlock4.render();
  optBlock4.setDeletable(false);
  optBlock4.setEditable(false);

  const indBlock3 = workspace.newBlock(DNCLArrayIndexBlock.getType());
  indBlock3.dimensionCount_ = 1;
  indBlock3.updateShape_();
  finalize(indBlock3);
  optBlock4
    .getInput(DNCLLogicCompareBlock.getArgs().args0[0].name)
    .connection.connect(indBlock3.outputConnection);

  const arrBlock4 = workspace.newBlock(DNCLArrayBlock.getType());
  const array4 = workspace.getVariableMap().createVariable("Akibi", "Array");
  arrBlock4.setFieldValue(
    array4.getId(),
    DNCLArrayBlock.getArgs().args0[0].name,
  );
  finalize(arrBlock4);
  indBlock3
    .getInput(DNCLArrayIndexBlock.getArgs().args0[0].name)
    .connection.connect(arrBlock4.outputConnection);

  const varBlock14 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable14 = workspace.getVariableMap().createVariable("buin", "SExpr");
  varBlock14.setFieldValue(
    variable14.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock14);
  indBlock3
    .getInput(DNCLArrayIndexItemBlock.getItem(0) + "0")
    .connection.connect(varBlock14.outputConnection);

  const indBlock5 = workspace.newBlock(DNCLArrayIndexBlock.getType());
  indBlock5.dimensionCount_ = 1;
  indBlock5.updateShape_();
  finalize(indBlock5);
  optBlock4
    .getInput(DNCLLogicCompareBlock.getArgs().args0[2].name)
    .connection.connect(indBlock5.outputConnection);

  const arrBlock5 = workspace.newBlock(DNCLArrayBlock.getType());
  const array5 = workspace.getVariableMap().createVariable("Akibi", "Array");
  arrBlock5.setFieldValue(
    array5.getId(),
    DNCLArrayBlock.getArgs().args0[0].name,
  );
  finalize(arrBlock5);
  indBlock5
    .getInput(DNCLArrayIndexBlock.getArgs().args0[0].name)
    .connection.connect(arrBlock5.outputConnection);

  const varBlock15 = workspace.newBlock(DNCLVariableBlock.getType());
  const variable15 = workspace
    .getVariableMap()
    .createVariable("tantou", "SExpr");
  varBlock15.setFieldValue(
    variable15.getId(),
    DNCLVariableBlock.getArgs().args0[0].name,
  );
  finalize(varBlock15);
  indBlock5
    .getInput(DNCLArrayIndexItemBlock.getItem(0) + "0")
    .connection.connect(varBlock15.outputConnection);

  const optXY3 = optBlock3.getRelativeToSurfaceXY();
  optBlock4.moveTo(new Blockly.utils.Coordinate(optXY3.x, optXY3.y + 80));

  Blockly.svgResize(workspace);

  workspace.scrollCenter();

  workspace.options.zoomOptions.controls = false;
  workspace.options.zoomOptions.wheel = false;
  workspace.options.zoomOptions.pinch = false;

  workspace.options.moveOptions.scrollbars = false;
  workspace.options.moveOptions.drag = false;
  workspace.options.moveOptions.wheel = false;
}

export function printAnswer3(workspace, event) {
  if (event.type !== Blockly.Events.BLOCK_MOVE) {
    return;
  }

  const block = workspace.getBlockById(event.blockId);
  if (!block) {
    return;
  }

  if (event.newParentId !== problemBlock.id) {
    return;
  }

  const input = problemBlock.getInput(
    DNCLControlsIfBlock.getArgs().args0[0].name,
  );
  const target = input?.connection?.targetBlock();

  if (!target) {
    return;
  }

  if (target.id === answerBlock?.id) {
    setTimeout(() => {
      window.alert("正解！");
    }, 10);
  } else {
    setTimeout(() => {
      window.alert("不正解");
    }, 10);
  }
}
