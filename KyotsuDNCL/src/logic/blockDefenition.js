import { DNCLBlockListBuilder } from "../model/DNCLModel.js";

import {
  COLOUR1,
  COLOUR2,
  COLOUR3,
  COLOUR4,
  COLOUR5,
  COLOUR6,
  COLOUR7,
  COLOUR8,
  COLOUR9,
  COLOUR10,
  COLOUR11,
} from "../style/colour.js";

export const Order = {
  ATOMIC: 0,
};

const blockList = {};

let builder = new DNCLBlockListBuilder("変数", COLOUR1);
import { DNCL_variable_buttonAddBlock } from "./definedBlocks/DNCL_variable_button.js";
DNCL_variable_buttonAddBlock(builder);
import { DNCL_variableAddBlock } from "./definedBlocks/DNCL_variable.js";
DNCL_variableAddBlock(builder);
blockList["変数"] = builder.build();

builder = new DNCLBlockListBuilder("値", COLOUR2);
import { DNCL_math_numberAddBlock } from "./definedBlocks/DNCL_math_number.js";
DNCL_math_numberAddBlock(builder);
blockList["値"] = builder.build();

builder = new DNCLBlockListBuilder("配列", COLOUR3);
import { DNCL_array_buttonAddBlock } from "./definedBlocks/DNCL_array_button.js";
DNCL_array_buttonAddBlock(builder);
import { DNCL_arrayAddBlock } from "./definedBlocks/DNCL_array.js";
DNCL_arrayAddBlock(builder);
import { DNCL_array_indexAddBlock } from "./definedBlocks/DNCL_array_index.js";
DNCL_array_indexAddBlock(builder);
import { DNCL_array_initializerAddBlock } from "./definedBlocks/DNCL_array_initializer.js";
DNCL_array_initializerAddBlock(builder);
import { DNCL_array_substitute_allAddBlock } from "./definedBlocks/DNCL_array_substitute_all.js";
DNCL_array_substitute_allAddBlock(builder);
blockList["配列"] = builder.build();

builder = new DNCLBlockListBuilder("文字列", COLOUR4);
import { DNCL_text_englishAddBlock } from "./definedBlocks/DNCL_text_english.js";
DNCL_text_englishAddBlock(builder);
import { DNCL_value_inputAddBlock } from "./definedBlocks/DNCL_value_input.js";
DNCL_value_inputAddBlock(builder);
import { DNCL_text_appendAddBlock } from "./definedBlocks/DNCL_text_append.js";
DNCL_text_appendAddBlock(builder);
blockList["文字列"] = builder.build();

builder = new DNCLBlockListBuilder("代入文", COLOUR5);
import { DNCL_variable_substituteAddBlock } from "./definedBlocks/DNCL_variable_substitute.js";
DNCL_variable_substituteAddBlock(builder);
blockList["代入文"] = builder.build();

builder = new DNCLBlockListBuilder("演算", COLOUR6);
import { DNCL_math_arithmeticAddBlock } from "./definedBlocks/DNCL_math_arithmetic.js";
DNCL_math_arithmeticAddBlock(builder);
import { DNCL_logic_compareAddBlock } from "./definedBlocks/DNCL_logic_compare.js";
DNCL_logic_compareAddBlock(builder);
import { DNCL_logic_operationAddBlock } from "./definedBlocks/DNCL_logic_operation.js";
DNCL_logic_operationAddBlock(builder);
import { DNCL_logic_negateAddBlock } from "./definedBlocks/DNCL_logic_negate.js";
DNCL_logic_negateAddBlock(builder);
blockList["演算"] = builder.build();

builder = new DNCLBlockListBuilder("制御文", COLOUR7);
import { DNCL_controls_ifAddBlock } from "./definedBlocks/DNCL_controls_if.js";
DNCL_controls_ifAddBlock(builder);
import { DNCL_controls_forAddBlock } from "./definedBlocks/DNCL_controls_for.js";
DNCL_controls_forAddBlock(builder);
import { DNCL_controls_whileAddBlock } from "./definedBlocks/DNCL_controls_while.js";
DNCL_controls_whileAddBlock(builder);
blockList["制御文"] = builder.build();

builder = new DNCLBlockListBuilder("用意された関数", COLOUR8);
import { DNCL_add_textAddBlock } from "./definedBlocks/DNCL_text_print.js";
DNCL_add_textAddBlock(builder);
import { DNCL_array_lengthAddBlock } from "./definedBlocks/DNCL_array_length.js";
DNCL_array_lengthAddBlock(builder);
import { DNCL_math_integerAddBlock } from "./definedBlocks/DNCL_math_integer.js";
DNCL_math_integerAddBlock(builder);
import { DNCL_math_randomAddBlock } from "./definedBlocks/DNCL_math_random.js";
DNCL_math_randomAddBlock(builder);
blockList["用意された関数"] = builder.build();

builder = new DNCLBlockListBuilder("新しい関数", COLOUR9);
import { DNCL_procedure_parameter_buttonAddBlock } from "./definedBlocks/DNCL_procedure_parameter_button.js";
DNCL_procedure_parameter_buttonAddBlock(builder);
import { DNCL_procedure_parameterAddBlock } from "./definedBlocks/DNCL_procedure_parameter.js";
DNCL_procedure_parameterAddBlock(builder);
import { DNCL_procedure_buttonAddBlock } from "./definedBlocks/DNCL_procedure_button.js";
DNCL_procedure_buttonAddBlock(builder);
blockList["新しい関数"] = builder.build();

