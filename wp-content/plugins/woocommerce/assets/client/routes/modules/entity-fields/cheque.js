// packages/entity-fields/build-module/cheque/instructions/field.mjs
var fieldExtensions = {
  getValue: ({ item }) => {
    const setting = item.settings.instructions;
    return typeof setting === "string" ? setting : setting?.value ?? "";
  },
  setValue: ({ value }) => ({
    settings: { instructions: String(value) }
  })
};

// packages/entity-fields/build-module/cheque/index.mjs
var fields = {
  instructions: fieldExtensions
};
var cheque_default = fields;
export {
  cheque_default as default
};
//# sourceMappingURL=cheque.js.map
