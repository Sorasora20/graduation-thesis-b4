class DNCLBlockList {
  #privatename;
  #privatecolour;
  #privatecontents;

  constructor(name, colour, contents) {
    this.#privatename = name;
    this.#privatecolour = colour;
    this.#privatecontents = Array.from(contents);
  }

  getDNCLBlocksObj() {
    let array = [];
    for (const block of this.#privatecontents) {
      if (block instanceof ButtonModel) {
        continue;
      } else {
        let object = block.makeDNCLBlocksObject();
        array.push(object);
      }
    }
    return array;
  }

  getToolboxObj() {
    let categoryObj = {
      kind: "category",
      name: this.#privatename,
      colour: this.#privatecolour,
    };
    let blockArr = [];
    for (let i in this.#privatecontents) {
      if (!(this.#privatecontents[i] instanceof MutatorModel)) {
        blockArr.push(this.#privatecontents[i].makeToolboxObject());
      }
    }
    categoryObj["contents"] = blockArr;
    return categoryObj;
  }

  getGeneratorObj() {
    let object = {};
    for (const block of this.#privatecontents) {
      if (block instanceof MutatorModel || block instanceof ButtonModel) {
        continue;
      } else {
        Object.assign(object, block.makeGeneratorObject());
      }
    }
    return object;
  }

  getPythonGeneratorObj() {
    let object = {};
    for (const block of this.#privatecontents) {
      if (block instanceof MutatorModel || block instanceof ButtonModel) {
        continue;
      } else {
        Object.assign(object, block.makePythonGeneratorObject());
      }
    }
    return object;
  }

  getJsGeneratorObj() {
    let object = {};
    for (const block of this.#privatecontents) {
      if (block instanceof MutatorModel || block instanceof ButtonModel) {
        continue;
      } else {
        Object.assign(object, block.makeJsGeneratorObject());
      }
    }
    return object;
  }
}

class DNCLBlockListBuilder {
  #privatename;
  #privatecolour;
  #privatecontents = [];

  constructor(name, colour) {
    this.#privatename = name;
    this.#privatecolour = colour;
  }

  addBlock(block) {
    this.#privatecontents.push(block);
    return this;
  }

  build() {
    return new DNCLBlockList(
      this.#privatename,
      this.#privatecolour,
      this.#privatecontents,
    );
  }
}

class DNCLBlockModel {
  #privatetype;
  #privatemessage;
  #privateargs;
  #privateinputsInline;
  #privatemutator;
  #privatecolour;
  #privatetooltip;
  #privatefields;

  constructor(blockObj) {
    this.#privatetype = blockObj["type"];
    this.#privatemessage = blockObj["message"];
    this.#privateargs = blockObj["args"];
    this.#privateinputsInline = blockObj["inputsInline"];
    this.#privatemutator = blockObj["mutator"];
    this.#privatecolour = blockObj["colour"];
    this.#privatetooltip = blockObj["tooltip"];
    this.#privatefields = blockObj["fields"];
  }

  makeDNCLBlocksObject() {
    let blockObj = { type: this.#privatetype };
    blockObj = { ...blockObj, ...this.#privatemessage };
    blockObj = { ...blockObj, ...this.#privateargs };
    blockObj["inputsInline"] = this.#privateinputsInline;
    blockObj["mutator"] = this.#privatemutator;
    blockObj["colour"] = this.#privatecolour;
    blockObj["tooltip"] = this.#privatetooltip;
    return blockObj;
  }

  makeToolboxObject() {
    const blockObj = {
      kind: "block",
      type: this.#privatetype,
      fields: this.#privatefields,
    };
    return blockObj;
  }

  getType() {
    return this.#privatetype;
  }

  getArgs() {
    return { ...this.#privateargs };
  }

  getMutator() {
    return this.#privatemutator;
  }

  getInputBlockObject() {
    const InputBlockObject = {};
    InputBlockObject["type"] = this.#privatetype;
    InputBlockObject["fields"] = this.#privatefields;
    return InputBlockObject;
  }

  getSpecialInput(name, inputs) {
    const InputBlockObject = {};
    InputBlockObject["type"] = this.#privatetype;
    InputBlockObject["fields"] = { [name]: inputs };
    return InputBlockObject;
  }
}

class StatementModel extends DNCLBlockModel {
  #privatepreviousStatement;
  #privatenextStatement;

  constructor(blockObj) {
    super(blockObj);
    this.#privatepreviousStatement = blockObj["previousStatement"];
    this.#privatenextStatement = blockObj["nextStatement"];
  }

  makeDNCLBlocksObject() {
    const blockObj = super.makeDNCLBlocksObject();
    blockObj["previousStatement"] = this.#privatepreviousStatement;
    blockObj["nextStatement"] = this.#privatenextStatement;
    return blockObj;
  }

  makeToolboxObject() {
    return super.makeToolboxObject();
  }

  getType() {
    return super.getType();
  }

  getArgs() {
    return super.getArgs();
  }

  getMutator() {
    return super.getMutator();
  }

  getInputBlockObject() {
    return super.getInputBlockObject();
  }

  getSpecialInput(name, inputs) {
    return super.getSpecialInput(name, inputs);
  }
}

class ExpressionModel extends DNCLBlockModel {
  #privateoutput;

  constructor(blockObj) {
    super(blockObj);
    this.#privateoutput = blockObj["output"];
  }

  makeDNCLBlocksObject() {
    const blockObj = super.makeDNCLBlocksObject();
    blockObj["output"] = this.#privateoutput;
    return blockObj;
  }

  makeToolboxObject() {
    return super.makeToolboxObject();
  }

  getType() {
    return super.getType();
  }

  getArgs() {
    return super.getArgs();
  }

  getMutator() {
    return super.getMutator();
  }

  getInputBlockObject() {
    return super.getInputBlockObject();
  }

  getSpecialInput(name, inputs) {
    return super.getSpecialInput(name, inputs);
  }
}

class BlockModel {
  #privateblock;
  #privategenerator;
  #privatepythonGenerator;
  #privatejsGenerator;
  #privateinputs;

  constructor(block, generator, pythonGenerator, jsGenerator, inputs) {
    this.#privateblock = block;
    this.#privategenerator = generator;
    this.#privatepythonGenerator = pythonGenerator;
    this.#privatejsGenerator = jsGenerator;
    this.#privateinputs = inputs;
  }

  makeDNCLBlocksObject() {
    return this.#privateblock.makeDNCLBlocksObject();
  }

  makeToolboxObject() {
    const toolboxObj = this.#privateblock.makeToolboxObject();
    toolboxObj["inputs"] = this.#privateinputs;
    return toolboxObj;
  }

  makeGeneratorObject() {
    const forBlockObj = {
      [this.#privateblock.getType()]: this.#privategenerator,
    };
    return forBlockObj;
  }

  makePythonGeneratorObject() {
    const forBlockObj = {
      [this.#privateblock.getType()]: this.#privatepythonGenerator,
    };
    return forBlockObj;
  }

  makeJsGeneratorObject() {
    const forBlockObj = {
      [this.#privateblock.getType()]: this.#privatejsGenerator,
    };
    return forBlockObj;
  }
}

class MutatorModel {
  #privateblock;
  #privateitem;

  constructor(block, item) {
    this.#privateblock = block;
    this.#privateitem = item;
  }

  static createDNCLBlockMutatorModel(blockObj, item) {
    let block = new DNCLBlockModel(blockObj);
    return new MutatorModel(block, item);
  }

  static createStatementMutatorModel(blockObj, item) {
    let block = new StatementModel(blockObj);
    return new MutatorModel(block, item);
  }

  static createExpressionMutatorModel(blockObj, item) {
    let block = new ExpressionModel(blockObj);
    return new MutatorModel(block, item);
  }

  makeDNCLBlocksObject() {
    let blockObj = this.#privateblock.makeDNCLBlocksObject();
    return blockObj;
  }

  getArgs() {
    let argsArray = this.#privateblock.getArgs();
    return argsArray;
  }

  getItem(index) {
    return this.#privateitem[index];
  }

  getType() {
    return this.#privateblock.getType();
  }
}

class ButtonModel {
  #privatetext;
  #privatecallbackKey;

  constructor(buttonObj) {
    this.#privatetext = buttonObj["text"];
    this.#privatecallbackKey = buttonObj["callbackKey"];
  }

  makeToolboxObject() {
    const blockObj = {
      kind: "button",
      text: this.#privatetext,
      callbackKey: this.#privatecallbackKey,
    };
    return blockObj;
  }

  getCallbackKey() {
    return this.#privatecallbackKey;
  }
}

export {
  DNCLBlockListBuilder,
  ExpressionModel,
  StatementModel,
  BlockModel,
  MutatorModel,
  ButtonModel,
};