builder = new DNCLBlockListBuilder("新しい関数用の文", COLOUR10);
import { DNCL_array_substitute_all_procedureAddBlock } from "./definedBlocks/DNCL_array_substitute_all_procedure.js";
DNCL_array_substitute_all_procedureAddBlock(builder);
import { DNCL_variable_substitute_procedureAddBlock } from "./definedBlocks/DNCL_variable_substitute_procedure.js";
DNCL_variable_substitute_procedureAddBlock(builder);
import { DNCL_controls_if_procedureAddBlock } from "./definedBlocks/DNCL_controls_if_procedure.js";
DNCL_controls_if_procedureAddBlock(builder);
import { DNCL_controls_for_procedureAddBlock } from "./definedBlocks/DNCL_controls_for_procedure.js";
DNCL_controls_for_procedureAddBlock(builder);
import { DNCL_controls_while_procedureAddBlock } from "./definedBlocks/DNCL_controls_while_procedure.js";
DNCL_controls_while_procedureAddBlock(builder);
import { DNCL_add_text_procedureAddBlock } from "./definedBlocks/DNCL_text_print_procedure.js";
DNCL_add_text_procedureAddBlock(builder);
blockList["新しい関数用の文"] = builder.build();

builder = new DNCLBlockListBuilder("新しい関数用の式", COLOUR11);
import { DNCL_math_number_procedureAddBlock } from "./definedBlocks/DNCL_math_number_procedure.js";
DNCL_math_number_procedureAddBlock(builder);
import { DNCL_array_index_procedureAddBlock } from "./definedBlocks/DNCL_array_index_procedure.js";
DNCL_array_index_procedureAddBlock(builder);
import { DNCL_array_initializer_procedureAddBlock } from "./definedBlocks/DNCL_array_initializer_procedure.js";
DNCL_array_initializer_procedureAddBlock(builder);
import { DNCL_text_english_procedureAddBlock } from "./definedBlocks/DNCL_text_english_procedure.js";
DNCL_text_english_procedureAddBlock(builder);
import { DNCL_value_input_procedureAddBlock } from "./definedBlocks/DNCL_value_input_procedure.js";
DNCL_value_input_procedureAddBlock(builder);
import { DNCL_text_append_procedureAddBlock } from "./definedBlocks/DNCL_text_append_procedure.js";
DNCL_text_append_procedureAddBlock(builder);
import { DNCL_math_arithmetic_procedureAddBlock } from "./definedBlocks/DNCL_math_arithmetic_procedure.js";
DNCL_math_arithmetic_procedureAddBlock(builder);
import { DNCL_logic_compare_procedureAddBlock } from "./definedBlocks/DNCL_logic_compare_procedure.js";
DNCL_logic_compare_procedureAddBlock(builder);
import { DNCL_logic_operation_procedureAddBlock } from "./definedBlocks/DNCL_logic_operation_procedure.js";
DNCL_logic_operation_procedureAddBlock(builder);
import { DNCL_logic_negate_procedureAddBlock } from "./definedBlocks/DNCL_logic_negate_procedure.js";
DNCL_logic_negate_procedureAddBlock(builder);
import { DNCL_array_length_procedureAddBlock } from "./definedBlocks/DNCL_array_length_procedure.js";
DNCL_array_length_procedureAddBlock(builder);
import { DNCL_math_integer_procedureAddBlock } from "./definedBlocks/DNCL_math_integer_procedure.js";
DNCL_math_integer_procedureAddBlock(builder);
import { DNCL_math_random_procedureAddBlock } from "./definedBlocks/DNCL_math_random_procedure.js";
DNCL_math_random_procedureAddBlock(builder);
blockList["新しい関数用の式"] = builder.build();

export { blockList };

import { DNCLProcedureAddListener } from "./definedBlocks/DNCL_procedure_call.js";
export function addListenerToolboxProcedure(workspace, generator, toolbox) {
  DNCLProcedureAddListener(workspace, generator, toolbox);
}

import { addChangeProcedure } from "./definedBlocks/DNCL_procedure.js";
export function addListenerChangeProcedure(workspace, generators, toolbox) {
  addChangeProcedure(workspace, generators, toolbox);
}

import { addValidatorCompare } from "./definedBlocks/DNCL_logic_compare.js";
export function addListenerValidatorCompare(workspace, generator, toolbox) {
  addValidatorCompare(workspace, generator, toolbox);
}

import { addValidatorSubstitution } from "./definedBlocks/DNCL_variable_substitute.js";
export function addListenerValidatorSubstitution(
  workspace,
  generator,
  toolbox,
) {
  addValidatorSubstitution(workspace, generator, toolbox);
}

import { DNCLVariableDeclarationListener } from "./definedBlocks/DNCL_variable.js";
export function addVariableDeclarationListener(workspace, generator, toolbox) {
  return DNCLVariableDeclarationListener(workspace, generator, toolbox);
}

import { DNCLArrayDeclarationListener } from "./definedBlocks/DNCL_array.js";
export function addArrayDeclarationListener(workspace, generator, toolbox) {
  return DNCLArrayDeclarationListener(workspace, generator, toolbox);
}

import { DNCLRandomListener } from "./definedBlocks/DNCL_math_random.js";
export function addRandomListener(workspace, generator, toolbox) {
  return DNCLRandomListener(workspace, generator, toolbox);
}

import { DNCLRandomProcedureListener } from "./definedBlocks/DNCL_math_random_procedure.js";
export function addRandomProcedureListener(workspace, generator, toolbox) {
  return DNCLRandomProcedureListener(workspace, generator, toolbox);
}
