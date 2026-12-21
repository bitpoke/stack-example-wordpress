var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// package-external:@wordpress/core-data
var require_core_data = __commonJS({
  "package-external:@wordpress/core-data"(exports, module) {
    module.exports = window.wp.coreData;
  }
});

// package-external:@wordpress/data
var require_data = __commonJS({
  "package-external:@wordpress/data"(exports, module) {
    module.exports = window.wp.data;
  }
});

// package-external:@wordpress/i18n
var require_i18n = __commonJS({
  "package-external:@wordpress/i18n"(exports, module) {
    module.exports = window.wp.i18n;
  }
});

// routes/settings/route.tsx
var import_core_data = __toESM(require_core_data());
var import_data = __toESM(require_data());
import { notFound } from "@wordpress/route";

// routes/settings/entities.ts
var import_i18n = __toESM(require_i18n());
var ENTITY_KIND_PREFIX = "woo_settings_";
function getEntityKind(section) {
  return ENTITY_KIND_PREFIX + section;
}
function getCoreEntities() {
  return [
    {
      kind: getEntityKind("payments"),
      name: "cheque",
      baseURL: "/wc/v3/payment_gateways",
      key: "id",
      label: (0, import_i18n.__)("Check payments", "woocommerce"),
      getTitle: () => (0, import_i18n.__)("Check payments", "woocommerce"),
      meta: {
        section: {
          label: (0, import_i18n.__)("Payments", "woocommerce"),
          url: "admin.php?page=wc-settings&tab=checkout"
        }
      }
    }
  ];
}

// routes/settings/route.tsx
function getPageConfig({
  params
}) {
  if (!params.section || !params.page) {
    return void 0;
  }
  return (0, import_data.select)(import_core_data.store).getEntityConfig(
    getEntityKind(params.section),
    params.page
  );
}
var route = {
  beforeLoad: async (context) => {
    await (0, import_data.dispatch)(import_core_data.store).addEntities(getCoreEntities());
    if (!getPageConfig(context)) {
      throw notFound();
    }
  },
  title: (context) => getPageConfig(context)?.label
};
export {
  route
};
