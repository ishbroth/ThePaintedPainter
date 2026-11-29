var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// <define:import.meta.env>
var init_define_import_meta_env = __esm({
  "<define:import.meta.env>"() {
  }
});

// node_modules/tslib/tslib.es6.mjs
var tslib_es6_exports = {};
__export(tslib_es6_exports, {
  __addDisposableResource: () => __addDisposableResource,
  __assign: () => __assign,
  __asyncDelegator: () => __asyncDelegator,
  __asyncGenerator: () => __asyncGenerator,
  __asyncValues: () => __asyncValues,
  __await: () => __await,
  __awaiter: () => __awaiter,
  __classPrivateFieldGet: () => __classPrivateFieldGet,
  __classPrivateFieldIn: () => __classPrivateFieldIn,
  __classPrivateFieldSet: () => __classPrivateFieldSet,
  __createBinding: () => __createBinding,
  __decorate: () => __decorate,
  __disposeResources: () => __disposeResources,
  __esDecorate: () => __esDecorate,
  __exportStar: () => __exportStar,
  __extends: () => __extends,
  __generator: () => __generator,
  __importDefault: () => __importDefault,
  __importStar: () => __importStar,
  __makeTemplateObject: () => __makeTemplateObject,
  __metadata: () => __metadata,
  __param: () => __param,
  __propKey: () => __propKey,
  __read: () => __read,
  __rest: () => __rest,
  __rewriteRelativeImportExtension: () => __rewriteRelativeImportExtension,
  __runInitializers: () => __runInitializers,
  __setFunctionName: () => __setFunctionName,
  __spread: () => __spread,
  __spreadArray: () => __spreadArray,
  __spreadArrays: () => __spreadArrays,
  __values: () => __values,
  default: () => tslib_es6_default
});
function __extends(d2, b) {
  if (typeof b !== "function" && b !== null)
    throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
  extendStatics(d2, b);
  function __() {
    this.constructor = d2;
  }
  d2.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
function __rest(s, e2) {
  var t2 = {};
  for (var p2 in s) if (Object.prototype.hasOwnProperty.call(s, p2) && e2.indexOf(p2) < 0)
    t2[p2] = s[p2];
  if (s != null && typeof Object.getOwnPropertySymbols === "function")
    for (var i2 = 0, p2 = Object.getOwnPropertySymbols(s); i2 < p2.length; i2++) {
      if (e2.indexOf(p2[i2]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p2[i2]))
        t2[p2[i2]] = s[p2[i2]];
    }
  return t2;
}
function __decorate(decorators, target, key, desc) {
  var c2 = arguments.length, r = c2 < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d2;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
  else for (var i2 = decorators.length - 1; i2 >= 0; i2--) if (d2 = decorators[i2]) r = (c2 < 3 ? d2(r) : c2 > 3 ? d2(target, key, r) : d2(target, key)) || r;
  return c2 > 3 && r && Object.defineProperty(target, key, r), r;
}
function __param(paramIndex, decorator) {
  return function(target, key) {
    decorator(target, key, paramIndex);
  };
}
function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
  function accept(f) {
    if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected");
    return f;
  }
  var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
  var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
  var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
  var _, done = false;
  for (var i2 = decorators.length - 1; i2 >= 0; i2--) {
    var context = {};
    for (var p2 in contextIn) context[p2] = p2 === "access" ? {} : contextIn[p2];
    for (var p2 in contextIn.access) context.access[p2] = contextIn.access[p2];
    context.addInitializer = function(f) {
      if (done) throw new TypeError("Cannot add initializers after decoration has completed");
      extraInitializers.push(accept(f || null));
    };
    var result = (0, decorators[i2])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
    if (kind === "accessor") {
      if (result === void 0) continue;
      if (result === null || typeof result !== "object") throw new TypeError("Object expected");
      if (_ = accept(result.get)) descriptor.get = _;
      if (_ = accept(result.set)) descriptor.set = _;
      if (_ = accept(result.init)) initializers.unshift(_);
    } else if (_ = accept(result)) {
      if (kind === "field") initializers.unshift(_);
      else descriptor[key] = _;
    }
  }
  if (target) Object.defineProperty(target, contextIn.name, descriptor);
  done = true;
}
function __runInitializers(thisArg, initializers, value) {
  var useValue = arguments.length > 2;
  for (var i2 = 0; i2 < initializers.length; i2++) {
    value = useValue ? initializers[i2].call(thisArg, value) : initializers[i2].call(thisArg);
  }
  return useValue ? value : void 0;
}
function __propKey(x) {
  return typeof x === "symbol" ? x : "".concat(x);
}
function __setFunctionName(f, name, prefix) {
  if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
  return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
}
function __metadata(metadataKey, metadataValue) {
  if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
}
function __awaiter(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve2) {
      resolve2(value);
    });
  }
  return new (P || (P = Promise))(function(resolve2, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e2) {
        reject(e2);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e2) {
        reject(e2);
      }
    }
    function step(result) {
      result.done ? resolve2(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
}
function __generator(thisArg, body) {
  var _ = { label: 0, sent: function() {
    if (t2[0] & 1) throw t2[1];
    return t2[1];
  }, trys: [], ops: [] }, f, y, t2, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
    return this;
  }), g;
  function verb(n) {
    return function(v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t2 = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t2 = y["return"]) && t2.call(y), 0) : y.next) && !(t2 = t2.call(y, op[1])).done) return t2;
      if (y = 0, t2) op = [op[0] & 2, t2.value];
      switch (op[0]) {
        case 0:
        case 1:
          t2 = op;
          break;
        case 4:
          _.label++;
          return { value: op[1], done: false };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t2 = _.trys, t2 = t2.length > 0 && t2[t2.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t2 || op[1] > t2[0] && op[1] < t2[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t2[1]) {
            _.label = t2[1];
            t2 = op;
            break;
          }
          if (t2 && _.label < t2[2]) {
            _.label = t2[2];
            _.ops.push(op);
            break;
          }
          if (t2[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e2) {
      op = [6, e2];
      y = 0;
    } finally {
      f = t2 = 0;
    }
    if (op[0] & 5) throw op[1];
    return { value: op[0] ? op[1] : void 0, done: true };
  }
}
function __exportStar(m2, o2) {
  for (var p2 in m2) if (p2 !== "default" && !Object.prototype.hasOwnProperty.call(o2, p2)) __createBinding(o2, m2, p2);
}
function __values(o2) {
  var s = typeof Symbol === "function" && Symbol.iterator, m2 = s && o2[s], i2 = 0;
  if (m2) return m2.call(o2);
  if (o2 && typeof o2.length === "number") return {
    next: function() {
      if (o2 && i2 >= o2.length) o2 = void 0;
      return { value: o2 && o2[i2++], done: !o2 };
    }
  };
  throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function __read(o2, n) {
  var m2 = typeof Symbol === "function" && o2[Symbol.iterator];
  if (!m2) return o2;
  var i2 = m2.call(o2), r, ar = [], e2;
  try {
    while ((n === void 0 || n-- > 0) && !(r = i2.next()).done) ar.push(r.value);
  } catch (error) {
    e2 = { error };
  } finally {
    try {
      if (r && !r.done && (m2 = i2["return"])) m2.call(i2);
    } finally {
      if (e2) throw e2.error;
    }
  }
  return ar;
}
function __spread() {
  for (var ar = [], i2 = 0; i2 < arguments.length; i2++)
    ar = ar.concat(__read(arguments[i2]));
  return ar;
}
function __spreadArrays() {
  for (var s = 0, i2 = 0, il = arguments.length; i2 < il; i2++) s += arguments[i2].length;
  for (var r = Array(s), k = 0, i2 = 0; i2 < il; i2++)
    for (var a = arguments[i2], j = 0, jl = a.length; j < jl; j++, k++)
      r[k] = a[j];
  return r;
}
function __spreadArray(to, from, pack) {
  if (pack || arguments.length === 2) for (var i2 = 0, l = from.length, ar; i2 < l; i2++) {
    if (ar || !(i2 in from)) {
      if (!ar) ar = Array.prototype.slice.call(from, 0, i2);
      ar[i2] = from[i2];
    }
  }
  return to.concat(ar || Array.prototype.slice.call(from));
}
function __await(v) {
  return this instanceof __await ? (this.v = v, this) : new __await(v);
}
function __asyncGenerator(thisArg, _arguments, generator) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var g = generator.apply(thisArg, _arguments || []), i2, q = [];
  return i2 = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i2[Symbol.asyncIterator] = function() {
    return this;
  }, i2;
  function awaitReturn(f) {
    return function(v) {
      return Promise.resolve(v).then(f, reject);
    };
  }
  function verb(n, f) {
    if (g[n]) {
      i2[n] = function(v) {
        return new Promise(function(a, b) {
          q.push([n, v, a, b]) > 1 || resume(n, v);
        });
      };
      if (f) i2[n] = f(i2[n]);
    }
  }
  function resume(n, v) {
    try {
      step(g[n](v));
    } catch (e2) {
      settle(q[0][3], e2);
    }
  }
  function step(r) {
    r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
  }
  function fulfill(value) {
    resume("next", value);
  }
  function reject(value) {
    resume("throw", value);
  }
  function settle(f, v) {
    if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
  }
}
function __asyncDelegator(o2) {
  var i2, p2;
  return i2 = {}, verb("next"), verb("throw", function(e2) {
    throw e2;
  }), verb("return"), i2[Symbol.iterator] = function() {
    return this;
  }, i2;
  function verb(n, f) {
    i2[n] = o2[n] ? function(v) {
      return (p2 = !p2) ? { value: __await(o2[n](v)), done: false } : f ? f(v) : v;
    } : f;
  }
}
function __asyncValues(o2) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var m2 = o2[Symbol.asyncIterator], i2;
  return m2 ? m2.call(o2) : (o2 = typeof __values === "function" ? __values(o2) : o2[Symbol.iterator](), i2 = {}, verb("next"), verb("throw"), verb("return"), i2[Symbol.asyncIterator] = function() {
    return this;
  }, i2);
  function verb(n) {
    i2[n] = o2[n] && function(v) {
      return new Promise(function(resolve2, reject) {
        v = o2[n](v), settle(resolve2, reject, v.done, v.value);
      });
    };
  }
  function settle(resolve2, reject, d2, v) {
    Promise.resolve(v).then(function(v2) {
      resolve2({ value: v2, done: d2 });
    }, reject);
  }
}
function __makeTemplateObject(cooked, raw) {
  if (Object.defineProperty) {
    Object.defineProperty(cooked, "raw", { value: raw });
  } else {
    cooked.raw = raw;
  }
  return cooked;
}
function __importStar(mod) {
  if (mod && mod.__esModule) return mod;
  var result = {};
  if (mod != null) {
    for (var k = ownKeys(mod), i2 = 0; i2 < k.length; i2++) if (k[i2] !== "default") __createBinding(result, mod, k[i2]);
  }
  __setModuleDefault(result, mod);
  return result;
}
function __importDefault(mod) {
  return mod && mod.__esModule ? mod : { default: mod };
}
function __classPrivateFieldGet(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}
function __classPrivateFieldSet(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
}
function __classPrivateFieldIn(state, receiver) {
  if (receiver === null || typeof receiver !== "object" && typeof receiver !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
  return typeof state === "function" ? receiver === state : state.has(receiver);
}
function __addDisposableResource(env, value, async) {
  if (value !== null && value !== void 0) {
    if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
    var dispose, inner;
    if (async) {
      if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
      dispose = value[Symbol.asyncDispose];
    }
    if (dispose === void 0) {
      if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
      dispose = value[Symbol.dispose];
      if (async) inner = dispose;
    }
    if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
    if (inner) dispose = function() {
      try {
        inner.call(this);
      } catch (e2) {
        return Promise.reject(e2);
      }
    };
    env.stack.push({ value, dispose, async });
  } else if (async) {
    env.stack.push({ async: true });
  }
  return value;
}
function __disposeResources(env) {
  function fail(e2) {
    env.error = env.hasError ? new _SuppressedError(e2, env.error, "An error was suppressed during disposal.") : e2;
    env.hasError = true;
  }
  var r, s = 0;
  function next() {
    while (r = env.stack.pop()) {
      try {
        if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
        if (r.dispose) {
          var result = r.dispose.call(r.value);
          if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e2) {
            fail(e2);
            return next();
          });
        } else s |= 1;
      } catch (e2) {
        fail(e2);
      }
    }
    if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
    if (env.hasError) throw env.error;
  }
  return next();
}
function __rewriteRelativeImportExtension(path, preserveJsx) {
  if (typeof path === "string" && /^\.\.?\//.test(path)) {
    return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m2, tsx, d2, ext, cm) {
      return tsx ? preserveJsx ? ".jsx" : ".js" : d2 && (!ext || !cm) ? m2 : d2 + ext + "." + cm.toLowerCase() + "js";
    });
  }
  return path;
}
var extendStatics, __assign, __createBinding, __setModuleDefault, ownKeys, _SuppressedError, tslib_es6_default;
var init_tslib_es6 = __esm({
  "node_modules/tslib/tslib.es6.mjs"() {
    init_define_import_meta_env();
    extendStatics = function(d2, b) {
      extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d3, b2) {
        d3.__proto__ = b2;
      } || function(d3, b2) {
        for (var p2 in b2) if (Object.prototype.hasOwnProperty.call(b2, p2)) d3[p2] = b2[p2];
      };
      return extendStatics(d2, b);
    };
    __assign = function() {
      __assign = Object.assign || function __assign2(t2) {
        for (var s, i2 = 1, n = arguments.length; i2 < n; i2++) {
          s = arguments[i2];
          for (var p2 in s) if (Object.prototype.hasOwnProperty.call(s, p2)) t2[p2] = s[p2];
        }
        return t2;
      };
      return __assign.apply(this, arguments);
    };
    __createBinding = Object.create ? (function(o2, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m2, k);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k];
        } };
      }
      Object.defineProperty(o2, k2, desc);
    }) : (function(o2, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      o2[k2] = m2[k];
    });
    __setModuleDefault = Object.create ? (function(o2, v) {
      Object.defineProperty(o2, "default", { enumerable: true, value: v });
    }) : function(o2, v) {
      o2["default"] = v;
    };
    ownKeys = function(o2) {
      ownKeys = Object.getOwnPropertyNames || function(o3) {
        var ar = [];
        for (var k in o3) if (Object.prototype.hasOwnProperty.call(o3, k)) ar[ar.length] = k;
        return ar;
      };
      return ownKeys(o2);
    };
    _SuppressedError = typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
      var e2 = new Error(message);
      return e2.name = "SuppressedError", e2.error = error, e2.suppressed = suppressed, e2;
    };
    tslib_es6_default = {
      __extends,
      __assign,
      __rest,
      __decorate,
      __param,
      __esDecorate,
      __runInitializers,
      __propKey,
      __setFunctionName,
      __metadata,
      __awaiter,
      __generator,
      __createBinding,
      __exportStar,
      __values,
      __read,
      __spread,
      __spreadArrays,
      __spreadArray,
      __await,
      __asyncGenerator,
      __asyncDelegator,
      __asyncValues,
      __makeTemplateObject,
      __importStar,
      __importDefault,
      __classPrivateFieldGet,
      __classPrivateFieldSet,
      __classPrivateFieldIn,
      __addDisposableResource,
      __disposeResources,
      __rewriteRelativeImportExtension
    };
  }
});

// node_modules/@supabase/functions-js/dist/main/helper.js
var require_helper = __commonJS({
  "node_modules/@supabase/functions-js/dist/main/helper.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.resolveFetch = void 0;
    var resolveFetch = (customFetch) => {
      if (customFetch) {
        return (...args) => customFetch(...args);
      }
      return (...args) => fetch(...args);
    };
    exports.resolveFetch = resolveFetch;
  }
});

// node_modules/@supabase/functions-js/dist/main/types.js
var require_types = __commonJS({
  "node_modules/@supabase/functions-js/dist/main/types.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FunctionRegion = exports.FunctionsHttpError = exports.FunctionsRelayError = exports.FunctionsFetchError = exports.FunctionsError = void 0;
    var FunctionsError2 = class extends Error {
      constructor(message, name = "FunctionsError", context) {
        super(message);
        this.name = name;
        this.context = context;
      }
    };
    exports.FunctionsError = FunctionsError2;
    var FunctionsFetchError2 = class extends FunctionsError2 {
      constructor(context) {
        super("Failed to send a request to the Edge Function", "FunctionsFetchError", context);
      }
    };
    exports.FunctionsFetchError = FunctionsFetchError2;
    var FunctionsRelayError2 = class extends FunctionsError2 {
      constructor(context) {
        super("Relay Error invoking the Edge Function", "FunctionsRelayError", context);
      }
    };
    exports.FunctionsRelayError = FunctionsRelayError2;
    var FunctionsHttpError2 = class extends FunctionsError2 {
      constructor(context) {
        super("Edge Function returned a non-2xx status code", "FunctionsHttpError", context);
      }
    };
    exports.FunctionsHttpError = FunctionsHttpError2;
    var FunctionRegion2;
    (function(FunctionRegion3) {
      FunctionRegion3["Any"] = "any";
      FunctionRegion3["ApNortheast1"] = "ap-northeast-1";
      FunctionRegion3["ApNortheast2"] = "ap-northeast-2";
      FunctionRegion3["ApSouth1"] = "ap-south-1";
      FunctionRegion3["ApSoutheast1"] = "ap-southeast-1";
      FunctionRegion3["ApSoutheast2"] = "ap-southeast-2";
      FunctionRegion3["CaCentral1"] = "ca-central-1";
      FunctionRegion3["EuCentral1"] = "eu-central-1";
      FunctionRegion3["EuWest1"] = "eu-west-1";
      FunctionRegion3["EuWest2"] = "eu-west-2";
      FunctionRegion3["EuWest3"] = "eu-west-3";
      FunctionRegion3["SaEast1"] = "sa-east-1";
      FunctionRegion3["UsEast1"] = "us-east-1";
      FunctionRegion3["UsWest1"] = "us-west-1";
      FunctionRegion3["UsWest2"] = "us-west-2";
    })(FunctionRegion2 || (exports.FunctionRegion = FunctionRegion2 = {}));
  }
});

// node_modules/@supabase/functions-js/dist/main/FunctionsClient.js
var require_FunctionsClient = __commonJS({
  "node_modules/@supabase/functions-js/dist/main/FunctionsClient.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FunctionsClient = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var helper_1 = require_helper();
    var types_1 = require_types();
    var FunctionsClient = class {
      /**
       * Creates a new Functions client bound to an Edge Functions URL.
       *
       * @example
       * ```ts
       * import { FunctionsClient, FunctionRegion } from '@supabase/functions-js'
       *
       * const functions = new FunctionsClient('https://xyzcompany.supabase.co/functions/v1', {
       *   headers: { apikey: 'public-anon-key' },
       *   region: FunctionRegion.UsEast1,
       * })
       * ```
       */
      constructor(url, { headers = {}, customFetch, region = types_1.FunctionRegion.Any } = {}) {
        this.url = url;
        this.headers = headers;
        this.region = region;
        this.fetch = (0, helper_1.resolveFetch)(customFetch);
      }
      /**
       * Updates the authorization header
       * @param token - the new jwt token sent in the authorisation header
       * @example
       * ```ts
       * functions.setAuth(session.access_token)
       * ```
       */
      setAuth(token) {
        this.headers.Authorization = `Bearer ${token}`;
      }
      /**
       * Invokes a function
       * @param functionName - The name of the Function to invoke.
       * @param options - Options for invoking the Function.
       * @example
       * ```ts
       * const { data, error } = await functions.invoke('hello-world', {
       *   body: { name: 'Ada' },
       * })
       * ```
       */
      invoke(functionName_1) {
        return tslib_1.__awaiter(this, arguments, void 0, function* (functionName, options = {}) {
          var _a;
          let timeoutId;
          let timeoutController;
          try {
            const { headers, method, body: functionArgs, signal, timeout } = options;
            let _headers = {};
            let { region } = options;
            if (!region) {
              region = this.region;
            }
            const url = new URL(`${this.url}/${functionName}`);
            if (region && region !== "any") {
              _headers["x-region"] = region;
              url.searchParams.set("forceFunctionRegion", region);
            }
            let body;
            if (functionArgs && (headers && !Object.prototype.hasOwnProperty.call(headers, "Content-Type") || !headers)) {
              if (typeof Blob !== "undefined" && functionArgs instanceof Blob || functionArgs instanceof ArrayBuffer) {
                _headers["Content-Type"] = "application/octet-stream";
                body = functionArgs;
              } else if (typeof functionArgs === "string") {
                _headers["Content-Type"] = "text/plain";
                body = functionArgs;
              } else if (typeof FormData !== "undefined" && functionArgs instanceof FormData) {
                body = functionArgs;
              } else {
                _headers["Content-Type"] = "application/json";
                body = JSON.stringify(functionArgs);
              }
            } else {
              body = functionArgs;
            }
            let effectiveSignal = signal;
            if (timeout) {
              timeoutController = new AbortController();
              timeoutId = setTimeout(() => timeoutController.abort(), timeout);
              if (signal) {
                effectiveSignal = timeoutController.signal;
                signal.addEventListener("abort", () => timeoutController.abort());
              } else {
                effectiveSignal = timeoutController.signal;
              }
            }
            const response = yield this.fetch(url.toString(), {
              method: method || "POST",
              // headers priority is (high to low):
              // 1. invoke-level headers
              // 2. client-level headers
              // 3. default Content-Type header
              headers: Object.assign(Object.assign(Object.assign({}, _headers), this.headers), headers),
              body,
              signal: effectiveSignal
            }).catch((fetchError) => {
              throw new types_1.FunctionsFetchError(fetchError);
            });
            const isRelayError = response.headers.get("x-relay-error");
            if (isRelayError && isRelayError === "true") {
              throw new types_1.FunctionsRelayError(response);
            }
            if (!response.ok) {
              throw new types_1.FunctionsHttpError(response);
            }
            let responseType = ((_a = response.headers.get("Content-Type")) !== null && _a !== void 0 ? _a : "text/plain").split(";")[0].trim();
            let data;
            if (responseType === "application/json") {
              data = yield response.json();
            } else if (responseType === "application/octet-stream" || responseType === "application/pdf") {
              data = yield response.blob();
            } else if (responseType === "text/event-stream") {
              data = response;
            } else if (responseType === "multipart/form-data") {
              data = yield response.formData();
            } else {
              data = yield response.text();
            }
            return { data, error: null, response };
          } catch (error) {
            return {
              data: null,
              error,
              response: error instanceof types_1.FunctionsHttpError || error instanceof types_1.FunctionsRelayError ? error.context : void 0
            };
          } finally {
            if (timeoutId) {
              clearTimeout(timeoutId);
            }
          }
        });
      }
    };
    exports.FunctionsClient = FunctionsClient;
  }
});

// node_modules/@supabase/functions-js/dist/main/index.js
var require_main = __commonJS({
  "node_modules/@supabase/functions-js/dist/main/index.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FunctionRegion = exports.FunctionsRelayError = exports.FunctionsHttpError = exports.FunctionsFetchError = exports.FunctionsError = exports.FunctionsClient = void 0;
    var FunctionsClient_1 = require_FunctionsClient();
    Object.defineProperty(exports, "FunctionsClient", { enumerable: true, get: function() {
      return FunctionsClient_1.FunctionsClient;
    } });
    var types_1 = require_types();
    Object.defineProperty(exports, "FunctionsError", { enumerable: true, get: function() {
      return types_1.FunctionsError;
    } });
    Object.defineProperty(exports, "FunctionsFetchError", { enumerable: true, get: function() {
      return types_1.FunctionsFetchError;
    } });
    Object.defineProperty(exports, "FunctionsHttpError", { enumerable: true, get: function() {
      return types_1.FunctionsHttpError;
    } });
    Object.defineProperty(exports, "FunctionsRelayError", { enumerable: true, get: function() {
      return types_1.FunctionsRelayError;
    } });
    Object.defineProperty(exports, "FunctionRegion", { enumerable: true, get: function() {
      return types_1.FunctionRegion;
    } });
  }
});

// node_modules/@supabase/postgrest-js/dist/cjs/PostgrestError.js
var require_PostgrestError = __commonJS({
  "node_modules/@supabase/postgrest-js/dist/cjs/PostgrestError.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var PostgrestError2 = class extends Error {
      /**
       * @example
       * ```ts
       * import PostgrestError from '@supabase/postgrest-js'
       *
       * throw new PostgrestError({
       *   message: 'Row level security prevented the request',
       *   details: 'RLS denied the insert',
       *   hint: 'Check your policies',
       *   code: 'PGRST301',
       * })
       * ```
       */
      constructor(context) {
        super(context.message);
        this.name = "PostgrestError";
        this.details = context.details;
        this.hint = context.hint;
        this.code = context.code;
      }
    };
    exports.default = PostgrestError2;
  }
});

// node_modules/@supabase/postgrest-js/dist/cjs/PostgrestBuilder.js
var require_PostgrestBuilder = __commonJS({
  "node_modules/@supabase/postgrest-js/dist/cjs/PostgrestBuilder.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var PostgrestError_1 = tslib_1.__importDefault(require_PostgrestError());
    var PostgrestBuilder = class {
      /**
       * Creates a builder configured for a specific PostgREST request.
       *
       * @example
       * ```ts
       * import PostgrestQueryBuilder from '@supabase/postgrest-js'
       *
       * const builder = new PostgrestQueryBuilder(
       *   new URL('https://xyzcompany.supabase.co/rest/v1/users'),
       *   { headers: new Headers({ apikey: 'public-anon-key' }) }
       * )
       * ```
       */
      constructor(builder) {
        var _a, _b;
        this.shouldThrowOnError = false;
        this.method = builder.method;
        this.url = builder.url;
        this.headers = new Headers(builder.headers);
        this.schema = builder.schema;
        this.body = builder.body;
        this.shouldThrowOnError = (_a = builder.shouldThrowOnError) !== null && _a !== void 0 ? _a : false;
        this.signal = builder.signal;
        this.isMaybeSingle = (_b = builder.isMaybeSingle) !== null && _b !== void 0 ? _b : false;
        if (builder.fetch) {
          this.fetch = builder.fetch;
        } else {
          this.fetch = fetch;
        }
      }
      /**
       * If there's an error with the query, throwOnError will reject the promise by
       * throwing the error instead of returning it as part of a successful response.
       *
       * {@link https://github.com/supabase/supabase-js/issues/92}
       */
      throwOnError() {
        this.shouldThrowOnError = true;
        return this;
      }
      /**
       * Set an HTTP header for the request.
       */
      setHeader(name, value) {
        this.headers = new Headers(this.headers);
        this.headers.set(name, value);
        return this;
      }
      then(onfulfilled, onrejected) {
        if (this.schema === void 0) {
        } else if (["GET", "HEAD"].includes(this.method)) {
          this.headers.set("Accept-Profile", this.schema);
        } else {
          this.headers.set("Content-Profile", this.schema);
        }
        if (this.method !== "GET" && this.method !== "HEAD") {
          this.headers.set("Content-Type", "application/json");
        }
        const _fetch = this.fetch;
        let res = _fetch(this.url.toString(), {
          method: this.method,
          headers: this.headers,
          body: JSON.stringify(this.body),
          signal: this.signal
        }).then(async (res2) => {
          var _a, _b, _c, _d;
          let error = null;
          let data = null;
          let count = null;
          let status = res2.status;
          let statusText = res2.statusText;
          if (res2.ok) {
            if (this.method !== "HEAD") {
              const body = await res2.text();
              if (body === "") {
              } else if (this.headers.get("Accept") === "text/csv") {
                data = body;
              } else if (this.headers.get("Accept") && ((_a = this.headers.get("Accept")) === null || _a === void 0 ? void 0 : _a.includes("application/vnd.pgrst.plan+text"))) {
                data = body;
              } else {
                data = JSON.parse(body);
              }
            }
            const countHeader = (_b = this.headers.get("Prefer")) === null || _b === void 0 ? void 0 : _b.match(/count=(exact|planned|estimated)/);
            const contentRange = (_c = res2.headers.get("content-range")) === null || _c === void 0 ? void 0 : _c.split("/");
            if (countHeader && contentRange && contentRange.length > 1) {
              count = parseInt(contentRange[1]);
            }
            if (this.isMaybeSingle && this.method === "GET" && Array.isArray(data)) {
              if (data.length > 1) {
                error = {
                  // https://github.com/PostgREST/postgrest/blob/a867d79c42419af16c18c3fb019eba8df992626f/src/PostgREST/Error.hs#L553
                  code: "PGRST116",
                  details: `Results contain ${data.length} rows, application/vnd.pgrst.object+json requires 1 row`,
                  hint: null,
                  message: "JSON object requested, multiple (or no) rows returned"
                };
                data = null;
                count = null;
                status = 406;
                statusText = "Not Acceptable";
              } else if (data.length === 1) {
                data = data[0];
              } else {
                data = null;
              }
            }
          } else {
            const body = await res2.text();
            try {
              error = JSON.parse(body);
              if (Array.isArray(error) && res2.status === 404) {
                data = [];
                error = null;
                status = 200;
                statusText = "OK";
              }
            } catch (_e) {
              if (res2.status === 404 && body === "") {
                status = 204;
                statusText = "No Content";
              } else {
                error = {
                  message: body
                };
              }
            }
            if (error && this.isMaybeSingle && ((_d = error === null || error === void 0 ? void 0 : error.details) === null || _d === void 0 ? void 0 : _d.includes("0 rows"))) {
              error = null;
              status = 200;
              statusText = "OK";
            }
            if (error && this.shouldThrowOnError) {
              throw new PostgrestError_1.default(error);
            }
          }
          const postgrestResponse = {
            error,
            data,
            count,
            status,
            statusText
          };
          return postgrestResponse;
        });
        if (!this.shouldThrowOnError) {
          res = res.catch((fetchError) => {
            var _a, _b, _c, _d, _e, _f;
            let errorDetails = "";
            const cause = fetchError === null || fetchError === void 0 ? void 0 : fetchError.cause;
            if (cause) {
              const causeMessage = (_a = cause === null || cause === void 0 ? void 0 : cause.message) !== null && _a !== void 0 ? _a : "";
              const causeCode = (_b = cause === null || cause === void 0 ? void 0 : cause.code) !== null && _b !== void 0 ? _b : "";
              errorDetails = `${(_c = fetchError === null || fetchError === void 0 ? void 0 : fetchError.name) !== null && _c !== void 0 ? _c : "FetchError"}: ${fetchError === null || fetchError === void 0 ? void 0 : fetchError.message}`;
              errorDetails += `

Caused by: ${(_d = cause === null || cause === void 0 ? void 0 : cause.name) !== null && _d !== void 0 ? _d : "Error"}: ${causeMessage}`;
              if (causeCode) {
                errorDetails += ` (${causeCode})`;
              }
              if (cause === null || cause === void 0 ? void 0 : cause.stack) {
                errorDetails += `
${cause.stack}`;
              }
            } else {
              errorDetails = (_e = fetchError === null || fetchError === void 0 ? void 0 : fetchError.stack) !== null && _e !== void 0 ? _e : "";
            }
            return {
              error: {
                message: `${(_f = fetchError === null || fetchError === void 0 ? void 0 : fetchError.name) !== null && _f !== void 0 ? _f : "FetchError"}: ${fetchError === null || fetchError === void 0 ? void 0 : fetchError.message}`,
                details: errorDetails,
                hint: "",
                code: ""
              },
              data: null,
              count: null,
              status: 0,
              statusText: ""
            };
          });
        }
        return res.then(onfulfilled, onrejected);
      }
      /**
       * Override the type of the returned `data`.
       *
       * @typeParam NewResult - The new result type to override with
       * @deprecated Use overrideTypes<yourType, { merge: false }>() method at the end of your call chain instead
       */
      returns() {
        return this;
      }
      /**
       * Override the type of the returned `data` field in the response.
       *
       * @typeParam NewResult - The new type to cast the response data to
       * @typeParam Options - Optional type configuration (defaults to { merge: true })
       * @typeParam Options.merge - When true, merges the new type with existing return type. When false, replaces the existing types entirely (defaults to true)
       * @example
       * ```typescript
       * // Merge with existing types (default behavior)
       * const query = supabase
       *   .from('users')
       *   .select()
       *   .overrideTypes<{ custom_field: string }>()
       *
       * // Replace existing types completely
       * const replaceQuery = supabase
       *   .from('users')
       *   .select()
       *   .overrideTypes<{ id: number; name: string }, { merge: false }>()
       * ```
       * @returns A PostgrestBuilder instance with the new type
       */
      overrideTypes() {
        return this;
      }
    };
    exports.default = PostgrestBuilder;
  }
});

// node_modules/@supabase/postgrest-js/dist/cjs/PostgrestTransformBuilder.js
var require_PostgrestTransformBuilder = __commonJS({
  "node_modules/@supabase/postgrest-js/dist/cjs/PostgrestTransformBuilder.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var PostgrestBuilder_1 = tslib_1.__importDefault(require_PostgrestBuilder());
    var PostgrestTransformBuilder = class extends PostgrestBuilder_1.default {
      /**
       * Perform a SELECT on the query result.
       *
       * By default, `.insert()`, `.update()`, `.upsert()`, and `.delete()` do not
       * return modified rows. By calling this method, modified rows are returned in
       * `data`.
       *
       * @param columns - The columns to retrieve, separated by commas
       */
      select(columns) {
        let quoted = false;
        const cleanedColumns = (columns !== null && columns !== void 0 ? columns : "*").split("").map((c2) => {
          if (/\s/.test(c2) && !quoted) {
            return "";
          }
          if (c2 === '"') {
            quoted = !quoted;
          }
          return c2;
        }).join("");
        this.url.searchParams.set("select", cleanedColumns);
        this.headers.append("Prefer", "return=representation");
        return this;
      }
      /**
       * Order the query result by `column`.
       *
       * You can call this method multiple times to order by multiple columns.
       *
       * You can order referenced tables, but it only affects the ordering of the
       * parent table if you use `!inner` in the query.
       *
       * @param column - The column to order by
       * @param options - Named parameters
       * @param options.ascending - If `true`, the result will be in ascending order
       * @param options.nullsFirst - If `true`, `null`s appear first. If `false`,
       * `null`s appear last.
       * @param options.referencedTable - Set this to order a referenced table by
       * its columns
       * @param options.foreignTable - Deprecated, use `options.referencedTable`
       * instead
       */
      order(column, { ascending = true, nullsFirst, foreignTable, referencedTable = foreignTable } = {}) {
        const key = referencedTable ? `${referencedTable}.order` : "order";
        const existingOrder = this.url.searchParams.get(key);
        this.url.searchParams.set(key, `${existingOrder ? `${existingOrder},` : ""}${column}.${ascending ? "asc" : "desc"}${nullsFirst === void 0 ? "" : nullsFirst ? ".nullsfirst" : ".nullslast"}`);
        return this;
      }
      /**
       * Limit the query result by `count`.
       *
       * @param count - The maximum number of rows to return
       * @param options - Named parameters
       * @param options.referencedTable - Set this to limit rows of referenced
       * tables instead of the parent table
       * @param options.foreignTable - Deprecated, use `options.referencedTable`
       * instead
       */
      limit(count, { foreignTable, referencedTable = foreignTable } = {}) {
        const key = typeof referencedTable === "undefined" ? "limit" : `${referencedTable}.limit`;
        this.url.searchParams.set(key, `${count}`);
        return this;
      }
      /**
       * Limit the query result by starting at an offset `from` and ending at the offset `to`.
       * Only records within this range are returned.
       * This respects the query order and if there is no order clause the range could behave unexpectedly.
       * The `from` and `to` values are 0-based and inclusive: `range(1, 3)` will include the second, third
       * and fourth rows of the query.
       *
       * @param from - The starting index from which to limit the result
       * @param to - The last index to which to limit the result
       * @param options - Named parameters
       * @param options.referencedTable - Set this to limit rows of referenced
       * tables instead of the parent table
       * @param options.foreignTable - Deprecated, use `options.referencedTable`
       * instead
       */
      range(from, to, { foreignTable, referencedTable = foreignTable } = {}) {
        const keyOffset = typeof referencedTable === "undefined" ? "offset" : `${referencedTable}.offset`;
        const keyLimit = typeof referencedTable === "undefined" ? "limit" : `${referencedTable}.limit`;
        this.url.searchParams.set(keyOffset, `${from}`);
        this.url.searchParams.set(keyLimit, `${to - from + 1}`);
        return this;
      }
      /**
       * Set the AbortSignal for the fetch request.
       *
       * @param signal - The AbortSignal to use for the fetch request
       */
      abortSignal(signal) {
        this.signal = signal;
        return this;
      }
      /**
       * Return `data` as a single object instead of an array of objects.
       *
       * Query result must be one row (e.g. using `.limit(1)`), otherwise this
       * returns an error.
       */
      single() {
        this.headers.set("Accept", "application/vnd.pgrst.object+json");
        return this;
      }
      /**
       * Return `data` as a single object instead of an array of objects.
       *
       * Query result must be zero or one row (e.g. using `.limit(1)`), otherwise
       * this returns an error.
       */
      maybeSingle() {
        if (this.method === "GET") {
          this.headers.set("Accept", "application/json");
        } else {
          this.headers.set("Accept", "application/vnd.pgrst.object+json");
        }
        this.isMaybeSingle = true;
        return this;
      }
      /**
       * Return `data` as a string in CSV format.
       */
      csv() {
        this.headers.set("Accept", "text/csv");
        return this;
      }
      /**
       * Return `data` as an object in [GeoJSON](https://geojson.org) format.
       */
      geojson() {
        this.headers.set("Accept", "application/geo+json");
        return this;
      }
      /**
       * Return `data` as the EXPLAIN plan for the query.
       *
       * You need to enable the
       * [db_plan_enabled](https://supabase.com/docs/guides/database/debugging-performance#enabling-explain)
       * setting before using this method.
       *
       * @param options - Named parameters
       *
       * @param options.analyze - If `true`, the query will be executed and the
       * actual run time will be returned
       *
       * @param options.verbose - If `true`, the query identifier will be returned
       * and `data` will include the output columns of the query
       *
       * @param options.settings - If `true`, include information on configuration
       * parameters that affect query planning
       *
       * @param options.buffers - If `true`, include information on buffer usage
       *
       * @param options.wal - If `true`, include information on WAL record generation
       *
       * @param options.format - The format of the output, can be `"text"` (default)
       * or `"json"`
       */
      explain({ analyze = false, verbose = false, settings = false, buffers = false, wal = false, format = "text" } = {}) {
        var _a;
        const options = [
          analyze ? "analyze" : null,
          verbose ? "verbose" : null,
          settings ? "settings" : null,
          buffers ? "buffers" : null,
          wal ? "wal" : null
        ].filter(Boolean).join("|");
        const forMediatype = (_a = this.headers.get("Accept")) !== null && _a !== void 0 ? _a : "application/json";
        this.headers.set("Accept", `application/vnd.pgrst.plan+${format}; for="${forMediatype}"; options=${options};`);
        if (format === "json") {
          return this;
        } else {
          return this;
        }
      }
      /**
       * Rollback the query.
       *
       * `data` will still be returned, but the query is not committed.
       */
      rollback() {
        this.headers.append("Prefer", "tx=rollback");
        return this;
      }
      /**
       * Override the type of the returned `data`.
       *
       * @typeParam NewResult - The new result type to override with
       * @deprecated Use overrideTypes<yourType, { merge: false }>() method at the end of your call chain instead
       */
      returns() {
        return this;
      }
      /**
       * Set the maximum number of rows that can be affected by the query.
       * Only available in PostgREST v13+ and only works with PATCH and DELETE methods.
       *
       * @param value - The maximum number of rows that can be affected
       */
      maxAffected(value) {
        this.headers.append("Prefer", "handling=strict");
        this.headers.append("Prefer", `max-affected=${value}`);
        return this;
      }
    };
    exports.default = PostgrestTransformBuilder;
  }
});

// node_modules/@supabase/postgrest-js/dist/cjs/PostgrestFilterBuilder.js
var require_PostgrestFilterBuilder = __commonJS({
  "node_modules/@supabase/postgrest-js/dist/cjs/PostgrestFilterBuilder.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var PostgrestTransformBuilder_1 = tslib_1.__importDefault(require_PostgrestTransformBuilder());
    var PostgrestReservedCharsRegexp = new RegExp("[,()]");
    var PostgrestFilterBuilder = class extends PostgrestTransformBuilder_1.default {
      /**
       * Match only rows where `column` is equal to `value`.
       *
       * To check if the value of `column` is NULL, you should use `.is()` instead.
       *
       * @param column - The column to filter on
       * @param value - The value to filter with
       */
      eq(column, value) {
        this.url.searchParams.append(column, `eq.${value}`);
        return this;
      }
      /**
       * Match only rows where `column` is not equal to `value`.
       *
       * @param column - The column to filter on
       * @param value - The value to filter with
       */
      neq(column, value) {
        this.url.searchParams.append(column, `neq.${value}`);
        return this;
      }
      /**
       * Match only rows where `column` is greater than `value`.
       *
       * @param column - The column to filter on
       * @param value - The value to filter with
       */
      gt(column, value) {
        this.url.searchParams.append(column, `gt.${value}`);
        return this;
      }
      /**
       * Match only rows where `column` is greater than or equal to `value`.
       *
       * @param column - The column to filter on
       * @param value - The value to filter with
       */
      gte(column, value) {
        this.url.searchParams.append(column, `gte.${value}`);
        return this;
      }
      /**
       * Match only rows where `column` is less than `value`.
       *
       * @param column - The column to filter on
       * @param value - The value to filter with
       */
      lt(column, value) {
        this.url.searchParams.append(column, `lt.${value}`);
        return this;
      }
      /**
       * Match only rows where `column` is less than or equal to `value`.
       *
       * @param column - The column to filter on
       * @param value - The value to filter with
       */
      lte(column, value) {
        this.url.searchParams.append(column, `lte.${value}`);
        return this;
      }
      /**
       * Match only rows where `column` matches `pattern` case-sensitively.
       *
       * @param column - The column to filter on
       * @param pattern - The pattern to match with
       */
      like(column, pattern) {
        this.url.searchParams.append(column, `like.${pattern}`);
        return this;
      }
      /**
       * Match only rows where `column` matches all of `patterns` case-sensitively.
       *
       * @param column - The column to filter on
       * @param patterns - The patterns to match with
       */
      likeAllOf(column, patterns) {
        this.url.searchParams.append(column, `like(all).{${patterns.join(",")}}`);
        return this;
      }
      /**
       * Match only rows where `column` matches any of `patterns` case-sensitively.
       *
       * @param column - The column to filter on
       * @param patterns - The patterns to match with
       */
      likeAnyOf(column, patterns) {
        this.url.searchParams.append(column, `like(any).{${patterns.join(",")}}`);
        return this;
      }
      /**
       * Match only rows where `column` matches `pattern` case-insensitively.
       *
       * @param column - The column to filter on
       * @param pattern - The pattern to match with
       */
      ilike(column, pattern) {
        this.url.searchParams.append(column, `ilike.${pattern}`);
        return this;
      }
      /**
       * Match only rows where `column` matches all of `patterns` case-insensitively.
       *
       * @param column - The column to filter on
       * @param patterns - The patterns to match with
       */
      ilikeAllOf(column, patterns) {
        this.url.searchParams.append(column, `ilike(all).{${patterns.join(",")}}`);
        return this;
      }
      /**
       * Match only rows where `column` matches any of `patterns` case-insensitively.
       *
       * @param column - The column to filter on
       * @param patterns - The patterns to match with
       */
      ilikeAnyOf(column, patterns) {
        this.url.searchParams.append(column, `ilike(any).{${patterns.join(",")}}`);
        return this;
      }
      /**
       * Match only rows where `column` matches the PostgreSQL regex `pattern`
       * case-sensitively (using the `~` operator).
       *
       * @param column - The column to filter on
       * @param pattern - The PostgreSQL regular expression pattern to match with
       */
      regexMatch(column, pattern) {
        this.url.searchParams.append(column, `match.${pattern}`);
        return this;
      }
      /**
       * Match only rows where `column` matches the PostgreSQL regex `pattern`
       * case-insensitively (using the `~*` operator).
       *
       * @param column - The column to filter on
       * @param pattern - The PostgreSQL regular expression pattern to match with
       */
      regexIMatch(column, pattern) {
        this.url.searchParams.append(column, `imatch.${pattern}`);
        return this;
      }
      /**
       * Match only rows where `column` IS `value`.
       *
       * For non-boolean columns, this is only relevant for checking if the value of
       * `column` is NULL by setting `value` to `null`.
       *
       * For boolean columns, you can also set `value` to `true` or `false` and it
       * will behave the same way as `.eq()`.
       *
       * @param column - The column to filter on
       * @param value - The value to filter with
       */
      is(column, value) {
        this.url.searchParams.append(column, `is.${value}`);
        return this;
      }
      /**
       * Match only rows where `column` IS DISTINCT FROM `value`.
       *
       * Unlike `.neq()`, this treats `NULL` as a comparable value. Two `NULL` values
       * are considered equal (not distinct), and comparing `NULL` with any non-NULL
       * value returns true (distinct).
       *
       * @param column - The column to filter on
       * @param value - The value to filter with
       */
      isDistinct(column, value) {
        this.url.searchParams.append(column, `isdistinct.${value}`);
        return this;
      }
      /**
       * Match only rows where `column` is included in the `values` array.
       *
       * @param column - The column to filter on
       * @param values - The values array to filter with
       */
      in(column, values) {
        const cleanedValues = Array.from(new Set(values)).map((s) => {
          if (typeof s === "string" && PostgrestReservedCharsRegexp.test(s))
            return `"${s}"`;
          else
            return `${s}`;
        }).join(",");
        this.url.searchParams.append(column, `in.(${cleanedValues})`);
        return this;
      }
      /**
       * Only relevant for jsonb, array, and range columns. Match only rows where
       * `column` contains every element appearing in `value`.
       *
       * @param column - The jsonb, array, or range column to filter on
       * @param value - The jsonb, array, or range value to filter with
       */
      contains(column, value) {
        if (typeof value === "string") {
          this.url.searchParams.append(column, `cs.${value}`);
        } else if (Array.isArray(value)) {
          this.url.searchParams.append(column, `cs.{${value.join(",")}}`);
        } else {
          this.url.searchParams.append(column, `cs.${JSON.stringify(value)}`);
        }
        return this;
      }
      /**
       * Only relevant for jsonb, array, and range columns. Match only rows where
       * every element appearing in `column` is contained by `value`.
       *
       * @param column - The jsonb, array, or range column to filter on
       * @param value - The jsonb, array, or range value to filter with
       */
      containedBy(column, value) {
        if (typeof value === "string") {
          this.url.searchParams.append(column, `cd.${value}`);
        } else if (Array.isArray(value)) {
          this.url.searchParams.append(column, `cd.{${value.join(",")}}`);
        } else {
          this.url.searchParams.append(column, `cd.${JSON.stringify(value)}`);
        }
        return this;
      }
      /**
       * Only relevant for range columns. Match only rows where every element in
       * `column` is greater than any element in `range`.
       *
       * @param column - The range column to filter on
       * @param range - The range to filter with
       */
      rangeGt(column, range) {
        this.url.searchParams.append(column, `sr.${range}`);
        return this;
      }
      /**
       * Only relevant for range columns. Match only rows where every element in
       * `column` is either contained in `range` or greater than any element in
       * `range`.
       *
       * @param column - The range column to filter on
       * @param range - The range to filter with
       */
      rangeGte(column, range) {
        this.url.searchParams.append(column, `nxl.${range}`);
        return this;
      }
      /**
       * Only relevant for range columns. Match only rows where every element in
       * `column` is less than any element in `range`.
       *
       * @param column - The range column to filter on
       * @param range - The range to filter with
       */
      rangeLt(column, range) {
        this.url.searchParams.append(column, `sl.${range}`);
        return this;
      }
      /**
       * Only relevant for range columns. Match only rows where every element in
       * `column` is either contained in `range` or less than any element in
       * `range`.
       *
       * @param column - The range column to filter on
       * @param range - The range to filter with
       */
      rangeLte(column, range) {
        this.url.searchParams.append(column, `nxr.${range}`);
        return this;
      }
      /**
       * Only relevant for range columns. Match only rows where `column` is
       * mutually exclusive to `range` and there can be no element between the two
       * ranges.
       *
       * @param column - The range column to filter on
       * @param range - The range to filter with
       */
      rangeAdjacent(column, range) {
        this.url.searchParams.append(column, `adj.${range}`);
        return this;
      }
      /**
       * Only relevant for array and range columns. Match only rows where
       * `column` and `value` have an element in common.
       *
       * @param column - The array or range column to filter on
       * @param value - The array or range value to filter with
       */
      overlaps(column, value) {
        if (typeof value === "string") {
          this.url.searchParams.append(column, `ov.${value}`);
        } else {
          this.url.searchParams.append(column, `ov.{${value.join(",")}}`);
        }
        return this;
      }
      /**
       * Only relevant for text and tsvector columns. Match only rows where
       * `column` matches the query string in `query`.
       *
       * @param column - The text or tsvector column to filter on
       * @param query - The query text to match with
       * @param options - Named parameters
       * @param options.config - The text search configuration to use
       * @param options.type - Change how the `query` text is interpreted
       */
      textSearch(column, query, { config, type } = {}) {
        let typePart = "";
        if (type === "plain") {
          typePart = "pl";
        } else if (type === "phrase") {
          typePart = "ph";
        } else if (type === "websearch") {
          typePart = "w";
        }
        const configPart = config === void 0 ? "" : `(${config})`;
        this.url.searchParams.append(column, `${typePart}fts${configPart}.${query}`);
        return this;
      }
      /**
       * Match only rows where each column in `query` keys is equal to its
       * associated value. Shorthand for multiple `.eq()`s.
       *
       * @param query - The object to filter with, with column names as keys mapped
       * to their filter values
       */
      match(query) {
        Object.entries(query).forEach(([column, value]) => {
          this.url.searchParams.append(column, `eq.${value}`);
        });
        return this;
      }
      /**
       * Match only rows which doesn't satisfy the filter.
       *
       * Unlike most filters, `opearator` and `value` are used as-is and need to
       * follow [PostgREST
       * syntax](https://postgrest.org/en/stable/api.html#operators). You also need
       * to make sure they are properly sanitized.
       *
       * @param column - The column to filter on
       * @param operator - The operator to be negated to filter with, following
       * PostgREST syntax
       * @param value - The value to filter with, following PostgREST syntax
       */
      not(column, operator, value) {
        this.url.searchParams.append(column, `not.${operator}.${value}`);
        return this;
      }
      /**
       * Match only rows which satisfy at least one of the filters.
       *
       * Unlike most filters, `filters` is used as-is and needs to follow [PostgREST
       * syntax](https://postgrest.org/en/stable/api.html#operators). You also need
       * to make sure it's properly sanitized.
       *
       * It's currently not possible to do an `.or()` filter across multiple tables.
       *
       * @param filters - The filters to use, following PostgREST syntax
       * @param options - Named parameters
       * @param options.referencedTable - Set this to filter on referenced tables
       * instead of the parent table
       * @param options.foreignTable - Deprecated, use `referencedTable` instead
       */
      or(filters, { foreignTable, referencedTable = foreignTable } = {}) {
        const key = referencedTable ? `${referencedTable}.or` : "or";
        this.url.searchParams.append(key, `(${filters})`);
        return this;
      }
      /**
       * Match only rows which satisfy the filter. This is an escape hatch - you
       * should use the specific filter methods wherever possible.
       *
       * Unlike most filters, `opearator` and `value` are used as-is and need to
       * follow [PostgREST
       * syntax](https://postgrest.org/en/stable/api.html#operators). You also need
       * to make sure they are properly sanitized.
       *
       * @param column - The column to filter on
       * @param operator - The operator to filter with, following PostgREST syntax
       * @param value - The value to filter with, following PostgREST syntax
       */
      filter(column, operator, value) {
        this.url.searchParams.append(column, `${operator}.${value}`);
        return this;
      }
    };
    exports.default = PostgrestFilterBuilder;
  }
});

// node_modules/@supabase/postgrest-js/dist/cjs/PostgrestQueryBuilder.js
var require_PostgrestQueryBuilder = __commonJS({
  "node_modules/@supabase/postgrest-js/dist/cjs/PostgrestQueryBuilder.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var PostgrestFilterBuilder_1 = tslib_1.__importDefault(require_PostgrestFilterBuilder());
    var PostgrestQueryBuilder = class {
      /**
       * Creates a query builder scoped to a Postgres table or view.
       *
       * @example
       * ```ts
       * import PostgrestQueryBuilder from '@supabase/postgrest-js'
       *
       * const query = new PostgrestQueryBuilder(
       *   new URL('https://xyzcompany.supabase.co/rest/v1/users'),
       *   { headers: { apikey: 'public-anon-key' } }
       * )
       * ```
       */
      constructor(url, { headers = {}, schema, fetch: fetch2 }) {
        this.url = url;
        this.headers = new Headers(headers);
        this.schema = schema;
        this.fetch = fetch2;
      }
      /**
       * Perform a SELECT query on the table or view.
       *
       * @param columns - The columns to retrieve, separated by commas. Columns can be renamed when returned with `customName:columnName`
       *
       * @param options - Named parameters
       *
       * @param options.head - When set to `true`, `data` will not be returned.
       * Useful if you only need the count.
       *
       * @param options.count - Count algorithm to use to count rows in the table or view.
       *
       * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
       * hood.
       *
       * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
       * statistics under the hood.
       *
       * `"estimated"`: Uses exact count for low numbers and planned count for high
       * numbers.
       */
      select(columns, options) {
        const { head = false, count } = options !== null && options !== void 0 ? options : {};
        const method = head ? "HEAD" : "GET";
        let quoted = false;
        const cleanedColumns = (columns !== null && columns !== void 0 ? columns : "*").split("").map((c2) => {
          if (/\s/.test(c2) && !quoted) {
            return "";
          }
          if (c2 === '"') {
            quoted = !quoted;
          }
          return c2;
        }).join("");
        this.url.searchParams.set("select", cleanedColumns);
        if (count) {
          this.headers.append("Prefer", `count=${count}`);
        }
        return new PostgrestFilterBuilder_1.default({
          method,
          url: this.url,
          headers: this.headers,
          schema: this.schema,
          fetch: this.fetch
        });
      }
      /**
       * Perform an INSERT into the table or view.
       *
       * By default, inserted rows are not returned. To return it, chain the call
       * with `.select()`.
       *
       * @param values - The values to insert. Pass an object to insert a single row
       * or an array to insert multiple rows.
       *
       * @param options - Named parameters
       *
       * @param options.count - Count algorithm to use to count inserted rows.
       *
       * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
       * hood.
       *
       * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
       * statistics under the hood.
       *
       * `"estimated"`: Uses exact count for low numbers and planned count for high
       * numbers.
       *
       * @param options.defaultToNull - Make missing fields default to `null`.
       * Otherwise, use the default value for the column. Only applies for bulk
       * inserts.
       */
      insert(values, { count, defaultToNull = true } = {}) {
        var _a;
        const method = "POST";
        if (count) {
          this.headers.append("Prefer", `count=${count}`);
        }
        if (!defaultToNull) {
          this.headers.append("Prefer", `missing=default`);
        }
        if (Array.isArray(values)) {
          const columns = values.reduce((acc, x) => acc.concat(Object.keys(x)), []);
          if (columns.length > 0) {
            const uniqueColumns = [...new Set(columns)].map((column) => `"${column}"`);
            this.url.searchParams.set("columns", uniqueColumns.join(","));
          }
        }
        return new PostgrestFilterBuilder_1.default({
          method,
          url: this.url,
          headers: this.headers,
          schema: this.schema,
          body: values,
          fetch: (_a = this.fetch) !== null && _a !== void 0 ? _a : fetch
        });
      }
      /**
      * Perform an UPSERT on the table or view. Depending on the column(s) passed
      * to `onConflict`, `.upsert()` allows you to perform the equivalent of
      * `.insert()` if a row with the corresponding `onConflict` columns doesn't
      * exist, or if it does exist, perform an alternative action depending on
      * `ignoreDuplicates`.
      *
      * By default, upserted rows are not returned. To return it, chain the call
      * with `.select()`.
      *
      * @param values - The values to upsert with. Pass an object to upsert a
      * single row or an array to upsert multiple rows.
      *
      * @param options - Named parameters
      *
      * @param options.onConflict - Comma-separated UNIQUE column(s) to specify how
      * duplicate rows are determined. Two rows are duplicates if all the
      * `onConflict` columns are equal.
      *
      * @param options.ignoreDuplicates - If `true`, duplicate rows are ignored. If
      * `false`, duplicate rows are merged with existing rows.
      *
      * @param options.count - Count algorithm to use to count upserted rows.
      *
      * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
      * hood.
      *
      * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
      * statistics under the hood.
      *
      * `"estimated"`: Uses exact count for low numbers and planned count for high
      * numbers.
      *
      * @param options.defaultToNull - Make missing fields default to `null`.
      * Otherwise, use the default value for the column. This only applies when
      * inserting new rows, not when merging with existing rows under
      * `ignoreDuplicates: false`. This also only applies when doing bulk upserts.
      *
      * @example Upsert a single row using a unique key
      * ```ts
      * // Upserting a single row, overwriting based on the 'username' unique column
      * const { data, error } = await supabase
      *   .from('users')
      *   .upsert({ username: 'supabot' }, { onConflict: 'username' })
      *
      * // Example response:
      * // {
      * //   data: [
      * //     { id: 4, message: 'bar', username: 'supabot' }
      * //   ],
      * //   error: null
      * // }
      * ```
      *
      * @example Upsert with conflict resolution and exact row counting
      * ```ts
      * // Upserting and returning exact count
      * const { data, error, count } = await supabase
      *   .from('users')
      *   .upsert(
      *     {
      *       id: 3,
      *       message: 'foo',
      *       username: 'supabot'
      *     },
      *     {
      *       onConflict: 'username',
      *       count: 'exact'
      *     }
      *   )
      *
      * // Example response:
      * // {
      * //   data: [
      * //     {
      * //       id: 42,
      * //       handle: "saoirse",
      * //       display_name: "Saoirse"
      * //     }
      * //   ],
      * //   count: 1,
      * //   error: null
      * // }
      * ```
      */
      upsert(values, { onConflict, ignoreDuplicates = false, count, defaultToNull = true } = {}) {
        var _a;
        const method = "POST";
        this.headers.append("Prefer", `resolution=${ignoreDuplicates ? "ignore" : "merge"}-duplicates`);
        if (onConflict !== void 0)
          this.url.searchParams.set("on_conflict", onConflict);
        if (count) {
          this.headers.append("Prefer", `count=${count}`);
        }
        if (!defaultToNull) {
          this.headers.append("Prefer", "missing=default");
        }
        if (Array.isArray(values)) {
          const columns = values.reduce((acc, x) => acc.concat(Object.keys(x)), []);
          if (columns.length > 0) {
            const uniqueColumns = [...new Set(columns)].map((column) => `"${column}"`);
            this.url.searchParams.set("columns", uniqueColumns.join(","));
          }
        }
        return new PostgrestFilterBuilder_1.default({
          method,
          url: this.url,
          headers: this.headers,
          schema: this.schema,
          body: values,
          fetch: (_a = this.fetch) !== null && _a !== void 0 ? _a : fetch
        });
      }
      /**
       * Perform an UPDATE on the table or view.
       *
       * By default, updated rows are not returned. To return it, chain the call
       * with `.select()` after filters.
       *
       * @param values - The values to update with
       *
       * @param options - Named parameters
       *
       * @param options.count - Count algorithm to use to count updated rows.
       *
       * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
       * hood.
       *
       * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
       * statistics under the hood.
       *
       * `"estimated"`: Uses exact count for low numbers and planned count for high
       * numbers.
       */
      update(values, { count } = {}) {
        var _a;
        const method = "PATCH";
        if (count) {
          this.headers.append("Prefer", `count=${count}`);
        }
        return new PostgrestFilterBuilder_1.default({
          method,
          url: this.url,
          headers: this.headers,
          schema: this.schema,
          body: values,
          fetch: (_a = this.fetch) !== null && _a !== void 0 ? _a : fetch
        });
      }
      /**
       * Perform a DELETE on the table or view.
       *
       * By default, deleted rows are not returned. To return it, chain the call
       * with `.select()` after filters.
       *
       * @param options - Named parameters
       *
       * @param options.count - Count algorithm to use to count deleted rows.
       *
       * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
       * hood.
       *
       * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
       * statistics under the hood.
       *
       * `"estimated"`: Uses exact count for low numbers and planned count for high
       * numbers.
       */
      delete({ count } = {}) {
        var _a;
        const method = "DELETE";
        if (count) {
          this.headers.append("Prefer", `count=${count}`);
        }
        return new PostgrestFilterBuilder_1.default({
          method,
          url: this.url,
          headers: this.headers,
          schema: this.schema,
          fetch: (_a = this.fetch) !== null && _a !== void 0 ? _a : fetch
        });
      }
    };
    exports.default = PostgrestQueryBuilder;
  }
});

// node_modules/@supabase/postgrest-js/dist/cjs/PostgrestClient.js
var require_PostgrestClient = __commonJS({
  "node_modules/@supabase/postgrest-js/dist/cjs/PostgrestClient.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var PostgrestQueryBuilder_1 = tslib_1.__importDefault(require_PostgrestQueryBuilder());
    var PostgrestFilterBuilder_1 = tslib_1.__importDefault(require_PostgrestFilterBuilder());
    var PostgrestClient = class _PostgrestClient {
      // TODO: Add back shouldThrowOnError once we figure out the typings
      /**
       * Creates a PostgREST client.
       *
       * @param url - URL of the PostgREST endpoint
       * @param options - Named parameters
       * @param options.headers - Custom headers
       * @param options.schema - Postgres schema to switch to
       * @param options.fetch - Custom fetch
       * @example
       * ```ts
       * import PostgrestClient from '@supabase/postgrest-js'
       *
       * const postgrest = new PostgrestClient('https://xyzcompany.supabase.co/rest/v1', {
       *   headers: { apikey: 'public-anon-key' },
       *   schema: 'public',
       * })
       * ```
       */
      constructor(url, { headers = {}, schema, fetch: fetch2 } = {}) {
        this.url = url;
        this.headers = new Headers(headers);
        this.schemaName = schema;
        this.fetch = fetch2;
      }
      /**
       * Perform a query on a table or a view.
       *
       * @param relation - The table or view name to query
       */
      from(relation) {
        if (!relation || typeof relation !== "string" || relation.trim() === "") {
          throw new Error("Invalid relation name: relation must be a non-empty string.");
        }
        const url = new URL(`${this.url}/${relation}`);
        return new PostgrestQueryBuilder_1.default(url, {
          headers: new Headers(this.headers),
          schema: this.schemaName,
          fetch: this.fetch
        });
      }
      /**
       * Select a schema to query or perform an function (rpc) call.
       *
       * The schema needs to be on the list of exposed schemas inside Supabase.
       *
       * @param schema - The schema to query
       */
      schema(schema) {
        return new _PostgrestClient(this.url, {
          headers: this.headers,
          schema,
          fetch: this.fetch
        });
      }
      /**
       * Perform a function call.
       *
       * @param fn - The function name to call
       * @param args - The arguments to pass to the function call
       * @param options - Named parameters
       * @param options.head - When set to `true`, `data` will not be returned.
       * Useful if you only need the count.
       * @param options.get - When set to `true`, the function will be called with
       * read-only access mode.
       * @param options.count - Count algorithm to use to count rows returned by the
       * function. Only applicable for [set-returning
       * functions](https://www.postgresql.org/docs/current/functions-srf.html).
       *
       * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
       * hood.
       *
       * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
       * statistics under the hood.
       *
       * `"estimated"`: Uses exact count for low numbers and planned count for high
       * numbers.
       *
       * @example
       * ```ts
       * // For cross-schema functions where type inference fails, use overrideTypes:
       * const { data } = await supabase
       *   .schema('schema_b')
       *   .rpc('function_a', {})
       *   .overrideTypes<{ id: string; user_id: string }[]>()
       * ```
       */
      rpc(fn, args = {}, { head = false, get = false, count } = {}) {
        var _a;
        let method;
        const url = new URL(`${this.url}/rpc/${fn}`);
        let body;
        if (head || get) {
          method = head ? "HEAD" : "GET";
          Object.entries(args).filter(([_, value]) => value !== void 0).map(([name, value]) => [name, Array.isArray(value) ? `{${value.join(",")}}` : `${value}`]).forEach(([name, value]) => {
            url.searchParams.append(name, value);
          });
        } else {
          method = "POST";
          body = args;
        }
        const headers = new Headers(this.headers);
        if (count) {
          headers.set("Prefer", `count=${count}`);
        }
        return new PostgrestFilterBuilder_1.default({
          method,
          url,
          headers,
          schema: this.schemaName,
          body,
          fetch: (_a = this.fetch) !== null && _a !== void 0 ? _a : fetch
        });
      }
    };
    exports.default = PostgrestClient;
  }
});

// node_modules/@supabase/postgrest-js/dist/cjs/index.js
var require_cjs = __commonJS({
  "node_modules/@supabase/postgrest-js/dist/cjs/index.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PostgrestError = exports.PostgrestBuilder = exports.PostgrestTransformBuilder = exports.PostgrestFilterBuilder = exports.PostgrestQueryBuilder = exports.PostgrestClient = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var PostgrestClient_1 = tslib_1.__importDefault(require_PostgrestClient());
    exports.PostgrestClient = PostgrestClient_1.default;
    var PostgrestQueryBuilder_1 = tslib_1.__importDefault(require_PostgrestQueryBuilder());
    exports.PostgrestQueryBuilder = PostgrestQueryBuilder_1.default;
    var PostgrestFilterBuilder_1 = tslib_1.__importDefault(require_PostgrestFilterBuilder());
    exports.PostgrestFilterBuilder = PostgrestFilterBuilder_1.default;
    var PostgrestTransformBuilder_1 = tslib_1.__importDefault(require_PostgrestTransformBuilder());
    exports.PostgrestTransformBuilder = PostgrestTransformBuilder_1.default;
    var PostgrestBuilder_1 = tslib_1.__importDefault(require_PostgrestBuilder());
    exports.PostgrestBuilder = PostgrestBuilder_1.default;
    var PostgrestError_1 = tslib_1.__importDefault(require_PostgrestError());
    exports.PostgrestError = PostgrestError_1.default;
    exports.default = {
      PostgrestClient: PostgrestClient_1.default,
      PostgrestQueryBuilder: PostgrestQueryBuilder_1.default,
      PostgrestFilterBuilder: PostgrestFilterBuilder_1.default,
      PostgrestTransformBuilder: PostgrestTransformBuilder_1.default,
      PostgrestBuilder: PostgrestBuilder_1.default,
      PostgrestError: PostgrestError_1.default
    };
  }
});

// node_modules/@supabase/realtime-js/dist/main/lib/websocket-factory.js
var require_websocket_factory = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/lib/websocket-factory.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.WebSocketFactory = void 0;
    var WebSocketFactory = class {
      /**
       * Static-only utility – prevent instantiation.
       */
      constructor() {
      }
      static detectEnvironment() {
        var _a;
        if (typeof WebSocket !== "undefined") {
          return { type: "native", constructor: WebSocket };
        }
        if (typeof globalThis !== "undefined" && typeof globalThis.WebSocket !== "undefined") {
          return { type: "native", constructor: globalThis.WebSocket };
        }
        if (typeof global !== "undefined" && typeof global.WebSocket !== "undefined") {
          return { type: "native", constructor: global.WebSocket };
        }
        if (typeof globalThis !== "undefined" && typeof globalThis.WebSocketPair !== "undefined" && typeof globalThis.WebSocket === "undefined") {
          return {
            type: "cloudflare",
            error: "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",
            workaround: "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."
          };
        }
        if (typeof globalThis !== "undefined" && globalThis.EdgeRuntime || typeof navigator !== "undefined" && ((_a = navigator.userAgent) === null || _a === void 0 ? void 0 : _a.includes("Vercel-Edge"))) {
          return {
            type: "unsupported",
            error: "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",
            workaround: "Use serverless functions or a different deployment target for WebSocket functionality."
          };
        }
        if (typeof process !== "undefined") {
          const processVersions = process["versions"];
          if (processVersions && processVersions["node"]) {
            const versionString = processVersions["node"];
            const nodeVersion = parseInt(versionString.replace(/^v/, "").split(".")[0]);
            if (nodeVersion >= 22) {
              if (typeof globalThis.WebSocket !== "undefined") {
                return { type: "native", constructor: globalThis.WebSocket };
              }
              return {
                type: "unsupported",
                error: `Node.js ${nodeVersion} detected but native WebSocket not found.`,
                workaround: "Provide a WebSocket implementation via the transport option."
              };
            }
            return {
              type: "unsupported",
              error: `Node.js ${nodeVersion} detected without native WebSocket support.`,
              workaround: 'For Node.js < 22, install "ws" package and provide it via the transport option:\nimport ws from "ws"\nnew RealtimeClient(url, { transport: ws })'
            };
          }
        }
        return {
          type: "unsupported",
          error: "Unknown JavaScript runtime without WebSocket support.",
          workaround: "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."
        };
      }
      /**
       * Returns the best available WebSocket constructor for the current runtime.
       *
       * @example
       * ```ts
       * const WS = WebSocketFactory.getWebSocketConstructor()
       * const socket = new WS('wss://realtime.supabase.co/socket')
       * ```
       */
      static getWebSocketConstructor() {
        const env = this.detectEnvironment();
        if (env.constructor) {
          return env.constructor;
        }
        let errorMessage = env.error || "WebSocket not supported in this environment.";
        if (env.workaround) {
          errorMessage += `

Suggested solution: ${env.workaround}`;
        }
        throw new Error(errorMessage);
      }
      /**
       * Creates a WebSocket using the detected constructor.
       *
       * @example
       * ```ts
       * const socket = WebSocketFactory.createWebSocket('wss://realtime.supabase.co/socket')
       * ```
       */
      static createWebSocket(url, protocols) {
        const WS = this.getWebSocketConstructor();
        return new WS(url, protocols);
      }
      /**
       * Detects whether the runtime can establish WebSocket connections.
       *
       * @example
       * ```ts
       * if (!WebSocketFactory.isWebSocketSupported()) {
       *   console.warn('Falling back to long polling')
       * }
       * ```
       */
      static isWebSocketSupported() {
        try {
          const env = this.detectEnvironment();
          return env.type === "native" || env.type === "ws";
        } catch (_a) {
          return false;
        }
      }
    };
    exports.WebSocketFactory = WebSocketFactory;
    exports.default = WebSocketFactory;
  }
});

// node_modules/@supabase/realtime-js/dist/main/lib/version.js
var require_version = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/lib/version.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.version = void 0;
    exports.version = "2.87.1";
  }
});

// node_modules/@supabase/realtime-js/dist/main/lib/constants.js
var require_constants = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/lib/constants.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CONNECTION_STATE = exports.TRANSPORTS = exports.CHANNEL_EVENTS = exports.CHANNEL_STATES = exports.SOCKET_STATES = exports.MAX_PUSH_BUFFER_SIZE = exports.WS_CLOSE_NORMAL = exports.DEFAULT_TIMEOUT = exports.VERSION = exports.DEFAULT_VSN = exports.VSN_2_0_0 = exports.VSN_1_0_0 = exports.DEFAULT_VERSION = void 0;
    var version_1 = require_version();
    exports.DEFAULT_VERSION = `realtime-js/${version_1.version}`;
    exports.VSN_1_0_0 = "1.0.0";
    exports.VSN_2_0_0 = "2.0.0";
    exports.DEFAULT_VSN = exports.VSN_1_0_0;
    exports.VERSION = version_1.version;
    exports.DEFAULT_TIMEOUT = 1e4;
    exports.WS_CLOSE_NORMAL = 1e3;
    exports.MAX_PUSH_BUFFER_SIZE = 100;
    var SOCKET_STATES;
    (function(SOCKET_STATES2) {
      SOCKET_STATES2[SOCKET_STATES2["connecting"] = 0] = "connecting";
      SOCKET_STATES2[SOCKET_STATES2["open"] = 1] = "open";
      SOCKET_STATES2[SOCKET_STATES2["closing"] = 2] = "closing";
      SOCKET_STATES2[SOCKET_STATES2["closed"] = 3] = "closed";
    })(SOCKET_STATES || (exports.SOCKET_STATES = SOCKET_STATES = {}));
    var CHANNEL_STATES;
    (function(CHANNEL_STATES2) {
      CHANNEL_STATES2["closed"] = "closed";
      CHANNEL_STATES2["errored"] = "errored";
      CHANNEL_STATES2["joined"] = "joined";
      CHANNEL_STATES2["joining"] = "joining";
      CHANNEL_STATES2["leaving"] = "leaving";
    })(CHANNEL_STATES || (exports.CHANNEL_STATES = CHANNEL_STATES = {}));
    var CHANNEL_EVENTS;
    (function(CHANNEL_EVENTS2) {
      CHANNEL_EVENTS2["close"] = "phx_close";
      CHANNEL_EVENTS2["error"] = "phx_error";
      CHANNEL_EVENTS2["join"] = "phx_join";
      CHANNEL_EVENTS2["reply"] = "phx_reply";
      CHANNEL_EVENTS2["leave"] = "phx_leave";
      CHANNEL_EVENTS2["access_token"] = "access_token";
    })(CHANNEL_EVENTS || (exports.CHANNEL_EVENTS = CHANNEL_EVENTS = {}));
    var TRANSPORTS;
    (function(TRANSPORTS2) {
      TRANSPORTS2["websocket"] = "websocket";
    })(TRANSPORTS || (exports.TRANSPORTS = TRANSPORTS = {}));
    var CONNECTION_STATE;
    (function(CONNECTION_STATE2) {
      CONNECTION_STATE2["Connecting"] = "connecting";
      CONNECTION_STATE2["Open"] = "open";
      CONNECTION_STATE2["Closing"] = "closing";
      CONNECTION_STATE2["Closed"] = "closed";
    })(CONNECTION_STATE || (exports.CONNECTION_STATE = CONNECTION_STATE = {}));
  }
});

// node_modules/@supabase/realtime-js/dist/main/lib/serializer.js
var require_serializer = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/lib/serializer.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var Serializer = class {
      constructor(allowedMetadataKeys) {
        this.HEADER_LENGTH = 1;
        this.USER_BROADCAST_PUSH_META_LENGTH = 6;
        this.KINDS = { userBroadcastPush: 3, userBroadcast: 4 };
        this.BINARY_ENCODING = 0;
        this.JSON_ENCODING = 1;
        this.BROADCAST_EVENT = "broadcast";
        this.allowedMetadataKeys = [];
        this.allowedMetadataKeys = allowedMetadataKeys !== null && allowedMetadataKeys !== void 0 ? allowedMetadataKeys : [];
      }
      encode(msg, callback) {
        if (msg.event === this.BROADCAST_EVENT && !(msg.payload instanceof ArrayBuffer) && typeof msg.payload.event === "string") {
          return callback(this._binaryEncodeUserBroadcastPush(msg));
        }
        let payload = [msg.join_ref, msg.ref, msg.topic, msg.event, msg.payload];
        return callback(JSON.stringify(payload));
      }
      _binaryEncodeUserBroadcastPush(message) {
        var _a;
        if (this._isArrayBuffer((_a = message.payload) === null || _a === void 0 ? void 0 : _a.payload)) {
          return this._encodeBinaryUserBroadcastPush(message);
        } else {
          return this._encodeJsonUserBroadcastPush(message);
        }
      }
      _encodeBinaryUserBroadcastPush(message) {
        var _a, _b;
        const userPayload = (_b = (_a = message.payload) === null || _a === void 0 ? void 0 : _a.payload) !== null && _b !== void 0 ? _b : new ArrayBuffer(0);
        return this._encodeUserBroadcastPush(message, this.BINARY_ENCODING, userPayload);
      }
      _encodeJsonUserBroadcastPush(message) {
        var _a, _b;
        const userPayload = (_b = (_a = message.payload) === null || _a === void 0 ? void 0 : _a.payload) !== null && _b !== void 0 ? _b : {};
        const encoder = new TextEncoder();
        const encodedUserPayload = encoder.encode(JSON.stringify(userPayload)).buffer;
        return this._encodeUserBroadcastPush(message, this.JSON_ENCODING, encodedUserPayload);
      }
      _encodeUserBroadcastPush(message, encodingType, encodedPayload) {
        var _a, _b;
        const topic = message.topic;
        const ref = (_a = message.ref) !== null && _a !== void 0 ? _a : "";
        const joinRef = (_b = message.join_ref) !== null && _b !== void 0 ? _b : "";
        const userEvent = message.payload.event;
        const rest = this.allowedMetadataKeys ? this._pick(message.payload, this.allowedMetadataKeys) : {};
        const metadata = Object.keys(rest).length === 0 ? "" : JSON.stringify(rest);
        if (joinRef.length > 255) {
          throw new Error(`joinRef length ${joinRef.length} exceeds maximum of 255`);
        }
        if (ref.length > 255) {
          throw new Error(`ref length ${ref.length} exceeds maximum of 255`);
        }
        if (topic.length > 255) {
          throw new Error(`topic length ${topic.length} exceeds maximum of 255`);
        }
        if (userEvent.length > 255) {
          throw new Error(`userEvent length ${userEvent.length} exceeds maximum of 255`);
        }
        if (metadata.length > 255) {
          throw new Error(`metadata length ${metadata.length} exceeds maximum of 255`);
        }
        const metaLength = this.USER_BROADCAST_PUSH_META_LENGTH + joinRef.length + ref.length + topic.length + userEvent.length + metadata.length;
        const header = new ArrayBuffer(this.HEADER_LENGTH + metaLength);
        let view = new DataView(header);
        let offset = 0;
        view.setUint8(offset++, this.KINDS.userBroadcastPush);
        view.setUint8(offset++, joinRef.length);
        view.setUint8(offset++, ref.length);
        view.setUint8(offset++, topic.length);
        view.setUint8(offset++, userEvent.length);
        view.setUint8(offset++, metadata.length);
        view.setUint8(offset++, encodingType);
        Array.from(joinRef, (char) => view.setUint8(offset++, char.charCodeAt(0)));
        Array.from(ref, (char) => view.setUint8(offset++, char.charCodeAt(0)));
        Array.from(topic, (char) => view.setUint8(offset++, char.charCodeAt(0)));
        Array.from(userEvent, (char) => view.setUint8(offset++, char.charCodeAt(0)));
        Array.from(metadata, (char) => view.setUint8(offset++, char.charCodeAt(0)));
        var combined = new Uint8Array(header.byteLength + encodedPayload.byteLength);
        combined.set(new Uint8Array(header), 0);
        combined.set(new Uint8Array(encodedPayload), header.byteLength);
        return combined.buffer;
      }
      decode(rawPayload, callback) {
        if (this._isArrayBuffer(rawPayload)) {
          let result = this._binaryDecode(rawPayload);
          return callback(result);
        }
        if (typeof rawPayload === "string") {
          const jsonPayload = JSON.parse(rawPayload);
          const [join_ref, ref, topic, event, payload] = jsonPayload;
          return callback({ join_ref, ref, topic, event, payload });
        }
        return callback({});
      }
      _binaryDecode(buffer) {
        const view = new DataView(buffer);
        const kind = view.getUint8(0);
        const decoder = new TextDecoder();
        switch (kind) {
          case this.KINDS.userBroadcast:
            return this._decodeUserBroadcast(buffer, view, decoder);
        }
      }
      _decodeUserBroadcast(buffer, view, decoder) {
        const topicSize = view.getUint8(1);
        const userEventSize = view.getUint8(2);
        const metadataSize = view.getUint8(3);
        const payloadEncoding = view.getUint8(4);
        let offset = this.HEADER_LENGTH + 4;
        const topic = decoder.decode(buffer.slice(offset, offset + topicSize));
        offset = offset + topicSize;
        const userEvent = decoder.decode(buffer.slice(offset, offset + userEventSize));
        offset = offset + userEventSize;
        const metadata = decoder.decode(buffer.slice(offset, offset + metadataSize));
        offset = offset + metadataSize;
        const payload = buffer.slice(offset, buffer.byteLength);
        const parsedPayload = payloadEncoding === this.JSON_ENCODING ? JSON.parse(decoder.decode(payload)) : payload;
        const data = {
          type: this.BROADCAST_EVENT,
          event: userEvent,
          payload: parsedPayload
        };
        if (metadataSize > 0) {
          data["meta"] = JSON.parse(metadata);
        }
        return { join_ref: null, ref: null, topic, event: this.BROADCAST_EVENT, payload: data };
      }
      _isArrayBuffer(buffer) {
        var _a;
        return buffer instanceof ArrayBuffer || ((_a = buffer === null || buffer === void 0 ? void 0 : buffer.constructor) === null || _a === void 0 ? void 0 : _a.name) === "ArrayBuffer";
      }
      _pick(obj, keys) {
        if (!obj || typeof obj !== "object") {
          return {};
        }
        return Object.fromEntries(Object.entries(obj).filter(([key]) => keys.includes(key)));
      }
    };
    exports.default = Serializer;
  }
});

// node_modules/@supabase/realtime-js/dist/main/lib/timer.js
var require_timer = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/lib/timer.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var Timer = class {
      constructor(callback, timerCalc) {
        this.callback = callback;
        this.timerCalc = timerCalc;
        this.timer = void 0;
        this.tries = 0;
        this.callback = callback;
        this.timerCalc = timerCalc;
      }
      reset() {
        this.tries = 0;
        clearTimeout(this.timer);
        this.timer = void 0;
      }
      // Cancels any previous scheduleTimeout and schedules callback
      scheduleTimeout() {
        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
          this.tries = this.tries + 1;
          this.callback();
        }, this.timerCalc(this.tries + 1));
      }
    };
    exports.default = Timer;
  }
});

// node_modules/@supabase/realtime-js/dist/main/lib/transformers.js
var require_transformers = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/lib/transformers.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.httpEndpointURL = exports.toTimestampString = exports.toArray = exports.toJson = exports.toNumber = exports.toBoolean = exports.convertCell = exports.convertColumn = exports.convertChangeData = exports.PostgresTypes = void 0;
    var PostgresTypes;
    (function(PostgresTypes2) {
      PostgresTypes2["abstime"] = "abstime";
      PostgresTypes2["bool"] = "bool";
      PostgresTypes2["date"] = "date";
      PostgresTypes2["daterange"] = "daterange";
      PostgresTypes2["float4"] = "float4";
      PostgresTypes2["float8"] = "float8";
      PostgresTypes2["int2"] = "int2";
      PostgresTypes2["int4"] = "int4";
      PostgresTypes2["int4range"] = "int4range";
      PostgresTypes2["int8"] = "int8";
      PostgresTypes2["int8range"] = "int8range";
      PostgresTypes2["json"] = "json";
      PostgresTypes2["jsonb"] = "jsonb";
      PostgresTypes2["money"] = "money";
      PostgresTypes2["numeric"] = "numeric";
      PostgresTypes2["oid"] = "oid";
      PostgresTypes2["reltime"] = "reltime";
      PostgresTypes2["text"] = "text";
      PostgresTypes2["time"] = "time";
      PostgresTypes2["timestamp"] = "timestamp";
      PostgresTypes2["timestamptz"] = "timestamptz";
      PostgresTypes2["timetz"] = "timetz";
      PostgresTypes2["tsrange"] = "tsrange";
      PostgresTypes2["tstzrange"] = "tstzrange";
    })(PostgresTypes || (exports.PostgresTypes = PostgresTypes = {}));
    var convertChangeData = (columns, record, options = {}) => {
      var _a;
      const skipTypes = (_a = options.skipTypes) !== null && _a !== void 0 ? _a : [];
      if (!record) {
        return {};
      }
      return Object.keys(record).reduce((acc, rec_key) => {
        acc[rec_key] = (0, exports.convertColumn)(rec_key, columns, record, skipTypes);
        return acc;
      }, {});
    };
    exports.convertChangeData = convertChangeData;
    var convertColumn = (columnName, columns, record, skipTypes) => {
      const column = columns.find((x) => x.name === columnName);
      const colType = column === null || column === void 0 ? void 0 : column.type;
      const value = record[columnName];
      if (colType && !skipTypes.includes(colType)) {
        return (0, exports.convertCell)(colType, value);
      }
      return noop(value);
    };
    exports.convertColumn = convertColumn;
    var convertCell = (type, value) => {
      if (type.charAt(0) === "_") {
        const dataType = type.slice(1, type.length);
        return (0, exports.toArray)(value, dataType);
      }
      switch (type) {
        case PostgresTypes.bool:
          return (0, exports.toBoolean)(value);
        case PostgresTypes.float4:
        case PostgresTypes.float8:
        case PostgresTypes.int2:
        case PostgresTypes.int4:
        case PostgresTypes.int8:
        case PostgresTypes.numeric:
        case PostgresTypes.oid:
          return (0, exports.toNumber)(value);
        case PostgresTypes.json:
        case PostgresTypes.jsonb:
          return (0, exports.toJson)(value);
        case PostgresTypes.timestamp:
          return (0, exports.toTimestampString)(value);
        // Format to be consistent with PostgREST
        case PostgresTypes.abstime:
        // To allow users to cast it based on Timezone
        case PostgresTypes.date:
        // To allow users to cast it based on Timezone
        case PostgresTypes.daterange:
        case PostgresTypes.int4range:
        case PostgresTypes.int8range:
        case PostgresTypes.money:
        case PostgresTypes.reltime:
        // To allow users to cast it based on Timezone
        case PostgresTypes.text:
        case PostgresTypes.time:
        // To allow users to cast it based on Timezone
        case PostgresTypes.timestamptz:
        // To allow users to cast it based on Timezone
        case PostgresTypes.timetz:
        // To allow users to cast it based on Timezone
        case PostgresTypes.tsrange:
        case PostgresTypes.tstzrange:
          return noop(value);
        default:
          return noop(value);
      }
    };
    exports.convertCell = convertCell;
    var noop = (value) => {
      return value;
    };
    var toBoolean = (value) => {
      switch (value) {
        case "t":
          return true;
        case "f":
          return false;
        default:
          return value;
      }
    };
    exports.toBoolean = toBoolean;
    var toNumber = (value) => {
      if (typeof value === "string") {
        const parsedValue = parseFloat(value);
        if (!Number.isNaN(parsedValue)) {
          return parsedValue;
        }
      }
      return value;
    };
    exports.toNumber = toNumber;
    var toJson = (value) => {
      if (typeof value === "string") {
        try {
          return JSON.parse(value);
        } catch (error) {
          console.log(`JSON parse error: ${error}`);
          return value;
        }
      }
      return value;
    };
    exports.toJson = toJson;
    var toArray = (value, type) => {
      if (typeof value !== "string") {
        return value;
      }
      const lastIdx = value.length - 1;
      const closeBrace = value[lastIdx];
      const openBrace = value[0];
      if (openBrace === "{" && closeBrace === "}") {
        let arr;
        const valTrim = value.slice(1, lastIdx);
        try {
          arr = JSON.parse("[" + valTrim + "]");
        } catch (_) {
          arr = valTrim ? valTrim.split(",") : [];
        }
        return arr.map((val) => (0, exports.convertCell)(type, val));
      }
      return value;
    };
    exports.toArray = toArray;
    var toTimestampString = (value) => {
      if (typeof value === "string") {
        return value.replace(" ", "T");
      }
      return value;
    };
    exports.toTimestampString = toTimestampString;
    var httpEndpointURL = (socketUrl) => {
      const wsUrl = new URL(socketUrl);
      wsUrl.protocol = wsUrl.protocol.replace(/^ws/i, "http");
      wsUrl.pathname = wsUrl.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, "");
      if (wsUrl.pathname === "" || wsUrl.pathname === "/") {
        wsUrl.pathname = "/api/broadcast";
      } else {
        wsUrl.pathname = wsUrl.pathname + "/api/broadcast";
      }
      return wsUrl.href;
    };
    exports.httpEndpointURL = httpEndpointURL;
  }
});

// node_modules/@supabase/realtime-js/dist/main/lib/push.js
var require_push = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/lib/push.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var constants_1 = require_constants();
    var Push = class {
      /**
       * Initializes the Push
       *
       * @param channel The Channel
       * @param event The event, for example `"phx_join"`
       * @param payload The payload, for example `{user_id: 123}`
       * @param timeout The push timeout in milliseconds
       */
      constructor(channel, event, payload = {}, timeout = constants_1.DEFAULT_TIMEOUT) {
        this.channel = channel;
        this.event = event;
        this.payload = payload;
        this.timeout = timeout;
        this.sent = false;
        this.timeoutTimer = void 0;
        this.ref = "";
        this.receivedResp = null;
        this.recHooks = [];
        this.refEvent = null;
      }
      resend(timeout) {
        this.timeout = timeout;
        this._cancelRefEvent();
        this.ref = "";
        this.refEvent = null;
        this.receivedResp = null;
        this.sent = false;
        this.send();
      }
      send() {
        if (this._hasReceived("timeout")) {
          return;
        }
        this.startTimeout();
        this.sent = true;
        this.channel.socket.push({
          topic: this.channel.topic,
          event: this.event,
          payload: this.payload,
          ref: this.ref,
          join_ref: this.channel._joinRef()
        });
      }
      updatePayload(payload) {
        this.payload = Object.assign(Object.assign({}, this.payload), payload);
      }
      receive(status, callback) {
        var _a;
        if (this._hasReceived(status)) {
          callback((_a = this.receivedResp) === null || _a === void 0 ? void 0 : _a.response);
        }
        this.recHooks.push({ status, callback });
        return this;
      }
      startTimeout() {
        if (this.timeoutTimer) {
          return;
        }
        this.ref = this.channel.socket._makeRef();
        this.refEvent = this.channel._replyEventName(this.ref);
        const callback = (payload) => {
          this._cancelRefEvent();
          this._cancelTimeout();
          this.receivedResp = payload;
          this._matchReceive(payload);
        };
        this.channel._on(this.refEvent, {}, callback);
        this.timeoutTimer = setTimeout(() => {
          this.trigger("timeout", {});
        }, this.timeout);
      }
      trigger(status, response) {
        if (this.refEvent)
          this.channel._trigger(this.refEvent, { status, response });
      }
      destroy() {
        this._cancelRefEvent();
        this._cancelTimeout();
      }
      _cancelRefEvent() {
        if (!this.refEvent) {
          return;
        }
        this.channel._off(this.refEvent, {});
      }
      _cancelTimeout() {
        clearTimeout(this.timeoutTimer);
        this.timeoutTimer = void 0;
      }
      _matchReceive({ status, response }) {
        this.recHooks.filter((h) => h.status === status).forEach((h) => h.callback(response));
      }
      _hasReceived(status) {
        return this.receivedResp && this.receivedResp.status === status;
      }
    };
    exports.default = Push;
  }
});

// node_modules/@supabase/realtime-js/dist/main/RealtimePresence.js
var require_RealtimePresence = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/RealtimePresence.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.REALTIME_PRESENCE_LISTEN_EVENTS = void 0;
    var REALTIME_PRESENCE_LISTEN_EVENTS2;
    (function(REALTIME_PRESENCE_LISTEN_EVENTS3) {
      REALTIME_PRESENCE_LISTEN_EVENTS3["SYNC"] = "sync";
      REALTIME_PRESENCE_LISTEN_EVENTS3["JOIN"] = "join";
      REALTIME_PRESENCE_LISTEN_EVENTS3["LEAVE"] = "leave";
    })(REALTIME_PRESENCE_LISTEN_EVENTS2 || (exports.REALTIME_PRESENCE_LISTEN_EVENTS = REALTIME_PRESENCE_LISTEN_EVENTS2 = {}));
    var RealtimePresence2 = class _RealtimePresence {
      /**
       * Creates a Presence helper that keeps the local presence state in sync with the server.
       *
       * @param channel - The realtime channel to bind to.
       * @param opts - Optional custom event names, e.g. `{ events: { state: 'state', diff: 'diff' } }`.
       *
       * @example
       * ```ts
       * const presence = new RealtimePresence(channel)
       *
       * channel.on('presence', ({ event, key }) => {
       *   console.log(`Presence ${event} on ${key}`)
       * })
       * ```
       */
      constructor(channel, opts) {
        this.channel = channel;
        this.state = {};
        this.pendingDiffs = [];
        this.joinRef = null;
        this.enabled = false;
        this.caller = {
          onJoin: () => {
          },
          onLeave: () => {
          },
          onSync: () => {
          }
        };
        const events = (opts === null || opts === void 0 ? void 0 : opts.events) || {
          state: "presence_state",
          diff: "presence_diff"
        };
        this.channel._on(events.state, {}, (newState) => {
          const { onJoin, onLeave, onSync } = this.caller;
          this.joinRef = this.channel._joinRef();
          this.state = _RealtimePresence.syncState(this.state, newState, onJoin, onLeave);
          this.pendingDiffs.forEach((diff) => {
            this.state = _RealtimePresence.syncDiff(this.state, diff, onJoin, onLeave);
          });
          this.pendingDiffs = [];
          onSync();
        });
        this.channel._on(events.diff, {}, (diff) => {
          const { onJoin, onLeave, onSync } = this.caller;
          if (this.inPendingSyncState()) {
            this.pendingDiffs.push(diff);
          } else {
            this.state = _RealtimePresence.syncDiff(this.state, diff, onJoin, onLeave);
            onSync();
          }
        });
        this.onJoin((key, currentPresences, newPresences) => {
          this.channel._trigger("presence", {
            event: "join",
            key,
            currentPresences,
            newPresences
          });
        });
        this.onLeave((key, currentPresences, leftPresences) => {
          this.channel._trigger("presence", {
            event: "leave",
            key,
            currentPresences,
            leftPresences
          });
        });
        this.onSync(() => {
          this.channel._trigger("presence", { event: "sync" });
        });
      }
      /**
       * Used to sync the list of presences on the server with the
       * client's state.
       *
       * An optional `onJoin` and `onLeave` callback can be provided to
       * react to changes in the client's local presences across
       * disconnects and reconnects with the server.
       *
       * @internal
       */
      static syncState(currentState, newState, onJoin, onLeave) {
        const state = this.cloneDeep(currentState);
        const transformedState = this.transformState(newState);
        const joins = {};
        const leaves = {};
        this.map(state, (key, presences) => {
          if (!transformedState[key]) {
            leaves[key] = presences;
          }
        });
        this.map(transformedState, (key, newPresences) => {
          const currentPresences = state[key];
          if (currentPresences) {
            const newPresenceRefs = newPresences.map((m2) => m2.presence_ref);
            const curPresenceRefs = currentPresences.map((m2) => m2.presence_ref);
            const joinedPresences = newPresences.filter((m2) => curPresenceRefs.indexOf(m2.presence_ref) < 0);
            const leftPresences = currentPresences.filter((m2) => newPresenceRefs.indexOf(m2.presence_ref) < 0);
            if (joinedPresences.length > 0) {
              joins[key] = joinedPresences;
            }
            if (leftPresences.length > 0) {
              leaves[key] = leftPresences;
            }
          } else {
            joins[key] = newPresences;
          }
        });
        return this.syncDiff(state, { joins, leaves }, onJoin, onLeave);
      }
      /**
       * Used to sync a diff of presence join and leave events from the
       * server, as they happen.
       *
       * Like `syncState`, `syncDiff` accepts optional `onJoin` and
       * `onLeave` callbacks to react to a user joining or leaving from a
       * device.
       *
       * @internal
       */
      static syncDiff(state, diff, onJoin, onLeave) {
        const { joins, leaves } = {
          joins: this.transformState(diff.joins),
          leaves: this.transformState(diff.leaves)
        };
        if (!onJoin) {
          onJoin = () => {
          };
        }
        if (!onLeave) {
          onLeave = () => {
          };
        }
        this.map(joins, (key, newPresences) => {
          var _a;
          const currentPresences = (_a = state[key]) !== null && _a !== void 0 ? _a : [];
          state[key] = this.cloneDeep(newPresences);
          if (currentPresences.length > 0) {
            const joinedPresenceRefs = state[key].map((m2) => m2.presence_ref);
            const curPresences = currentPresences.filter((m2) => joinedPresenceRefs.indexOf(m2.presence_ref) < 0);
            state[key].unshift(...curPresences);
          }
          onJoin(key, currentPresences, newPresences);
        });
        this.map(leaves, (key, leftPresences) => {
          let currentPresences = state[key];
          if (!currentPresences)
            return;
          const presenceRefsToRemove = leftPresences.map((m2) => m2.presence_ref);
          currentPresences = currentPresences.filter((m2) => presenceRefsToRemove.indexOf(m2.presence_ref) < 0);
          state[key] = currentPresences;
          onLeave(key, currentPresences, leftPresences);
          if (currentPresences.length === 0)
            delete state[key];
        });
        return state;
      }
      /** @internal */
      static map(obj, func) {
        return Object.getOwnPropertyNames(obj).map((key) => func(key, obj[key]));
      }
      /**
       * Remove 'metas' key
       * Change 'phx_ref' to 'presence_ref'
       * Remove 'phx_ref' and 'phx_ref_prev'
       *
       * @example
       * // returns {
       *  abc123: [
       *    { presence_ref: '2', user_id: 1 },
       *    { presence_ref: '3', user_id: 2 }
       *  ]
       * }
       * RealtimePresence.transformState({
       *  abc123: {
       *    metas: [
       *      { phx_ref: '2', phx_ref_prev: '1' user_id: 1 },
       *      { phx_ref: '3', user_id: 2 }
       *    ]
       *  }
       * })
       *
       * @internal
       */
      static transformState(state) {
        state = this.cloneDeep(state);
        return Object.getOwnPropertyNames(state).reduce((newState, key) => {
          const presences = state[key];
          if ("metas" in presences) {
            newState[key] = presences.metas.map((presence) => {
              presence["presence_ref"] = presence["phx_ref"];
              delete presence["phx_ref"];
              delete presence["phx_ref_prev"];
              return presence;
            });
          } else {
            newState[key] = presences;
          }
          return newState;
        }, {});
      }
      /** @internal */
      static cloneDeep(obj) {
        return JSON.parse(JSON.stringify(obj));
      }
      /** @internal */
      onJoin(callback) {
        this.caller.onJoin = callback;
      }
      /** @internal */
      onLeave(callback) {
        this.caller.onLeave = callback;
      }
      /** @internal */
      onSync(callback) {
        this.caller.onSync = callback;
      }
      /** @internal */
      inPendingSyncState() {
        return !this.joinRef || this.joinRef !== this.channel._joinRef();
      }
    };
    exports.default = RealtimePresence2;
  }
});

// node_modules/@supabase/realtime-js/dist/main/RealtimeChannel.js
var require_RealtimeChannel = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/RealtimeChannel.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.REALTIME_CHANNEL_STATES = exports.REALTIME_SUBSCRIBE_STATES = exports.REALTIME_LISTEN_TYPES = exports.REALTIME_POSTGRES_CHANGES_LISTEN_EVENT = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var constants_1 = require_constants();
    var push_1 = tslib_1.__importDefault(require_push());
    var timer_1 = tslib_1.__importDefault(require_timer());
    var RealtimePresence_1 = tslib_1.__importDefault(require_RealtimePresence());
    var Transformers = tslib_1.__importStar(require_transformers());
    var transformers_1 = require_transformers();
    var REALTIME_POSTGRES_CHANGES_LISTEN_EVENT2;
    (function(REALTIME_POSTGRES_CHANGES_LISTEN_EVENT3) {
      REALTIME_POSTGRES_CHANGES_LISTEN_EVENT3["ALL"] = "*";
      REALTIME_POSTGRES_CHANGES_LISTEN_EVENT3["INSERT"] = "INSERT";
      REALTIME_POSTGRES_CHANGES_LISTEN_EVENT3["UPDATE"] = "UPDATE";
      REALTIME_POSTGRES_CHANGES_LISTEN_EVENT3["DELETE"] = "DELETE";
    })(REALTIME_POSTGRES_CHANGES_LISTEN_EVENT2 || (exports.REALTIME_POSTGRES_CHANGES_LISTEN_EVENT = REALTIME_POSTGRES_CHANGES_LISTEN_EVENT2 = {}));
    var REALTIME_LISTEN_TYPES2;
    (function(REALTIME_LISTEN_TYPES3) {
      REALTIME_LISTEN_TYPES3["BROADCAST"] = "broadcast";
      REALTIME_LISTEN_TYPES3["PRESENCE"] = "presence";
      REALTIME_LISTEN_TYPES3["POSTGRES_CHANGES"] = "postgres_changes";
      REALTIME_LISTEN_TYPES3["SYSTEM"] = "system";
    })(REALTIME_LISTEN_TYPES2 || (exports.REALTIME_LISTEN_TYPES = REALTIME_LISTEN_TYPES2 = {}));
    var REALTIME_SUBSCRIBE_STATES2;
    (function(REALTIME_SUBSCRIBE_STATES3) {
      REALTIME_SUBSCRIBE_STATES3["SUBSCRIBED"] = "SUBSCRIBED";
      REALTIME_SUBSCRIBE_STATES3["TIMED_OUT"] = "TIMED_OUT";
      REALTIME_SUBSCRIBE_STATES3["CLOSED"] = "CLOSED";
      REALTIME_SUBSCRIBE_STATES3["CHANNEL_ERROR"] = "CHANNEL_ERROR";
    })(REALTIME_SUBSCRIBE_STATES2 || (exports.REALTIME_SUBSCRIBE_STATES = REALTIME_SUBSCRIBE_STATES2 = {}));
    exports.REALTIME_CHANNEL_STATES = constants_1.CHANNEL_STATES;
    var RealtimeChannel2 = class _RealtimeChannel {
      /**
       * Creates a channel that can broadcast messages, sync presence, and listen to Postgres changes.
       *
       * The topic determines which realtime stream you are subscribing to. Config options let you
       * enable acknowledgement for broadcasts, presence tracking, or private channels.
       *
       * @example
       * ```ts
       * import RealtimeClient from '@supabase/realtime-js'
       *
       * const client = new RealtimeClient('https://xyzcompany.supabase.co/realtime/v1', {
       *   params: { apikey: 'public-anon-key' },
       * })
       * const channel = new RealtimeChannel('realtime:public:messages', { config: {} }, client)
       * ```
       */
      constructor(topic, params = { config: {} }, socket) {
        var _a, _b;
        this.topic = topic;
        this.params = params;
        this.socket = socket;
        this.bindings = {};
        this.state = constants_1.CHANNEL_STATES.closed;
        this.joinedOnce = false;
        this.pushBuffer = [];
        this.subTopic = topic.replace(/^realtime:/i, "");
        this.params.config = Object.assign({
          broadcast: { ack: false, self: false },
          presence: { key: "", enabled: false },
          private: false
        }, params.config);
        this.timeout = this.socket.timeout;
        this.joinPush = new push_1.default(this, constants_1.CHANNEL_EVENTS.join, this.params, this.timeout);
        this.rejoinTimer = new timer_1.default(() => this._rejoinUntilConnected(), this.socket.reconnectAfterMs);
        this.joinPush.receive("ok", () => {
          this.state = constants_1.CHANNEL_STATES.joined;
          this.rejoinTimer.reset();
          this.pushBuffer.forEach((pushEvent) => pushEvent.send());
          this.pushBuffer = [];
        });
        this._onClose(() => {
          this.rejoinTimer.reset();
          this.socket.log("channel", `close ${this.topic} ${this._joinRef()}`);
          this.state = constants_1.CHANNEL_STATES.closed;
          this.socket._remove(this);
        });
        this._onError((reason) => {
          if (this._isLeaving() || this._isClosed()) {
            return;
          }
          this.socket.log("channel", `error ${this.topic}`, reason);
          this.state = constants_1.CHANNEL_STATES.errored;
          this.rejoinTimer.scheduleTimeout();
        });
        this.joinPush.receive("timeout", () => {
          if (!this._isJoining()) {
            return;
          }
          this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout);
          this.state = constants_1.CHANNEL_STATES.errored;
          this.rejoinTimer.scheduleTimeout();
        });
        this.joinPush.receive("error", (reason) => {
          if (this._isLeaving() || this._isClosed()) {
            return;
          }
          this.socket.log("channel", `error ${this.topic}`, reason);
          this.state = constants_1.CHANNEL_STATES.errored;
          this.rejoinTimer.scheduleTimeout();
        });
        this._on(constants_1.CHANNEL_EVENTS.reply, {}, (payload, ref) => {
          this._trigger(this._replyEventName(ref), payload);
        });
        this.presence = new RealtimePresence_1.default(this);
        this.broadcastEndpointURL = (0, transformers_1.httpEndpointURL)(this.socket.endPoint);
        this.private = this.params.config.private || false;
        if (!this.private && ((_b = (_a = this.params.config) === null || _a === void 0 ? void 0 : _a.broadcast) === null || _b === void 0 ? void 0 : _b.replay)) {
          throw `tried to use replay on public channel '${this.topic}'. It must be a private channel.`;
        }
      }
      /** Subscribe registers your client with the server */
      subscribe(callback, timeout = this.timeout) {
        var _a, _b, _c;
        if (!this.socket.isConnected()) {
          this.socket.connect();
        }
        if (this.state == constants_1.CHANNEL_STATES.closed) {
          const { config: { broadcast, presence, private: isPrivate } } = this.params;
          const postgres_changes = (_b = (_a = this.bindings.postgres_changes) === null || _a === void 0 ? void 0 : _a.map((r) => r.filter)) !== null && _b !== void 0 ? _b : [];
          const presence_enabled = !!this.bindings[REALTIME_LISTEN_TYPES2.PRESENCE] && this.bindings[REALTIME_LISTEN_TYPES2.PRESENCE].length > 0 || ((_c = this.params.config.presence) === null || _c === void 0 ? void 0 : _c.enabled) === true;
          const accessTokenPayload = {};
          const config = {
            broadcast,
            presence: Object.assign(Object.assign({}, presence), { enabled: presence_enabled }),
            postgres_changes,
            private: isPrivate
          };
          if (this.socket.accessTokenValue) {
            accessTokenPayload.access_token = this.socket.accessTokenValue;
          }
          this._onError((e2) => callback === null || callback === void 0 ? void 0 : callback(REALTIME_SUBSCRIBE_STATES2.CHANNEL_ERROR, e2));
          this._onClose(() => callback === null || callback === void 0 ? void 0 : callback(REALTIME_SUBSCRIBE_STATES2.CLOSED));
          this.updateJoinPayload(Object.assign({ config }, accessTokenPayload));
          this.joinedOnce = true;
          this._rejoin(timeout);
          this.joinPush.receive("ok", async ({ postgres_changes: postgres_changes2 }) => {
            var _a2;
            if (!this.socket._isManualToken()) {
              this.socket.setAuth();
            }
            if (postgres_changes2 === void 0) {
              callback === null || callback === void 0 ? void 0 : callback(REALTIME_SUBSCRIBE_STATES2.SUBSCRIBED);
              return;
            } else {
              const clientPostgresBindings = this.bindings.postgres_changes;
              const bindingsLen = (_a2 = clientPostgresBindings === null || clientPostgresBindings === void 0 ? void 0 : clientPostgresBindings.length) !== null && _a2 !== void 0 ? _a2 : 0;
              const newPostgresBindings = [];
              for (let i2 = 0; i2 < bindingsLen; i2++) {
                const clientPostgresBinding = clientPostgresBindings[i2];
                const { filter: { event, schema, table, filter } } = clientPostgresBinding;
                const serverPostgresFilter = postgres_changes2 && postgres_changes2[i2];
                if (serverPostgresFilter && serverPostgresFilter.event === event && _RealtimeChannel.isFilterValueEqual(serverPostgresFilter.schema, schema) && _RealtimeChannel.isFilterValueEqual(serverPostgresFilter.table, table) && _RealtimeChannel.isFilterValueEqual(serverPostgresFilter.filter, filter)) {
                  newPostgresBindings.push(Object.assign(Object.assign({}, clientPostgresBinding), { id: serverPostgresFilter.id }));
                } else {
                  this.unsubscribe();
                  this.state = constants_1.CHANNEL_STATES.errored;
                  callback === null || callback === void 0 ? void 0 : callback(REALTIME_SUBSCRIBE_STATES2.CHANNEL_ERROR, new Error("mismatch between server and client bindings for postgres changes"));
                  return;
                }
              }
              this.bindings.postgres_changes = newPostgresBindings;
              callback && callback(REALTIME_SUBSCRIBE_STATES2.SUBSCRIBED);
              return;
            }
          }).receive("error", (error) => {
            this.state = constants_1.CHANNEL_STATES.errored;
            callback === null || callback === void 0 ? void 0 : callback(REALTIME_SUBSCRIBE_STATES2.CHANNEL_ERROR, new Error(JSON.stringify(Object.values(error).join(", ") || "error")));
            return;
          }).receive("timeout", () => {
            callback === null || callback === void 0 ? void 0 : callback(REALTIME_SUBSCRIBE_STATES2.TIMED_OUT);
            return;
          });
        }
        return this;
      }
      /**
       * Returns the current presence state for this channel.
       *
       * The shape is a map keyed by presence key (for example a user id) where each entry contains the
       * tracked metadata for that user.
       */
      presenceState() {
        return this.presence.state;
      }
      /**
       * Sends the supplied payload to the presence tracker so other subscribers can see that this
       * client is online. Use `untrack` to stop broadcasting presence for the same key.
       */
      async track(payload, opts = {}) {
        return await this.send({
          type: "presence",
          event: "track",
          payload
        }, opts.timeout || this.timeout);
      }
      /**
       * Removes the current presence state for this client.
       */
      async untrack(opts = {}) {
        return await this.send({
          type: "presence",
          event: "untrack"
        }, opts);
      }
      on(type, filter, callback) {
        if (this.state === constants_1.CHANNEL_STATES.joined && type === REALTIME_LISTEN_TYPES2.PRESENCE) {
          this.socket.log("channel", `resubscribe to ${this.topic} due to change in presence callbacks on joined channel`);
          this.unsubscribe().then(async () => await this.subscribe());
        }
        return this._on(type, filter, callback);
      }
      /**
       * Sends a broadcast message explicitly via REST API.
       *
       * This method always uses the REST API endpoint regardless of WebSocket connection state.
       * Useful when you want to guarantee REST delivery or when gradually migrating from implicit REST fallback.
       *
       * @param event The name of the broadcast event
       * @param payload Payload to be sent (required)
       * @param opts Options including timeout
       * @returns Promise resolving to object with success status, and error details if failed
       */
      async httpSend(event, payload, opts = {}) {
        var _a;
        const authorization = this.socket.accessTokenValue ? `Bearer ${this.socket.accessTokenValue}` : "";
        if (payload === void 0 || payload === null) {
          return Promise.reject("Payload is required for httpSend()");
        }
        const options = {
          method: "POST",
          headers: {
            Authorization: authorization,
            apikey: this.socket.apiKey ? this.socket.apiKey : "",
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            messages: [
              {
                topic: this.subTopic,
                event,
                payload,
                private: this.private
              }
            ]
          })
        };
        const response = await this._fetchWithTimeout(this.broadcastEndpointURL, options, (_a = opts.timeout) !== null && _a !== void 0 ? _a : this.timeout);
        if (response.status === 202) {
          return { success: true };
        }
        let errorMessage = response.statusText;
        try {
          const errorBody = await response.json();
          errorMessage = errorBody.error || errorBody.message || errorMessage;
        } catch (_b) {
        }
        return Promise.reject(new Error(errorMessage));
      }
      /**
       * Sends a message into the channel.
       *
       * @param args Arguments to send to channel
       * @param args.type The type of event to send
       * @param args.event The name of the event being sent
       * @param args.payload Payload to be sent
       * @param opts Options to be used during the send process
       */
      async send(args, opts = {}) {
        var _a, _b;
        if (!this._canPush() && args.type === "broadcast") {
          console.warn("Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.");
          const { event, payload: endpoint_payload } = args;
          const authorization = this.socket.accessTokenValue ? `Bearer ${this.socket.accessTokenValue}` : "";
          const options = {
            method: "POST",
            headers: {
              Authorization: authorization,
              apikey: this.socket.apiKey ? this.socket.apiKey : "",
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              messages: [
                {
                  topic: this.subTopic,
                  event,
                  payload: endpoint_payload,
                  private: this.private
                }
              ]
            })
          };
          try {
            const response = await this._fetchWithTimeout(this.broadcastEndpointURL, options, (_a = opts.timeout) !== null && _a !== void 0 ? _a : this.timeout);
            await ((_b = response.body) === null || _b === void 0 ? void 0 : _b.cancel());
            return response.ok ? "ok" : "error";
          } catch (error) {
            if (error.name === "AbortError") {
              return "timed out";
            } else {
              return "error";
            }
          }
        } else {
          return new Promise((resolve2) => {
            var _a2, _b2, _c;
            const push2 = this._push(args.type, args, opts.timeout || this.timeout);
            if (args.type === "broadcast" && !((_c = (_b2 = (_a2 = this.params) === null || _a2 === void 0 ? void 0 : _a2.config) === null || _b2 === void 0 ? void 0 : _b2.broadcast) === null || _c === void 0 ? void 0 : _c.ack)) {
              resolve2("ok");
            }
            push2.receive("ok", () => resolve2("ok"));
            push2.receive("error", () => resolve2("error"));
            push2.receive("timeout", () => resolve2("timed out"));
          });
        }
      }
      /**
       * Updates the payload that will be sent the next time the channel joins (reconnects).
       * Useful for rotating access tokens or updating config without re-creating the channel.
       */
      updateJoinPayload(payload) {
        this.joinPush.updatePayload(payload);
      }
      /**
       * Leaves the channel.
       *
       * Unsubscribes from server events, and instructs channel to terminate on server.
       * Triggers onClose() hooks.
       *
       * To receive leave acknowledgements, use the a `receive` hook to bind to the server ack, ie:
       * channel.unsubscribe().receive("ok", () => alert("left!") )
       */
      unsubscribe(timeout = this.timeout) {
        this.state = constants_1.CHANNEL_STATES.leaving;
        const onClose = () => {
          this.socket.log("channel", `leave ${this.topic}`);
          this._trigger(constants_1.CHANNEL_EVENTS.close, "leave", this._joinRef());
        };
        this.joinPush.destroy();
        let leavePush = null;
        return new Promise((resolve2) => {
          leavePush = new push_1.default(this, constants_1.CHANNEL_EVENTS.leave, {}, timeout);
          leavePush.receive("ok", () => {
            onClose();
            resolve2("ok");
          }).receive("timeout", () => {
            onClose();
            resolve2("timed out");
          }).receive("error", () => {
            resolve2("error");
          });
          leavePush.send();
          if (!this._canPush()) {
            leavePush.trigger("ok", {});
          }
        }).finally(() => {
          leavePush === null || leavePush === void 0 ? void 0 : leavePush.destroy();
        });
      }
      /**
       * Teardown the channel.
       *
       * Destroys and stops related timers.
       */
      teardown() {
        this.pushBuffer.forEach((push2) => push2.destroy());
        this.pushBuffer = [];
        this.rejoinTimer.reset();
        this.joinPush.destroy();
        this.state = constants_1.CHANNEL_STATES.closed;
        this.bindings = {};
      }
      /** @internal */
      async _fetchWithTimeout(url, options, timeout) {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), timeout);
        const response = await this.socket.fetch(url, Object.assign(Object.assign({}, options), { signal: controller.signal }));
        clearTimeout(id);
        return response;
      }
      /** @internal */
      _push(event, payload, timeout = this.timeout) {
        if (!this.joinedOnce) {
          throw `tried to push '${event}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;
        }
        let pushEvent = new push_1.default(this, event, payload, timeout);
        if (this._canPush()) {
          pushEvent.send();
        } else {
          this._addToPushBuffer(pushEvent);
        }
        return pushEvent;
      }
      /** @internal */
      _addToPushBuffer(pushEvent) {
        pushEvent.startTimeout();
        this.pushBuffer.push(pushEvent);
        if (this.pushBuffer.length > constants_1.MAX_PUSH_BUFFER_SIZE) {
          const removedPush = this.pushBuffer.shift();
          if (removedPush) {
            removedPush.destroy();
            this.socket.log("channel", `discarded push due to buffer overflow: ${removedPush.event}`, removedPush.payload);
          }
        }
      }
      /**
       * Overridable message hook
       *
       * Receives all events for specialized message handling before dispatching to the channel callbacks.
       * Must return the payload, modified or unmodified.
       *
       * @internal
       */
      _onMessage(_event, payload, _ref) {
        return payload;
      }
      /** @internal */
      _isMember(topic) {
        return this.topic === topic;
      }
      /** @internal */
      _joinRef() {
        return this.joinPush.ref;
      }
      /** @internal */
      _trigger(type, payload, ref) {
        var _a, _b;
        const typeLower = type.toLocaleLowerCase();
        const { close, error, leave, join } = constants_1.CHANNEL_EVENTS;
        const events = [close, error, leave, join];
        if (ref && events.indexOf(typeLower) >= 0 && ref !== this._joinRef()) {
          return;
        }
        let handledPayload = this._onMessage(typeLower, payload, ref);
        if (payload && !handledPayload) {
          throw "channel onMessage callbacks must return the payload, modified or unmodified";
        }
        if (["insert", "update", "delete"].includes(typeLower)) {
          (_a = this.bindings.postgres_changes) === null || _a === void 0 ? void 0 : _a.filter((bind) => {
            var _a2, _b2, _c;
            return ((_a2 = bind.filter) === null || _a2 === void 0 ? void 0 : _a2.event) === "*" || ((_c = (_b2 = bind.filter) === null || _b2 === void 0 ? void 0 : _b2.event) === null || _c === void 0 ? void 0 : _c.toLocaleLowerCase()) === typeLower;
          }).map((bind) => bind.callback(handledPayload, ref));
        } else {
          (_b = this.bindings[typeLower]) === null || _b === void 0 ? void 0 : _b.filter((bind) => {
            var _a2, _b2, _c, _d, _e, _f;
            if (["broadcast", "presence", "postgres_changes"].includes(typeLower)) {
              if ("id" in bind) {
                const bindId = bind.id;
                const bindEvent = (_a2 = bind.filter) === null || _a2 === void 0 ? void 0 : _a2.event;
                return bindId && ((_b2 = payload.ids) === null || _b2 === void 0 ? void 0 : _b2.includes(bindId)) && (bindEvent === "*" || (bindEvent === null || bindEvent === void 0 ? void 0 : bindEvent.toLocaleLowerCase()) === ((_c = payload.data) === null || _c === void 0 ? void 0 : _c.type.toLocaleLowerCase()));
              } else {
                const bindEvent = (_e = (_d = bind === null || bind === void 0 ? void 0 : bind.filter) === null || _d === void 0 ? void 0 : _d.event) === null || _e === void 0 ? void 0 : _e.toLocaleLowerCase();
                return bindEvent === "*" || bindEvent === ((_f = payload === null || payload === void 0 ? void 0 : payload.event) === null || _f === void 0 ? void 0 : _f.toLocaleLowerCase());
              }
            } else {
              return bind.type.toLocaleLowerCase() === typeLower;
            }
          }).map((bind) => {
            if (typeof handledPayload === "object" && "ids" in handledPayload) {
              const postgresChanges = handledPayload.data;
              const { schema, table, commit_timestamp, type: type2, errors } = postgresChanges;
              const enrichedPayload = {
                schema,
                table,
                commit_timestamp,
                eventType: type2,
                new: {},
                old: {},
                errors
              };
              handledPayload = Object.assign(Object.assign({}, enrichedPayload), this._getPayloadRecords(postgresChanges));
            }
            bind.callback(handledPayload, ref);
          });
        }
      }
      /** @internal */
      _isClosed() {
        return this.state === constants_1.CHANNEL_STATES.closed;
      }
      /** @internal */
      _isJoined() {
        return this.state === constants_1.CHANNEL_STATES.joined;
      }
      /** @internal */
      _isJoining() {
        return this.state === constants_1.CHANNEL_STATES.joining;
      }
      /** @internal */
      _isLeaving() {
        return this.state === constants_1.CHANNEL_STATES.leaving;
      }
      /** @internal */
      _replyEventName(ref) {
        return `chan_reply_${ref}`;
      }
      /** @internal */
      _on(type, filter, callback) {
        const typeLower = type.toLocaleLowerCase();
        const binding = {
          type: typeLower,
          filter,
          callback
        };
        if (this.bindings[typeLower]) {
          this.bindings[typeLower].push(binding);
        } else {
          this.bindings[typeLower] = [binding];
        }
        return this;
      }
      /** @internal */
      _off(type, filter) {
        const typeLower = type.toLocaleLowerCase();
        if (this.bindings[typeLower]) {
          this.bindings[typeLower] = this.bindings[typeLower].filter((bind) => {
            var _a;
            return !(((_a = bind.type) === null || _a === void 0 ? void 0 : _a.toLocaleLowerCase()) === typeLower && _RealtimeChannel.isEqual(bind.filter, filter));
          });
        }
        return this;
      }
      /** @internal */
      static isEqual(obj1, obj2) {
        if (Object.keys(obj1).length !== Object.keys(obj2).length) {
          return false;
        }
        for (const k in obj1) {
          if (obj1[k] !== obj2[k]) {
            return false;
          }
        }
        return true;
      }
      /**
       * Compares two optional filter values for equality.
       * Treats undefined, null, and empty string as equivalent empty values.
       * @internal
       */
      static isFilterValueEqual(serverValue, clientValue) {
        const normalizedServer = serverValue !== null && serverValue !== void 0 ? serverValue : void 0;
        const normalizedClient = clientValue !== null && clientValue !== void 0 ? clientValue : void 0;
        return normalizedServer === normalizedClient;
      }
      /** @internal */
      _rejoinUntilConnected() {
        this.rejoinTimer.scheduleTimeout();
        if (this.socket.isConnected()) {
          this._rejoin();
        }
      }
      /**
       * Registers a callback that will be executed when the channel closes.
       *
       * @internal
       */
      _onClose(callback) {
        this._on(constants_1.CHANNEL_EVENTS.close, {}, callback);
      }
      /**
       * Registers a callback that will be executed when the channel encounteres an error.
       *
       * @internal
       */
      _onError(callback) {
        this._on(constants_1.CHANNEL_EVENTS.error, {}, (reason) => callback(reason));
      }
      /**
       * Returns `true` if the socket is connected and the channel has been joined.
       *
       * @internal
       */
      _canPush() {
        return this.socket.isConnected() && this._isJoined();
      }
      /** @internal */
      _rejoin(timeout = this.timeout) {
        if (this._isLeaving()) {
          return;
        }
        this.socket._leaveOpenTopic(this.topic);
        this.state = constants_1.CHANNEL_STATES.joining;
        this.joinPush.resend(timeout);
      }
      /** @internal */
      _getPayloadRecords(payload) {
        const records = {
          new: {},
          old: {}
        };
        if (payload.type === "INSERT" || payload.type === "UPDATE") {
          records.new = Transformers.convertChangeData(payload.columns, payload.record);
        }
        if (payload.type === "UPDATE" || payload.type === "DELETE") {
          records.old = Transformers.convertChangeData(payload.columns, payload.old_record);
        }
        return records;
      }
    };
    exports.default = RealtimeChannel2;
  }
});

// node_modules/@supabase/realtime-js/dist/main/RealtimeClient.js
var require_RealtimeClient = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/RealtimeClient.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var websocket_factory_1 = tslib_1.__importDefault(require_websocket_factory());
    var constants_1 = require_constants();
    var serializer_1 = tslib_1.__importDefault(require_serializer());
    var timer_1 = tslib_1.__importDefault(require_timer());
    var transformers_1 = require_transformers();
    var RealtimeChannel_1 = tslib_1.__importDefault(require_RealtimeChannel());
    var noop = () => {
    };
    var CONNECTION_TIMEOUTS = {
      HEARTBEAT_INTERVAL: 25e3,
      RECONNECT_DELAY: 10,
      HEARTBEAT_TIMEOUT_FALLBACK: 100
    };
    var RECONNECT_INTERVALS = [1e3, 2e3, 5e3, 1e4];
    var DEFAULT_RECONNECT_FALLBACK = 1e4;
    var WORKER_SCRIPT = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
    var RealtimeClient2 = class {
      /**
       * Initializes the Socket.
       *
       * @param endPoint The string WebSocket endpoint, ie, "ws://example.com/socket", "wss://example.com", "/socket" (inherited host & protocol)
       * @param httpEndpoint The string HTTP endpoint, ie, "https://example.com", "/" (inherited host & protocol)
       * @param options.transport The Websocket Transport, for example WebSocket. This can be a custom implementation
       * @param options.timeout The default timeout in milliseconds to trigger push timeouts.
       * @param options.params The optional params to pass when connecting.
       * @param options.headers Deprecated: headers cannot be set on websocket connections and this option will be removed in the future.
       * @param options.heartbeatIntervalMs The millisec interval to send a heartbeat message.
       * @param options.heartbeatCallback The optional function to handle heartbeat status.
       * @param options.logger The optional function for specialized logging, ie: logger: (kind, msg, data) => { console.log(`${kind}: ${msg}`, data) }
       * @param options.logLevel Sets the log level for Realtime
       * @param options.encode The function to encode outgoing messages. Defaults to JSON: (payload, callback) => callback(JSON.stringify(payload))
       * @param options.decode The function to decode incoming messages. Defaults to Serializer's decode.
       * @param options.reconnectAfterMs he optional function that returns the millsec reconnect interval. Defaults to stepped backoff off.
       * @param options.worker Use Web Worker to set a side flow. Defaults to false.
       * @param options.workerUrl The URL of the worker script. Defaults to https://realtime.supabase.com/worker.js that includes a heartbeat event call to keep the connection alive.
       * @example
       * ```ts
       * import RealtimeClient from '@supabase/realtime-js'
       *
       * const client = new RealtimeClient('https://xyzcompany.supabase.co/realtime/v1', {
       *   params: { apikey: 'public-anon-key' },
       * })
       * client.connect()
       * ```
       */
      constructor(endPoint, options) {
        var _a;
        this.accessTokenValue = null;
        this.apiKey = null;
        this._manuallySetToken = false;
        this.channels = new Array();
        this.endPoint = "";
        this.httpEndpoint = "";
        this.headers = {};
        this.params = {};
        this.timeout = constants_1.DEFAULT_TIMEOUT;
        this.transport = null;
        this.heartbeatIntervalMs = CONNECTION_TIMEOUTS.HEARTBEAT_INTERVAL;
        this.heartbeatTimer = void 0;
        this.pendingHeartbeatRef = null;
        this.heartbeatCallback = noop;
        this.ref = 0;
        this.reconnectTimer = null;
        this.vsn = constants_1.DEFAULT_VSN;
        this.logger = noop;
        this.conn = null;
        this.sendBuffer = [];
        this.serializer = new serializer_1.default();
        this.stateChangeCallbacks = {
          open: [],
          close: [],
          error: [],
          message: []
        };
        this.accessToken = null;
        this._connectionState = "disconnected";
        this._wasManualDisconnect = false;
        this._authPromise = null;
        this._resolveFetch = (customFetch) => {
          if (customFetch) {
            return (...args) => customFetch(...args);
          }
          return (...args) => fetch(...args);
        };
        if (!((_a = options === null || options === void 0 ? void 0 : options.params) === null || _a === void 0 ? void 0 : _a.apikey)) {
          throw new Error("API key is required to connect to Realtime");
        }
        this.apiKey = options.params.apikey;
        this.endPoint = `${endPoint}/${constants_1.TRANSPORTS.websocket}`;
        this.httpEndpoint = (0, transformers_1.httpEndpointURL)(endPoint);
        this._initializeOptions(options);
        this._setupReconnectionTimer();
        this.fetch = this._resolveFetch(options === null || options === void 0 ? void 0 : options.fetch);
      }
      /**
       * Connects the socket, unless already connected.
       */
      connect() {
        if (this.isConnecting() || this.isDisconnecting() || this.conn !== null && this.isConnected()) {
          return;
        }
        this._setConnectionState("connecting");
        if (this.accessToken && !this._authPromise) {
          this._setAuthSafely("connect");
        }
        if (this.transport) {
          this.conn = new this.transport(this.endpointURL());
        } else {
          try {
            this.conn = websocket_factory_1.default.createWebSocket(this.endpointURL());
          } catch (error) {
            this._setConnectionState("disconnected");
            const errorMessage = error.message;
            if (errorMessage.includes("Node.js")) {
              throw new Error(`${errorMessage}

To use Realtime in Node.js, you need to provide a WebSocket implementation:

Option 1: Use Node.js 22+ which has native WebSocket support
Option 2: Install and provide the "ws" package:

  npm install ws

  import ws from "ws"
  const client = new RealtimeClient(url, {
    ...options,
    transport: ws
  })`);
            }
            throw new Error(`WebSocket not available: ${errorMessage}`);
          }
        }
        this._setupConnectionHandlers();
      }
      /**
       * Returns the URL of the websocket.
       * @returns string The URL of the websocket.
       */
      endpointURL() {
        return this._appendParams(this.endPoint, Object.assign({}, this.params, { vsn: this.vsn }));
      }
      /**
       * Disconnects the socket.
       *
       * @param code A numeric status code to send on disconnect.
       * @param reason A custom reason for the disconnect.
       */
      disconnect(code, reason) {
        if (this.isDisconnecting()) {
          return;
        }
        this._setConnectionState("disconnecting", true);
        if (this.conn) {
          const fallbackTimer = setTimeout(() => {
            this._setConnectionState("disconnected");
          }, 100);
          this.conn.onclose = () => {
            clearTimeout(fallbackTimer);
            this._setConnectionState("disconnected");
          };
          if (typeof this.conn.close === "function") {
            if (code) {
              this.conn.close(code, reason !== null && reason !== void 0 ? reason : "");
            } else {
              this.conn.close();
            }
          }
          this._teardownConnection();
        } else {
          this._setConnectionState("disconnected");
        }
      }
      /**
       * Returns all created channels
       */
      getChannels() {
        return this.channels;
      }
      /**
       * Unsubscribes and removes a single channel
       * @param channel A RealtimeChannel instance
       */
      async removeChannel(channel) {
        const status = await channel.unsubscribe();
        if (this.channels.length === 0) {
          this.disconnect();
        }
        return status;
      }
      /**
       * Unsubscribes and removes all channels
       */
      async removeAllChannels() {
        const values_1 = await Promise.all(this.channels.map((channel) => channel.unsubscribe()));
        this.channels = [];
        this.disconnect();
        return values_1;
      }
      /**
       * Logs the message.
       *
       * For customized logging, `this.logger` can be overridden.
       */
      log(kind, msg, data) {
        this.logger(kind, msg, data);
      }
      /**
       * Returns the current state of the socket.
       */
      connectionState() {
        switch (this.conn && this.conn.readyState) {
          case constants_1.SOCKET_STATES.connecting:
            return constants_1.CONNECTION_STATE.Connecting;
          case constants_1.SOCKET_STATES.open:
            return constants_1.CONNECTION_STATE.Open;
          case constants_1.SOCKET_STATES.closing:
            return constants_1.CONNECTION_STATE.Closing;
          default:
            return constants_1.CONNECTION_STATE.Closed;
        }
      }
      /**
       * Returns `true` is the connection is open.
       */
      isConnected() {
        return this.connectionState() === constants_1.CONNECTION_STATE.Open;
      }
      /**
       * Returns `true` if the connection is currently connecting.
       */
      isConnecting() {
        return this._connectionState === "connecting";
      }
      /**
       * Returns `true` if the connection is currently disconnecting.
       */
      isDisconnecting() {
        return this._connectionState === "disconnecting";
      }
      /**
       * Creates (or reuses) a {@link RealtimeChannel} for the provided topic.
       *
       * Topics are automatically prefixed with `realtime:` to match the Realtime service.
       * If a channel with the same topic already exists it will be returned instead of creating
       * a duplicate connection.
       */
      channel(topic, params = { config: {} }) {
        const realtimeTopic = `realtime:${topic}`;
        const exists = this.getChannels().find((c2) => c2.topic === realtimeTopic);
        if (!exists) {
          const chan = new RealtimeChannel_1.default(`realtime:${topic}`, params, this);
          this.channels.push(chan);
          return chan;
        } else {
          return exists;
        }
      }
      /**
       * Push out a message if the socket is connected.
       *
       * If the socket is not connected, the message gets enqueued within a local buffer, and sent out when a connection is next established.
       */
      push(data) {
        const { topic, event, payload, ref } = data;
        const callback = () => {
          this.encode(data, (result) => {
            var _a;
            (_a = this.conn) === null || _a === void 0 ? void 0 : _a.send(result);
          });
        };
        this.log("push", `${topic} ${event} (${ref})`, payload);
        if (this.isConnected()) {
          callback();
        } else {
          this.sendBuffer.push(callback);
        }
      }
      /**
       * Sets the JWT access token used for channel subscription authorization and Realtime RLS.
       *
       * If param is null it will use the `accessToken` callback function or the token set on the client.
       *
       * On callback used, it will set the value of the token internal to the client.
       *
       * When a token is explicitly provided, it will be preserved across channel operations
       * (including removeChannel and resubscribe). The `accessToken` callback will not be
       * invoked until `setAuth()` is called without arguments.
       *
       * @param token A JWT string to override the token set on the client.
       *
       * @example
       * // Use a manual token (preserved across resubscribes, ignores accessToken callback)
       * client.realtime.setAuth('my-custom-jwt')
       *
       * // Switch back to using the accessToken callback
       * client.realtime.setAuth()
       */
      async setAuth(token = null) {
        this._authPromise = this._performAuth(token);
        try {
          await this._authPromise;
        } finally {
          this._authPromise = null;
        }
      }
      /**
       * Returns true if the current access token was explicitly set via setAuth(token),
       * false if it was obtained via the accessToken callback.
       * @internal
       */
      _isManualToken() {
        return this._manuallySetToken;
      }
      /**
       * Sends a heartbeat message if the socket is connected.
       */
      async sendHeartbeat() {
        var _a;
        if (!this.isConnected()) {
          try {
            this.heartbeatCallback("disconnected");
          } catch (e2) {
            this.log("error", "error in heartbeat callback", e2);
          }
          return;
        }
        if (this.pendingHeartbeatRef) {
          this.pendingHeartbeatRef = null;
          this.log("transport", "heartbeat timeout. Attempting to re-establish connection");
          try {
            this.heartbeatCallback("timeout");
          } catch (e2) {
            this.log("error", "error in heartbeat callback", e2);
          }
          this._wasManualDisconnect = false;
          (_a = this.conn) === null || _a === void 0 ? void 0 : _a.close(constants_1.WS_CLOSE_NORMAL, "heartbeat timeout");
          setTimeout(() => {
            var _a2;
            if (!this.isConnected()) {
              (_a2 = this.reconnectTimer) === null || _a2 === void 0 ? void 0 : _a2.scheduleTimeout();
            }
          }, CONNECTION_TIMEOUTS.HEARTBEAT_TIMEOUT_FALLBACK);
          return;
        }
        this.pendingHeartbeatRef = this._makeRef();
        this.push({
          topic: "phoenix",
          event: "heartbeat",
          payload: {},
          ref: this.pendingHeartbeatRef
        });
        try {
          this.heartbeatCallback("sent");
        } catch (e2) {
          this.log("error", "error in heartbeat callback", e2);
        }
        this._setAuthSafely("heartbeat");
      }
      /**
       * Sets a callback that receives lifecycle events for internal heartbeat messages.
       * Useful for instrumenting connection health (e.g. sent/ok/timeout/disconnected).
       */
      onHeartbeat(callback) {
        this.heartbeatCallback = callback;
      }
      /**
       * Flushes send buffer
       */
      flushSendBuffer() {
        if (this.isConnected() && this.sendBuffer.length > 0) {
          this.sendBuffer.forEach((callback) => callback());
          this.sendBuffer = [];
        }
      }
      /**
       * Return the next message ref, accounting for overflows
       *
       * @internal
       */
      _makeRef() {
        let newRef = this.ref + 1;
        if (newRef === this.ref) {
          this.ref = 0;
        } else {
          this.ref = newRef;
        }
        return this.ref.toString();
      }
      /**
       * Unsubscribe from channels with the specified topic.
       *
       * @internal
       */
      _leaveOpenTopic(topic) {
        let dupChannel = this.channels.find((c2) => c2.topic === topic && (c2._isJoined() || c2._isJoining()));
        if (dupChannel) {
          this.log("transport", `leaving duplicate topic "${topic}"`);
          dupChannel.unsubscribe();
        }
      }
      /**
       * Removes a subscription from the socket.
       *
       * @param channel An open subscription.
       *
       * @internal
       */
      _remove(channel) {
        this.channels = this.channels.filter((c2) => c2.topic !== channel.topic);
      }
      /** @internal */
      _onConnMessage(rawMessage) {
        this.decode(rawMessage.data, (msg) => {
          if (msg.topic === "phoenix" && msg.event === "phx_reply") {
            try {
              this.heartbeatCallback(msg.payload.status === "ok" ? "ok" : "error");
            } catch (e2) {
              this.log("error", "error in heartbeat callback", e2);
            }
          }
          if (msg.ref && msg.ref === this.pendingHeartbeatRef) {
            this.pendingHeartbeatRef = null;
          }
          const { topic, event, payload, ref } = msg;
          const refString = ref ? `(${ref})` : "";
          const status = payload.status || "";
          this.log("receive", `${status} ${topic} ${event} ${refString}`.trim(), payload);
          this.channels.filter((channel) => channel._isMember(topic)).forEach((channel) => channel._trigger(event, payload, ref));
          this._triggerStateCallbacks("message", msg);
        });
      }
      /**
       * Clear specific timer
       * @internal
       */
      _clearTimer(timer) {
        var _a;
        if (timer === "heartbeat" && this.heartbeatTimer) {
          clearInterval(this.heartbeatTimer);
          this.heartbeatTimer = void 0;
        } else if (timer === "reconnect") {
          (_a = this.reconnectTimer) === null || _a === void 0 ? void 0 : _a.reset();
        }
      }
      /**
       * Clear all timers
       * @internal
       */
      _clearAllTimers() {
        this._clearTimer("heartbeat");
        this._clearTimer("reconnect");
      }
      /**
       * Setup connection handlers for WebSocket events
       * @internal
       */
      _setupConnectionHandlers() {
        if (!this.conn)
          return;
        if ("binaryType" in this.conn) {
          ;
          this.conn.binaryType = "arraybuffer";
        }
        this.conn.onopen = () => this._onConnOpen();
        this.conn.onerror = (error) => this._onConnError(error);
        this.conn.onmessage = (event) => this._onConnMessage(event);
        this.conn.onclose = (event) => this._onConnClose(event);
      }
      /**
       * Teardown connection and cleanup resources
       * @internal
       */
      _teardownConnection() {
        if (this.conn) {
          if (this.conn.readyState === constants_1.SOCKET_STATES.open || this.conn.readyState === constants_1.SOCKET_STATES.connecting) {
            try {
              this.conn.close();
            } catch (e2) {
              this.log("error", "Error closing connection", e2);
            }
          }
          this.conn.onopen = null;
          this.conn.onerror = null;
          this.conn.onmessage = null;
          this.conn.onclose = null;
          this.conn = null;
        }
        this._clearAllTimers();
        this.channels.forEach((channel) => channel.teardown());
      }
      /** @internal */
      _onConnOpen() {
        this._setConnectionState("connected");
        this.log("transport", `connected to ${this.endpointURL()}`);
        const authPromise = this._authPromise || (this.accessToken && !this.accessTokenValue ? this.setAuth() : Promise.resolve());
        authPromise.then(() => {
          this.flushSendBuffer();
        }).catch((e2) => {
          this.log("error", "error waiting for auth on connect", e2);
          this.flushSendBuffer();
        });
        this._clearTimer("reconnect");
        if (!this.worker) {
          this._startHeartbeat();
        } else {
          if (!this.workerRef) {
            this._startWorkerHeartbeat();
          }
        }
        this._triggerStateCallbacks("open");
      }
      /** @internal */
      _startHeartbeat() {
        this.heartbeatTimer && clearInterval(this.heartbeatTimer);
        this.heartbeatTimer = setInterval(() => this.sendHeartbeat(), this.heartbeatIntervalMs);
      }
      /** @internal */
      _startWorkerHeartbeat() {
        if (this.workerUrl) {
          this.log("worker", `starting worker for from ${this.workerUrl}`);
        } else {
          this.log("worker", `starting default worker`);
        }
        const objectUrl = this._workerObjectUrl(this.workerUrl);
        this.workerRef = new Worker(objectUrl);
        this.workerRef.onerror = (error) => {
          this.log("worker", "worker error", error.message);
          this.workerRef.terminate();
        };
        this.workerRef.onmessage = (event) => {
          if (event.data.event === "keepAlive") {
            this.sendHeartbeat();
          }
        };
        this.workerRef.postMessage({
          event: "start",
          interval: this.heartbeatIntervalMs
        });
      }
      /** @internal */
      _onConnClose(event) {
        var _a;
        this._setConnectionState("disconnected");
        this.log("transport", "close", event);
        this._triggerChanError();
        this._clearTimer("heartbeat");
        if (!this._wasManualDisconnect) {
          (_a = this.reconnectTimer) === null || _a === void 0 ? void 0 : _a.scheduleTimeout();
        }
        this._triggerStateCallbacks("close", event);
      }
      /** @internal */
      _onConnError(error) {
        this._setConnectionState("disconnected");
        this.log("transport", `${error}`);
        this._triggerChanError();
        this._triggerStateCallbacks("error", error);
      }
      /** @internal */
      _triggerChanError() {
        this.channels.forEach((channel) => channel._trigger(constants_1.CHANNEL_EVENTS.error));
      }
      /** @internal */
      _appendParams(url, params) {
        if (Object.keys(params).length === 0) {
          return url;
        }
        const prefix = url.match(/\?/) ? "&" : "?";
        const query = new URLSearchParams(params);
        return `${url}${prefix}${query}`;
      }
      _workerObjectUrl(url) {
        let result_url;
        if (url) {
          result_url = url;
        } else {
          const blob = new Blob([WORKER_SCRIPT], { type: "application/javascript" });
          result_url = URL.createObjectURL(blob);
        }
        return result_url;
      }
      /**
       * Set connection state with proper state management
       * @internal
       */
      _setConnectionState(state, manual = false) {
        this._connectionState = state;
        if (state === "connecting") {
          this._wasManualDisconnect = false;
        } else if (state === "disconnecting") {
          this._wasManualDisconnect = manual;
        }
      }
      /**
       * Perform the actual auth operation
       * @internal
       */
      async _performAuth(token = null) {
        let tokenToSend;
        let isManualToken = false;
        if (token) {
          tokenToSend = token;
          isManualToken = true;
        } else if (this.accessToken) {
          try {
            tokenToSend = await this.accessToken();
          } catch (e2) {
            this.log("error", "Error fetching access token from callback", e2);
            tokenToSend = this.accessTokenValue;
          }
        } else {
          tokenToSend = this.accessTokenValue;
        }
        if (isManualToken) {
          this._manuallySetToken = true;
        } else if (this.accessToken) {
          this._manuallySetToken = false;
        }
        if (this.accessTokenValue != tokenToSend) {
          this.accessTokenValue = tokenToSend;
          this.channels.forEach((channel) => {
            const payload = {
              access_token: tokenToSend,
              version: constants_1.DEFAULT_VERSION
            };
            tokenToSend && channel.updateJoinPayload(payload);
            if (channel.joinedOnce && channel._isJoined()) {
              channel._push(constants_1.CHANNEL_EVENTS.access_token, {
                access_token: tokenToSend
              });
            }
          });
        }
      }
      /**
       * Wait for any in-flight auth operations to complete
       * @internal
       */
      async _waitForAuthIfNeeded() {
        if (this._authPromise) {
          await this._authPromise;
        }
      }
      /**
       * Safely call setAuth with standardized error handling
       * @internal
       */
      _setAuthSafely(context = "general") {
        if (!this._isManualToken()) {
          this.setAuth().catch((e2) => {
            this.log("error", `Error setting auth in ${context}`, e2);
          });
        }
      }
      /**
       * Trigger state change callbacks with proper error handling
       * @internal
       */
      _triggerStateCallbacks(event, data) {
        try {
          this.stateChangeCallbacks[event].forEach((callback) => {
            try {
              callback(data);
            } catch (e2) {
              this.log("error", `error in ${event} callback`, e2);
            }
          });
        } catch (e2) {
          this.log("error", `error triggering ${event} callbacks`, e2);
        }
      }
      /**
       * Setup reconnection timer with proper configuration
       * @internal
       */
      _setupReconnectionTimer() {
        this.reconnectTimer = new timer_1.default(async () => {
          setTimeout(async () => {
            await this._waitForAuthIfNeeded();
            if (!this.isConnected()) {
              this.connect();
            }
          }, CONNECTION_TIMEOUTS.RECONNECT_DELAY);
        }, this.reconnectAfterMs);
      }
      /**
       * Initialize client options with defaults
       * @internal
       */
      _initializeOptions(options) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        this.transport = (_a = options === null || options === void 0 ? void 0 : options.transport) !== null && _a !== void 0 ? _a : null;
        this.timeout = (_b = options === null || options === void 0 ? void 0 : options.timeout) !== null && _b !== void 0 ? _b : constants_1.DEFAULT_TIMEOUT;
        this.heartbeatIntervalMs = (_c = options === null || options === void 0 ? void 0 : options.heartbeatIntervalMs) !== null && _c !== void 0 ? _c : CONNECTION_TIMEOUTS.HEARTBEAT_INTERVAL;
        this.worker = (_d = options === null || options === void 0 ? void 0 : options.worker) !== null && _d !== void 0 ? _d : false;
        this.accessToken = (_e = options === null || options === void 0 ? void 0 : options.accessToken) !== null && _e !== void 0 ? _e : null;
        this.heartbeatCallback = (_f = options === null || options === void 0 ? void 0 : options.heartbeatCallback) !== null && _f !== void 0 ? _f : noop;
        this.vsn = (_g = options === null || options === void 0 ? void 0 : options.vsn) !== null && _g !== void 0 ? _g : constants_1.DEFAULT_VSN;
        if (options === null || options === void 0 ? void 0 : options.params)
          this.params = options.params;
        if (options === null || options === void 0 ? void 0 : options.logger)
          this.logger = options.logger;
        if ((options === null || options === void 0 ? void 0 : options.logLevel) || (options === null || options === void 0 ? void 0 : options.log_level)) {
          this.logLevel = options.logLevel || options.log_level;
          this.params = Object.assign(Object.assign({}, this.params), { log_level: this.logLevel });
        }
        this.reconnectAfterMs = (_h = options === null || options === void 0 ? void 0 : options.reconnectAfterMs) !== null && _h !== void 0 ? _h : ((tries) => {
          return RECONNECT_INTERVALS[tries - 1] || DEFAULT_RECONNECT_FALLBACK;
        });
        switch (this.vsn) {
          case constants_1.VSN_1_0_0:
            this.encode = (_j = options === null || options === void 0 ? void 0 : options.encode) !== null && _j !== void 0 ? _j : ((payload, callback) => {
              return callback(JSON.stringify(payload));
            });
            this.decode = (_k = options === null || options === void 0 ? void 0 : options.decode) !== null && _k !== void 0 ? _k : ((payload, callback) => {
              return callback(JSON.parse(payload));
            });
            break;
          case constants_1.VSN_2_0_0:
            this.encode = (_l = options === null || options === void 0 ? void 0 : options.encode) !== null && _l !== void 0 ? _l : this.serializer.encode.bind(this.serializer);
            this.decode = (_m = options === null || options === void 0 ? void 0 : options.decode) !== null && _m !== void 0 ? _m : this.serializer.decode.bind(this.serializer);
            break;
          default:
            throw new Error(`Unsupported serializer version: ${this.vsn}`);
        }
        if (this.worker) {
          if (typeof window !== "undefined" && !window.Worker) {
            throw new Error("Web Worker is not supported");
          }
          this.workerUrl = options === null || options === void 0 ? void 0 : options.workerUrl;
        }
      }
    };
    exports.default = RealtimeClient2;
  }
});

// node_modules/@supabase/realtime-js/dist/main/index.js
var require_main2 = __commonJS({
  "node_modules/@supabase/realtime-js/dist/main/index.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.WebSocketFactory = exports.REALTIME_CHANNEL_STATES = exports.REALTIME_SUBSCRIBE_STATES = exports.REALTIME_PRESENCE_LISTEN_EVENTS = exports.REALTIME_POSTGRES_CHANGES_LISTEN_EVENT = exports.REALTIME_LISTEN_TYPES = exports.RealtimeClient = exports.RealtimeChannel = exports.RealtimePresence = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var RealtimeClient_1 = tslib_1.__importDefault(require_RealtimeClient());
    exports.RealtimeClient = RealtimeClient_1.default;
    var RealtimeChannel_1 = tslib_1.__importStar(require_RealtimeChannel());
    exports.RealtimeChannel = RealtimeChannel_1.default;
    Object.defineProperty(exports, "REALTIME_LISTEN_TYPES", { enumerable: true, get: function() {
      return RealtimeChannel_1.REALTIME_LISTEN_TYPES;
    } });
    Object.defineProperty(exports, "REALTIME_POSTGRES_CHANGES_LISTEN_EVENT", { enumerable: true, get: function() {
      return RealtimeChannel_1.REALTIME_POSTGRES_CHANGES_LISTEN_EVENT;
    } });
    Object.defineProperty(exports, "REALTIME_SUBSCRIBE_STATES", { enumerable: true, get: function() {
      return RealtimeChannel_1.REALTIME_SUBSCRIBE_STATES;
    } });
    Object.defineProperty(exports, "REALTIME_CHANNEL_STATES", { enumerable: true, get: function() {
      return RealtimeChannel_1.REALTIME_CHANNEL_STATES;
    } });
    var RealtimePresence_1 = tslib_1.__importStar(require_RealtimePresence());
    exports.RealtimePresence = RealtimePresence_1.default;
    Object.defineProperty(exports, "REALTIME_PRESENCE_LISTEN_EVENTS", { enumerable: true, get: function() {
      return RealtimePresence_1.REALTIME_PRESENCE_LISTEN_EVENTS;
    } });
    var websocket_factory_1 = tslib_1.__importDefault(require_websocket_factory());
    exports.WebSocketFactory = websocket_factory_1.default;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/errors.js
var require_errors = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/errors.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.StorageUnknownError = exports.StorageApiError = exports.StorageError = void 0;
    exports.isStorageError = isStorageError;
    var StorageError = class extends Error {
      constructor(message) {
        super(message);
        this.__isStorageError = true;
        this.name = "StorageError";
      }
    };
    exports.StorageError = StorageError;
    function isStorageError(error) {
      return typeof error === "object" && error !== null && "__isStorageError" in error;
    }
    var StorageApiError = class extends StorageError {
      constructor(message, status, statusCode) {
        super(message);
        this.name = "StorageApiError";
        this.status = status;
        this.statusCode = statusCode;
      }
      toJSON() {
        return {
          name: this.name,
          message: this.message,
          status: this.status,
          statusCode: this.statusCode
        };
      }
    };
    exports.StorageApiError = StorageApiError;
    var StorageUnknownError = class extends StorageError {
      constructor(message, originalError) {
        super(message);
        this.name = "StorageUnknownError";
        this.originalError = originalError;
      }
    };
    exports.StorageUnknownError = StorageUnknownError;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/helpers.js
var require_helpers = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/helpers.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isValidBucketName = exports.isPlainObject = exports.recursiveToCamel = exports.resolveResponse = exports.resolveFetch = void 0;
    var resolveFetch = (customFetch) => {
      if (customFetch) {
        return (...args) => customFetch(...args);
      }
      return (...args) => fetch(...args);
    };
    exports.resolveFetch = resolveFetch;
    var resolveResponse = () => {
      return Response;
    };
    exports.resolveResponse = resolveResponse;
    var recursiveToCamel = (item) => {
      if (Array.isArray(item)) {
        return item.map((el) => (0, exports.recursiveToCamel)(el));
      } else if (typeof item === "function" || item !== Object(item)) {
        return item;
      }
      const result = {};
      Object.entries(item).forEach(([key, value]) => {
        const newKey = key.replace(/([-_][a-z])/gi, (c2) => c2.toUpperCase().replace(/[-_]/g, ""));
        result[newKey] = (0, exports.recursiveToCamel)(value);
      });
      return result;
    };
    exports.recursiveToCamel = recursiveToCamel;
    var isPlainObject = (value) => {
      if (typeof value !== "object" || value === null) {
        return false;
      }
      const prototype = Object.getPrototypeOf(value);
      return (prototype === null || prototype === Object.prototype || Object.getPrototypeOf(prototype) === null) && !(Symbol.toStringTag in value) && !(Symbol.iterator in value);
    };
    exports.isPlainObject = isPlainObject;
    var isValidBucketName = (bucketName) => {
      if (!bucketName || typeof bucketName !== "string") {
        return false;
      }
      if (bucketName.length === 0 || bucketName.length > 100) {
        return false;
      }
      if (bucketName.trim() !== bucketName) {
        return false;
      }
      if (bucketName.includes("/") || bucketName.includes("\\")) {
        return false;
      }
      const bucketNameRegex = /^[\w!.\*'() &$@=;:+,?-]+$/;
      return bucketNameRegex.test(bucketName);
    };
    exports.isValidBucketName = isValidBucketName;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/fetch.js
var require_fetch = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/fetch.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.get = get;
    exports.post = post;
    exports.put = put;
    exports.head = head;
    exports.remove = remove;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var errors_1 = require_errors();
    var helpers_1 = require_helpers();
    var _getErrorMessage = (err) => {
      var _a;
      return err.msg || err.message || err.error_description || (typeof err.error === "string" ? err.error : (_a = err.error) === null || _a === void 0 ? void 0 : _a.message) || JSON.stringify(err);
    };
    var handleError = (error, reject, options) => tslib_1.__awaiter(void 0, void 0, void 0, function* () {
      const Res = yield (0, helpers_1.resolveResponse)();
      if (error instanceof Res && !(options === null || options === void 0 ? void 0 : options.noResolveJson)) {
        error.json().then((err) => {
          const status = error.status || 500;
          const statusCode = (err === null || err === void 0 ? void 0 : err.statusCode) || status + "";
          reject(new errors_1.StorageApiError(_getErrorMessage(err), status, statusCode));
        }).catch((err) => {
          reject(new errors_1.StorageUnknownError(_getErrorMessage(err), err));
        });
      } else {
        reject(new errors_1.StorageUnknownError(_getErrorMessage(error), error));
      }
    });
    var _getRequestParams = (method, options, parameters, body) => {
      const params = { method, headers: (options === null || options === void 0 ? void 0 : options.headers) || {} };
      if (method === "GET" || !body) {
        return params;
      }
      if ((0, helpers_1.isPlainObject)(body)) {
        params.headers = Object.assign({ "Content-Type": "application/json" }, options === null || options === void 0 ? void 0 : options.headers);
        params.body = JSON.stringify(body);
      } else {
        params.body = body;
      }
      if (options === null || options === void 0 ? void 0 : options.duplex) {
        params.duplex = options.duplex;
      }
      return Object.assign(Object.assign({}, params), parameters);
    };
    function _handleRequest(fetcher, method, url, options, parameters, body) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return new Promise((resolve2, reject) => {
          fetcher(url, _getRequestParams(method, options, parameters, body)).then((result) => {
            if (!result.ok)
              throw result;
            if (options === null || options === void 0 ? void 0 : options.noResolveJson)
              return result;
            return result.json();
          }).then((data) => resolve2(data)).catch((error) => handleError(error, reject, options));
        });
      });
    }
    function get(fetcher, url, options, parameters) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return _handleRequest(fetcher, "GET", url, options, parameters);
      });
    }
    function post(fetcher, url, body, options, parameters) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return _handleRequest(fetcher, "POST", url, options, parameters, body);
      });
    }
    function put(fetcher, url, body, options, parameters) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return _handleRequest(fetcher, "PUT", url, options, parameters, body);
      });
    }
    function head(fetcher, url, options, parameters) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return _handleRequest(fetcher, "HEAD", url, Object.assign(Object.assign({}, options), { noResolveJson: true }), parameters);
      });
    }
    function remove(fetcher, url, body, options, parameters) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return _handleRequest(fetcher, "DELETE", url, options, parameters, body);
      });
    }
  }
});

// node_modules/@supabase/storage-js/dist/main/packages/StreamDownloadBuilder.js
var require_StreamDownloadBuilder = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/packages/StreamDownloadBuilder.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var errors_1 = require_errors();
    var StreamDownloadBuilder = class {
      constructor(downloadFn, shouldThrowOnError) {
        this.downloadFn = downloadFn;
        this.shouldThrowOnError = shouldThrowOnError;
      }
      then(onfulfilled, onrejected) {
        return this.execute().then(onfulfilled, onrejected);
      }
      execute() {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const result = yield this.downloadFn();
            return {
              data: result.body,
              error: null
            };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
    };
    exports.default = StreamDownloadBuilder;
  }
});

// node_modules/@supabase/storage-js/dist/main/packages/BlobDownloadBuilder.js
var require_BlobDownloadBuilder = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/packages/BlobDownloadBuilder.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var errors_1 = require_errors();
    var StreamDownloadBuilder_1 = tslib_1.__importDefault(require_StreamDownloadBuilder());
    var BlobDownloadBuilder = class {
      constructor(downloadFn, shouldThrowOnError) {
        this.downloadFn = downloadFn;
        this.shouldThrowOnError = shouldThrowOnError;
        this[_a] = "BlobDownloadBuilder";
        this.promise = null;
      }
      asStream() {
        return new StreamDownloadBuilder_1.default(this.downloadFn, this.shouldThrowOnError);
      }
      then(onfulfilled, onrejected) {
        return this.getPromise().then(onfulfilled, onrejected);
      }
      catch(onrejected) {
        return this.getPromise().catch(onrejected);
      }
      finally(onfinally) {
        return this.getPromise().finally(onfinally);
      }
      getPromise() {
        if (!this.promise) {
          this.promise = this.execute();
        }
        return this.promise;
      }
      execute() {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const result = yield this.downloadFn();
            return {
              data: yield result.blob(),
              error: null
            };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
    };
    _a = Symbol.toStringTag;
    exports.default = BlobDownloadBuilder;
  }
});

// node_modules/@supabase/storage-js/dist/main/packages/StorageFileApi.js
var require_StorageFileApi = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/packages/StorageFileApi.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var errors_1 = require_errors();
    var fetch_1 = require_fetch();
    var helpers_1 = require_helpers();
    var BlobDownloadBuilder_1 = tslib_1.__importDefault(require_BlobDownloadBuilder());
    var DEFAULT_SEARCH_OPTIONS = {
      limit: 100,
      offset: 0,
      sortBy: {
        column: "name",
        order: "asc"
      }
    };
    var DEFAULT_FILE_OPTIONS = {
      cacheControl: "3600",
      contentType: "text/plain;charset=UTF-8",
      upsert: false
    };
    var StorageFileApi = class {
      constructor(url, headers = {}, bucketId, fetch2) {
        this.shouldThrowOnError = false;
        this.url = url;
        this.headers = headers;
        this.bucketId = bucketId;
        this.fetch = (0, helpers_1.resolveFetch)(fetch2);
      }
      /**
       * Enable throwing errors instead of returning them.
       *
       * @category File Buckets
       */
      throwOnError() {
        this.shouldThrowOnError = true;
        return this;
      }
      /**
       * Uploads a file to an existing bucket or replaces an existing file at the specified path with a new one.
       *
       * @param method HTTP method.
       * @param path The relative file path. Should be of the format `folder/subfolder/filename.png`. The bucket must already exist before attempting to upload.
       * @param fileBody The body of the file to be stored in the bucket.
       */
      uploadOrUpdate(method, path, fileBody, fileOptions) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            let body;
            const options = Object.assign(Object.assign({}, DEFAULT_FILE_OPTIONS), fileOptions);
            let headers = Object.assign(Object.assign({}, this.headers), method === "POST" && { "x-upsert": String(options.upsert) });
            const metadata = options.metadata;
            if (typeof Blob !== "undefined" && fileBody instanceof Blob) {
              body = new FormData();
              body.append("cacheControl", options.cacheControl);
              if (metadata) {
                body.append("metadata", this.encodeMetadata(metadata));
              }
              body.append("", fileBody);
            } else if (typeof FormData !== "undefined" && fileBody instanceof FormData) {
              body = fileBody;
              if (!body.has("cacheControl")) {
                body.append("cacheControl", options.cacheControl);
              }
              if (metadata && !body.has("metadata")) {
                body.append("metadata", this.encodeMetadata(metadata));
              }
            } else {
              body = fileBody;
              headers["cache-control"] = `max-age=${options.cacheControl}`;
              headers["content-type"] = options.contentType;
              if (metadata) {
                headers["x-metadata"] = this.toBase64(this.encodeMetadata(metadata));
              }
              const isStream = typeof ReadableStream !== "undefined" && body instanceof ReadableStream || body && typeof body === "object" && "pipe" in body && typeof body.pipe === "function";
              if (isStream && !options.duplex) {
                options.duplex = "half";
              }
            }
            if (fileOptions === null || fileOptions === void 0 ? void 0 : fileOptions.headers) {
              headers = Object.assign(Object.assign({}, headers), fileOptions.headers);
            }
            const cleanPath = this._removeEmptyFolders(path);
            const _path = this._getFinalPath(cleanPath);
            const data = yield (method == "PUT" ? fetch_1.put : fetch_1.post)(this.fetch, `${this.url}/object/${_path}`, body, Object.assign({ headers }, (options === null || options === void 0 ? void 0 : options.duplex) ? { duplex: options.duplex } : {}));
            return {
              data: { path: cleanPath, id: data.Id, fullPath: data.Key },
              error: null
            };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Uploads a file to an existing bucket.
       *
       * @category File Buckets
       * @param path The file path, including the file name. Should be of the format `folder/subfolder/filename.png`. The bucket must already exist before attempting to upload.
       * @param fileBody The body of the file to be stored in the bucket.
       * @param fileOptions Optional file upload options including cacheControl, contentType, upsert, and metadata.
       * @returns Promise with response containing file path, id, and fullPath or error
       *
       * @example Upload file
       * ```js
       * const avatarFile = event.target.files[0]
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .upload('public/avatar1.png', avatarFile, {
       *     cacheControl: '3600',
       *     upsert: false
       *   })
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "path": "public/avatar1.png",
       *     "fullPath": "avatars/public/avatar1.png"
       *   },
       *   "error": null
       * }
       * ```
       *
       * @example Upload file using `ArrayBuffer` from base64 file data
       * ```js
       * import { decode } from 'base64-arraybuffer'
       *
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .upload('public/avatar1.png', decode('base64FileData'), {
       *     contentType: 'image/png'
       *   })
       * ```
       */
      upload(path, fileBody, fileOptions) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return this.uploadOrUpdate("POST", path, fileBody, fileOptions);
        });
      }
      /**
       * Upload a file with a token generated from `createSignedUploadUrl`.
       *
       * @category File Buckets
       * @param path The file path, including the file name. Should be of the format `folder/subfolder/filename.png`. The bucket must already exist before attempting to upload.
       * @param token The token generated from `createSignedUploadUrl`
       * @param fileBody The body of the file to be stored in the bucket.
       * @param fileOptions HTTP headers (cacheControl, contentType, etc.).
       * **Note:** The `upsert` option has no effect here. To enable upsert behavior,
       * pass `{ upsert: true }` when calling `createSignedUploadUrl()` instead.
       * @returns Promise with response containing file path and fullPath or error
       *
       * @example Upload to a signed URL
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .uploadToSignedUrl('folder/cat.jpg', 'token-from-createSignedUploadUrl', file)
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "path": "folder/cat.jpg",
       *     "fullPath": "avatars/folder/cat.jpg"
       *   },
       *   "error": null
       * }
       * ```
       */
      uploadToSignedUrl(path, token, fileBody, fileOptions) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          const cleanPath = this._removeEmptyFolders(path);
          const _path = this._getFinalPath(cleanPath);
          const url = new URL(this.url + `/object/upload/sign/${_path}`);
          url.searchParams.set("token", token);
          try {
            let body;
            const options = Object.assign({ upsert: DEFAULT_FILE_OPTIONS.upsert }, fileOptions);
            const headers = Object.assign(Object.assign({}, this.headers), { "x-upsert": String(options.upsert) });
            if (typeof Blob !== "undefined" && fileBody instanceof Blob) {
              body = new FormData();
              body.append("cacheControl", options.cacheControl);
              body.append("", fileBody);
            } else if (typeof FormData !== "undefined" && fileBody instanceof FormData) {
              body = fileBody;
              body.append("cacheControl", options.cacheControl);
            } else {
              body = fileBody;
              headers["cache-control"] = `max-age=${options.cacheControl}`;
              headers["content-type"] = options.contentType;
            }
            const data = yield (0, fetch_1.put)(this.fetch, url.toString(), body, { headers });
            return {
              data: { path: cleanPath, fullPath: data.Key },
              error: null
            };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Creates a signed upload URL.
       * Signed upload URLs can be used to upload files to the bucket without further authentication.
       * They are valid for 2 hours.
       *
       * @category File Buckets
       * @param path The file path, including the current file name. For example `folder/image.png`.
       * @param options.upsert If set to true, allows the file to be overwritten if it already exists.
       * @returns Promise with response containing signed upload URL, token, and path or error
       *
       * @example Create Signed Upload URL
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .createSignedUploadUrl('folder/cat.jpg')
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "signedUrl": "https://example.supabase.co/storage/v1/object/upload/sign/avatars/folder/cat.jpg?token=<TOKEN>",
       *     "path": "folder/cat.jpg",
       *     "token": "<TOKEN>"
       *   },
       *   "error": null
       * }
       * ```
       */
      createSignedUploadUrl(path, options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            let _path = this._getFinalPath(path);
            const headers = Object.assign({}, this.headers);
            if (options === null || options === void 0 ? void 0 : options.upsert) {
              headers["x-upsert"] = "true";
            }
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/object/upload/sign/${_path}`, {}, { headers });
            const url = new URL(this.url + data.url);
            const token = url.searchParams.get("token");
            if (!token) {
              throw new errors_1.StorageError("No token returned by API");
            }
            return { data: { signedUrl: url.toString(), path, token }, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Replaces an existing file at the specified path with a new one.
       *
       * @category File Buckets
       * @param path The relative file path. Should be of the format `folder/subfolder/filename.png`. The bucket must already exist before attempting to update.
       * @param fileBody The body of the file to be stored in the bucket.
       * @param fileOptions Optional file upload options including cacheControl, contentType, upsert, and metadata.
       * @returns Promise with response containing file path, id, and fullPath or error
       *
       * @example Update file
       * ```js
       * const avatarFile = event.target.files[0]
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .update('public/avatar1.png', avatarFile, {
       *     cacheControl: '3600',
       *     upsert: true
       *   })
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "path": "public/avatar1.png",
       *     "fullPath": "avatars/public/avatar1.png"
       *   },
       *   "error": null
       * }
       * ```
       *
       * @example Update file using `ArrayBuffer` from base64 file data
       * ```js
       * import {decode} from 'base64-arraybuffer'
       *
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .update('public/avatar1.png', decode('base64FileData'), {
       *     contentType: 'image/png'
       *   })
       * ```
       */
      update(path, fileBody, fileOptions) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return this.uploadOrUpdate("PUT", path, fileBody, fileOptions);
        });
      }
      /**
       * Moves an existing file to a new path in the same bucket.
       *
       * @category File Buckets
       * @param fromPath The original file path, including the current file name. For example `folder/image.png`.
       * @param toPath The new file path, including the new file name. For example `folder/image-new.png`.
       * @param options The destination options.
       * @returns Promise with response containing success message or error
       *
       * @example Move file
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .move('public/avatar1.png', 'private/avatar2.png')
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "message": "Successfully moved"
       *   },
       *   "error": null
       * }
       * ```
       */
      move(fromPath, toPath, options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/object/move`, {
              bucketId: this.bucketId,
              sourceKey: fromPath,
              destinationKey: toPath,
              destinationBucket: options === null || options === void 0 ? void 0 : options.destinationBucket
            }, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Copies an existing file to a new path in the same bucket.
       *
       * @category File Buckets
       * @param fromPath The original file path, including the current file name. For example `folder/image.png`.
       * @param toPath The new file path, including the new file name. For example `folder/image-copy.png`.
       * @param options The destination options.
       * @returns Promise with response containing copied file path or error
       *
       * @example Copy file
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .copy('public/avatar1.png', 'private/avatar2.png')
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "path": "avatars/private/avatar2.png"
       *   },
       *   "error": null
       * }
       * ```
       */
      copy(fromPath, toPath, options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/object/copy`, {
              bucketId: this.bucketId,
              sourceKey: fromPath,
              destinationKey: toPath,
              destinationBucket: options === null || options === void 0 ? void 0 : options.destinationBucket
            }, { headers: this.headers });
            return { data: { path: data.Key }, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Creates a signed URL. Use a signed URL to share a file for a fixed amount of time.
       *
       * @category File Buckets
       * @param path The file path, including the current file name. For example `folder/image.png`.
       * @param expiresIn The number of seconds until the signed URL expires. For example, `60` for a URL which is valid for one minute.
       * @param options.download triggers the file as a download if set to true. Set this parameter as the name of the file if you want to trigger the download with a different filename.
       * @param options.transform Transform the asset before serving it to the client.
       * @returns Promise with response containing signed URL or error
       *
       * @example Create Signed URL
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .createSignedUrl('folder/avatar1.png', 60)
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "signedUrl": "https://example.supabase.co/storage/v1/object/sign/avatars/folder/avatar1.png?token=<TOKEN>"
       *   },
       *   "error": null
       * }
       * ```
       *
       * @example Create a signed URL for an asset with transformations
       * ```js
       * const { data } = await supabase
       *   .storage
       *   .from('avatars')
       *   .createSignedUrl('folder/avatar1.png', 60, {
       *     transform: {
       *       width: 100,
       *       height: 100,
       *     }
       *   })
       * ```
       *
       * @example Create a signed URL which triggers the download of the asset
       * ```js
       * const { data } = await supabase
       *   .storage
       *   .from('avatars')
       *   .createSignedUrl('folder/avatar1.png', 60, {
       *     download: true,
       *   })
       * ```
       */
      createSignedUrl(path, expiresIn, options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            let _path = this._getFinalPath(path);
            let data = yield (0, fetch_1.post)(this.fetch, `${this.url}/object/sign/${_path}`, Object.assign({ expiresIn }, (options === null || options === void 0 ? void 0 : options.transform) ? { transform: options.transform } : {}), { headers: this.headers });
            const downloadQueryParam = (options === null || options === void 0 ? void 0 : options.download) ? `&download=${options.download === true ? "" : options.download}` : "";
            const signedUrl = encodeURI(`${this.url}${data.signedURL}${downloadQueryParam}`);
            data = { signedUrl };
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Creates multiple signed URLs. Use a signed URL to share a file for a fixed amount of time.
       *
       * @category File Buckets
       * @param paths The file paths to be downloaded, including the current file names. For example `['folder/image.png', 'folder2/image2.png']`.
       * @param expiresIn The number of seconds until the signed URLs expire. For example, `60` for URLs which are valid for one minute.
       * @param options.download triggers the file as a download if set to true. Set this parameter as the name of the file if you want to trigger the download with a different filename.
       * @returns Promise with response containing array of objects with signedUrl, path, and error or error
       *
       * @example Create Signed URLs
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .createSignedUrls(['folder/avatar1.png', 'folder/avatar2.png'], 60)
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": [
       *     {
       *       "error": null,
       *       "path": "folder/avatar1.png",
       *       "signedURL": "/object/sign/avatars/folder/avatar1.png?token=<TOKEN>",
       *       "signedUrl": "https://example.supabase.co/storage/v1/object/sign/avatars/folder/avatar1.png?token=<TOKEN>"
       *     },
       *     {
       *       "error": null,
       *       "path": "folder/avatar2.png",
       *       "signedURL": "/object/sign/avatars/folder/avatar2.png?token=<TOKEN>",
       *       "signedUrl": "https://example.supabase.co/storage/v1/object/sign/avatars/folder/avatar2.png?token=<TOKEN>"
       *     }
       *   ],
       *   "error": null
       * }
       * ```
       */
      createSignedUrls(paths, expiresIn, options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/object/sign/${this.bucketId}`, { expiresIn, paths }, { headers: this.headers });
            const downloadQueryParam = (options === null || options === void 0 ? void 0 : options.download) ? `&download=${options.download === true ? "" : options.download}` : "";
            return {
              data: data.map((datum) => Object.assign(Object.assign({}, datum), { signedUrl: datum.signedURL ? encodeURI(`${this.url}${datum.signedURL}${downloadQueryParam}`) : null })),
              error: null
            };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Downloads a file from a private bucket. For public buckets, make a request to the URL returned from `getPublicUrl` instead.
       *
       * @category File Buckets
       * @param path The full path and file name of the file to be downloaded. For example `folder/image.png`.
       * @param options.transform Transform the asset before serving it to the client.
       * @returns BlobDownloadBuilder instance for downloading the file
       *
       * @example Download file
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .download('folder/avatar1.png')
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": <BLOB>,
       *   "error": null
       * }
       * ```
       *
       * @example Download file with transformations
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .download('folder/avatar1.png', {
       *     transform: {
       *       width: 100,
       *       height: 100,
       *       quality: 80
       *     }
       *   })
       * ```
       */
      download(path, options) {
        const wantsTransformation = typeof (options === null || options === void 0 ? void 0 : options.transform) !== "undefined";
        const renderPath = wantsTransformation ? "render/image/authenticated" : "object";
        const transformationQuery = this.transformOptsToQueryString((options === null || options === void 0 ? void 0 : options.transform) || {});
        const queryString = transformationQuery ? `?${transformationQuery}` : "";
        const _path = this._getFinalPath(path);
        const downloadFn = () => (0, fetch_1.get)(this.fetch, `${this.url}/${renderPath}/${_path}${queryString}`, {
          headers: this.headers,
          noResolveJson: true
        });
        return new BlobDownloadBuilder_1.default(downloadFn, this.shouldThrowOnError);
      }
      /**
       * Retrieves the details of an existing file.
       *
       * @category File Buckets
       * @param path The file path, including the file name. For example `folder/image.png`.
       * @returns Promise with response containing file metadata or error
       *
       * @example Get file info
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .info('folder/avatar1.png')
       * ```
       */
      info(path) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          const _path = this._getFinalPath(path);
          try {
            const data = yield (0, fetch_1.get)(this.fetch, `${this.url}/object/info/${_path}`, {
              headers: this.headers
            });
            return { data: (0, helpers_1.recursiveToCamel)(data), error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Checks the existence of a file.
       *
       * @category File Buckets
       * @param path The file path, including the file name. For example `folder/image.png`.
       * @returns Promise with response containing boolean indicating file existence or error
       *
       * @example Check file existence
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .exists('folder/avatar1.png')
       * ```
       */
      exists(path) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          const _path = this._getFinalPath(path);
          try {
            yield (0, fetch_1.head)(this.fetch, `${this.url}/object/${_path}`, {
              headers: this.headers
            });
            return { data: true, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error) && error instanceof errors_1.StorageUnknownError) {
              const originalError = error.originalError;
              if ([400, 404].includes(originalError === null || originalError === void 0 ? void 0 : originalError.status)) {
                return { data: false, error };
              }
            }
            throw error;
          }
        });
      }
      /**
       * A simple convenience function to get the URL for an asset in a public bucket. If you do not want to use this function, you can construct the public URL by concatenating the bucket URL with the path to the asset.
       * This function does not verify if the bucket is public. If a public URL is created for a bucket which is not public, you will not be able to download the asset.
       *
       * @category File Buckets
       * @param path The path and name of the file to generate the public URL for. For example `folder/image.png`.
       * @param options.download Triggers the file as a download if set to true. Set this parameter as the name of the file if you want to trigger the download with a different filename.
       * @param options.transform Transform the asset before serving it to the client.
       * @returns Object with public URL
       *
       * @example Returns the URL for an asset in a public bucket
       * ```js
       * const { data } = supabase
       *   .storage
       *   .from('public-bucket')
       *   .getPublicUrl('folder/avatar1.png')
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "publicUrl": "https://example.supabase.co/storage/v1/object/public/public-bucket/folder/avatar1.png"
       *   }
       * }
       * ```
       *
       * @example Returns the URL for an asset in a public bucket with transformations
       * ```js
       * const { data } = supabase
       *   .storage
       *   .from('public-bucket')
       *   .getPublicUrl('folder/avatar1.png', {
       *     transform: {
       *       width: 100,
       *       height: 100,
       *     }
       *   })
       * ```
       *
       * @example Returns the URL which triggers the download of an asset in a public bucket
       * ```js
       * const { data } = supabase
       *   .storage
       *   .from('public-bucket')
       *   .getPublicUrl('folder/avatar1.png', {
       *     download: true,
       *   })
       * ```
       */
      getPublicUrl(path, options) {
        const _path = this._getFinalPath(path);
        const _queryString = [];
        const downloadQueryParam = (options === null || options === void 0 ? void 0 : options.download) ? `download=${options.download === true ? "" : options.download}` : "";
        if (downloadQueryParam !== "") {
          _queryString.push(downloadQueryParam);
        }
        const wantsTransformation = typeof (options === null || options === void 0 ? void 0 : options.transform) !== "undefined";
        const renderPath = wantsTransformation ? "render/image" : "object";
        const transformationQuery = this.transformOptsToQueryString((options === null || options === void 0 ? void 0 : options.transform) || {});
        if (transformationQuery !== "") {
          _queryString.push(transformationQuery);
        }
        let queryString = _queryString.join("&");
        if (queryString !== "") {
          queryString = `?${queryString}`;
        }
        return {
          data: { publicUrl: encodeURI(`${this.url}/${renderPath}/public/${_path}${queryString}`) }
        };
      }
      /**
       * Deletes files within the same bucket
       *
       * @category File Buckets
       * @param paths An array of files to delete, including the path and file name. For example [`'folder/image.png'`].
       * @returns Promise with response containing array of deleted file objects or error
       *
       * @example Delete file
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .remove(['folder/avatar1.png'])
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": [],
       *   "error": null
       * }
       * ```
       */
      remove(paths) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.remove)(this.fetch, `${this.url}/object/${this.bucketId}`, { prefixes: paths }, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Get file metadata
       * @param id the file id to retrieve metadata
       */
      // async getMetadata(
      //   id: string
      // ): Promise<
      //   | {
      //       data: Metadata
      //       error: null
      //     }
      //   | {
      //       data: null
      //       error: StorageError
      //     }
      // > {
      //   try {
      //     const data = await get(this.fetch, `${this.url}/metadata/${id}`, { headers: this.headers })
      //     return { data, error: null }
      //   } catch (error) {
      //     if (isStorageError(error)) {
      //       return { data: null, error }
      //     }
      //     throw error
      //   }
      // }
      /**
       * Update file metadata
       * @param id the file id to update metadata
       * @param meta the new file metadata
       */
      // async updateMetadata(
      //   id: string,
      //   meta: Metadata
      // ): Promise<
      //   | {
      //       data: Metadata
      //       error: null
      //     }
      //   | {
      //       data: null
      //       error: StorageError
      //     }
      // > {
      //   try {
      //     const data = await post(
      //       this.fetch,
      //       `${this.url}/metadata/${id}`,
      //       { ...meta },
      //       { headers: this.headers }
      //     )
      //     return { data, error: null }
      //   } catch (error) {
      //     if (isStorageError(error)) {
      //       return { data: null, error }
      //     }
      //     throw error
      //   }
      // }
      /**
       * Lists all the files and folders within a path of the bucket.
       *
       * @category File Buckets
       * @param path The folder path.
       * @param options Search options including limit (defaults to 100), offset, sortBy, and search
       * @param parameters Optional fetch parameters including signal for cancellation
       * @returns Promise with response containing array of files or error
       *
       * @example List files in a bucket
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .list('folder', {
       *     limit: 100,
       *     offset: 0,
       *     sortBy: { column: 'name', order: 'asc' },
       *   })
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": [
       *     {
       *       "name": "avatar1.png",
       *       "id": "e668cf7f-821b-4a2f-9dce-7dfa5dd1cfd2",
       *       "updated_at": "2024-05-22T23:06:05.580Z",
       *       "created_at": "2024-05-22T23:04:34.443Z",
       *       "last_accessed_at": "2024-05-22T23:04:34.443Z",
       *       "metadata": {
       *         "eTag": "\"c5e8c553235d9af30ef4f6e280790b92\"",
       *         "size": 32175,
       *         "mimetype": "image/png",
       *         "cacheControl": "max-age=3600",
       *         "lastModified": "2024-05-22T23:06:05.574Z",
       *         "contentLength": 32175,
       *         "httpStatusCode": 200
       *       }
       *     }
       *   ],
       *   "error": null
       * }
       * ```
       *
       * @example Search files in a bucket
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .from('avatars')
       *   .list('folder', {
       *     limit: 100,
       *     offset: 0,
       *     sortBy: { column: 'name', order: 'asc' },
       *     search: 'jon'
       *   })
       * ```
       */
      list(path, options, parameters) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const body = Object.assign(Object.assign(Object.assign({}, DEFAULT_SEARCH_OPTIONS), options), { prefix: path || "" });
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/object/list/${this.bucketId}`, body, { headers: this.headers }, parameters);
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * @experimental this method signature might change in the future
       *
       * @category File Buckets
       * @param options search options
       * @param parameters
       */
      listV2(options, parameters) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const body = Object.assign({}, options);
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/object/list-v2/${this.bucketId}`, body, { headers: this.headers }, parameters);
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      encodeMetadata(metadata) {
        return JSON.stringify(metadata);
      }
      toBase64(data) {
        if (typeof Buffer !== "undefined") {
          return Buffer.from(data).toString("base64");
        }
        return btoa(data);
      }
      _getFinalPath(path) {
        return `${this.bucketId}/${path.replace(/^\/+/, "")}`;
      }
      _removeEmptyFolders(path) {
        return path.replace(/^\/|\/$/g, "").replace(/\/+/g, "/");
      }
      transformOptsToQueryString(transform) {
        const params = [];
        if (transform.width) {
          params.push(`width=${transform.width}`);
        }
        if (transform.height) {
          params.push(`height=${transform.height}`);
        }
        if (transform.resize) {
          params.push(`resize=${transform.resize}`);
        }
        if (transform.format) {
          params.push(`format=${transform.format}`);
        }
        if (transform.quality) {
          params.push(`quality=${transform.quality}`);
        }
        return params.join("&");
      }
    };
    exports.default = StorageFileApi;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/version.js
var require_version2 = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/version.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.version = void 0;
    exports.version = "2.87.1";
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/constants.js
var require_constants2 = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/constants.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DEFAULT_HEADERS = void 0;
    var version_1 = require_version2();
    exports.DEFAULT_HEADERS = {
      "X-Client-Info": `storage-js/${version_1.version}`
    };
  }
});

// node_modules/@supabase/storage-js/dist/main/packages/StorageBucketApi.js
var require_StorageBucketApi = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/packages/StorageBucketApi.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var constants_1 = require_constants2();
    var errors_1 = require_errors();
    var fetch_1 = require_fetch();
    var helpers_1 = require_helpers();
    var StorageBucketApi = class {
      constructor(url, headers = {}, fetch2, opts) {
        this.shouldThrowOnError = false;
        const baseUrl = new URL(url);
        if (opts === null || opts === void 0 ? void 0 : opts.useNewHostname) {
          const isSupabaseHost = /supabase\.(co|in|red)$/.test(baseUrl.hostname);
          if (isSupabaseHost && !baseUrl.hostname.includes("storage.supabase.")) {
            baseUrl.hostname = baseUrl.hostname.replace("supabase.", "storage.supabase.");
          }
        }
        this.url = baseUrl.href.replace(/\/$/, "");
        this.headers = Object.assign(Object.assign({}, constants_1.DEFAULT_HEADERS), headers);
        this.fetch = (0, helpers_1.resolveFetch)(fetch2);
      }
      /**
       * Enable throwing errors instead of returning them.
       *
       * @category File Buckets
       */
      throwOnError() {
        this.shouldThrowOnError = true;
        return this;
      }
      /**
       * Retrieves the details of all Storage buckets within an existing project.
       *
       * @category File Buckets
       * @param options Query parameters for listing buckets
       * @param options.limit Maximum number of buckets to return
       * @param options.offset Number of buckets to skip
       * @param options.sortColumn Column to sort by ('id', 'name', 'created_at', 'updated_at')
       * @param options.sortOrder Sort order ('asc' or 'desc')
       * @param options.search Search term to filter bucket names
       * @returns Promise with response containing array of buckets or error
       *
       * @example List buckets
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .listBuckets()
       * ```
       *
       * @example List buckets with options
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .listBuckets({
       *     limit: 10,
       *     offset: 0,
       *     sortColumn: 'created_at',
       *     sortOrder: 'desc',
       *     search: 'prod'
       *   })
       * ```
       */
      listBuckets(options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const queryString = this.listBucketOptionsToQueryString(options);
            const data = yield (0, fetch_1.get)(this.fetch, `${this.url}/bucket${queryString}`, {
              headers: this.headers
            });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Retrieves the details of an existing Storage bucket.
       *
       * @category File Buckets
       * @param id The unique identifier of the bucket you would like to retrieve.
       * @returns Promise with response containing bucket details or error
       *
       * @example Get bucket
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .getBucket('avatars')
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "id": "avatars",
       *     "name": "avatars",
       *     "owner": "",
       *     "public": false,
       *     "file_size_limit": 1024,
       *     "allowed_mime_types": [
       *       "image/png"
       *     ],
       *     "created_at": "2024-05-22T22:26:05.100Z",
       *     "updated_at": "2024-05-22T22:26:05.100Z"
       *   },
       *   "error": null
       * }
       * ```
       */
      getBucket(id) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.get)(this.fetch, `${this.url}/bucket/${id}`, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Creates a new Storage bucket
       *
       * @category File Buckets
       * @param id A unique identifier for the bucket you are creating.
       * @param options.public The visibility of the bucket. Public buckets don't require an authorization token to download objects, but still require a valid token for all other operations. By default, buckets are private.
       * @param options.fileSizeLimit specifies the max file size in bytes that can be uploaded to this bucket.
       * The global file size limit takes precedence over this value.
       * The default value is null, which doesn't set a per bucket file size limit.
       * @param options.allowedMimeTypes specifies the allowed mime types that this bucket can accept during upload.
       * The default value is null, which allows files with all mime types to be uploaded.
       * Each mime type specified can be a wildcard, e.g. image/*, or a specific mime type, e.g. image/png.
       * @param options.type (private-beta) specifies the bucket type. see `BucketType` for more details.
       *   - default bucket type is `STANDARD`
       * @returns Promise with response containing newly created bucket name or error
       *
       * @example Create bucket
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .createBucket('avatars', {
       *     public: false,
       *     allowedMimeTypes: ['image/png'],
       *     fileSizeLimit: 1024
       *   })
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "name": "avatars"
       *   },
       *   "error": null
       * }
       * ```
       */
      createBucket(id_1) {
        return tslib_1.__awaiter(this, arguments, void 0, function* (id, options = {
          public: false
        }) {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/bucket`, {
              id,
              name: id,
              type: options.type,
              public: options.public,
              file_size_limit: options.fileSizeLimit,
              allowed_mime_types: options.allowedMimeTypes
            }, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Updates a Storage bucket
       *
       * @category File Buckets
       * @param id A unique identifier for the bucket you are updating.
       * @param options.public The visibility of the bucket. Public buckets don't require an authorization token to download objects, but still require a valid token for all other operations.
       * @param options.fileSizeLimit specifies the max file size in bytes that can be uploaded to this bucket.
       * The global file size limit takes precedence over this value.
       * The default value is null, which doesn't set a per bucket file size limit.
       * @param options.allowedMimeTypes specifies the allowed mime types that this bucket can accept during upload.
       * The default value is null, which allows files with all mime types to be uploaded.
       * Each mime type specified can be a wildcard, e.g. image/*, or a specific mime type, e.g. image/png.
       * @returns Promise with response containing success message or error
       *
       * @example Update bucket
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .updateBucket('avatars', {
       *     public: false,
       *     allowedMimeTypes: ['image/png'],
       *     fileSizeLimit: 1024
       *   })
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "message": "Successfully updated"
       *   },
       *   "error": null
       * }
       * ```
       */
      updateBucket(id, options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.put)(this.fetch, `${this.url}/bucket/${id}`, {
              id,
              name: id,
              public: options.public,
              file_size_limit: options.fileSizeLimit,
              allowed_mime_types: options.allowedMimeTypes
            }, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Removes all objects inside a single bucket.
       *
       * @category File Buckets
       * @param id The unique identifier of the bucket you would like to empty.
       * @returns Promise with success message or error
       *
       * @example Empty bucket
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .emptyBucket('avatars')
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "message": "Successfully emptied"
       *   },
       *   "error": null
       * }
       * ```
       */
      emptyBucket(id) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/bucket/${id}/empty`, {}, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * Deletes an existing bucket. A bucket can't be deleted with existing objects inside it.
       * You must first `empty()` the bucket.
       *
       * @category File Buckets
       * @param id The unique identifier of the bucket you would like to delete.
       * @returns Promise with success message or error
       *
       * @example Delete bucket
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .deleteBucket('avatars')
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "message": "Successfully deleted"
       *   },
       *   "error": null
       * }
       * ```
       */
      deleteBucket(id) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.remove)(this.fetch, `${this.url}/bucket/${id}`, {}, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      listBucketOptionsToQueryString(options) {
        const params = {};
        if (options) {
          if ("limit" in options) {
            params.limit = String(options.limit);
          }
          if ("offset" in options) {
            params.offset = String(options.offset);
          }
          if (options.search) {
            params.search = options.search;
          }
          if (options.sortColumn) {
            params.sortColumn = options.sortColumn;
          }
          if (options.sortOrder) {
            params.sortOrder = options.sortOrder;
          }
        }
        return Object.keys(params).length > 0 ? "?" + new URLSearchParams(params).toString() : "";
      }
    };
    exports.default = StorageBucketApi;
  }
});

// node_modules/iceberg-js/dist/index.cjs
var require_dist = __commonJS({
  "node_modules/iceberg-js/dist/index.cjs"(exports) {
    "use strict";
    init_define_import_meta_env();
    var IcebergError = class extends Error {
      constructor(message, opts) {
        super(message);
        this.name = "IcebergError";
        this.status = opts.status;
        this.icebergType = opts.icebergType;
        this.icebergCode = opts.icebergCode;
        this.details = opts.details;
        this.isCommitStateUnknown = opts.icebergType === "CommitStateUnknownException" || [500, 502, 504].includes(opts.status) && opts.icebergType?.includes("CommitState") === true;
      }
      /**
       * Returns true if the error is a 404 Not Found error.
       */
      isNotFound() {
        return this.status === 404;
      }
      /**
       * Returns true if the error is a 409 Conflict error.
       */
      isConflict() {
        return this.status === 409;
      }
      /**
       * Returns true if the error is a 419 Authentication Timeout error.
       */
      isAuthenticationTimeout() {
        return this.status === 419;
      }
    };
    function buildUrl(baseUrl, path, query) {
      const url = new URL(path, baseUrl);
      if (query) {
        for (const [key, value] of Object.entries(query)) {
          if (value !== void 0) {
            url.searchParams.set(key, value);
          }
        }
      }
      return url.toString();
    }
    async function buildAuthHeaders(auth) {
      if (!auth || auth.type === "none") {
        return {};
      }
      if (auth.type === "bearer") {
        return { Authorization: `Bearer ${auth.token}` };
      }
      if (auth.type === "header") {
        return { [auth.name]: auth.value };
      }
      if (auth.type === "custom") {
        return await auth.getHeaders();
      }
      return {};
    }
    function createFetchClient(options) {
      const fetchFn = options.fetchImpl ?? globalThis.fetch;
      return {
        async request({
          method,
          path,
          query,
          body,
          headers
        }) {
          const url = buildUrl(options.baseUrl, path, query);
          const authHeaders = await buildAuthHeaders(options.auth);
          const res = await fetchFn(url, {
            method,
            headers: {
              ...body ? { "Content-Type": "application/json" } : {},
              ...authHeaders,
              ...headers
            },
            body: body ? JSON.stringify(body) : void 0
          });
          const text = await res.text();
          const isJson = (res.headers.get("content-type") || "").includes("application/json");
          const data = isJson && text ? JSON.parse(text) : text;
          if (!res.ok) {
            const errBody = isJson ? data : void 0;
            const errorDetail = errBody?.error;
            throw new IcebergError(
              errorDetail?.message ?? `Request failed with status ${res.status}`,
              {
                status: res.status,
                icebergType: errorDetail?.type,
                icebergCode: errorDetail?.code,
                details: errBody
              }
            );
          }
          return { status: res.status, headers: res.headers, data };
        }
      };
    }
    function namespaceToPath(namespace) {
      return namespace.join("");
    }
    var NamespaceOperations = class {
      constructor(client, prefix = "") {
        this.client = client;
        this.prefix = prefix;
      }
      async listNamespaces(parent) {
        const query = parent ? { parent: namespaceToPath(parent.namespace) } : void 0;
        const response = await this.client.request({
          method: "GET",
          path: `${this.prefix}/namespaces`,
          query
        });
        return response.data.namespaces.map((ns) => ({ namespace: ns }));
      }
      async createNamespace(id, metadata) {
        const request = {
          namespace: id.namespace,
          properties: metadata?.properties
        };
        const response = await this.client.request({
          method: "POST",
          path: `${this.prefix}/namespaces`,
          body: request
        });
        return response.data;
      }
      async dropNamespace(id) {
        await this.client.request({
          method: "DELETE",
          path: `${this.prefix}/namespaces/${namespaceToPath(id.namespace)}`
        });
      }
      async loadNamespaceMetadata(id) {
        const response = await this.client.request({
          method: "GET",
          path: `${this.prefix}/namespaces/${namespaceToPath(id.namespace)}`
        });
        return {
          properties: response.data.properties
        };
      }
      async namespaceExists(id) {
        try {
          await this.client.request({
            method: "HEAD",
            path: `${this.prefix}/namespaces/${namespaceToPath(id.namespace)}`
          });
          return true;
        } catch (error) {
          if (error instanceof IcebergError && error.status === 404) {
            return false;
          }
          throw error;
        }
      }
      async createNamespaceIfNotExists(id, metadata) {
        try {
          return await this.createNamespace(id, metadata);
        } catch (error) {
          if (error instanceof IcebergError && error.status === 409) {
            return;
          }
          throw error;
        }
      }
    };
    function namespaceToPath2(namespace) {
      return namespace.join("");
    }
    var TableOperations = class {
      constructor(client, prefix = "", accessDelegation) {
        this.client = client;
        this.prefix = prefix;
        this.accessDelegation = accessDelegation;
      }
      async listTables(namespace) {
        const response = await this.client.request({
          method: "GET",
          path: `${this.prefix}/namespaces/${namespaceToPath2(namespace.namespace)}/tables`
        });
        return response.data.identifiers;
      }
      async createTable(namespace, request) {
        const headers = {};
        if (this.accessDelegation) {
          headers["X-Iceberg-Access-Delegation"] = this.accessDelegation;
        }
        const response = await this.client.request({
          method: "POST",
          path: `${this.prefix}/namespaces/${namespaceToPath2(namespace.namespace)}/tables`,
          body: request,
          headers
        });
        return response.data.metadata;
      }
      async updateTable(id, request) {
        const response = await this.client.request({
          method: "POST",
          path: `${this.prefix}/namespaces/${namespaceToPath2(id.namespace)}/tables/${id.name}`,
          body: request
        });
        return {
          "metadata-location": response.data["metadata-location"],
          metadata: response.data.metadata
        };
      }
      async dropTable(id, options) {
        await this.client.request({
          method: "DELETE",
          path: `${this.prefix}/namespaces/${namespaceToPath2(id.namespace)}/tables/${id.name}`,
          query: { purgeRequested: String(options?.purge ?? false) }
        });
      }
      async loadTable(id) {
        const headers = {};
        if (this.accessDelegation) {
          headers["X-Iceberg-Access-Delegation"] = this.accessDelegation;
        }
        const response = await this.client.request({
          method: "GET",
          path: `${this.prefix}/namespaces/${namespaceToPath2(id.namespace)}/tables/${id.name}`,
          headers
        });
        return response.data.metadata;
      }
      async tableExists(id) {
        const headers = {};
        if (this.accessDelegation) {
          headers["X-Iceberg-Access-Delegation"] = this.accessDelegation;
        }
        try {
          await this.client.request({
            method: "HEAD",
            path: `${this.prefix}/namespaces/${namespaceToPath2(id.namespace)}/tables/${id.name}`,
            headers
          });
          return true;
        } catch (error) {
          if (error instanceof IcebergError && error.status === 404) {
            return false;
          }
          throw error;
        }
      }
      async createTableIfNotExists(namespace, request) {
        try {
          return await this.createTable(namespace, request);
        } catch (error) {
          if (error instanceof IcebergError && error.status === 409) {
            return await this.loadTable({ namespace: namespace.namespace, name: request.name });
          }
          throw error;
        }
      }
    };
    var IcebergRestCatalog = class {
      /**
       * Creates a new Iceberg REST Catalog client.
       *
       * @param options - Configuration options for the catalog client
       */
      constructor(options) {
        let prefix = "v1";
        if (options.catalogName) {
          prefix += `/${options.catalogName}`;
        }
        const baseUrl = options.baseUrl.endsWith("/") ? options.baseUrl : `${options.baseUrl}/`;
        this.client = createFetchClient({
          baseUrl,
          auth: options.auth,
          fetchImpl: options.fetch
        });
        this.accessDelegation = options.accessDelegation?.join(",");
        this.namespaceOps = new NamespaceOperations(this.client, prefix);
        this.tableOps = new TableOperations(this.client, prefix, this.accessDelegation);
      }
      /**
       * Lists all namespaces in the catalog.
       *
       * @param parent - Optional parent namespace to list children under
       * @returns Array of namespace identifiers
       *
       * @example
       * ```typescript
       * // List all top-level namespaces
       * const namespaces = await catalog.listNamespaces();
       *
       * // List namespaces under a parent
       * const children = await catalog.listNamespaces({ namespace: ['analytics'] });
       * ```
       */
      async listNamespaces(parent) {
        return this.namespaceOps.listNamespaces(parent);
      }
      /**
       * Creates a new namespace in the catalog.
       *
       * @param id - Namespace identifier to create
       * @param metadata - Optional metadata properties for the namespace
       * @returns Response containing the created namespace and its properties
       *
       * @example
       * ```typescript
       * const response = await catalog.createNamespace(
       *   { namespace: ['analytics'] },
       *   { properties: { owner: 'data-team' } }
       * );
       * console.log(response.namespace); // ['analytics']
       * console.log(response.properties); // { owner: 'data-team', ... }
       * ```
       */
      async createNamespace(id, metadata) {
        return this.namespaceOps.createNamespace(id, metadata);
      }
      /**
       * Drops a namespace from the catalog.
       *
       * The namespace must be empty (contain no tables) before it can be dropped.
       *
       * @param id - Namespace identifier to drop
       *
       * @example
       * ```typescript
       * await catalog.dropNamespace({ namespace: ['analytics'] });
       * ```
       */
      async dropNamespace(id) {
        await this.namespaceOps.dropNamespace(id);
      }
      /**
       * Loads metadata for a namespace.
       *
       * @param id - Namespace identifier to load
       * @returns Namespace metadata including properties
       *
       * @example
       * ```typescript
       * const metadata = await catalog.loadNamespaceMetadata({ namespace: ['analytics'] });
       * console.log(metadata.properties);
       * ```
       */
      async loadNamespaceMetadata(id) {
        return this.namespaceOps.loadNamespaceMetadata(id);
      }
      /**
       * Lists all tables in a namespace.
       *
       * @param namespace - Namespace identifier to list tables from
       * @returns Array of table identifiers
       *
       * @example
       * ```typescript
       * const tables = await catalog.listTables({ namespace: ['analytics'] });
       * console.log(tables); // [{ namespace: ['analytics'], name: 'events' }, ...]
       * ```
       */
      async listTables(namespace) {
        return this.tableOps.listTables(namespace);
      }
      /**
       * Creates a new table in the catalog.
       *
       * @param namespace - Namespace to create the table in
       * @param request - Table creation request including name, schema, partition spec, etc.
       * @returns Table metadata for the created table
       *
       * @example
       * ```typescript
       * const metadata = await catalog.createTable(
       *   { namespace: ['analytics'] },
       *   {
       *     name: 'events',
       *     schema: {
       *       type: 'struct',
       *       fields: [
       *         { id: 1, name: 'id', type: 'long', required: true },
       *         { id: 2, name: 'timestamp', type: 'timestamp', required: true }
       *       ],
       *       'schema-id': 0
       *     },
       *     'partition-spec': {
       *       'spec-id': 0,
       *       fields: [
       *         { source_id: 2, field_id: 1000, name: 'ts_day', transform: 'day' }
       *       ]
       *     }
       *   }
       * );
       * ```
       */
      async createTable(namespace, request) {
        return this.tableOps.createTable(namespace, request);
      }
      /**
       * Updates an existing table's metadata.
       *
       * Can update the schema, partition spec, or properties of a table.
       *
       * @param id - Table identifier to update
       * @param request - Update request with fields to modify
       * @returns Response containing the metadata location and updated table metadata
       *
       * @example
       * ```typescript
       * const response = await catalog.updateTable(
       *   { namespace: ['analytics'], name: 'events' },
       *   {
       *     properties: { 'read.split.target-size': '134217728' }
       *   }
       * );
       * console.log(response['metadata-location']); // s3://...
       * console.log(response.metadata); // TableMetadata object
       * ```
       */
      async updateTable(id, request) {
        return this.tableOps.updateTable(id, request);
      }
      /**
       * Drops a table from the catalog.
       *
       * @param id - Table identifier to drop
       *
       * @example
       * ```typescript
       * await catalog.dropTable({ namespace: ['analytics'], name: 'events' });
       * ```
       */
      async dropTable(id, options) {
        await this.tableOps.dropTable(id, options);
      }
      /**
       * Loads metadata for a table.
       *
       * @param id - Table identifier to load
       * @returns Table metadata including schema, partition spec, location, etc.
       *
       * @example
       * ```typescript
       * const metadata = await catalog.loadTable({ namespace: ['analytics'], name: 'events' });
       * console.log(metadata.schema);
       * console.log(metadata.location);
       * ```
       */
      async loadTable(id) {
        return this.tableOps.loadTable(id);
      }
      /**
       * Checks if a namespace exists in the catalog.
       *
       * @param id - Namespace identifier to check
       * @returns True if the namespace exists, false otherwise
       *
       * @example
       * ```typescript
       * const exists = await catalog.namespaceExists({ namespace: ['analytics'] });
       * console.log(exists); // true or false
       * ```
       */
      async namespaceExists(id) {
        return this.namespaceOps.namespaceExists(id);
      }
      /**
       * Checks if a table exists in the catalog.
       *
       * @param id - Table identifier to check
       * @returns True if the table exists, false otherwise
       *
       * @example
       * ```typescript
       * const exists = await catalog.tableExists({ namespace: ['analytics'], name: 'events' });
       * console.log(exists); // true or false
       * ```
       */
      async tableExists(id) {
        return this.tableOps.tableExists(id);
      }
      /**
       * Creates a namespace if it does not exist.
       *
       * If the namespace already exists, returns void. If created, returns the response.
       *
       * @param id - Namespace identifier to create
       * @param metadata - Optional metadata properties for the namespace
       * @returns Response containing the created namespace and its properties, or void if it already exists
       *
       * @example
       * ```typescript
       * const response = await catalog.createNamespaceIfNotExists(
       *   { namespace: ['analytics'] },
       *   { properties: { owner: 'data-team' } }
       * );
       * if (response) {
       *   console.log('Created:', response.namespace);
       * } else {
       *   console.log('Already exists');
       * }
       * ```
       */
      async createNamespaceIfNotExists(id, metadata) {
        return this.namespaceOps.createNamespaceIfNotExists(id, metadata);
      }
      /**
       * Creates a table if it does not exist.
       *
       * If the table already exists, returns its metadata instead.
       *
       * @param namespace - Namespace to create the table in
       * @param request - Table creation request including name, schema, partition spec, etc.
       * @returns Table metadata for the created or existing table
       *
       * @example
       * ```typescript
       * const metadata = await catalog.createTableIfNotExists(
       *   { namespace: ['analytics'] },
       *   {
       *     name: 'events',
       *     schema: {
       *       type: 'struct',
       *       fields: [
       *         { id: 1, name: 'id', type: 'long', required: true },
       *         { id: 2, name: 'timestamp', type: 'timestamp', required: true }
       *       ],
       *       'schema-id': 0
       *     }
       *   }
       * );
       * ```
       */
      async createTableIfNotExists(namespace, request) {
        return this.tableOps.createTableIfNotExists(namespace, request);
      }
    };
    var DECIMAL_REGEX = /^decimal\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)$/;
    var FIXED_REGEX = /^fixed\s*\[\s*(\d+)\s*\]$/;
    function parseDecimalType(type) {
      const match = type.match(DECIMAL_REGEX);
      if (!match) return null;
      return {
        precision: parseInt(match[1], 10),
        scale: parseInt(match[2], 10)
      };
    }
    function parseFixedType(type) {
      const match = type.match(FIXED_REGEX);
      if (!match) return null;
      return {
        length: parseInt(match[1], 10)
      };
    }
    function isDecimalType(type) {
      return DECIMAL_REGEX.test(type);
    }
    function isFixedType(type) {
      return FIXED_REGEX.test(type);
    }
    function typesEqual(a, b) {
      const decimalA = parseDecimalType(a);
      const decimalB = parseDecimalType(b);
      if (decimalA && decimalB) {
        return decimalA.precision === decimalB.precision && decimalA.scale === decimalB.scale;
      }
      const fixedA = parseFixedType(a);
      const fixedB = parseFixedType(b);
      if (fixedA && fixedB) {
        return fixedA.length === fixedB.length;
      }
      return a === b;
    }
    function getCurrentSchema(metadata) {
      return metadata.schemas.find((s) => s["schema-id"] === metadata["current-schema-id"]);
    }
    exports.IcebergError = IcebergError;
    exports.IcebergRestCatalog = IcebergRestCatalog;
    exports.getCurrentSchema = getCurrentSchema;
    exports.isDecimalType = isDecimalType;
    exports.isFixedType = isFixedType;
    exports.parseDecimalType = parseDecimalType;
    exports.parseFixedType = parseFixedType;
    exports.typesEqual = typesEqual;
  }
});

// node_modules/@supabase/storage-js/dist/main/packages/StorageAnalyticsClient.js
var require_StorageAnalyticsClient = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/packages/StorageAnalyticsClient.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var iceberg_js_1 = require_dist();
    var constants_1 = require_constants2();
    var errors_1 = require_errors();
    var fetch_1 = require_fetch();
    var helpers_1 = require_helpers();
    var StorageAnalyticsClient = class {
      /**
       * @alpha
       *
       * Creates a new StorageAnalyticsClient instance
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Analytics Buckets
       * @param url - The base URL for the storage API
       * @param headers - HTTP headers to include in requests
       * @param fetch - Optional custom fetch implementation
       *
       * @example
       * ```typescript
       * const client = new StorageAnalyticsClient(url, headers)
       * ```
       */
      constructor(url, headers = {}, fetch2) {
        this.shouldThrowOnError = false;
        this.url = url.replace(/\/$/, "");
        this.headers = Object.assign(Object.assign({}, constants_1.DEFAULT_HEADERS), headers);
        this.fetch = (0, helpers_1.resolveFetch)(fetch2);
      }
      /**
       * @alpha
       *
       * Enable throwing errors instead of returning them in the response
       * When enabled, failed operations will throw instead of returning { data: null, error }
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Analytics Buckets
       * @returns This instance for method chaining
       */
      throwOnError() {
        this.shouldThrowOnError = true;
        return this;
      }
      /**
       * @alpha
       *
       * Creates a new analytics bucket using Iceberg tables
       * Analytics buckets are optimized for analytical queries and data processing
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Analytics Buckets
       * @param name A unique name for the bucket you are creating
       * @returns Promise with response containing newly created analytics bucket or error
       *
       * @example Create analytics bucket
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .analytics
       *   .createBucket('analytics-data')
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "name": "analytics-data",
       *     "type": "ANALYTICS",
       *     "format": "iceberg",
       *     "created_at": "2024-05-22T22:26:05.100Z",
       *     "updated_at": "2024-05-22T22:26:05.100Z"
       *   },
       *   "error": null
       * }
       * ```
       */
      createBucket(name) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/bucket`, { name }, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * @alpha
       *
       * Retrieves the details of all Analytics Storage buckets within an existing project
       * Only returns buckets of type 'ANALYTICS'
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Analytics Buckets
       * @param options Query parameters for listing buckets
       * @param options.limit Maximum number of buckets to return
       * @param options.offset Number of buckets to skip
       * @param options.sortColumn Column to sort by ('name', 'created_at', 'updated_at')
       * @param options.sortOrder Sort order ('asc' or 'desc')
       * @param options.search Search term to filter bucket names
       * @returns Promise with response containing array of analytics buckets or error
       *
       * @example List analytics buckets
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .analytics
       *   .listBuckets({
       *     limit: 10,
       *     offset: 0,
       *     sortColumn: 'created_at',
       *     sortOrder: 'desc'
       *   })
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": [
       *     {
       *       "name": "analytics-data",
       *       "type": "ANALYTICS",
       *       "format": "iceberg",
       *       "created_at": "2024-05-22T22:26:05.100Z",
       *       "updated_at": "2024-05-22T22:26:05.100Z"
       *     }
       *   ],
       *   "error": null
       * }
       * ```
       */
      listBuckets(options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const queryParams = new URLSearchParams();
            if ((options === null || options === void 0 ? void 0 : options.limit) !== void 0)
              queryParams.set("limit", options.limit.toString());
            if ((options === null || options === void 0 ? void 0 : options.offset) !== void 0)
              queryParams.set("offset", options.offset.toString());
            if (options === null || options === void 0 ? void 0 : options.sortColumn)
              queryParams.set("sortColumn", options.sortColumn);
            if (options === null || options === void 0 ? void 0 : options.sortOrder)
              queryParams.set("sortOrder", options.sortOrder);
            if (options === null || options === void 0 ? void 0 : options.search)
              queryParams.set("search", options.search);
            const queryString = queryParams.toString();
            const url = queryString ? `${this.url}/bucket?${queryString}` : `${this.url}/bucket`;
            const data = yield (0, fetch_1.get)(this.fetch, url, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * @alpha
       *
       * Deletes an existing analytics bucket
       * A bucket can't be deleted with existing objects inside it
       * You must first empty the bucket before deletion
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Analytics Buckets
       * @param bucketName The unique identifier of the bucket you would like to delete
       * @returns Promise with response containing success message or error
       *
       * @example Delete analytics bucket
       * ```js
       * const { data, error } = await supabase
       *   .storage
       *   .analytics
       *   .deleteBucket('analytics-data')
       * ```
       *
       * Response:
       * ```json
       * {
       *   "data": {
       *     "message": "Successfully deleted"
       *   },
       *   "error": null
       * }
       * ```
       */
      deleteBucket(bucketName) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.remove)(this.fetch, `${this.url}/bucket/${bucketName}`, {}, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /**
       * @alpha
       *
       * Get an Iceberg REST Catalog client configured for a specific analytics bucket
       * Use this to perform advanced table and namespace operations within the bucket
       * The returned client provides full access to the Apache Iceberg REST Catalog API
       * with the Supabase `{ data, error }` pattern for consistent error handling on all operations.
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Analytics Buckets
       * @param bucketName - The name of the analytics bucket (warehouse) to connect to
       * @returns The wrapped Iceberg catalog client
       * @throws {StorageError} If the bucket name is invalid
       *
       * @example Get catalog and create table
       * ```js
       * // First, create an analytics bucket
       * const { data: bucket, error: bucketError } = await supabase
       *   .storage
       *   .analytics
       *   .createBucket('analytics-data')
       *
       * // Get the Iceberg catalog for that bucket
       * const catalog = supabase.storage.analytics.from('analytics-data')
       *
       * // Create a namespace
       * const { error: nsError } = await catalog.createNamespace({ namespace: ['default'] })
       *
       * // Create a table with schema
       * const { data: tableMetadata, error: tableError } = await catalog.createTable(
       *   { namespace: ['default'] },
       *   {
       *     name: 'events',
       *     schema: {
       *       type: 'struct',
       *       fields: [
       *         { id: 1, name: 'id', type: 'long', required: true },
       *         { id: 2, name: 'timestamp', type: 'timestamp', required: true },
       *         { id: 3, name: 'user_id', type: 'string', required: false }
       *       ],
       *       'schema-id': 0,
       *       'identifier-field-ids': [1]
       *     },
       *     'partition-spec': {
       *       'spec-id': 0,
       *       fields: []
       *     },
       *     'write-order': {
       *       'order-id': 0,
       *       fields: []
       *     },
       *     properties: {
       *       'write.format.default': 'parquet'
       *     }
       *   }
       * )
       * ```
       *
       * @example List tables in namespace
       * ```js
       * const catalog = supabase.storage.analytics.from('analytics-data')
       *
       * // List all tables in the default namespace
       * const { data: tables, error: listError } = await catalog.listTables({ namespace: ['default'] })
       * if (listError) {
       *   if (listError.isNotFound()) {
       *     console.log('Namespace not found')
       *   }
       *   return
       * }
       * console.log(tables) // [{ namespace: ['default'], name: 'events' }]
       * ```
       *
       * @example Working with namespaces
       * ```js
       * const catalog = supabase.storage.analytics.from('analytics-data')
       *
       * // List all namespaces
       * const { data: namespaces } = await catalog.listNamespaces()
       *
       * // Create namespace with properties
       * await catalog.createNamespace(
       *   { namespace: ['production'] },
       *   { properties: { owner: 'data-team', env: 'prod' } }
       * )
       * ```
       *
       * @example Cleanup operations
       * ```js
       * const catalog = supabase.storage.analytics.from('analytics-data')
       *
       * // Drop table with purge option (removes all data)
       * const { error: dropError } = await catalog.dropTable(
       *   { namespace: ['default'], name: 'events' },
       *   { purge: true }
       * )
       *
       * if (dropError?.isNotFound()) {
       *   console.log('Table does not exist')
       * }
       *
       * // Drop namespace (must be empty)
       * await catalog.dropNamespace({ namespace: ['default'] })
       * ```
       *
       * @remarks
       * This method provides a bridge between Supabase's bucket management and the standard
       * Apache Iceberg REST Catalog API. The bucket name maps to the Iceberg warehouse parameter.
       * All authentication and configuration is handled automatically using your Supabase credentials.
       *
       * **Error Handling**: Invalid bucket names throw immediately. All catalog
       * operations return `{ data, error }` where errors are `IcebergError` instances from iceberg-js.
       * Use helper methods like `error.isNotFound()` or check `error.status` for specific error handling.
       * Use `.throwOnError()` on the analytics client if you prefer exceptions for catalog operations.
       *
       * **Cleanup Operations**: When using `dropTable`, the `purge: true` option permanently
       * deletes all table data. Without it, the table is marked as deleted but data remains.
       *
       * **Library Dependency**: The returned catalog wraps `IcebergRestCatalog` from iceberg-js.
       * For complete API documentation and advanced usage, refer to the
       * [iceberg-js documentation](https://supabase.github.io/iceberg-js/).
       */
      from(bucketName) {
        if (!(0, helpers_1.isValidBucketName)(bucketName)) {
          throw new errors_1.StorageError("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");
        }
        const catalog = new iceberg_js_1.IcebergRestCatalog({
          baseUrl: this.url,
          catalogName: bucketName,
          // Maps to the warehouse parameter in Supabase's implementation
          auth: {
            type: "custom",
            getHeaders: () => tslib_1.__awaiter(this, void 0, void 0, function* () {
              return this.headers;
            })
          },
          fetch: this.fetch
        });
        const shouldThrowOnError = this.shouldThrowOnError;
        const wrappedCatalog = new Proxy(catalog, {
          get(target, prop) {
            const value = target[prop];
            if (typeof value !== "function") {
              return value;
            }
            return (...args) => tslib_1.__awaiter(this, void 0, void 0, function* () {
              try {
                const data = yield value.apply(target, args);
                return { data, error: null };
              } catch (error) {
                if (shouldThrowOnError) {
                  throw error;
                }
                return { data: null, error };
              }
            });
          }
        });
        return wrappedCatalog;
      }
    };
    exports.default = StorageAnalyticsClient;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/vectors/constants.js
var require_constants3 = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/vectors/constants.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DEFAULT_HEADERS = void 0;
    var version_1 = require_version2();
    exports.DEFAULT_HEADERS = {
      "X-Client-Info": `storage-js/${version_1.version}`,
      "Content-Type": "application/json"
    };
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/vectors/errors.js
var require_errors2 = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/vectors/errors.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.StorageVectorsErrorCode = exports.StorageVectorsUnknownError = exports.StorageVectorsApiError = exports.StorageVectorsError = void 0;
    exports.isStorageVectorsError = isStorageVectorsError;
    var StorageVectorsError = class extends Error {
      constructor(message) {
        super(message);
        this.__isStorageVectorsError = true;
        this.name = "StorageVectorsError";
      }
    };
    exports.StorageVectorsError = StorageVectorsError;
    function isStorageVectorsError(error) {
      return typeof error === "object" && error !== null && "__isStorageVectorsError" in error;
    }
    var StorageVectorsApiError = class extends StorageVectorsError {
      constructor(message, status, statusCode) {
        super(message);
        this.name = "StorageVectorsApiError";
        this.status = status;
        this.statusCode = statusCode;
      }
      toJSON() {
        return {
          name: this.name,
          message: this.message,
          status: this.status,
          statusCode: this.statusCode
        };
      }
    };
    exports.StorageVectorsApiError = StorageVectorsApiError;
    var StorageVectorsUnknownError = class extends StorageVectorsError {
      constructor(message, originalError) {
        super(message);
        this.name = "StorageVectorsUnknownError";
        this.originalError = originalError;
      }
    };
    exports.StorageVectorsUnknownError = StorageVectorsUnknownError;
    var StorageVectorsErrorCode;
    (function(StorageVectorsErrorCode2) {
      StorageVectorsErrorCode2["InternalError"] = "InternalError";
      StorageVectorsErrorCode2["S3VectorConflictException"] = "S3VectorConflictException";
      StorageVectorsErrorCode2["S3VectorNotFoundException"] = "S3VectorNotFoundException";
      StorageVectorsErrorCode2["S3VectorBucketNotEmpty"] = "S3VectorBucketNotEmpty";
      StorageVectorsErrorCode2["S3VectorMaxBucketsExceeded"] = "S3VectorMaxBucketsExceeded";
      StorageVectorsErrorCode2["S3VectorMaxIndexesExceeded"] = "S3VectorMaxIndexesExceeded";
    })(StorageVectorsErrorCode || (exports.StorageVectorsErrorCode = StorageVectorsErrorCode = {}));
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/vectors/helpers.js
var require_helpers2 = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/vectors/helpers.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateVectorDimension = exports.normalizeToFloat32 = exports.isPlainObject = exports.resolveResponse = exports.resolveFetch = void 0;
    var resolveFetch = (customFetch) => {
      if (customFetch) {
        return (...args) => customFetch(...args);
      }
      return (...args) => fetch(...args);
    };
    exports.resolveFetch = resolveFetch;
    var resolveResponse = () => {
      return Response;
    };
    exports.resolveResponse = resolveResponse;
    var isPlainObject = (value) => {
      if (typeof value !== "object" || value === null) {
        return false;
      }
      const prototype = Object.getPrototypeOf(value);
      return (prototype === null || prototype === Object.prototype || Object.getPrototypeOf(prototype) === null) && !(Symbol.toStringTag in value) && !(Symbol.iterator in value);
    };
    exports.isPlainObject = isPlainObject;
    var normalizeToFloat32 = (values) => {
      return Array.from(new Float32Array(values));
    };
    exports.normalizeToFloat32 = normalizeToFloat32;
    var validateVectorDimension = (vector, expectedDimension) => {
      if (expectedDimension !== void 0 && vector.float32.length !== expectedDimension) {
        throw new Error(`Vector dimension mismatch: expected ${expectedDimension}, got ${vector.float32.length}`);
      }
    };
    exports.validateVectorDimension = validateVectorDimension;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/vectors/fetch.js
var require_fetch2 = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/vectors/fetch.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.get = get;
    exports.post = post;
    exports.put = put;
    exports.remove = remove;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var errors_1 = require_errors2();
    var helpers_1 = require_helpers2();
    var _getErrorMessage = (err) => err.msg || err.message || err.error_description || err.error || JSON.stringify(err);
    var handleError = (error, reject, options) => tslib_1.__awaiter(void 0, void 0, void 0, function* () {
      const isResponseLike = error && typeof error === "object" && "status" in error && "ok" in error && typeof error.status === "number";
      if (isResponseLike && !(options === null || options === void 0 ? void 0 : options.noResolveJson)) {
        const status = error.status || 500;
        const responseError = error;
        if (typeof responseError.json === "function") {
          responseError.json().then((err) => {
            const statusCode = (err === null || err === void 0 ? void 0 : err.statusCode) || (err === null || err === void 0 ? void 0 : err.code) || status + "";
            reject(new errors_1.StorageVectorsApiError(_getErrorMessage(err), status, statusCode));
          }).catch(() => {
            const statusCode = status + "";
            const message = responseError.statusText || `HTTP ${status} error`;
            reject(new errors_1.StorageVectorsApiError(message, status, statusCode));
          });
        } else {
          const statusCode = status + "";
          const message = responseError.statusText || `HTTP ${status} error`;
          reject(new errors_1.StorageVectorsApiError(message, status, statusCode));
        }
      } else {
        reject(new errors_1.StorageVectorsUnknownError(_getErrorMessage(error), error));
      }
    });
    var _getRequestParams = (method, options, parameters, body) => {
      const params = { method, headers: (options === null || options === void 0 ? void 0 : options.headers) || {} };
      if (method === "GET" || !body) {
        return params;
      }
      if ((0, helpers_1.isPlainObject)(body)) {
        params.headers = Object.assign({ "Content-Type": "application/json" }, options === null || options === void 0 ? void 0 : options.headers);
        params.body = JSON.stringify(body);
      } else {
        params.body = body;
      }
      return Object.assign(Object.assign({}, params), parameters);
    };
    function _handleRequest(fetcher, method, url, options, parameters, body) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return new Promise((resolve2, reject) => {
          fetcher(url, _getRequestParams(method, options, parameters, body)).then((result) => {
            if (!result.ok)
              throw result;
            if (options === null || options === void 0 ? void 0 : options.noResolveJson)
              return result;
            const contentType = result.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
              return {};
            }
            return result.json();
          }).then((data) => resolve2(data)).catch((error) => handleError(error, reject, options));
        });
      });
    }
    function get(fetcher, url, options, parameters) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return _handleRequest(fetcher, "GET", url, options, parameters);
      });
    }
    function post(fetcher, url, body, options, parameters) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return _handleRequest(fetcher, "POST", url, options, parameters, body);
      });
    }
    function put(fetcher, url, body, options, parameters) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return _handleRequest(fetcher, "PUT", url, options, parameters, body);
      });
    }
    function remove(fetcher, url, body, options, parameters) {
      return tslib_1.__awaiter(this, void 0, void 0, function* () {
        return _handleRequest(fetcher, "DELETE", url, options, parameters, body);
      });
    }
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/vectors/VectorIndexApi.js
var require_VectorIndexApi = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/vectors/VectorIndexApi.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var constants_1 = require_constants3();
    var errors_1 = require_errors2();
    var fetch_1 = require_fetch2();
    var helpers_1 = require_helpers2();
    var VectorIndexApi = class {
      /** Creates a new VectorIndexApi instance */
      constructor(url, headers = {}, fetch2) {
        this.shouldThrowOnError = false;
        this.url = url.replace(/\/$/, "");
        this.headers = Object.assign(Object.assign({}, constants_1.DEFAULT_HEADERS), headers);
        this.fetch = (0, helpers_1.resolveFetch)(fetch2);
      }
      /** Enable throwing errors instead of returning them in the response */
      throwOnError() {
        this.shouldThrowOnError = true;
        return this;
      }
      /** Creates a new vector index within a bucket */
      createIndex(options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/CreateIndex`, options, {
              headers: this.headers
            });
            return { data: data || {}, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /** Retrieves metadata for a specific vector index */
      getIndex(vectorBucketName, indexName) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/GetIndex`, { vectorBucketName, indexName }, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /** Lists vector indexes within a bucket with optional filtering and pagination */
      listIndexes(options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/ListIndexes`, options, {
              headers: this.headers
            });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /** Deletes a vector index and all its data */
      deleteIndex(vectorBucketName, indexName) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/DeleteIndex`, { vectorBucketName, indexName }, { headers: this.headers });
            return { data: data || {}, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
    };
    exports.default = VectorIndexApi;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/vectors/VectorDataApi.js
var require_VectorDataApi = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/vectors/VectorDataApi.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var constants_1 = require_constants3();
    var errors_1 = require_errors2();
    var fetch_1 = require_fetch2();
    var helpers_1 = require_helpers2();
    var VectorDataApi = class {
      /** Creates a new VectorDataApi instance */
      constructor(url, headers = {}, fetch2) {
        this.shouldThrowOnError = false;
        this.url = url.replace(/\/$/, "");
        this.headers = Object.assign(Object.assign({}, constants_1.DEFAULT_HEADERS), headers);
        this.fetch = (0, helpers_1.resolveFetch)(fetch2);
      }
      /** Enable throwing errors instead of returning them in the response */
      throwOnError() {
        this.shouldThrowOnError = true;
        return this;
      }
      /** Inserts or updates vectors in batch (1-500 per request) */
      putVectors(options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            if (options.vectors.length < 1 || options.vectors.length > 500) {
              throw new Error("Vector batch size must be between 1 and 500 items");
            }
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/PutVectors`, options, {
              headers: this.headers
            });
            return { data: data || {}, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /** Retrieves vectors by their keys in batch */
      getVectors(options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/GetVectors`, options, {
              headers: this.headers
            });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /** Lists vectors in an index with pagination */
      listVectors(options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            if (options.segmentCount !== void 0) {
              if (options.segmentCount < 1 || options.segmentCount > 16) {
                throw new Error("segmentCount must be between 1 and 16");
              }
              if (options.segmentIndex !== void 0) {
                if (options.segmentIndex < 0 || options.segmentIndex >= options.segmentCount) {
                  throw new Error(`segmentIndex must be between 0 and ${options.segmentCount - 1}`);
                }
              }
            }
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/ListVectors`, options, {
              headers: this.headers
            });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /** Queries for similar vectors using approximate nearest neighbor search */
      queryVectors(options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/QueryVectors`, options, {
              headers: this.headers
            });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /** Deletes vectors by their keys in batch (1-500 per request) */
      deleteVectors(options) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            if (options.keys.length < 1 || options.keys.length > 500) {
              throw new Error("Keys batch size must be between 1 and 500 items");
            }
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/DeleteVectors`, options, {
              headers: this.headers
            });
            return { data: data || {}, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
    };
    exports.default = VectorDataApi;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/vectors/VectorBucketApi.js
var require_VectorBucketApi = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/vectors/VectorBucketApi.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var constants_1 = require_constants3();
    var errors_1 = require_errors2();
    var fetch_1 = require_fetch2();
    var helpers_1 = require_helpers2();
    var VectorBucketApi = class {
      /** Creates a new VectorBucketApi instance */
      constructor(url, headers = {}, fetch2) {
        this.shouldThrowOnError = false;
        this.url = url.replace(/\/$/, "");
        this.headers = Object.assign(Object.assign({}, constants_1.DEFAULT_HEADERS), headers);
        this.fetch = (0, helpers_1.resolveFetch)(fetch2);
      }
      /** Enable throwing errors instead of returning them in the response */
      throwOnError() {
        this.shouldThrowOnError = true;
        return this;
      }
      /** Creates a new vector bucket */
      createBucket(vectorBucketName) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/CreateVectorBucket`, { vectorBucketName }, { headers: this.headers });
            return { data: data || {}, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /** Retrieves metadata for a specific vector bucket */
      getBucket(vectorBucketName) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/GetVectorBucket`, { vectorBucketName }, { headers: this.headers });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /** Lists vector buckets with optional filtering and pagination */
      listBuckets() {
        return tslib_1.__awaiter(this, arguments, void 0, function* (options = {}) {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/ListVectorBuckets`, options, {
              headers: this.headers
            });
            return { data, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
      /** Deletes a vector bucket (must be empty first) */
      deleteBucket(vectorBucketName) {
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          try {
            const data = yield (0, fetch_1.post)(this.fetch, `${this.url}/DeleteVectorBucket`, { vectorBucketName }, { headers: this.headers });
            return { data: data || {}, error: null };
          } catch (error) {
            if (this.shouldThrowOnError) {
              throw error;
            }
            if ((0, errors_1.isStorageVectorsError)(error)) {
              return { data: null, error };
            }
            throw error;
          }
        });
      }
    };
    exports.default = VectorBucketApi;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/vectors/StorageVectorsClient.js
var require_StorageVectorsClient = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/vectors/StorageVectorsClient.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.VectorIndexScope = exports.VectorBucketScope = exports.StorageVectorsClient = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var VectorIndexApi_1 = tslib_1.__importDefault(require_VectorIndexApi());
    var VectorDataApi_1 = tslib_1.__importDefault(require_VectorDataApi());
    var VectorBucketApi_1 = tslib_1.__importDefault(require_VectorBucketApi());
    var StorageVectorsClient = class extends VectorBucketApi_1.default {
      /**
       * @alpha
       *
       * Creates a StorageVectorsClient that can manage buckets, indexes, and vectors.
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param url - Base URL of the Storage Vectors REST API.
       * @param options.headers - Optional headers (for example `Authorization`) applied to every request.
       * @param options.fetch - Optional custom `fetch` implementation for non-browser runtimes.
       *
       * @example
       * ```typescript
       * const client = new StorageVectorsClient(url, options)
       * ```
       */
      constructor(url, options = {}) {
        super(url, options.headers || {}, options.fetch);
      }
      /**
       *
       * @alpha
       *
       * Access operations for a specific vector bucket
       * Returns a scoped client for index and vector operations within the bucket
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param vectorBucketName - Name of the vector bucket
       * @returns Bucket-scoped client with index and vector operations
       *
       * @example
       * ```typescript
       * const bucket = supabase.storage.vectors.from('embeddings-prod')
       * ```
       */
      from(vectorBucketName) {
        return new VectorBucketScope(this.url, this.headers, vectorBucketName, this.fetch);
      }
      /**
       *
       * @alpha
       *
       * Creates a new vector bucket
       * Vector buckets are containers for vector indexes and their data
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param vectorBucketName - Unique name for the vector bucket
       * @returns Promise with empty response on success or error
       *
       * @example
       * ```typescript
       * const { data, error } = await supabase
       *   .storage
       *   .vectors
       *   .createBucket('embeddings-prod')
       * ```
       */
      createBucket(vectorBucketName) {
        const _super = Object.create(null, {
          createBucket: { get: () => super.createBucket }
        });
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return _super.createBucket.call(this, vectorBucketName);
        });
      }
      /**
       *
       * @alpha
       *
       * Retrieves metadata for a specific vector bucket
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param vectorBucketName - Name of the vector bucket
       * @returns Promise with bucket metadata or error
       *
       * @example
       * ```typescript
       * const { data, error } = await supabase
       *   .storage
       *   .vectors
       *   .getBucket('embeddings-prod')
       *
       * console.log('Bucket created:', data?.vectorBucket.creationTime)
       * ```
       */
      getBucket(vectorBucketName) {
        const _super = Object.create(null, {
          getBucket: { get: () => super.getBucket }
        });
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return _super.getBucket.call(this, vectorBucketName);
        });
      }
      /**
       *
       * @alpha
       *
       * Lists all vector buckets with optional filtering and pagination
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param options - Optional filters (prefix, maxResults, nextToken)
       * @returns Promise with list of buckets or error
       *
       * @example
       * ```typescript
       * const { data, error } = await supabase
       *   .storage
       *   .vectors
       *   .listBuckets({ prefix: 'embeddings-' })
       *
       * data?.vectorBuckets.forEach(bucket => {
       *   console.log(bucket.vectorBucketName)
       * })
       * ```
       */
      listBuckets() {
        const _super = Object.create(null, {
          listBuckets: { get: () => super.listBuckets }
        });
        return tslib_1.__awaiter(this, arguments, void 0, function* (options = {}) {
          return _super.listBuckets.call(this, options);
        });
      }
      /**
       *
       * @alpha
       *
       * Deletes a vector bucket (bucket must be empty)
       * All indexes must be deleted before deleting the bucket
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param vectorBucketName - Name of the vector bucket to delete
       * @returns Promise with empty response on success or error
       *
       * @example
       * ```typescript
       * const { data, error } = await supabase
       *   .storage
       *   .vectors
       *   .deleteBucket('embeddings-old')
       * ```
       */
      deleteBucket(vectorBucketName) {
        const _super = Object.create(null, {
          deleteBucket: { get: () => super.deleteBucket }
        });
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return _super.deleteBucket.call(this, vectorBucketName);
        });
      }
    };
    exports.StorageVectorsClient = StorageVectorsClient;
    var VectorBucketScope = class extends VectorIndexApi_1.default {
      /**
       * @alpha
       *
       * Creates a helper that automatically scopes all index operations to the provided bucket.
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @example
       * ```typescript
       * const bucket = supabase.storage.vectors.from('embeddings-prod')
       * ```
       */
      constructor(url, headers, vectorBucketName, fetch2) {
        super(url, headers, fetch2);
        this.vectorBucketName = vectorBucketName;
      }
      /**
       *
       * @alpha
       *
       * Creates a new vector index in this bucket
       * Convenience method that automatically includes the bucket name
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param options - Index configuration (vectorBucketName is automatically set)
       * @returns Promise with empty response on success or error
       *
       * @example
       * ```typescript
       * const bucket = supabase.storage.vectors.from('embeddings-prod')
       * await bucket.createIndex({
       *   indexName: 'documents-openai',
       *   dataType: 'float32',
       *   dimension: 1536,
       *   distanceMetric: 'cosine',
       *   metadataConfiguration: {
       *     nonFilterableMetadataKeys: ['raw_text']
       *   }
       * })
       * ```
       */
      createIndex(options) {
        const _super = Object.create(null, {
          createIndex: { get: () => super.createIndex }
        });
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return _super.createIndex.call(this, Object.assign(Object.assign({}, options), { vectorBucketName: this.vectorBucketName }));
        });
      }
      /**
       *
       * @alpha
       *
       * Lists indexes in this bucket
       * Convenience method that automatically includes the bucket name
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param options - Listing options (vectorBucketName is automatically set)
       * @returns Promise with response containing indexes array and pagination token or error
       *
       * @example
       * ```typescript
       * const bucket = supabase.storage.vectors.from('embeddings-prod')
       * const { data } = await bucket.listIndexes({ prefix: 'documents-' })
       * ```
       */
      listIndexes() {
        const _super = Object.create(null, {
          listIndexes: { get: () => super.listIndexes }
        });
        return tslib_1.__awaiter(this, arguments, void 0, function* (options = {}) {
          return _super.listIndexes.call(this, Object.assign(Object.assign({}, options), { vectorBucketName: this.vectorBucketName }));
        });
      }
      /**
       *
       * @alpha
       *
       * Retrieves metadata for a specific index in this bucket
       * Convenience method that automatically includes the bucket name
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param indexName - Name of the index to retrieve
       * @returns Promise with index metadata or error
       *
       * @example
       * ```typescript
       * const bucket = supabase.storage.vectors.from('embeddings-prod')
       * const { data } = await bucket.getIndex('documents-openai')
       * console.log('Dimension:', data?.index.dimension)
       * ```
       */
      getIndex(indexName) {
        const _super = Object.create(null, {
          getIndex: { get: () => super.getIndex }
        });
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return _super.getIndex.call(this, this.vectorBucketName, indexName);
        });
      }
      /**
       *
       * @alpha
       *
       * Deletes an index from this bucket
       * Convenience method that automatically includes the bucket name
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param indexName - Name of the index to delete
       * @returns Promise with empty response on success or error
       *
       * @example
       * ```typescript
       * const bucket = supabase.storage.vectors.from('embeddings-prod')
       * await bucket.deleteIndex('old-index')
       * ```
       */
      deleteIndex(indexName) {
        const _super = Object.create(null, {
          deleteIndex: { get: () => super.deleteIndex }
        });
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return _super.deleteIndex.call(this, this.vectorBucketName, indexName);
        });
      }
      /**
       *
       * @alpha
       *
       * Access operations for a specific index within this bucket
       * Returns a scoped client for vector data operations
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param indexName - Name of the index
       * @returns Index-scoped client with vector data operations
       *
       * @example
       * ```typescript
       * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
       *
       * // Insert vectors
       * await index.putVectors({
       *   vectors: [
       *     { key: 'doc-1', data: { float32: [...] }, metadata: { title: 'Intro' } }
       *   ]
       * })
       *
       * // Query similar vectors
       * const { data } = await index.queryVectors({
       *   queryVector: { float32: [...] },
       *   topK: 5
       * })
       * ```
       */
      index(indexName) {
        return new VectorIndexScope(this.url, this.headers, this.vectorBucketName, indexName, this.fetch);
      }
    };
    exports.VectorBucketScope = VectorBucketScope;
    var VectorIndexScope = class extends VectorDataApi_1.default {
      /**
       *
       * @alpha
       *
       * Creates a helper that automatically scopes all vector operations to the provided bucket/index names.
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @example
       * ```typescript
       * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
       * ```
       */
      constructor(url, headers, vectorBucketName, indexName, fetch2) {
        super(url, headers, fetch2);
        this.vectorBucketName = vectorBucketName;
        this.indexName = indexName;
      }
      /**
       *
       * @alpha
       *
       * Inserts or updates vectors in this index
       * Convenience method that automatically includes bucket and index names
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param options - Vector insertion options (bucket and index names automatically set)
       * @returns Promise with empty response on success or error
       *
       * @example
       * ```typescript
       * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
       * await index.putVectors({
       *   vectors: [
       *     {
       *       key: 'doc-1',
       *       data: { float32: [0.1, 0.2, ...] },
       *       metadata: { title: 'Introduction', page: 1 }
       *     }
       *   ]
       * })
       * ```
       */
      putVectors(options) {
        const _super = Object.create(null, {
          putVectors: { get: () => super.putVectors }
        });
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return _super.putVectors.call(this, Object.assign(Object.assign({}, options), { vectorBucketName: this.vectorBucketName, indexName: this.indexName }));
        });
      }
      /**
       *
       * @alpha
       *
       * Retrieves vectors by keys from this index
       * Convenience method that automatically includes bucket and index names
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param options - Vector retrieval options (bucket and index names automatically set)
       * @returns Promise with response containing vectors array or error
       *
       * @example
       * ```typescript
       * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
       * const { data } = await index.getVectors({
       *   keys: ['doc-1', 'doc-2'],
       *   returnMetadata: true
       * })
       * ```
       */
      getVectors(options) {
        const _super = Object.create(null, {
          getVectors: { get: () => super.getVectors }
        });
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return _super.getVectors.call(this, Object.assign(Object.assign({}, options), { vectorBucketName: this.vectorBucketName, indexName: this.indexName }));
        });
      }
      /**
       *
       * @alpha
       *
       * Lists vectors in this index with pagination
       * Convenience method that automatically includes bucket and index names
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param options - Listing options (bucket and index names automatically set)
       * @returns Promise with response containing vectors array and pagination token or error
       *
       * @example
       * ```typescript
       * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
       * const { data } = await index.listVectors({
       *   maxResults: 500,
       *   returnMetadata: true
       * })
       * ```
       */
      listVectors() {
        const _super = Object.create(null, {
          listVectors: { get: () => super.listVectors }
        });
        return tslib_1.__awaiter(this, arguments, void 0, function* (options = {}) {
          return _super.listVectors.call(this, Object.assign(Object.assign({}, options), { vectorBucketName: this.vectorBucketName, indexName: this.indexName }));
        });
      }
      /**
       *
       * @alpha
       *
       * Queries for similar vectors in this index
       * Convenience method that automatically includes bucket and index names
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param options - Query options (bucket and index names automatically set)
       * @returns Promise with response containing matches array of similar vectors ordered by distance or error
       *
       * @example
       * ```typescript
       * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
       * const { data } = await index.queryVectors({
       *   queryVector: { float32: [0.1, 0.2, ...] },
       *   topK: 5,
       *   filter: { category: 'technical' },
       *   returnDistance: true,
       *   returnMetadata: true
       * })
       * ```
       */
      queryVectors(options) {
        const _super = Object.create(null, {
          queryVectors: { get: () => super.queryVectors }
        });
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return _super.queryVectors.call(this, Object.assign(Object.assign({}, options), { vectorBucketName: this.vectorBucketName, indexName: this.indexName }));
        });
      }
      /**
       *
       * @alpha
       *
       * Deletes vectors by keys from this index
       * Convenience method that automatically includes bucket and index names
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @param options - Deletion options (bucket and index names automatically set)
       * @returns Promise with empty response on success or error
       *
       * @example
       * ```typescript
       * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
       * await index.deleteVectors({
       *   keys: ['doc-1', 'doc-2', 'doc-3']
       * })
       * ```
       */
      deleteVectors(options) {
        const _super = Object.create(null, {
          deleteVectors: { get: () => super.deleteVectors }
        });
        return tslib_1.__awaiter(this, void 0, void 0, function* () {
          return _super.deleteVectors.call(this, Object.assign(Object.assign({}, options), { vectorBucketName: this.vectorBucketName, indexName: this.indexName }));
        });
      }
    };
    exports.VectorIndexScope = VectorIndexScope;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/vectors/index.js
var require_vectors = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/vectors/index.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateVectorDimension = exports.normalizeToFloat32 = exports.isPlainObject = exports.resolveResponse = exports.resolveFetch = exports.isStorageVectorsError = exports.StorageVectorsErrorCode = exports.StorageVectorsUnknownError = exports.StorageVectorsApiError = exports.StorageVectorsError = exports.VectorDataApi = exports.VectorIndexApi = exports.VectorBucketApi = exports.VectorIndexScope = exports.VectorBucketScope = exports.StorageVectorsClient = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var StorageVectorsClient_1 = require_StorageVectorsClient();
    Object.defineProperty(exports, "StorageVectorsClient", { enumerable: true, get: function() {
      return StorageVectorsClient_1.StorageVectorsClient;
    } });
    Object.defineProperty(exports, "VectorBucketScope", { enumerable: true, get: function() {
      return StorageVectorsClient_1.VectorBucketScope;
    } });
    Object.defineProperty(exports, "VectorIndexScope", { enumerable: true, get: function() {
      return StorageVectorsClient_1.VectorIndexScope;
    } });
    var VectorBucketApi_1 = require_VectorBucketApi();
    Object.defineProperty(exports, "VectorBucketApi", { enumerable: true, get: function() {
      return tslib_1.__importDefault(VectorBucketApi_1).default;
    } });
    var VectorIndexApi_1 = require_VectorIndexApi();
    Object.defineProperty(exports, "VectorIndexApi", { enumerable: true, get: function() {
      return tslib_1.__importDefault(VectorIndexApi_1).default;
    } });
    var VectorDataApi_1 = require_VectorDataApi();
    Object.defineProperty(exports, "VectorDataApi", { enumerable: true, get: function() {
      return tslib_1.__importDefault(VectorDataApi_1).default;
    } });
    var errors_1 = require_errors2();
    Object.defineProperty(exports, "StorageVectorsError", { enumerable: true, get: function() {
      return errors_1.StorageVectorsError;
    } });
    Object.defineProperty(exports, "StorageVectorsApiError", { enumerable: true, get: function() {
      return errors_1.StorageVectorsApiError;
    } });
    Object.defineProperty(exports, "StorageVectorsUnknownError", { enumerable: true, get: function() {
      return errors_1.StorageVectorsUnknownError;
    } });
    Object.defineProperty(exports, "StorageVectorsErrorCode", { enumerable: true, get: function() {
      return errors_1.StorageVectorsErrorCode;
    } });
    Object.defineProperty(exports, "isStorageVectorsError", { enumerable: true, get: function() {
      return errors_1.isStorageVectorsError;
    } });
    var helpers_1 = require_helpers2();
    Object.defineProperty(exports, "resolveFetch", { enumerable: true, get: function() {
      return helpers_1.resolveFetch;
    } });
    Object.defineProperty(exports, "resolveResponse", { enumerable: true, get: function() {
      return helpers_1.resolveResponse;
    } });
    Object.defineProperty(exports, "isPlainObject", { enumerable: true, get: function() {
      return helpers_1.isPlainObject;
    } });
    Object.defineProperty(exports, "normalizeToFloat32", { enumerable: true, get: function() {
      return helpers_1.normalizeToFloat32;
    } });
    Object.defineProperty(exports, "validateVectorDimension", { enumerable: true, get: function() {
      return helpers_1.validateVectorDimension;
    } });
  }
});

// node_modules/@supabase/storage-js/dist/main/StorageClient.js
var require_StorageClient = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/StorageClient.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.StorageClient = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var StorageFileApi_1 = tslib_1.__importDefault(require_StorageFileApi());
    var StorageBucketApi_1 = tslib_1.__importDefault(require_StorageBucketApi());
    var StorageAnalyticsClient_1 = tslib_1.__importDefault(require_StorageAnalyticsClient());
    var vectors_1 = require_vectors();
    var StorageClient = class extends StorageBucketApi_1.default {
      /**
       * Creates a client for Storage buckets, files, analytics, and vectors.
       *
       * @category File Buckets
       * @example
       * ```ts
       * import { StorageClient } from '@supabase/storage-js'
       *
       * const storage = new StorageClient('https://xyzcompany.supabase.co/storage/v1', {
       *   apikey: 'public-anon-key',
       * })
       * const avatars = storage.from('avatars')
       * ```
       */
      constructor(url, headers = {}, fetch2, opts) {
        super(url, headers, fetch2, opts);
      }
      /**
       * Perform file operation in a bucket.
       *
       * @category File Buckets
       * @param id The bucket id to operate on.
       *
       * @example
       * ```typescript
       * const avatars = supabase.storage.from('avatars')
       * ```
       */
      from(id) {
        return new StorageFileApi_1.default(this.url, this.headers, id, this.fetch);
      }
      /**
       *
       * @alpha
       *
       * Access vector storage operations.
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Vector Buckets
       * @returns A StorageVectorsClient instance configured with the current storage settings.
       */
      get vectors() {
        return new vectors_1.StorageVectorsClient(this.url + "/vector", {
          headers: this.headers,
          fetch: this.fetch
        });
      }
      /**
       *
       * @alpha
       *
       * Access analytics storage operations using Iceberg tables.
       *
       * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
       *
       * @category Analytics Buckets
       * @returns A StorageAnalyticsClient instance configured with the current storage settings.
       */
      get analytics() {
        return new StorageAnalyticsClient_1.default(this.url + "/iceberg", this.headers, this.fetch);
      }
    };
    exports.StorageClient = StorageClient;
  }
});

// node_modules/@supabase/storage-js/dist/main/lib/types.js
var require_types2 = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/lib/types.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/@supabase/storage-js/dist/main/index.js
var require_main3 = __commonJS({
  "node_modules/@supabase/storage-js/dist/main/index.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.StorageAnalyticsClient = exports.StorageClient = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var StorageClient_1 = require_StorageClient();
    Object.defineProperty(exports, "StorageClient", { enumerable: true, get: function() {
      return StorageClient_1.StorageClient;
    } });
    var StorageAnalyticsClient_1 = require_StorageAnalyticsClient();
    Object.defineProperty(exports, "StorageAnalyticsClient", { enumerable: true, get: function() {
      return tslib_1.__importDefault(StorageAnalyticsClient_1).default;
    } });
    tslib_1.__exportStar(require_types2(), exports);
    tslib_1.__exportStar(require_errors(), exports);
    tslib_1.__exportStar(require_vectors(), exports);
  }
});

// node_modules/@supabase/supabase-js/dist/main/lib/version.js
var require_version3 = __commonJS({
  "node_modules/@supabase/supabase-js/dist/main/lib/version.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.version = void 0;
    exports.version = "2.87.1";
  }
});

// node_modules/@supabase/supabase-js/dist/main/lib/constants.js
var require_constants4 = __commonJS({
  "node_modules/@supabase/supabase-js/dist/main/lib/constants.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DEFAULT_REALTIME_OPTIONS = exports.DEFAULT_AUTH_OPTIONS = exports.DEFAULT_DB_OPTIONS = exports.DEFAULT_GLOBAL_OPTIONS = exports.DEFAULT_HEADERS = void 0;
    var version_1 = require_version3();
    var JS_ENV = "";
    if (typeof Deno !== "undefined") {
      JS_ENV = "deno";
    } else if (typeof document !== "undefined") {
      JS_ENV = "web";
    } else if (typeof navigator !== "undefined" && navigator.product === "ReactNative") {
      JS_ENV = "react-native";
    } else {
      JS_ENV = "node";
    }
    exports.DEFAULT_HEADERS = { "X-Client-Info": `supabase-js-${JS_ENV}/${version_1.version}` };
    exports.DEFAULT_GLOBAL_OPTIONS = {
      headers: exports.DEFAULT_HEADERS
    };
    exports.DEFAULT_DB_OPTIONS = {
      schema: "public"
    };
    exports.DEFAULT_AUTH_OPTIONS = {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      flowType: "implicit"
    };
    exports.DEFAULT_REALTIME_OPTIONS = {};
  }
});

// node_modules/@supabase/supabase-js/dist/main/lib/fetch.js
var require_fetch3 = __commonJS({
  "node_modules/@supabase/supabase-js/dist/main/lib/fetch.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.fetchWithAuth = exports.resolveHeadersConstructor = exports.resolveFetch = void 0;
    var resolveFetch = (customFetch) => {
      if (customFetch) {
        return (...args) => customFetch(...args);
      }
      return (...args) => fetch(...args);
    };
    exports.resolveFetch = resolveFetch;
    var resolveHeadersConstructor = () => {
      return Headers;
    };
    exports.resolveHeadersConstructor = resolveHeadersConstructor;
    var fetchWithAuth = (supabaseKey, getAccessToken, customFetch) => {
      const fetch2 = (0, exports.resolveFetch)(customFetch);
      const HeadersConstructor = (0, exports.resolveHeadersConstructor)();
      return async (input, init) => {
        var _a;
        const accessToken = (_a = await getAccessToken()) !== null && _a !== void 0 ? _a : supabaseKey;
        let headers = new HeadersConstructor(init === null || init === void 0 ? void 0 : init.headers);
        if (!headers.has("apikey")) {
          headers.set("apikey", supabaseKey);
        }
        if (!headers.has("Authorization")) {
          headers.set("Authorization", `Bearer ${accessToken}`);
        }
        return fetch2(input, Object.assign(Object.assign({}, init), { headers }));
      };
    };
    exports.fetchWithAuth = fetchWithAuth;
  }
});

// node_modules/@supabase/supabase-js/dist/main/lib/helpers.js
var require_helpers3 = __commonJS({
  "node_modules/@supabase/supabase-js/dist/main/lib/helpers.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isBrowser = void 0;
    exports.uuid = uuid;
    exports.ensureTrailingSlash = ensureTrailingSlash;
    exports.applySettingDefaults = applySettingDefaults;
    exports.validateSupabaseUrl = validateSupabaseUrl;
    function uuid() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(c2) {
        var r = Math.random() * 16 | 0, v = c2 == "x" ? r : r & 3 | 8;
        return v.toString(16);
      });
    }
    function ensureTrailingSlash(url) {
      return url.endsWith("/") ? url : url + "/";
    }
    var isBrowser = () => typeof window !== "undefined";
    exports.isBrowser = isBrowser;
    function applySettingDefaults(options, defaults) {
      var _a, _b;
      const { db: dbOptions, auth: authOptions, realtime: realtimeOptions, global: globalOptions } = options;
      const { db: DEFAULT_DB_OPTIONS, auth: DEFAULT_AUTH_OPTIONS, realtime: DEFAULT_REALTIME_OPTIONS, global: DEFAULT_GLOBAL_OPTIONS } = defaults;
      const result = {
        db: Object.assign(Object.assign({}, DEFAULT_DB_OPTIONS), dbOptions),
        auth: Object.assign(Object.assign({}, DEFAULT_AUTH_OPTIONS), authOptions),
        realtime: Object.assign(Object.assign({}, DEFAULT_REALTIME_OPTIONS), realtimeOptions),
        storage: {},
        global: Object.assign(Object.assign(Object.assign({}, DEFAULT_GLOBAL_OPTIONS), globalOptions), { headers: Object.assign(Object.assign({}, (_a = DEFAULT_GLOBAL_OPTIONS === null || DEFAULT_GLOBAL_OPTIONS === void 0 ? void 0 : DEFAULT_GLOBAL_OPTIONS.headers) !== null && _a !== void 0 ? _a : {}), (_b = globalOptions === null || globalOptions === void 0 ? void 0 : globalOptions.headers) !== null && _b !== void 0 ? _b : {}) }),
        accessToken: async () => ""
      };
      if (options.accessToken) {
        result.accessToken = options.accessToken;
      } else {
        delete result.accessToken;
      }
      return result;
    }
    function validateSupabaseUrl(supabaseUrl2) {
      const trimmedUrl = supabaseUrl2 === null || supabaseUrl2 === void 0 ? void 0 : supabaseUrl2.trim();
      if (!trimmedUrl) {
        throw new Error("supabaseUrl is required.");
      }
      if (!trimmedUrl.match(/^https?:\/\//i)) {
        throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");
      }
      try {
        return new URL(ensureTrailingSlash(trimmedUrl));
      } catch (_a) {
        throw Error("Invalid supabaseUrl: Provided URL is malformed.");
      }
    }
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/version.js
var require_version4 = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/version.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.version = void 0;
    exports.version = "2.87.1";
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/constants.js
var require_constants5 = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/constants.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.JWKS_TTL = exports.BASE64URL_REGEX = exports.API_VERSIONS = exports.API_VERSION_HEADER_NAME = exports.NETWORK_FAILURE = exports.DEFAULT_HEADERS = exports.AUDIENCE = exports.STORAGE_KEY = exports.GOTRUE_URL = exports.EXPIRY_MARGIN_MS = exports.AUTO_REFRESH_TICK_THRESHOLD = exports.AUTO_REFRESH_TICK_DURATION_MS = void 0;
    var version_1 = require_version4();
    exports.AUTO_REFRESH_TICK_DURATION_MS = 30 * 1e3;
    exports.AUTO_REFRESH_TICK_THRESHOLD = 3;
    exports.EXPIRY_MARGIN_MS = exports.AUTO_REFRESH_TICK_THRESHOLD * exports.AUTO_REFRESH_TICK_DURATION_MS;
    exports.GOTRUE_URL = "http://localhost:9999";
    exports.STORAGE_KEY = "supabase.auth.token";
    exports.AUDIENCE = "";
    exports.DEFAULT_HEADERS = { "X-Client-Info": `gotrue-js/${version_1.version}` };
    exports.NETWORK_FAILURE = {
      MAX_RETRIES: 10,
      RETRY_INTERVAL: 2
      // in deciseconds
    };
    exports.API_VERSION_HEADER_NAME = "X-Supabase-Api-Version";
    exports.API_VERSIONS = {
      "2024-01-01": {
        timestamp: Date.parse("2024-01-01T00:00:00.0Z"),
        name: "2024-01-01"
      }
    };
    exports.BASE64URL_REGEX = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i;
    exports.JWKS_TTL = 10 * 60 * 1e3;
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/errors.js
var require_errors3 = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/errors.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AuthInvalidJwtError = exports.AuthWeakPasswordError = exports.AuthRetryableFetchError = exports.AuthPKCEGrantCodeExchangeError = exports.AuthImplicitGrantRedirectError = exports.AuthInvalidCredentialsError = exports.AuthInvalidTokenResponseError = exports.AuthSessionMissingError = exports.CustomAuthError = exports.AuthUnknownError = exports.AuthApiError = exports.AuthError = void 0;
    exports.isAuthError = isAuthError2;
    exports.isAuthApiError = isAuthApiError2;
    exports.isAuthSessionMissingError = isAuthSessionMissingError2;
    exports.isAuthImplicitGrantRedirectError = isAuthImplicitGrantRedirectError2;
    exports.isAuthRetryableFetchError = isAuthRetryableFetchError2;
    exports.isAuthWeakPasswordError = isAuthWeakPasswordError2;
    var AuthError2 = class extends Error {
      constructor(message, status, code) {
        super(message);
        this.__isAuthError = true;
        this.name = "AuthError";
        this.status = status;
        this.code = code;
      }
    };
    exports.AuthError = AuthError2;
    function isAuthError2(error) {
      return typeof error === "object" && error !== null && "__isAuthError" in error;
    }
    var AuthApiError2 = class extends AuthError2 {
      constructor(message, status, code) {
        super(message, status, code);
        this.name = "AuthApiError";
        this.status = status;
        this.code = code;
      }
    };
    exports.AuthApiError = AuthApiError2;
    function isAuthApiError2(error) {
      return isAuthError2(error) && error.name === "AuthApiError";
    }
    var AuthUnknownError2 = class extends AuthError2 {
      constructor(message, originalError) {
        super(message);
        this.name = "AuthUnknownError";
        this.originalError = originalError;
      }
    };
    exports.AuthUnknownError = AuthUnknownError2;
    var CustomAuthError2 = class extends AuthError2 {
      constructor(message, name, status, code) {
        super(message, status, code);
        this.name = name;
        this.status = status;
      }
    };
    exports.CustomAuthError = CustomAuthError2;
    var AuthSessionMissingError2 = class extends CustomAuthError2 {
      constructor() {
        super("Auth session missing!", "AuthSessionMissingError", 400, void 0);
      }
    };
    exports.AuthSessionMissingError = AuthSessionMissingError2;
    function isAuthSessionMissingError2(error) {
      return isAuthError2(error) && error.name === "AuthSessionMissingError";
    }
    var AuthInvalidTokenResponseError2 = class extends CustomAuthError2 {
      constructor() {
        super("Auth session or user missing", "AuthInvalidTokenResponseError", 500, void 0);
      }
    };
    exports.AuthInvalidTokenResponseError = AuthInvalidTokenResponseError2;
    var AuthInvalidCredentialsError2 = class extends CustomAuthError2 {
      constructor(message) {
        super(message, "AuthInvalidCredentialsError", 400, void 0);
      }
    };
    exports.AuthInvalidCredentialsError = AuthInvalidCredentialsError2;
    var AuthImplicitGrantRedirectError2 = class extends CustomAuthError2 {
      constructor(message, details = null) {
        super(message, "AuthImplicitGrantRedirectError", 500, void 0);
        this.details = null;
        this.details = details;
      }
      toJSON() {
        return {
          name: this.name,
          message: this.message,
          status: this.status,
          details: this.details
        };
      }
    };
    exports.AuthImplicitGrantRedirectError = AuthImplicitGrantRedirectError2;
    function isAuthImplicitGrantRedirectError2(error) {
      return isAuthError2(error) && error.name === "AuthImplicitGrantRedirectError";
    }
    var AuthPKCEGrantCodeExchangeError2 = class extends CustomAuthError2 {
      constructor(message, details = null) {
        super(message, "AuthPKCEGrantCodeExchangeError", 500, void 0);
        this.details = null;
        this.details = details;
      }
      toJSON() {
        return {
          name: this.name,
          message: this.message,
          status: this.status,
          details: this.details
        };
      }
    };
    exports.AuthPKCEGrantCodeExchangeError = AuthPKCEGrantCodeExchangeError2;
    var AuthRetryableFetchError2 = class extends CustomAuthError2 {
      constructor(message, status) {
        super(message, "AuthRetryableFetchError", status, void 0);
      }
    };
    exports.AuthRetryableFetchError = AuthRetryableFetchError2;
    function isAuthRetryableFetchError2(error) {
      return isAuthError2(error) && error.name === "AuthRetryableFetchError";
    }
    var AuthWeakPasswordError2 = class extends CustomAuthError2 {
      constructor(message, status, reasons) {
        super(message, "AuthWeakPasswordError", status, "weak_password");
        this.reasons = reasons;
      }
    };
    exports.AuthWeakPasswordError = AuthWeakPasswordError2;
    function isAuthWeakPasswordError2(error) {
      return isAuthError2(error) && error.name === "AuthWeakPasswordError";
    }
    var AuthInvalidJwtError2 = class extends CustomAuthError2 {
      constructor(message) {
        super(message, "AuthInvalidJwtError", 400, "invalid_jwt");
      }
    };
    exports.AuthInvalidJwtError = AuthInvalidJwtError2;
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/base64url.js
var require_base64url = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/base64url.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.byteToBase64URL = byteToBase64URL;
    exports.byteFromBase64URL = byteFromBase64URL;
    exports.stringToBase64URL = stringToBase64URL;
    exports.stringFromBase64URL = stringFromBase64URL;
    exports.codepointToUTF8 = codepointToUTF8;
    exports.stringToUTF8 = stringToUTF8;
    exports.stringFromUTF8 = stringFromUTF8;
    exports.base64UrlToUint8Array = base64UrlToUint8Array;
    exports.stringToUint8Array = stringToUint8Array;
    exports.bytesToBase64URL = bytesToBase64URL;
    var TO_BASE64URL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split("");
    var IGNORE_BASE64URL = " 	\n\r=".split("");
    var FROM_BASE64URL = (() => {
      const charMap = new Array(128);
      for (let i2 = 0; i2 < charMap.length; i2 += 1) {
        charMap[i2] = -1;
      }
      for (let i2 = 0; i2 < IGNORE_BASE64URL.length; i2 += 1) {
        charMap[IGNORE_BASE64URL[i2].charCodeAt(0)] = -2;
      }
      for (let i2 = 0; i2 < TO_BASE64URL.length; i2 += 1) {
        charMap[TO_BASE64URL[i2].charCodeAt(0)] = i2;
      }
      return charMap;
    })();
    function byteToBase64URL(byte, state, emit) {
      if (byte !== null) {
        state.queue = state.queue << 8 | byte;
        state.queuedBits += 8;
        while (state.queuedBits >= 6) {
          const pos = state.queue >> state.queuedBits - 6 & 63;
          emit(TO_BASE64URL[pos]);
          state.queuedBits -= 6;
        }
      } else if (state.queuedBits > 0) {
        state.queue = state.queue << 6 - state.queuedBits;
        state.queuedBits = 6;
        while (state.queuedBits >= 6) {
          const pos = state.queue >> state.queuedBits - 6 & 63;
          emit(TO_BASE64URL[pos]);
          state.queuedBits -= 6;
        }
      }
    }
    function byteFromBase64URL(charCode, state, emit) {
      const bits = FROM_BASE64URL[charCode];
      if (bits > -1) {
        state.queue = state.queue << 6 | bits;
        state.queuedBits += 6;
        while (state.queuedBits >= 8) {
          emit(state.queue >> state.queuedBits - 8 & 255);
          state.queuedBits -= 8;
        }
      } else if (bits === -2) {
        return;
      } else {
        throw new Error(`Invalid Base64-URL character "${String.fromCharCode(charCode)}"`);
      }
    }
    function stringToBase64URL(str) {
      const base64 = [];
      const emitter = (char) => {
        base64.push(char);
      };
      const state = { queue: 0, queuedBits: 0 };
      stringToUTF8(str, (byte) => {
        byteToBase64URL(byte, state, emitter);
      });
      byteToBase64URL(null, state, emitter);
      return base64.join("");
    }
    function stringFromBase64URL(str) {
      const conv = [];
      const utf8Emit = (codepoint) => {
        conv.push(String.fromCodePoint(codepoint));
      };
      const utf8State = {
        utf8seq: 0,
        codepoint: 0
      };
      const b64State = { queue: 0, queuedBits: 0 };
      const byteEmit = (byte) => {
        stringFromUTF8(byte, utf8State, utf8Emit);
      };
      for (let i2 = 0; i2 < str.length; i2 += 1) {
        byteFromBase64URL(str.charCodeAt(i2), b64State, byteEmit);
      }
      return conv.join("");
    }
    function codepointToUTF8(codepoint, emit) {
      if (codepoint <= 127) {
        emit(codepoint);
        return;
      } else if (codepoint <= 2047) {
        emit(192 | codepoint >> 6);
        emit(128 | codepoint & 63);
        return;
      } else if (codepoint <= 65535) {
        emit(224 | codepoint >> 12);
        emit(128 | codepoint >> 6 & 63);
        emit(128 | codepoint & 63);
        return;
      } else if (codepoint <= 1114111) {
        emit(240 | codepoint >> 18);
        emit(128 | codepoint >> 12 & 63);
        emit(128 | codepoint >> 6 & 63);
        emit(128 | codepoint & 63);
        return;
      }
      throw new Error(`Unrecognized Unicode codepoint: ${codepoint.toString(16)}`);
    }
    function stringToUTF8(str, emit) {
      for (let i2 = 0; i2 < str.length; i2 += 1) {
        let codepoint = str.charCodeAt(i2);
        if (codepoint > 55295 && codepoint <= 56319) {
          const highSurrogate = (codepoint - 55296) * 1024 & 65535;
          const lowSurrogate = str.charCodeAt(i2 + 1) - 56320 & 65535;
          codepoint = (lowSurrogate | highSurrogate) + 65536;
          i2 += 1;
        }
        codepointToUTF8(codepoint, emit);
      }
    }
    function stringFromUTF8(byte, state, emit) {
      if (state.utf8seq === 0) {
        if (byte <= 127) {
          emit(byte);
          return;
        }
        for (let leadingBit = 1; leadingBit < 6; leadingBit += 1) {
          if ((byte >> 7 - leadingBit & 1) === 0) {
            state.utf8seq = leadingBit;
            break;
          }
        }
        if (state.utf8seq === 2) {
          state.codepoint = byte & 31;
        } else if (state.utf8seq === 3) {
          state.codepoint = byte & 15;
        } else if (state.utf8seq === 4) {
          state.codepoint = byte & 7;
        } else {
          throw new Error("Invalid UTF-8 sequence");
        }
        state.utf8seq -= 1;
      } else if (state.utf8seq > 0) {
        if (byte <= 127) {
          throw new Error("Invalid UTF-8 sequence");
        }
        state.codepoint = state.codepoint << 6 | byte & 63;
        state.utf8seq -= 1;
        if (state.utf8seq === 0) {
          emit(state.codepoint);
        }
      }
    }
    function base64UrlToUint8Array(str) {
      const result = [];
      const state = { queue: 0, queuedBits: 0 };
      const onByte = (byte) => {
        result.push(byte);
      };
      for (let i2 = 0; i2 < str.length; i2 += 1) {
        byteFromBase64URL(str.charCodeAt(i2), state, onByte);
      }
      return new Uint8Array(result);
    }
    function stringToUint8Array(str) {
      const result = [];
      stringToUTF8(str, (byte) => result.push(byte));
      return new Uint8Array(result);
    }
    function bytesToBase64URL(bytes) {
      const result = [];
      const state = { queue: 0, queuedBits: 0 };
      const onChar = (char) => {
        result.push(char);
      };
      bytes.forEach((byte) => byteToBase64URL(byte, state, onChar));
      byteToBase64URL(null, state, onChar);
      return result.join("");
    }
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/helpers.js
var require_helpers4 = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/helpers.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Deferred = exports.removeItemAsync = exports.getItemAsync = exports.setItemAsync = exports.looksLikeFetchResponse = exports.resolveFetch = exports.supportsLocalStorage = exports.isBrowser = void 0;
    exports.expiresAt = expiresAt;
    exports.generateCallbackId = generateCallbackId;
    exports.parseParametersFromURL = parseParametersFromURL;
    exports.decodeJWT = decodeJWT;
    exports.sleep = sleep;
    exports.retryable = retryable;
    exports.generatePKCEVerifier = generatePKCEVerifier;
    exports.generatePKCEChallenge = generatePKCEChallenge;
    exports.getCodeChallengeAndMethod = getCodeChallengeAndMethod;
    exports.parseResponseAPIVersion = parseResponseAPIVersion;
    exports.validateExp = validateExp;
    exports.getAlgorithm = getAlgorithm;
    exports.validateUUID = validateUUID;
    exports.userNotAvailableProxy = userNotAvailableProxy;
    exports.insecureUserWarningProxy = insecureUserWarningProxy;
    exports.deepClone = deepClone;
    var constants_1 = require_constants5();
    var errors_1 = require_errors3();
    var base64url_1 = require_base64url();
    function expiresAt(expiresIn) {
      const timeNow = Math.round(Date.now() / 1e3);
      return timeNow + expiresIn;
    }
    function generateCallbackId() {
      return Symbol("auth-callback");
    }
    var isBrowser = () => typeof window !== "undefined" && typeof document !== "undefined";
    exports.isBrowser = isBrowser;
    var localStorageWriteTests = {
      tested: false,
      writable: false
    };
    var supportsLocalStorage = () => {
      if (!(0, exports.isBrowser)()) {
        return false;
      }
      try {
        if (typeof globalThis.localStorage !== "object") {
          return false;
        }
      } catch (e2) {
        return false;
      }
      if (localStorageWriteTests.tested) {
        return localStorageWriteTests.writable;
      }
      const randomKey = `lswt-${Math.random()}${Math.random()}`;
      try {
        globalThis.localStorage.setItem(randomKey, randomKey);
        globalThis.localStorage.removeItem(randomKey);
        localStorageWriteTests.tested = true;
        localStorageWriteTests.writable = true;
      } catch (e2) {
        localStorageWriteTests.tested = true;
        localStorageWriteTests.writable = false;
      }
      return localStorageWriteTests.writable;
    };
    exports.supportsLocalStorage = supportsLocalStorage;
    function parseParametersFromURL(href) {
      const result = {};
      const url = new URL(href);
      if (url.hash && url.hash[0] === "#") {
        try {
          const hashSearchParams = new URLSearchParams(url.hash.substring(1));
          hashSearchParams.forEach((value, key) => {
            result[key] = value;
          });
        } catch (e2) {
        }
      }
      url.searchParams.forEach((value, key) => {
        result[key] = value;
      });
      return result;
    }
    var resolveFetch = (customFetch) => {
      if (customFetch) {
        return (...args) => customFetch(...args);
      }
      return (...args) => fetch(...args);
    };
    exports.resolveFetch = resolveFetch;
    var looksLikeFetchResponse = (maybeResponse) => {
      return typeof maybeResponse === "object" && maybeResponse !== null && "status" in maybeResponse && "ok" in maybeResponse && "json" in maybeResponse && typeof maybeResponse.json === "function";
    };
    exports.looksLikeFetchResponse = looksLikeFetchResponse;
    var setItemAsync = async (storage, key, data) => {
      await storage.setItem(key, JSON.stringify(data));
    };
    exports.setItemAsync = setItemAsync;
    var getItemAsync = async (storage, key) => {
      const value = await storage.getItem(key);
      if (!value) {
        return null;
      }
      try {
        return JSON.parse(value);
      } catch (_a) {
        return value;
      }
    };
    exports.getItemAsync = getItemAsync;
    var removeItemAsync = async (storage, key) => {
      await storage.removeItem(key);
    };
    exports.removeItemAsync = removeItemAsync;
    var Deferred = class _Deferred {
      constructor() {
        ;
        this.promise = new _Deferred.promiseConstructor((res, rej) => {
          ;
          this.resolve = res;
          this.reject = rej;
        });
      }
    };
    exports.Deferred = Deferred;
    Deferred.promiseConstructor = Promise;
    function decodeJWT(token) {
      const parts = token.split(".");
      if (parts.length !== 3) {
        throw new errors_1.AuthInvalidJwtError("Invalid JWT structure");
      }
      for (let i2 = 0; i2 < parts.length; i2++) {
        if (!constants_1.BASE64URL_REGEX.test(parts[i2])) {
          throw new errors_1.AuthInvalidJwtError("JWT not in base64url format");
        }
      }
      const data = {
        // using base64url lib
        header: JSON.parse((0, base64url_1.stringFromBase64URL)(parts[0])),
        payload: JSON.parse((0, base64url_1.stringFromBase64URL)(parts[1])),
        signature: (0, base64url_1.base64UrlToUint8Array)(parts[2]),
        raw: {
          header: parts[0],
          payload: parts[1]
        }
      };
      return data;
    }
    async function sleep(time) {
      return await new Promise((accept) => {
        setTimeout(() => accept(null), time);
      });
    }
    function retryable(fn, isRetryable) {
      const promise = new Promise((accept, reject) => {
        ;
        (async () => {
          for (let attempt = 0; attempt < Infinity; attempt++) {
            try {
              const result = await fn(attempt);
              if (!isRetryable(attempt, null, result)) {
                accept(result);
                return;
              }
            } catch (e2) {
              if (!isRetryable(attempt, e2)) {
                reject(e2);
                return;
              }
            }
          }
        })();
      });
      return promise;
    }
    function dec2hex(dec) {
      return ("0" + dec.toString(16)).substr(-2);
    }
    function generatePKCEVerifier() {
      const verifierLength = 56;
      const array = new Uint32Array(verifierLength);
      if (typeof crypto === "undefined") {
        const charSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
        const charSetLen = charSet.length;
        let verifier = "";
        for (let i2 = 0; i2 < verifierLength; i2++) {
          verifier += charSet.charAt(Math.floor(Math.random() * charSetLen));
        }
        return verifier;
      }
      crypto.getRandomValues(array);
      return Array.from(array, dec2hex).join("");
    }
    async function sha256(randomString) {
      const encoder = new TextEncoder();
      const encodedData = encoder.encode(randomString);
      const hash = await crypto.subtle.digest("SHA-256", encodedData);
      const bytes = new Uint8Array(hash);
      return Array.from(bytes).map((c2) => String.fromCharCode(c2)).join("");
    }
    async function generatePKCEChallenge(verifier) {
      const hasCryptoSupport = typeof crypto !== "undefined" && typeof crypto.subtle !== "undefined" && typeof TextEncoder !== "undefined";
      if (!hasCryptoSupport) {
        console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256.");
        return verifier;
      }
      const hashed = await sha256(verifier);
      return btoa(hashed).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    async function getCodeChallengeAndMethod(storage, storageKey, isPasswordRecovery = false) {
      const codeVerifier = generatePKCEVerifier();
      let storedCodeVerifier = codeVerifier;
      if (isPasswordRecovery) {
        storedCodeVerifier += "/PASSWORD_RECOVERY";
      }
      await (0, exports.setItemAsync)(storage, `${storageKey}-code-verifier`, storedCodeVerifier);
      const codeChallenge = await generatePKCEChallenge(codeVerifier);
      const codeChallengeMethod = codeVerifier === codeChallenge ? "plain" : "s256";
      return [codeChallenge, codeChallengeMethod];
    }
    var API_VERSION_REGEX = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
    function parseResponseAPIVersion(response) {
      const apiVersion = response.headers.get(constants_1.API_VERSION_HEADER_NAME);
      if (!apiVersion) {
        return null;
      }
      if (!apiVersion.match(API_VERSION_REGEX)) {
        return null;
      }
      try {
        const date = /* @__PURE__ */ new Date(`${apiVersion}T00:00:00.0Z`);
        return date;
      } catch (e2) {
        return null;
      }
    }
    function validateExp(exp) {
      if (!exp) {
        throw new Error("Missing exp claim");
      }
      const timeNow = Math.floor(Date.now() / 1e3);
      if (exp <= timeNow) {
        throw new Error("JWT has expired");
      }
    }
    function getAlgorithm(alg) {
      switch (alg) {
        case "RS256":
          return {
            name: "RSASSA-PKCS1-v1_5",
            hash: { name: "SHA-256" }
          };
        case "ES256":
          return {
            name: "ECDSA",
            namedCurve: "P-256",
            hash: { name: "SHA-256" }
          };
        default:
          throw new Error("Invalid alg claim");
      }
    }
    var UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
    function validateUUID(str) {
      if (!UUID_REGEX.test(str)) {
        throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not");
      }
    }
    function userNotAvailableProxy() {
      const proxyTarget = {};
      return new Proxy(proxyTarget, {
        get: (target, prop) => {
          if (prop === "__isUserNotAvailableProxy") {
            return true;
          }
          if (typeof prop === "symbol") {
            const sProp = prop.toString();
            if (sProp === "Symbol(Symbol.toPrimitive)" || sProp === "Symbol(Symbol.toStringTag)" || sProp === "Symbol(util.inspect.custom)") {
              return void 0;
            }
          }
          throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${prop}" property of the session object is not supported. Please use getUser() instead.`);
        },
        set: (_target, prop) => {
          throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${prop}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`);
        },
        deleteProperty: (_target, prop) => {
          throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${prop}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`);
        }
      });
    }
    function insecureUserWarningProxy(user, suppressWarningRef) {
      return new Proxy(user, {
        get: (target, prop, receiver) => {
          if (prop === "__isInsecureUserWarningProxy") {
            return true;
          }
          if (typeof prop === "symbol") {
            const sProp = prop.toString();
            if (sProp === "Symbol(Symbol.toPrimitive)" || sProp === "Symbol(Symbol.toStringTag)" || sProp === "Symbol(util.inspect.custom)" || sProp === "Symbol(nodejs.util.inspect.custom)") {
              return Reflect.get(target, prop, receiver);
            }
          }
          if (!suppressWarningRef.value && typeof prop === "string") {
            console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server.");
            suppressWarningRef.value = true;
          }
          return Reflect.get(target, prop, receiver);
        }
      });
    }
    function deepClone(obj) {
      return JSON.parse(JSON.stringify(obj));
    }
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/fetch.js
var require_fetch4 = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/fetch.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.handleError = handleError;
    exports._request = _request;
    exports._sessionResponse = _sessionResponse;
    exports._sessionResponsePassword = _sessionResponsePassword;
    exports._userResponse = _userResponse;
    exports._ssoResponse = _ssoResponse;
    exports._generateLinkResponse = _generateLinkResponse;
    exports._noResolveJsonResponse = _noResolveJsonResponse;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var constants_1 = require_constants5();
    var helpers_1 = require_helpers4();
    var errors_1 = require_errors3();
    var _getErrorMessage = (err) => err.msg || err.message || err.error_description || err.error || JSON.stringify(err);
    var NETWORK_ERROR_CODES = [502, 503, 504];
    async function handleError(error) {
      var _a;
      if (!(0, helpers_1.looksLikeFetchResponse)(error)) {
        throw new errors_1.AuthRetryableFetchError(_getErrorMessage(error), 0);
      }
      if (NETWORK_ERROR_CODES.includes(error.status)) {
        throw new errors_1.AuthRetryableFetchError(_getErrorMessage(error), error.status);
      }
      let data;
      try {
        data = await error.json();
      } catch (e2) {
        throw new errors_1.AuthUnknownError(_getErrorMessage(e2), e2);
      }
      let errorCode = void 0;
      const responseAPIVersion = (0, helpers_1.parseResponseAPIVersion)(error);
      if (responseAPIVersion && responseAPIVersion.getTime() >= constants_1.API_VERSIONS["2024-01-01"].timestamp && typeof data === "object" && data && typeof data.code === "string") {
        errorCode = data.code;
      } else if (typeof data === "object" && data && typeof data.error_code === "string") {
        errorCode = data.error_code;
      }
      if (!errorCode) {
        if (typeof data === "object" && data && typeof data.weak_password === "object" && data.weak_password && Array.isArray(data.weak_password.reasons) && data.weak_password.reasons.length && data.weak_password.reasons.reduce((a, i2) => a && typeof i2 === "string", true)) {
          throw new errors_1.AuthWeakPasswordError(_getErrorMessage(data), error.status, data.weak_password.reasons);
        }
      } else if (errorCode === "weak_password") {
        throw new errors_1.AuthWeakPasswordError(_getErrorMessage(data), error.status, ((_a = data.weak_password) === null || _a === void 0 ? void 0 : _a.reasons) || []);
      } else if (errorCode === "session_not_found") {
        throw new errors_1.AuthSessionMissingError();
      }
      throw new errors_1.AuthApiError(_getErrorMessage(data), error.status || 500, errorCode);
    }
    var _getRequestParams = (method, options, parameters, body) => {
      const params = { method, headers: (options === null || options === void 0 ? void 0 : options.headers) || {} };
      if (method === "GET") {
        return params;
      }
      params.headers = Object.assign({ "Content-Type": "application/json;charset=UTF-8" }, options === null || options === void 0 ? void 0 : options.headers);
      params.body = JSON.stringify(body);
      return Object.assign(Object.assign({}, params), parameters);
    };
    async function _request(fetcher, method, url, options) {
      var _a;
      const headers = Object.assign({}, options === null || options === void 0 ? void 0 : options.headers);
      if (!headers[constants_1.API_VERSION_HEADER_NAME]) {
        headers[constants_1.API_VERSION_HEADER_NAME] = constants_1.API_VERSIONS["2024-01-01"].name;
      }
      if (options === null || options === void 0 ? void 0 : options.jwt) {
        headers["Authorization"] = `Bearer ${options.jwt}`;
      }
      const qs = (_a = options === null || options === void 0 ? void 0 : options.query) !== null && _a !== void 0 ? _a : {};
      if (options === null || options === void 0 ? void 0 : options.redirectTo) {
        qs["redirect_to"] = options.redirectTo;
      }
      const queryString = Object.keys(qs).length ? "?" + new URLSearchParams(qs).toString() : "";
      const data = await _handleRequest(fetcher, method, url + queryString, {
        headers,
        noResolveJson: options === null || options === void 0 ? void 0 : options.noResolveJson
      }, {}, options === null || options === void 0 ? void 0 : options.body);
      return (options === null || options === void 0 ? void 0 : options.xform) ? options === null || options === void 0 ? void 0 : options.xform(data) : { data: Object.assign({}, data), error: null };
    }
    async function _handleRequest(fetcher, method, url, options, parameters, body) {
      const requestParams = _getRequestParams(method, options, parameters, body);
      let result;
      try {
        result = await fetcher(url, Object.assign({}, requestParams));
      } catch (e2) {
        console.error(e2);
        throw new errors_1.AuthRetryableFetchError(_getErrorMessage(e2), 0);
      }
      if (!result.ok) {
        await handleError(result);
      }
      if (options === null || options === void 0 ? void 0 : options.noResolveJson) {
        return result;
      }
      try {
        return await result.json();
      } catch (e2) {
        await handleError(e2);
      }
    }
    function _sessionResponse(data) {
      var _a;
      let session = null;
      if (hasSession(data)) {
        session = Object.assign({}, data);
        if (!data.expires_at) {
          session.expires_at = (0, helpers_1.expiresAt)(data.expires_in);
        }
      }
      const user = (_a = data.user) !== null && _a !== void 0 ? _a : data;
      return { data: { session, user }, error: null };
    }
    function _sessionResponsePassword(data) {
      const response = _sessionResponse(data);
      if (!response.error && data.weak_password && typeof data.weak_password === "object" && Array.isArray(data.weak_password.reasons) && data.weak_password.reasons.length && data.weak_password.message && typeof data.weak_password.message === "string" && data.weak_password.reasons.reduce((a, i2) => a && typeof i2 === "string", true)) {
        response.data.weak_password = data.weak_password;
      }
      return response;
    }
    function _userResponse(data) {
      var _a;
      const user = (_a = data.user) !== null && _a !== void 0 ? _a : data;
      return { data: { user }, error: null };
    }
    function _ssoResponse(data) {
      return { data, error: null };
    }
    function _generateLinkResponse(data) {
      const { action_link, email_otp, hashed_token, redirect_to, verification_type } = data, rest = tslib_1.__rest(data, ["action_link", "email_otp", "hashed_token", "redirect_to", "verification_type"]);
      const properties = {
        action_link,
        email_otp,
        hashed_token,
        redirect_to,
        verification_type
      };
      const user = Object.assign({}, rest);
      return {
        data: {
          properties,
          user
        },
        error: null
      };
    }
    function _noResolveJsonResponse(data) {
      return data;
    }
    function hasSession(data) {
      return data.access_token && data.refresh_token && data.expires_in;
    }
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/types.js
var require_types3 = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/types.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SIGN_OUT_SCOPES = void 0;
    exports.SIGN_OUT_SCOPES = ["global", "local", "others"];
  }
});

// node_modules/@supabase/auth-js/dist/main/GoTrueAdminApi.js
var require_GoTrueAdminApi = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/GoTrueAdminApi.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var fetch_1 = require_fetch4();
    var helpers_1 = require_helpers4();
    var types_1 = require_types3();
    var errors_1 = require_errors3();
    var GoTrueAdminApi2 = class {
      /**
       * Creates an admin API client that can be used to manage users and OAuth clients.
       *
       * @example
       * ```ts
       * import { GoTrueAdminApi } from '@supabase/auth-js'
       *
       * const admin = new GoTrueAdminApi({
       *   url: 'https://xyzcompany.supabase.co/auth/v1',
       *   headers: { Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}` },
       * })
       * ```
       */
      constructor({ url = "", headers = {}, fetch: fetch2 }) {
        this.url = url;
        this.headers = headers;
        this.fetch = (0, helpers_1.resolveFetch)(fetch2);
        this.mfa = {
          listFactors: this._listFactors.bind(this),
          deleteFactor: this._deleteFactor.bind(this)
        };
        this.oauth = {
          listClients: this._listOAuthClients.bind(this),
          createClient: this._createOAuthClient.bind(this),
          getClient: this._getOAuthClient.bind(this),
          updateClient: this._updateOAuthClient.bind(this),
          deleteClient: this._deleteOAuthClient.bind(this),
          regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this)
        };
      }
      /**
       * Removes a logged-in session.
       * @param jwt A valid, logged-in JWT.
       * @param scope The logout sope.
       */
      async signOut(jwt, scope = types_1.SIGN_OUT_SCOPES[0]) {
        if (types_1.SIGN_OUT_SCOPES.indexOf(scope) < 0) {
          throw new Error(`@supabase/auth-js: Parameter scope must be one of ${types_1.SIGN_OUT_SCOPES.join(", ")}`);
        }
        try {
          await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/logout?scope=${scope}`, {
            headers: this.headers,
            jwt,
            noResolveJson: true
          });
          return { data: null, error: null };
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          throw error;
        }
      }
      /**
       * Sends an invite link to an email address.
       * @param email The email address of the user.
       * @param options Additional options to be included when inviting.
       */
      async inviteUserByEmail(email, options = {}) {
        try {
          return await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/invite`, {
            body: { email, data: options.data },
            headers: this.headers,
            redirectTo: options.redirectTo,
            xform: fetch_1._userResponse
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: { user: null }, error };
          }
          throw error;
        }
      }
      /**
       * Generates email links and OTPs to be sent via a custom email provider.
       * @param email The user's email.
       * @param options.password User password. For signup only.
       * @param options.data Optional user metadata. For signup only.
       * @param options.redirectTo The redirect url which should be appended to the generated link
       */
      async generateLink(params) {
        try {
          const { options } = params, rest = tslib_1.__rest(params, ["options"]);
          const body = Object.assign(Object.assign({}, rest), options);
          if ("newEmail" in rest) {
            body.new_email = rest === null || rest === void 0 ? void 0 : rest.newEmail;
            delete body["newEmail"];
          }
          return await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/admin/generate_link`, {
            body,
            headers: this.headers,
            xform: fetch_1._generateLinkResponse,
            redirectTo: options === null || options === void 0 ? void 0 : options.redirectTo
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return {
              data: {
                properties: null,
                user: null
              },
              error
            };
          }
          throw error;
        }
      }
      // User Admin API
      /**
       * Creates a new user.
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       */
      async createUser(attributes) {
        try {
          return await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/admin/users`, {
            body: attributes,
            headers: this.headers,
            xform: fetch_1._userResponse
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: { user: null }, error };
          }
          throw error;
        }
      }
      /**
       * Get a list of users.
       *
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       * @param params An object which supports `page` and `perPage` as numbers, to alter the paginated results.
       */
      async listUsers(params) {
        var _a, _b, _c, _d, _e, _f, _g;
        try {
          const pagination = { nextPage: null, lastPage: 0, total: 0 };
          const response = await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/admin/users`, {
            headers: this.headers,
            noResolveJson: true,
            query: {
              page: (_b = (_a = params === null || params === void 0 ? void 0 : params.page) === null || _a === void 0 ? void 0 : _a.toString()) !== null && _b !== void 0 ? _b : "",
              per_page: (_d = (_c = params === null || params === void 0 ? void 0 : params.perPage) === null || _c === void 0 ? void 0 : _c.toString()) !== null && _d !== void 0 ? _d : ""
            },
            xform: fetch_1._noResolveJsonResponse
          });
          if (response.error)
            throw response.error;
          const users = await response.json();
          const total = (_e = response.headers.get("x-total-count")) !== null && _e !== void 0 ? _e : 0;
          const links = (_g = (_f = response.headers.get("link")) === null || _f === void 0 ? void 0 : _f.split(",")) !== null && _g !== void 0 ? _g : [];
          if (links.length > 0) {
            links.forEach((link) => {
              const page = parseInt(link.split(";")[0].split("=")[1].substring(0, 1));
              const rel = JSON.parse(link.split(";")[1].split("=")[1]);
              pagination[`${rel}Page`] = page;
            });
            pagination.total = parseInt(total);
          }
          return { data: Object.assign(Object.assign({}, users), pagination), error: null };
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: { users: [] }, error };
          }
          throw error;
        }
      }
      /**
       * Get user by id.
       *
       * @param uid The user's unique identifier
       *
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       */
      async getUserById(uid) {
        (0, helpers_1.validateUUID)(uid);
        try {
          return await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/admin/users/${uid}`, {
            headers: this.headers,
            xform: fetch_1._userResponse
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: { user: null }, error };
          }
          throw error;
        }
      }
      /**
       * Updates the user data.
       *
       * @param attributes The data you want to update.
       *
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       */
      async updateUserById(uid, attributes) {
        (0, helpers_1.validateUUID)(uid);
        try {
          return await (0, fetch_1._request)(this.fetch, "PUT", `${this.url}/admin/users/${uid}`, {
            body: attributes,
            headers: this.headers,
            xform: fetch_1._userResponse
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: { user: null }, error };
          }
          throw error;
        }
      }
      /**
       * Delete a user. Requires a `service_role` key.
       *
       * @param id The user id you want to remove.
       * @param shouldSoftDelete If true, then the user will be soft-deleted from the auth schema. Soft deletion allows user identification from the hashed user ID but is not reversible.
       * Defaults to false for backward compatibility.
       *
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       */
      async deleteUser(id, shouldSoftDelete = false) {
        (0, helpers_1.validateUUID)(id);
        try {
          return await (0, fetch_1._request)(this.fetch, "DELETE", `${this.url}/admin/users/${id}`, {
            headers: this.headers,
            body: {
              should_soft_delete: shouldSoftDelete
            },
            xform: fetch_1._userResponse
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: { user: null }, error };
          }
          throw error;
        }
      }
      async _listFactors(params) {
        (0, helpers_1.validateUUID)(params.userId);
        try {
          const { data, error } = await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/admin/users/${params.userId}/factors`, {
            headers: this.headers,
            xform: (factors) => {
              return { data: { factors }, error: null };
            }
          });
          return { data, error };
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          throw error;
        }
      }
      async _deleteFactor(params) {
        (0, helpers_1.validateUUID)(params.userId);
        (0, helpers_1.validateUUID)(params.id);
        try {
          const data = await (0, fetch_1._request)(this.fetch, "DELETE", `${this.url}/admin/users/${params.userId}/factors/${params.id}`, {
            headers: this.headers
          });
          return { data, error: null };
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          throw error;
        }
      }
      /**
       * Lists all OAuth clients with optional pagination.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       *
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       */
      async _listOAuthClients(params) {
        var _a, _b, _c, _d, _e, _f, _g;
        try {
          const pagination = { nextPage: null, lastPage: 0, total: 0 };
          const response = await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/admin/oauth/clients`, {
            headers: this.headers,
            noResolveJson: true,
            query: {
              page: (_b = (_a = params === null || params === void 0 ? void 0 : params.page) === null || _a === void 0 ? void 0 : _a.toString()) !== null && _b !== void 0 ? _b : "",
              per_page: (_d = (_c = params === null || params === void 0 ? void 0 : params.perPage) === null || _c === void 0 ? void 0 : _c.toString()) !== null && _d !== void 0 ? _d : ""
            },
            xform: fetch_1._noResolveJsonResponse
          });
          if (response.error)
            throw response.error;
          const clients = await response.json();
          const total = (_e = response.headers.get("x-total-count")) !== null && _e !== void 0 ? _e : 0;
          const links = (_g = (_f = response.headers.get("link")) === null || _f === void 0 ? void 0 : _f.split(",")) !== null && _g !== void 0 ? _g : [];
          if (links.length > 0) {
            links.forEach((link) => {
              const page = parseInt(link.split(";")[0].split("=")[1].substring(0, 1));
              const rel = JSON.parse(link.split(";")[1].split("=")[1]);
              pagination[`${rel}Page`] = page;
            });
            pagination.total = parseInt(total);
          }
          return { data: Object.assign(Object.assign({}, clients), pagination), error: null };
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: { clients: [] }, error };
          }
          throw error;
        }
      }
      /**
       * Creates a new OAuth client.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       *
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       */
      async _createOAuthClient(params) {
        try {
          return await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/admin/oauth/clients`, {
            body: params,
            headers: this.headers,
            xform: (client) => {
              return { data: client, error: null };
            }
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          throw error;
        }
      }
      /**
       * Gets details of a specific OAuth client.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       *
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       */
      async _getOAuthClient(clientId) {
        try {
          return await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/admin/oauth/clients/${clientId}`, {
            headers: this.headers,
            xform: (client) => {
              return { data: client, error: null };
            }
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          throw error;
        }
      }
      /**
       * Updates an existing OAuth client.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       *
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       */
      async _updateOAuthClient(clientId, params) {
        try {
          return await (0, fetch_1._request)(this.fetch, "PUT", `${this.url}/admin/oauth/clients/${clientId}`, {
            body: params,
            headers: this.headers,
            xform: (client) => {
              return { data: client, error: null };
            }
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          throw error;
        }
      }
      /**
       * Deletes an OAuth client.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       *
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       */
      async _deleteOAuthClient(clientId) {
        try {
          await (0, fetch_1._request)(this.fetch, "DELETE", `${this.url}/admin/oauth/clients/${clientId}`, {
            headers: this.headers,
            noResolveJson: true
          });
          return { data: null, error: null };
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          throw error;
        }
      }
      /**
       * Regenerates the secret for an OAuth client.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       *
       * This function should only be called on a server. Never expose your `service_role` key in the browser.
       */
      async _regenerateOAuthClientSecret(clientId) {
        try {
          return await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/admin/oauth/clients/${clientId}/regenerate_secret`, {
            headers: this.headers,
            xform: (client) => {
              return { data: client, error: null };
            }
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          throw error;
        }
      }
    };
    exports.default = GoTrueAdminApi2;
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/local-storage.js
var require_local_storage = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/local-storage.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.memoryLocalStorageAdapter = memoryLocalStorageAdapter;
    function memoryLocalStorageAdapter(store = {}) {
      return {
        getItem: (key) => {
          return store[key] || null;
        },
        setItem: (key, value) => {
          store[key] = value;
        },
        removeItem: (key) => {
          delete store[key];
        }
      };
    }
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/locks.js
var require_locks = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/locks.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ProcessLockAcquireTimeoutError = exports.NavigatorLockAcquireTimeoutError = exports.LockAcquireTimeoutError = exports.internals = void 0;
    exports.navigatorLock = navigatorLock2;
    exports.processLock = processLock2;
    var helpers_1 = require_helpers4();
    exports.internals = {
      /**
       * @experimental
       */
      debug: !!(globalThis && (0, helpers_1.supportsLocalStorage)() && globalThis.localStorage && globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug") === "true")
    };
    var LockAcquireTimeoutError = class extends Error {
      constructor(message) {
        super(message);
        this.isAcquireTimeout = true;
      }
    };
    exports.LockAcquireTimeoutError = LockAcquireTimeoutError;
    var NavigatorLockAcquireTimeoutError2 = class extends LockAcquireTimeoutError {
    };
    exports.NavigatorLockAcquireTimeoutError = NavigatorLockAcquireTimeoutError2;
    var ProcessLockAcquireTimeoutError = class extends LockAcquireTimeoutError {
    };
    exports.ProcessLockAcquireTimeoutError = ProcessLockAcquireTimeoutError;
    async function navigatorLock2(name, acquireTimeout, fn) {
      if (exports.internals.debug) {
        console.log("@supabase/gotrue-js: navigatorLock: acquire lock", name, acquireTimeout);
      }
      const abortController = new globalThis.AbortController();
      if (acquireTimeout > 0) {
        setTimeout(() => {
          abortController.abort();
          if (exports.internals.debug) {
            console.log("@supabase/gotrue-js: navigatorLock acquire timed out", name);
          }
        }, acquireTimeout);
      }
      return await Promise.resolve().then(() => globalThis.navigator.locks.request(name, acquireTimeout === 0 ? {
        mode: "exclusive",
        ifAvailable: true
      } : {
        mode: "exclusive",
        signal: abortController.signal
      }, async (lock) => {
        if (lock) {
          if (exports.internals.debug) {
            console.log("@supabase/gotrue-js: navigatorLock: acquired", name, lock.name);
          }
          try {
            return await fn();
          } finally {
            if (exports.internals.debug) {
              console.log("@supabase/gotrue-js: navigatorLock: released", name, lock.name);
            }
          }
        } else {
          if (acquireTimeout === 0) {
            if (exports.internals.debug) {
              console.log("@supabase/gotrue-js: navigatorLock: not immediately available", name);
            }
            throw new NavigatorLockAcquireTimeoutError2(`Acquiring an exclusive Navigator LockManager lock "${name}" immediately failed`);
          } else {
            if (exports.internals.debug) {
              try {
                const result = await globalThis.navigator.locks.query();
                console.log("@supabase/gotrue-js: Navigator LockManager state", JSON.stringify(result, null, "  "));
              } catch (e2) {
                console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state", e2);
              }
            }
            console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request");
            return await fn();
          }
        }
      }));
    }
    var PROCESS_LOCKS = {};
    async function processLock2(name, acquireTimeout, fn) {
      var _a;
      const previousOperation = (_a = PROCESS_LOCKS[name]) !== null && _a !== void 0 ? _a : Promise.resolve();
      const currentOperation = Promise.race([
        previousOperation.catch(() => {
          return null;
        }),
        acquireTimeout >= 0 ? new Promise((_, reject) => {
          setTimeout(() => {
            reject(new ProcessLockAcquireTimeoutError(`Acquring process lock with name "${name}" timed out`));
          }, acquireTimeout);
        }) : null
      ].filter((x) => x)).catch((e2) => {
        if (e2 && e2.isAcquireTimeout) {
          throw e2;
        }
        return null;
      }).then(async () => {
        return await fn();
      });
      PROCESS_LOCKS[name] = currentOperation.catch(async (e2) => {
        if (e2 && e2.isAcquireTimeout) {
          await previousOperation;
          return null;
        }
        throw e2;
      });
      return await currentOperation;
    }
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/polyfills.js
var require_polyfills = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/polyfills.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.polyfillGlobalThis = polyfillGlobalThis;
    function polyfillGlobalThis() {
      if (typeof globalThis === "object")
        return;
      try {
        Object.defineProperty(Object.prototype, "__magic__", {
          get: function() {
            return this;
          },
          configurable: true
        });
        __magic__.globalThis = __magic__;
        delete Object.prototype.__magic__;
      } catch (e2) {
        if (typeof self !== "undefined") {
          self.globalThis = self;
        }
      }
    }
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/web3/ethereum.js
var require_ethereum = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/web3/ethereum.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getAddress = getAddress;
    exports.fromHex = fromHex;
    exports.toHex = toHex;
    exports.createSiweMessage = createSiweMessage;
    function getAddress(address) {
      if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
        throw new Error(`@supabase/auth-js: Address "${address}" is invalid.`);
      }
      return address.toLowerCase();
    }
    function fromHex(hex) {
      return parseInt(hex, 16);
    }
    function toHex(value) {
      const bytes = new TextEncoder().encode(value);
      const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
      return "0x" + hex;
    }
    function createSiweMessage(parameters) {
      var _a;
      const { chainId, domain, expirationTime, issuedAt = /* @__PURE__ */ new Date(), nonce, notBefore, requestId, resources, scheme, uri, version } = parameters;
      {
        if (!Number.isInteger(chainId))
          throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${chainId}`);
        if (!domain)
          throw new Error(`@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.`);
        if (nonce && nonce.length < 8)
          throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${nonce}`);
        if (!uri)
          throw new Error(`@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.`);
        if (version !== "1")
          throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${version}`);
        if ((_a = parameters.statement) === null || _a === void 0 ? void 0 : _a.includes("\n"))
          throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${parameters.statement}`);
      }
      const address = getAddress(parameters.address);
      const origin = scheme ? `${scheme}://${domain}` : domain;
      const statement = parameters.statement ? `${parameters.statement}
` : "";
      const prefix = `${origin} wants you to sign in with your Ethereum account:
${address}

${statement}`;
      let suffix = `URI: ${uri}
Version: ${version}
Chain ID: ${chainId}${nonce ? `
Nonce: ${nonce}` : ""}
Issued At: ${issuedAt.toISOString()}`;
      if (expirationTime)
        suffix += `
Expiration Time: ${expirationTime.toISOString()}`;
      if (notBefore)
        suffix += `
Not Before: ${notBefore.toISOString()}`;
      if (requestId)
        suffix += `
Request ID: ${requestId}`;
      if (resources) {
        let content = "\nResources:";
        for (const resource of resources) {
          if (!resource || typeof resource !== "string")
            throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${resource}`);
          content += `
- ${resource}`;
        }
        suffix += content;
      }
      return `${prefix}
${suffix}`;
    }
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/webauthn.errors.js
var require_webauthn_errors = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/webauthn.errors.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.WebAuthnUnknownError = exports.WebAuthnError = void 0;
    exports.isWebAuthnError = isWebAuthnError;
    exports.identifyRegistrationError = identifyRegistrationError;
    exports.identifyAuthenticationError = identifyAuthenticationError;
    var webauthn_1 = require_webauthn();
    var WebAuthnError = class extends Error {
      constructor({ message, code, cause, name }) {
        var _a;
        super(message, { cause });
        this.__isWebAuthnError = true;
        this.name = (_a = name !== null && name !== void 0 ? name : cause instanceof Error ? cause.name : void 0) !== null && _a !== void 0 ? _a : "Unknown Error";
        this.code = code;
      }
    };
    exports.WebAuthnError = WebAuthnError;
    var WebAuthnUnknownError = class extends WebAuthnError {
      constructor(message, originalError) {
        super({
          code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
          cause: originalError,
          message
        });
        this.name = "WebAuthnUnknownError";
        this.originalError = originalError;
      }
    };
    exports.WebAuthnUnknownError = WebAuthnUnknownError;
    function isWebAuthnError(error) {
      return typeof error === "object" && error !== null && "__isWebAuthnError" in error;
    }
    function identifyRegistrationError({ error, options }) {
      var _a, _b, _c;
      const { publicKey } = options;
      if (!publicKey) {
        throw Error("options was missing required publicKey property");
      }
      if (error.name === "AbortError") {
        if (options.signal instanceof AbortSignal) {
          return new WebAuthnError({
            message: "Registration ceremony was sent an abort signal",
            code: "ERROR_CEREMONY_ABORTED",
            cause: error
          });
        }
      } else if (error.name === "ConstraintError") {
        if (((_a = publicKey.authenticatorSelection) === null || _a === void 0 ? void 0 : _a.requireResidentKey) === true) {
          return new WebAuthnError({
            message: "Discoverable credentials were required but no available authenticator supported it",
            code: "ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",
            cause: error
          });
        } else if (
          // @ts-ignore: `mediation` doesn't yet exist on CredentialCreationOptions but it's possible as of Sept 2024
          options.mediation === "conditional" && ((_b = publicKey.authenticatorSelection) === null || _b === void 0 ? void 0 : _b.userVerification) === "required"
        ) {
          return new WebAuthnError({
            message: "User verification was required during automatic registration but it could not be performed",
            code: "ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",
            cause: error
          });
        } else if (((_c = publicKey.authenticatorSelection) === null || _c === void 0 ? void 0 : _c.userVerification) === "required") {
          return new WebAuthnError({
            message: "User verification was required but no available authenticator supported it",
            code: "ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",
            cause: error
          });
        }
      } else if (error.name === "InvalidStateError") {
        return new WebAuthnError({
          message: "The authenticator was previously registered",
          code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",
          cause: error
        });
      } else if (error.name === "NotAllowedError") {
        return new WebAuthnError({
          message: error.message,
          code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
          cause: error
        });
      } else if (error.name === "NotSupportedError") {
        const validPubKeyCredParams = publicKey.pubKeyCredParams.filter((param) => param.type === "public-key");
        if (validPubKeyCredParams.length === 0) {
          return new WebAuthnError({
            message: 'No entry in pubKeyCredParams was of type "public-key"',
            code: "ERROR_MALFORMED_PUBKEYCREDPARAMS",
            cause: error
          });
        }
        return new WebAuthnError({
          message: "No available authenticator supported any of the specified pubKeyCredParams algorithms",
          code: "ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",
          cause: error
        });
      } else if (error.name === "SecurityError") {
        const effectiveDomain = window.location.hostname;
        if (!(0, webauthn_1.isValidDomain)(effectiveDomain)) {
          return new WebAuthnError({
            message: `${window.location.hostname} is an invalid domain`,
            code: "ERROR_INVALID_DOMAIN",
            cause: error
          });
        } else if (publicKey.rp.id !== effectiveDomain) {
          return new WebAuthnError({
            message: `The RP ID "${publicKey.rp.id}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: error
          });
        }
      } else if (error.name === "TypeError") {
        if (publicKey.user.id.byteLength < 1 || publicKey.user.id.byteLength > 64) {
          return new WebAuthnError({
            message: "User ID was not between 1 and 64 characters",
            code: "ERROR_INVALID_USER_ID_LENGTH",
            cause: error
          });
        }
      } else if (error.name === "UnknownError") {
        return new WebAuthnError({
          message: "The authenticator was unable to process the specified options, or could not create a new credential",
          code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
          cause: error
        });
      }
      return new WebAuthnError({
        message: "a Non-Webauthn related error has occurred",
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: error
      });
    }
    function identifyAuthenticationError({ error, options }) {
      const { publicKey } = options;
      if (!publicKey) {
        throw Error("options was missing required publicKey property");
      }
      if (error.name === "AbortError") {
        if (options.signal instanceof AbortSignal) {
          return new WebAuthnError({
            message: "Authentication ceremony was sent an abort signal",
            code: "ERROR_CEREMONY_ABORTED",
            cause: error
          });
        }
      } else if (error.name === "NotAllowedError") {
        return new WebAuthnError({
          message: error.message,
          code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
          cause: error
        });
      } else if (error.name === "SecurityError") {
        const effectiveDomain = window.location.hostname;
        if (!(0, webauthn_1.isValidDomain)(effectiveDomain)) {
          return new WebAuthnError({
            message: `${window.location.hostname} is an invalid domain`,
            code: "ERROR_INVALID_DOMAIN",
            cause: error
          });
        } else if (publicKey.rpId !== effectiveDomain) {
          return new WebAuthnError({
            message: `The RP ID "${publicKey.rpId}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: error
          });
        }
      } else if (error.name === "UnknownError") {
        return new WebAuthnError({
          message: "The authenticator was unable to process the specified options, or could not create a new assertion signature",
          code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
          cause: error
        });
      }
      return new WebAuthnError({
        message: "a Non-Webauthn related error has occurred",
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: error
      });
    }
  }
});

// node_modules/@supabase/auth-js/dist/main/lib/webauthn.js
var require_webauthn = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/lib/webauthn.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.WebAuthnApi = exports.DEFAULT_REQUEST_OPTIONS = exports.DEFAULT_CREATION_OPTIONS = exports.webAuthnAbortService = exports.WebAuthnAbortService = exports.identifyAuthenticationError = exports.identifyRegistrationError = exports.isWebAuthnError = exports.WebAuthnError = void 0;
    exports.deserializeCredentialCreationOptions = deserializeCredentialCreationOptions;
    exports.deserializeCredentialRequestOptions = deserializeCredentialRequestOptions;
    exports.serializeCredentialCreationResponse = serializeCredentialCreationResponse;
    exports.serializeCredentialRequestResponse = serializeCredentialRequestResponse;
    exports.isValidDomain = isValidDomain;
    exports.createCredential = createCredential;
    exports.getCredential = getCredential;
    exports.mergeCredentialCreationOptions = mergeCredentialCreationOptions;
    exports.mergeCredentialRequestOptions = mergeCredentialRequestOptions;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var base64url_1 = require_base64url();
    var errors_1 = require_errors3();
    var helpers_1 = require_helpers4();
    var webauthn_errors_1 = require_webauthn_errors();
    Object.defineProperty(exports, "identifyAuthenticationError", { enumerable: true, get: function() {
      return webauthn_errors_1.identifyAuthenticationError;
    } });
    Object.defineProperty(exports, "identifyRegistrationError", { enumerable: true, get: function() {
      return webauthn_errors_1.identifyRegistrationError;
    } });
    Object.defineProperty(exports, "isWebAuthnError", { enumerable: true, get: function() {
      return webauthn_errors_1.isWebAuthnError;
    } });
    Object.defineProperty(exports, "WebAuthnError", { enumerable: true, get: function() {
      return webauthn_errors_1.WebAuthnError;
    } });
    var WebAuthnAbortService = class {
      /**
       * Create an abort signal for a new WebAuthn operation.
       * Automatically cancels any existing operation.
       *
       * @returns {AbortSignal} Signal to pass to navigator.credentials.create() or .get()
       * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal MDN - AbortSignal}
       */
      createNewAbortSignal() {
        if (this.controller) {
          const abortError = new Error("Cancelling existing WebAuthn API call for new one");
          abortError.name = "AbortError";
          this.controller.abort(abortError);
        }
        const newController = new AbortController();
        this.controller = newController;
        return newController.signal;
      }
      /**
       * Manually cancel the current WebAuthn operation.
       * Useful for cleaning up when user cancels or navigates away.
       *
       * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort MDN - AbortController.abort}
       */
      cancelCeremony() {
        if (this.controller) {
          const abortError = new Error("Manually cancelling existing WebAuthn API call");
          abortError.name = "AbortError";
          this.controller.abort(abortError);
          this.controller = void 0;
        }
      }
    };
    exports.WebAuthnAbortService = WebAuthnAbortService;
    exports.webAuthnAbortService = new WebAuthnAbortService();
    function deserializeCredentialCreationOptions(options) {
      if (!options) {
        throw new Error("Credential creation options are required");
      }
      if (typeof PublicKeyCredential !== "undefined" && "parseCreationOptionsFromJSON" in PublicKeyCredential && typeof PublicKeyCredential.parseCreationOptionsFromJSON === "function") {
        return PublicKeyCredential.parseCreationOptionsFromJSON(
          /** we assert the options here as typescript still doesn't know about future webauthn types */
          options
        );
      }
      const { challenge: challengeStr, user: userOpts, excludeCredentials } = options, restOptions = tslib_1.__rest(
        options,
        ["challenge", "user", "excludeCredentials"]
      );
      const challenge = (0, base64url_1.base64UrlToUint8Array)(challengeStr).buffer;
      const user = Object.assign(Object.assign({}, userOpts), { id: (0, base64url_1.base64UrlToUint8Array)(userOpts.id).buffer });
      const result = Object.assign(Object.assign({}, restOptions), {
        challenge,
        user
      });
      if (excludeCredentials && excludeCredentials.length > 0) {
        result.excludeCredentials = new Array(excludeCredentials.length);
        for (let i2 = 0; i2 < excludeCredentials.length; i2++) {
          const cred = excludeCredentials[i2];
          result.excludeCredentials[i2] = Object.assign(Object.assign({}, cred), {
            id: (0, base64url_1.base64UrlToUint8Array)(cred.id).buffer,
            type: cred.type || "public-key",
            // Cast transports to handle future transport types like "cable"
            transports: cred.transports
          });
        }
      }
      return result;
    }
    function deserializeCredentialRequestOptions(options) {
      if (!options) {
        throw new Error("Credential request options are required");
      }
      if (typeof PublicKeyCredential !== "undefined" && "parseRequestOptionsFromJSON" in PublicKeyCredential && typeof PublicKeyCredential.parseRequestOptionsFromJSON === "function") {
        return PublicKeyCredential.parseRequestOptionsFromJSON(options);
      }
      const { challenge: challengeStr, allowCredentials } = options, restOptions = tslib_1.__rest(
        options,
        ["challenge", "allowCredentials"]
      );
      const challenge = (0, base64url_1.base64UrlToUint8Array)(challengeStr).buffer;
      const result = Object.assign(Object.assign({}, restOptions), { challenge });
      if (allowCredentials && allowCredentials.length > 0) {
        result.allowCredentials = new Array(allowCredentials.length);
        for (let i2 = 0; i2 < allowCredentials.length; i2++) {
          const cred = allowCredentials[i2];
          result.allowCredentials[i2] = Object.assign(Object.assign({}, cred), {
            id: (0, base64url_1.base64UrlToUint8Array)(cred.id).buffer,
            type: cred.type || "public-key",
            // Cast transports to handle future transport types like "cable"
            transports: cred.transports
          });
        }
      }
      return result;
    }
    function serializeCredentialCreationResponse(credential) {
      var _a;
      if ("toJSON" in credential && typeof credential.toJSON === "function") {
        return credential.toJSON();
      }
      const credentialWithAttachment = credential;
      return {
        id: credential.id,
        rawId: credential.id,
        response: {
          attestationObject: (0, base64url_1.bytesToBase64URL)(new Uint8Array(credential.response.attestationObject)),
          clientDataJSON: (0, base64url_1.bytesToBase64URL)(new Uint8Array(credential.response.clientDataJSON))
        },
        type: "public-key",
        clientExtensionResults: credential.getClientExtensionResults(),
        // Convert null to undefined and cast to AuthenticatorAttachment type
        authenticatorAttachment: (_a = credentialWithAttachment.authenticatorAttachment) !== null && _a !== void 0 ? _a : void 0
      };
    }
    function serializeCredentialRequestResponse(credential) {
      var _a;
      if ("toJSON" in credential && typeof credential.toJSON === "function") {
        return credential.toJSON();
      }
      const credentialWithAttachment = credential;
      const clientExtensionResults = credential.getClientExtensionResults();
      const assertionResponse = credential.response;
      return {
        id: credential.id,
        rawId: credential.id,
        // W3C spec expects rawId to match id for JSON format
        response: {
          authenticatorData: (0, base64url_1.bytesToBase64URL)(new Uint8Array(assertionResponse.authenticatorData)),
          clientDataJSON: (0, base64url_1.bytesToBase64URL)(new Uint8Array(assertionResponse.clientDataJSON)),
          signature: (0, base64url_1.bytesToBase64URL)(new Uint8Array(assertionResponse.signature)),
          userHandle: assertionResponse.userHandle ? (0, base64url_1.bytesToBase64URL)(new Uint8Array(assertionResponse.userHandle)) : void 0
        },
        type: "public-key",
        clientExtensionResults,
        // Convert null to undefined and cast to AuthenticatorAttachment type
        authenticatorAttachment: (_a = credentialWithAttachment.authenticatorAttachment) !== null && _a !== void 0 ? _a : void 0
      };
    }
    function isValidDomain(hostname) {
      return (
        // Consider localhost valid as well since it's okay wrt Secure Contexts
        hostname === "localhost" || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(hostname)
      );
    }
    function browserSupportsWebAuthn() {
      var _a, _b;
      return !!((0, helpers_1.isBrowser)() && "PublicKeyCredential" in window && window.PublicKeyCredential && "credentials" in navigator && typeof ((_a = navigator === null || navigator === void 0 ? void 0 : navigator.credentials) === null || _a === void 0 ? void 0 : _a.create) === "function" && typeof ((_b = navigator === null || navigator === void 0 ? void 0 : navigator.credentials) === null || _b === void 0 ? void 0 : _b.get) === "function");
    }
    async function createCredential(options) {
      try {
        const response = await navigator.credentials.create(
          /** we assert the type here until typescript types are updated */
          options
        );
        if (!response) {
          return {
            data: null,
            error: new webauthn_errors_1.WebAuthnUnknownError("Empty credential response", response)
          };
        }
        if (!(response instanceof PublicKeyCredential)) {
          return {
            data: null,
            error: new webauthn_errors_1.WebAuthnUnknownError("Browser returned unexpected credential type", response)
          };
        }
        return { data: response, error: null };
      } catch (err) {
        return {
          data: null,
          error: (0, webauthn_errors_1.identifyRegistrationError)({
            error: err,
            options
          })
        };
      }
    }
    async function getCredential(options) {
      try {
        const response = await navigator.credentials.get(
          /** we assert the type here until typescript types are updated */
          options
        );
        if (!response) {
          return {
            data: null,
            error: new webauthn_errors_1.WebAuthnUnknownError("Empty credential response", response)
          };
        }
        if (!(response instanceof PublicKeyCredential)) {
          return {
            data: null,
            error: new webauthn_errors_1.WebAuthnUnknownError("Browser returned unexpected credential type", response)
          };
        }
        return { data: response, error: null };
      } catch (err) {
        return {
          data: null,
          error: (0, webauthn_errors_1.identifyAuthenticationError)({
            error: err,
            options
          })
        };
      }
    }
    exports.DEFAULT_CREATION_OPTIONS = {
      hints: ["security-key"],
      authenticatorSelection: {
        authenticatorAttachment: "cross-platform",
        requireResidentKey: false,
        /** set to preferred because older yubikeys don't have PIN/Biometric */
        userVerification: "preferred",
        residentKey: "discouraged"
      },
      attestation: "direct"
    };
    exports.DEFAULT_REQUEST_OPTIONS = {
      /** set to preferred because older yubikeys don't have PIN/Biometric */
      userVerification: "preferred",
      hints: ["security-key"],
      attestation: "direct"
    };
    function deepMerge(...sources) {
      const isObject = (val) => val !== null && typeof val === "object" && !Array.isArray(val);
      const isArrayBufferLike = (val) => val instanceof ArrayBuffer || ArrayBuffer.isView(val);
      const result = {};
      for (const source of sources) {
        if (!source)
          continue;
        for (const key in source) {
          const value = source[key];
          if (value === void 0)
            continue;
          if (Array.isArray(value)) {
            result[key] = value;
          } else if (isArrayBufferLike(value)) {
            result[key] = value;
          } else if (isObject(value)) {
            const existing = result[key];
            if (isObject(existing)) {
              result[key] = deepMerge(existing, value);
            } else {
              result[key] = deepMerge(value);
            }
          } else {
            result[key] = value;
          }
        }
      }
      return result;
    }
    function mergeCredentialCreationOptions(baseOptions, overrides) {
      return deepMerge(exports.DEFAULT_CREATION_OPTIONS, baseOptions, overrides || {});
    }
    function mergeCredentialRequestOptions(baseOptions, overrides) {
      return deepMerge(exports.DEFAULT_REQUEST_OPTIONS, baseOptions, overrides || {});
    }
    var WebAuthnApi = class {
      constructor(client) {
        this.client = client;
        this.enroll = this._enroll.bind(this);
        this.challenge = this._challenge.bind(this);
        this.verify = this._verify.bind(this);
        this.authenticate = this._authenticate.bind(this);
        this.register = this._register.bind(this);
      }
      /**
       * Enroll a new WebAuthn factor.
       * Creates an unverified WebAuthn factor that must be verified with a credential.
       *
       * @experimental This method is experimental and may change in future releases
       * @param {Omit<MFAEnrollWebauthnParams, 'factorType'>} params - Enrollment parameters (friendlyName required)
       * @returns {Promise<AuthMFAEnrollWebauthnResponse>} Enrolled factor details or error
       * @see {@link https://w3c.github.io/webauthn/#sctn-registering-a-new-credential W3C WebAuthn Spec - Registering a New Credential}
       */
      async _enroll(params) {
        return this.client.mfa.enroll(Object.assign(Object.assign({}, params), { factorType: "webauthn" }));
      }
      /**
       * Challenge for WebAuthn credential creation or authentication.
       * Combines server challenge with browser credential operations.
       * Handles both registration (create) and authentication (request) flows.
       *
       * @experimental This method is experimental and may change in future releases
       * @param {MFAChallengeWebauthnParams & { friendlyName?: string; signal?: AbortSignal }} params - Challenge parameters including factorId
       * @param {Object} overrides - Allows you to override the parameters passed to navigator.credentials
       * @param {PublicKeyCredentialCreationOptionsFuture} overrides.create - Override options for credential creation
       * @param {PublicKeyCredentialRequestOptionsFuture} overrides.request - Override options for credential request
       * @returns {Promise<RequestResult>} Challenge response with credential or error
       * @see {@link https://w3c.github.io/webauthn/#sctn-credential-creation W3C WebAuthn Spec - Credential Creation}
       * @see {@link https://w3c.github.io/webauthn/#sctn-verifying-assertion W3C WebAuthn Spec - Verifying Assertion}
       */
      async _challenge({ factorId, webauthn, friendlyName, signal }, overrides) {
        try {
          const { data: challengeResponse, error: challengeError } = await this.client.mfa.challenge({
            factorId,
            webauthn
          });
          if (!challengeResponse) {
            return { data: null, error: challengeError };
          }
          const abortSignal = signal !== null && signal !== void 0 ? signal : exports.webAuthnAbortService.createNewAbortSignal();
          if (challengeResponse.webauthn.type === "create") {
            const { user } = challengeResponse.webauthn.credential_options.publicKey;
            if (!user.name) {
              user.name = `${user.id}:${friendlyName}`;
            }
            if (!user.displayName) {
              user.displayName = user.name;
            }
          }
          switch (challengeResponse.webauthn.type) {
            case "create": {
              const options = mergeCredentialCreationOptions(challengeResponse.webauthn.credential_options.publicKey, overrides === null || overrides === void 0 ? void 0 : overrides.create);
              const { data, error } = await createCredential({
                publicKey: options,
                signal: abortSignal
              });
              if (data) {
                return {
                  data: {
                    factorId,
                    challengeId: challengeResponse.id,
                    webauthn: {
                      type: challengeResponse.webauthn.type,
                      credential_response: data
                    }
                  },
                  error: null
                };
              }
              return { data: null, error };
            }
            case "request": {
              const options = mergeCredentialRequestOptions(challengeResponse.webauthn.credential_options.publicKey, overrides === null || overrides === void 0 ? void 0 : overrides.request);
              const { data, error } = await getCredential(Object.assign(Object.assign({}, challengeResponse.webauthn.credential_options), { publicKey: options, signal: abortSignal }));
              if (data) {
                return {
                  data: {
                    factorId,
                    challengeId: challengeResponse.id,
                    webauthn: {
                      type: challengeResponse.webauthn.type,
                      credential_response: data
                    }
                  },
                  error: null
                };
              }
              return { data: null, error };
            }
          }
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          return {
            data: null,
            error: new errors_1.AuthUnknownError("Unexpected error in challenge", error)
          };
        }
      }
      /**
       * Verify a WebAuthn credential with the server.
       * Completes the WebAuthn ceremony by sending the credential to the server for verification.
       *
       * @experimental This method is experimental and may change in future releases
       * @param {Object} params - Verification parameters
       * @param {string} params.challengeId - ID of the challenge being verified
       * @param {string} params.factorId - ID of the WebAuthn factor
       * @param {MFAVerifyWebauthnParams<T>['webauthn']} params.webauthn - WebAuthn credential response
       * @returns {Promise<AuthMFAVerifyResponse>} Verification result with session or error
       * @see {@link https://w3c.github.io/webauthn/#sctn-verifying-assertion W3C WebAuthn Spec - Verifying an Authentication Assertion}
       * */
      async _verify({ challengeId, factorId, webauthn }) {
        return this.client.mfa.verify({
          factorId,
          challengeId,
          webauthn
        });
      }
      /**
       * Complete WebAuthn authentication flow.
       * Performs challenge and verification in a single operation for existing credentials.
       *
       * @experimental This method is experimental and may change in future releases
       * @param {Object} params - Authentication parameters
       * @param {string} params.factorId - ID of the WebAuthn factor to authenticate with
       * @param {Object} params.webauthn - WebAuthn configuration
       * @param {string} params.webauthn.rpId - Relying Party ID (defaults to current hostname)
       * @param {string[]} params.webauthn.rpOrigins - Allowed origins (defaults to current origin)
       * @param {AbortSignal} params.webauthn.signal - Optional abort signal
       * @param {PublicKeyCredentialRequestOptionsFuture} overrides - Override options for navigator.credentials.get
       * @returns {Promise<RequestResult<AuthMFAVerifyResponseData, WebAuthnError | AuthError>>} Authentication result
       * @see {@link https://w3c.github.io/webauthn/#sctn-authentication W3C WebAuthn Spec - Authentication Ceremony}
       * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/PublicKeyCredentialRequestOptions MDN - PublicKeyCredentialRequestOptions}
       */
      async _authenticate({ factorId, webauthn: { rpId = typeof window !== "undefined" ? window.location.hostname : void 0, rpOrigins = typeof window !== "undefined" ? [window.location.origin] : void 0, signal } = {} }, overrides) {
        if (!rpId) {
          return {
            data: null,
            error: new errors_1.AuthError("rpId is required for WebAuthn authentication")
          };
        }
        try {
          if (!browserSupportsWebAuthn()) {
            return {
              data: null,
              error: new errors_1.AuthUnknownError("Browser does not support WebAuthn", null)
            };
          }
          const { data: challengeResponse, error: challengeError } = await this.challenge({
            factorId,
            webauthn: { rpId, rpOrigins },
            signal
          }, { request: overrides });
          if (!challengeResponse) {
            return { data: null, error: challengeError };
          }
          const { webauthn } = challengeResponse;
          return this._verify({
            factorId,
            challengeId: challengeResponse.challengeId,
            webauthn: {
              type: webauthn.type,
              rpId,
              rpOrigins,
              credential_response: webauthn.credential_response
            }
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          return {
            data: null,
            error: new errors_1.AuthUnknownError("Unexpected error in authenticate", error)
          };
        }
      }
      /**
       * Complete WebAuthn registration flow.
       * Performs enrollment, challenge, and verification in a single operation for new credentials.
       *
       * @experimental This method is experimental and may change in future releases
       * @param {Object} params - Registration parameters
       * @param {string} params.friendlyName - User-friendly name for the credential
       * @param {string} params.rpId - Relying Party ID (defaults to current hostname)
       * @param {string[]} params.rpOrigins - Allowed origins (defaults to current origin)
       * @param {AbortSignal} params.signal - Optional abort signal
       * @param {PublicKeyCredentialCreationOptionsFuture} overrides - Override options for navigator.credentials.create
       * @returns {Promise<RequestResult<AuthMFAVerifyResponseData, WebAuthnError | AuthError>>} Registration result
       * @see {@link https://w3c.github.io/webauthn/#sctn-registering-a-new-credential W3C WebAuthn Spec - Registration Ceremony}
       * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/PublicKeyCredentialCreationOptions MDN - PublicKeyCredentialCreationOptions}
       */
      async _register({ friendlyName, webauthn: { rpId = typeof window !== "undefined" ? window.location.hostname : void 0, rpOrigins = typeof window !== "undefined" ? [window.location.origin] : void 0, signal } = {} }, overrides) {
        if (!rpId) {
          return {
            data: null,
            error: new errors_1.AuthError("rpId is required for WebAuthn registration")
          };
        }
        try {
          if (!browserSupportsWebAuthn()) {
            return {
              data: null,
              error: new errors_1.AuthUnknownError("Browser does not support WebAuthn", null)
            };
          }
          const { data: factor, error: enrollError } = await this._enroll({
            friendlyName
          });
          if (!factor) {
            await this.client.mfa.listFactors().then((factors) => {
              var _a;
              return (_a = factors.data) === null || _a === void 0 ? void 0 : _a.all.find((v) => v.factor_type === "webauthn" && v.friendly_name === friendlyName && v.status !== "unverified");
            }).then((factor2) => factor2 ? this.client.mfa.unenroll({ factorId: factor2 === null || factor2 === void 0 ? void 0 : factor2.id }) : void 0);
            return { data: null, error: enrollError };
          }
          const { data: challengeResponse, error: challengeError } = await this._challenge({
            factorId: factor.id,
            friendlyName: factor.friendly_name,
            webauthn: { rpId, rpOrigins },
            signal
          }, {
            create: overrides
          });
          if (!challengeResponse) {
            return { data: null, error: challengeError };
          }
          return this._verify({
            factorId: factor.id,
            challengeId: challengeResponse.challengeId,
            webauthn: {
              rpId,
              rpOrigins,
              type: challengeResponse.webauthn.type,
              credential_response: challengeResponse.webauthn.credential_response
            }
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return { data: null, error };
          }
          return {
            data: null,
            error: new errors_1.AuthUnknownError("Unexpected error in register", error)
          };
        }
      }
    };
    exports.WebAuthnApi = WebAuthnApi;
  }
});

// node_modules/@supabase/auth-js/dist/main/GoTrueClient.js
var require_GoTrueClient = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/GoTrueClient.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var GoTrueAdminApi_1 = tslib_1.__importDefault(require_GoTrueAdminApi());
    var constants_1 = require_constants5();
    var errors_1 = require_errors3();
    var fetch_1 = require_fetch4();
    var helpers_1 = require_helpers4();
    var local_storage_1 = require_local_storage();
    var locks_1 = require_locks();
    var polyfills_1 = require_polyfills();
    var version_1 = require_version4();
    var base64url_1 = require_base64url();
    var ethereum_1 = require_ethereum();
    var webauthn_1 = require_webauthn();
    (0, polyfills_1.polyfillGlobalThis)();
    var DEFAULT_OPTIONS = {
      url: constants_1.GOTRUE_URL,
      storageKey: constants_1.STORAGE_KEY,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      headers: constants_1.DEFAULT_HEADERS,
      flowType: "implicit",
      debug: false,
      hasCustomAuthorizationHeader: false,
      throwOnError: false
    };
    async function lockNoOp(name, acquireTimeout, fn) {
      return await fn();
    }
    var GLOBAL_JWKS = {};
    var GoTrueClient2 = class _GoTrueClient {
      /**
       * The JWKS used for verifying asymmetric JWTs
       */
      get jwks() {
        var _a, _b;
        return (_b = (_a = GLOBAL_JWKS[this.storageKey]) === null || _a === void 0 ? void 0 : _a.jwks) !== null && _b !== void 0 ? _b : { keys: [] };
      }
      set jwks(value) {
        GLOBAL_JWKS[this.storageKey] = Object.assign(Object.assign({}, GLOBAL_JWKS[this.storageKey]), { jwks: value });
      }
      get jwks_cached_at() {
        var _a, _b;
        return (_b = (_a = GLOBAL_JWKS[this.storageKey]) === null || _a === void 0 ? void 0 : _a.cachedAt) !== null && _b !== void 0 ? _b : Number.MIN_SAFE_INTEGER;
      }
      set jwks_cached_at(value) {
        GLOBAL_JWKS[this.storageKey] = Object.assign(Object.assign({}, GLOBAL_JWKS[this.storageKey]), { cachedAt: value });
      }
      /**
       * Create a new client for use in the browser.
       *
       * @example
       * ```ts
       * import { GoTrueClient } from '@supabase/auth-js'
       *
       * const auth = new GoTrueClient({
       *   url: 'https://xyzcompany.supabase.co/auth/v1',
       *   headers: { apikey: 'public-anon-key' },
       *   storageKey: 'supabase-auth',
       * })
       * ```
       */
      constructor(options) {
        var _a, _b, _c;
        this.userStorage = null;
        this.memoryStorage = null;
        this.stateChangeEmitters = /* @__PURE__ */ new Map();
        this.autoRefreshTicker = null;
        this.visibilityChangedCallback = null;
        this.refreshingDeferred = null;
        this.initializePromise = null;
        this.detectSessionInUrl = true;
        this.hasCustomAuthorizationHeader = false;
        this.suppressGetSessionWarning = false;
        this.lockAcquired = false;
        this.pendingInLock = [];
        this.broadcastChannel = null;
        this.logger = console.log;
        const settings = Object.assign(Object.assign({}, DEFAULT_OPTIONS), options);
        this.storageKey = settings.storageKey;
        this.instanceID = (_a = _GoTrueClient.nextInstanceID[this.storageKey]) !== null && _a !== void 0 ? _a : 0;
        _GoTrueClient.nextInstanceID[this.storageKey] = this.instanceID + 1;
        this.logDebugMessages = !!settings.debug;
        if (typeof settings.debug === "function") {
          this.logger = settings.debug;
        }
        if (this.instanceID > 0 && (0, helpers_1.isBrowser)()) {
          const message = `${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;
          console.warn(message);
          if (this.logDebugMessages) {
            console.trace(message);
          }
        }
        this.persistSession = settings.persistSession;
        this.autoRefreshToken = settings.autoRefreshToken;
        this.admin = new GoTrueAdminApi_1.default({
          url: settings.url,
          headers: settings.headers,
          fetch: settings.fetch
        });
        this.url = settings.url;
        this.headers = settings.headers;
        this.fetch = (0, helpers_1.resolveFetch)(settings.fetch);
        this.lock = settings.lock || lockNoOp;
        this.detectSessionInUrl = settings.detectSessionInUrl;
        this.flowType = settings.flowType;
        this.hasCustomAuthorizationHeader = settings.hasCustomAuthorizationHeader;
        this.throwOnError = settings.throwOnError;
        if (settings.lock) {
          this.lock = settings.lock;
        } else if (this.persistSession && (0, helpers_1.isBrowser)() && ((_b = globalThis === null || globalThis === void 0 ? void 0 : globalThis.navigator) === null || _b === void 0 ? void 0 : _b.locks)) {
          this.lock = locks_1.navigatorLock;
        } else {
          this.lock = lockNoOp;
        }
        if (!this.jwks) {
          this.jwks = { keys: [] };
          this.jwks_cached_at = Number.MIN_SAFE_INTEGER;
        }
        this.mfa = {
          verify: this._verify.bind(this),
          enroll: this._enroll.bind(this),
          unenroll: this._unenroll.bind(this),
          challenge: this._challenge.bind(this),
          listFactors: this._listFactors.bind(this),
          challengeAndVerify: this._challengeAndVerify.bind(this),
          getAuthenticatorAssuranceLevel: this._getAuthenticatorAssuranceLevel.bind(this),
          webauthn: new webauthn_1.WebAuthnApi(this)
        };
        this.oauth = {
          getAuthorizationDetails: this._getAuthorizationDetails.bind(this),
          approveAuthorization: this._approveAuthorization.bind(this),
          denyAuthorization: this._denyAuthorization.bind(this),
          listGrants: this._listOAuthGrants.bind(this),
          revokeGrant: this._revokeOAuthGrant.bind(this)
        };
        if (this.persistSession) {
          if (settings.storage) {
            this.storage = settings.storage;
          } else {
            if ((0, helpers_1.supportsLocalStorage)()) {
              this.storage = globalThis.localStorage;
            } else {
              this.memoryStorage = {};
              this.storage = (0, local_storage_1.memoryLocalStorageAdapter)(this.memoryStorage);
            }
          }
          if (settings.userStorage) {
            this.userStorage = settings.userStorage;
          }
        } else {
          this.memoryStorage = {};
          this.storage = (0, local_storage_1.memoryLocalStorageAdapter)(this.memoryStorage);
        }
        if ((0, helpers_1.isBrowser)() && globalThis.BroadcastChannel && this.persistSession && this.storageKey) {
          try {
            this.broadcastChannel = new globalThis.BroadcastChannel(this.storageKey);
          } catch (e2) {
            console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available", e2);
          }
          (_c = this.broadcastChannel) === null || _c === void 0 ? void 0 : _c.addEventListener("message", async (event) => {
            this._debug("received broadcast notification from other tab or client", event);
            await this._notifyAllSubscribers(event.data.event, event.data.session, false);
          });
        }
        this.initialize();
      }
      /**
       * Returns whether error throwing mode is enabled for this client.
       */
      isThrowOnErrorEnabled() {
        return this.throwOnError;
      }
      /**
       * Centralizes return handling with optional error throwing. When `throwOnError` is enabled
       * and the provided result contains a non-nullish error, the error is thrown instead of
       * being returned. This ensures consistent behavior across all public API methods.
       */
      _returnResult(result) {
        if (this.throwOnError && result && result.error) {
          throw result.error;
        }
        return result;
      }
      _logPrefix() {
        return `GoTrueClient@${this.storageKey}:${this.instanceID} (${version_1.version}) ${(/* @__PURE__ */ new Date()).toISOString()}`;
      }
      _debug(...args) {
        if (this.logDebugMessages) {
          this.logger(this._logPrefix(), ...args);
        }
        return this;
      }
      /**
       * Initializes the client session either from the url or from storage.
       * This method is automatically called when instantiating the client, but should also be called
       * manually when checking for an error from an auth redirect (oauth, magiclink, password recovery, etc).
       */
      async initialize() {
        if (this.initializePromise) {
          return await this.initializePromise;
        }
        this.initializePromise = (async () => {
          return await this._acquireLock(-1, async () => {
            return await this._initialize();
          });
        })();
        return await this.initializePromise;
      }
      /**
       * IMPORTANT:
       * 1. Never throw in this method, as it is called from the constructor
       * 2. Never return a session from this method as it would be cached over
       *    the whole lifetime of the client
       */
      async _initialize() {
        var _a;
        try {
          let params = {};
          let callbackUrlType = "none";
          if ((0, helpers_1.isBrowser)()) {
            params = (0, helpers_1.parseParametersFromURL)(window.location.href);
            if (this._isImplicitGrantCallback(params)) {
              callbackUrlType = "implicit";
            } else if (await this._isPKCECallback(params)) {
              callbackUrlType = "pkce";
            }
          }
          if ((0, helpers_1.isBrowser)() && this.detectSessionInUrl && callbackUrlType !== "none") {
            const { data, error } = await this._getSessionFromURL(params, callbackUrlType);
            if (error) {
              this._debug("#_initialize()", "error detecting session from URL", error);
              if ((0, errors_1.isAuthImplicitGrantRedirectError)(error)) {
                const errorCode = (_a = error.details) === null || _a === void 0 ? void 0 : _a.code;
                if (errorCode === "identity_already_exists" || errorCode === "identity_not_found" || errorCode === "single_identity_not_deletable") {
                  return { error };
                }
              }
              await this._removeSession();
              return { error };
            }
            const { session, redirectType } = data;
            this._debug("#_initialize()", "detected session in URL", session, "redirect type", redirectType);
            await this._saveSession(session);
            setTimeout(async () => {
              if (redirectType === "recovery") {
                await this._notifyAllSubscribers("PASSWORD_RECOVERY", session);
              } else {
                await this._notifyAllSubscribers("SIGNED_IN", session);
              }
            }, 0);
            return { error: null };
          }
          await this._recoverAndRefresh();
          return { error: null };
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ error });
          }
          return this._returnResult({
            error: new errors_1.AuthUnknownError("Unexpected error during initialization", error)
          });
        } finally {
          await this._handleVisibilityChange();
          this._debug("#_initialize()", "end");
        }
      }
      /**
       * Creates a new anonymous user.
       *
       * @returns A session where the is_anonymous claim in the access token JWT set to true
       */
      async signInAnonymously(credentials) {
        var _a, _b, _c;
        try {
          const res = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/signup`, {
            headers: this.headers,
            body: {
              data: (_b = (_a = credentials === null || credentials === void 0 ? void 0 : credentials.options) === null || _a === void 0 ? void 0 : _a.data) !== null && _b !== void 0 ? _b : {},
              gotrue_meta_security: { captcha_token: (_c = credentials === null || credentials === void 0 ? void 0 : credentials.options) === null || _c === void 0 ? void 0 : _c.captchaToken }
            },
            xform: fetch_1._sessionResponse
          });
          const { data, error } = res;
          if (error || !data) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          const session = data.session;
          const user = data.user;
          if (data.session) {
            await this._saveSession(data.session);
            await this._notifyAllSubscribers("SIGNED_IN", session);
          }
          return this._returnResult({ data: { user, session }, error: null });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      /**
       * Creates a new user.
       *
       * Be aware that if a user account exists in the system you may get back an
       * error message that attempts to hide this information from the user.
       * This method has support for PKCE via email signups. The PKCE flow cannot be used when autoconfirm is enabled.
       *
       * @returns A logged-in session if the server has "autoconfirm" ON
       * @returns A user if the server has "autoconfirm" OFF
       */
      async signUp(credentials) {
        var _a, _b, _c;
        try {
          let res;
          if ("email" in credentials) {
            const { email, password, options } = credentials;
            let codeChallenge = null;
            let codeChallengeMethod = null;
            if (this.flowType === "pkce") {
              ;
              [codeChallenge, codeChallengeMethod] = await (0, helpers_1.getCodeChallengeAndMethod)(this.storage, this.storageKey);
            }
            res = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/signup`, {
              headers: this.headers,
              redirectTo: options === null || options === void 0 ? void 0 : options.emailRedirectTo,
              body: {
                email,
                password,
                data: (_a = options === null || options === void 0 ? void 0 : options.data) !== null && _a !== void 0 ? _a : {},
                gotrue_meta_security: { captcha_token: options === null || options === void 0 ? void 0 : options.captchaToken },
                code_challenge: codeChallenge,
                code_challenge_method: codeChallengeMethod
              },
              xform: fetch_1._sessionResponse
            });
          } else if ("phone" in credentials) {
            const { phone, password, options } = credentials;
            res = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/signup`, {
              headers: this.headers,
              body: {
                phone,
                password,
                data: (_b = options === null || options === void 0 ? void 0 : options.data) !== null && _b !== void 0 ? _b : {},
                channel: (_c = options === null || options === void 0 ? void 0 : options.channel) !== null && _c !== void 0 ? _c : "sms",
                gotrue_meta_security: { captcha_token: options === null || options === void 0 ? void 0 : options.captchaToken }
              },
              xform: fetch_1._sessionResponse
            });
          } else {
            throw new errors_1.AuthInvalidCredentialsError("You must provide either an email or phone number and a password");
          }
          const { data, error } = res;
          if (error || !data) {
            await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          const session = data.session;
          const user = data.user;
          if (data.session) {
            await this._saveSession(data.session);
            await this._notifyAllSubscribers("SIGNED_IN", session);
          }
          return this._returnResult({ data: { user, session }, error: null });
        } catch (error) {
          await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      /**
       * Log in an existing user with an email and password or phone and password.
       *
       * Be aware that you may get back an error message that will not distinguish
       * between the cases where the account does not exist or that the
       * email/phone and password combination is wrong or that the account can only
       * be accessed via social login.
       */
      async signInWithPassword(credentials) {
        try {
          let res;
          if ("email" in credentials) {
            const { email, password, options } = credentials;
            res = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
              headers: this.headers,
              body: {
                email,
                password,
                gotrue_meta_security: { captcha_token: options === null || options === void 0 ? void 0 : options.captchaToken }
              },
              xform: fetch_1._sessionResponsePassword
            });
          } else if ("phone" in credentials) {
            const { phone, password, options } = credentials;
            res = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
              headers: this.headers,
              body: {
                phone,
                password,
                gotrue_meta_security: { captcha_token: options === null || options === void 0 ? void 0 : options.captchaToken }
              },
              xform: fetch_1._sessionResponsePassword
            });
          } else {
            throw new errors_1.AuthInvalidCredentialsError("You must provide either an email or phone number and a password");
          }
          const { data, error } = res;
          if (error) {
            return this._returnResult({ data: { user: null, session: null }, error });
          } else if (!data || !data.session || !data.user) {
            const invalidTokenError = new errors_1.AuthInvalidTokenResponseError();
            return this._returnResult({ data: { user: null, session: null }, error: invalidTokenError });
          }
          if (data.session) {
            await this._saveSession(data.session);
            await this._notifyAllSubscribers("SIGNED_IN", data.session);
          }
          return this._returnResult({
            data: Object.assign({ user: data.user, session: data.session }, data.weak_password ? { weakPassword: data.weak_password } : null),
            error
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      /**
       * Log in an existing user via a third-party provider.
       * This method supports the PKCE flow.
       */
      async signInWithOAuth(credentials) {
        var _a, _b, _c, _d;
        return await this._handleProviderSignIn(credentials.provider, {
          redirectTo: (_a = credentials.options) === null || _a === void 0 ? void 0 : _a.redirectTo,
          scopes: (_b = credentials.options) === null || _b === void 0 ? void 0 : _b.scopes,
          queryParams: (_c = credentials.options) === null || _c === void 0 ? void 0 : _c.queryParams,
          skipBrowserRedirect: (_d = credentials.options) === null || _d === void 0 ? void 0 : _d.skipBrowserRedirect
        });
      }
      /**
       * Log in an existing user by exchanging an Auth Code issued during the PKCE flow.
       */
      async exchangeCodeForSession(authCode) {
        await this.initializePromise;
        return this._acquireLock(-1, async () => {
          return this._exchangeCodeForSession(authCode);
        });
      }
      /**
       * Signs in a user by verifying a message signed by the user's private key.
       * Supports Ethereum (via Sign-In-With-Ethereum) & Solana (Sign-In-With-Solana) standards,
       * both of which derive from the EIP-4361 standard
       * With slight variation on Solana's side.
       * @reference https://eips.ethereum.org/EIPS/eip-4361
       */
      async signInWithWeb3(credentials) {
        const { chain } = credentials;
        switch (chain) {
          case "ethereum":
            return await this.signInWithEthereum(credentials);
          case "solana":
            return await this.signInWithSolana(credentials);
          default:
            throw new Error(`@supabase/auth-js: Unsupported chain "${chain}"`);
        }
      }
      async signInWithEthereum(credentials) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        let message;
        let signature;
        if ("message" in credentials) {
          message = credentials.message;
          signature = credentials.signature;
        } else {
          const { chain, wallet, statement, options } = credentials;
          let resolvedWallet;
          if (!(0, helpers_1.isBrowser)()) {
            if (typeof wallet !== "object" || !(options === null || options === void 0 ? void 0 : options.url)) {
              throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
            }
            resolvedWallet = wallet;
          } else if (typeof wallet === "object") {
            resolvedWallet = wallet;
          } else {
            const windowAny = window;
            if ("ethereum" in windowAny && typeof windowAny.ethereum === "object" && "request" in windowAny.ethereum && typeof windowAny.ethereum.request === "function") {
              resolvedWallet = windowAny.ethereum;
            } else {
              throw new Error(`@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.`);
            }
          }
          const url = new URL((_a = options === null || options === void 0 ? void 0 : options.url) !== null && _a !== void 0 ? _a : window.location.href);
          const accounts = await resolvedWallet.request({
            method: "eth_requestAccounts"
          }).then((accs) => accs).catch(() => {
            throw new Error(`@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid`);
          });
          if (!accounts || accounts.length === 0) {
            throw new Error(`@supabase/auth-js: No accounts available. Please ensure the wallet is connected.`);
          }
          const address = (0, ethereum_1.getAddress)(accounts[0]);
          let chainId = (_b = options === null || options === void 0 ? void 0 : options.signInWithEthereum) === null || _b === void 0 ? void 0 : _b.chainId;
          if (!chainId) {
            const chainIdHex = await resolvedWallet.request({
              method: "eth_chainId"
            });
            chainId = (0, ethereum_1.fromHex)(chainIdHex);
          }
          const siweMessage = {
            domain: url.host,
            address,
            statement,
            uri: url.href,
            version: "1",
            chainId,
            nonce: (_c = options === null || options === void 0 ? void 0 : options.signInWithEthereum) === null || _c === void 0 ? void 0 : _c.nonce,
            issuedAt: (_e = (_d = options === null || options === void 0 ? void 0 : options.signInWithEthereum) === null || _d === void 0 ? void 0 : _d.issuedAt) !== null && _e !== void 0 ? _e : /* @__PURE__ */ new Date(),
            expirationTime: (_f = options === null || options === void 0 ? void 0 : options.signInWithEthereum) === null || _f === void 0 ? void 0 : _f.expirationTime,
            notBefore: (_g = options === null || options === void 0 ? void 0 : options.signInWithEthereum) === null || _g === void 0 ? void 0 : _g.notBefore,
            requestId: (_h = options === null || options === void 0 ? void 0 : options.signInWithEthereum) === null || _h === void 0 ? void 0 : _h.requestId,
            resources: (_j = options === null || options === void 0 ? void 0 : options.signInWithEthereum) === null || _j === void 0 ? void 0 : _j.resources
          };
          message = (0, ethereum_1.createSiweMessage)(siweMessage);
          signature = await resolvedWallet.request({
            method: "personal_sign",
            params: [(0, ethereum_1.toHex)(message), address]
          });
        }
        try {
          const { data, error } = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
            headers: this.headers,
            body: Object.assign({
              chain: "ethereum",
              message,
              signature
            }, ((_k = credentials.options) === null || _k === void 0 ? void 0 : _k.captchaToken) ? { gotrue_meta_security: { captcha_token: (_l = credentials.options) === null || _l === void 0 ? void 0 : _l.captchaToken } } : null),
            xform: fetch_1._sessionResponse
          });
          if (error) {
            throw error;
          }
          if (!data || !data.session || !data.user) {
            const invalidTokenError = new errors_1.AuthInvalidTokenResponseError();
            return this._returnResult({ data: { user: null, session: null }, error: invalidTokenError });
          }
          if (data.session) {
            await this._saveSession(data.session);
            await this._notifyAllSubscribers("SIGNED_IN", data.session);
          }
          return this._returnResult({ data: Object.assign({}, data), error });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      async signInWithSolana(credentials) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        let message;
        let signature;
        if ("message" in credentials) {
          message = credentials.message;
          signature = credentials.signature;
        } else {
          const { chain, wallet, statement, options } = credentials;
          let resolvedWallet;
          if (!(0, helpers_1.isBrowser)()) {
            if (typeof wallet !== "object" || !(options === null || options === void 0 ? void 0 : options.url)) {
              throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
            }
            resolvedWallet = wallet;
          } else if (typeof wallet === "object") {
            resolvedWallet = wallet;
          } else {
            const windowAny = window;
            if ("solana" in windowAny && typeof windowAny.solana === "object" && ("signIn" in windowAny.solana && typeof windowAny.solana.signIn === "function" || "signMessage" in windowAny.solana && typeof windowAny.solana.signMessage === "function")) {
              resolvedWallet = windowAny.solana;
            } else {
              throw new Error(`@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.`);
            }
          }
          const url = new URL((_a = options === null || options === void 0 ? void 0 : options.url) !== null && _a !== void 0 ? _a : window.location.href);
          if ("signIn" in resolvedWallet && resolvedWallet.signIn) {
            const output = await resolvedWallet.signIn(Object.assign(Object.assign(Object.assign({ issuedAt: (/* @__PURE__ */ new Date()).toISOString() }, options === null || options === void 0 ? void 0 : options.signInWithSolana), {
              // non-overridable properties
              version: "1",
              domain: url.host,
              uri: url.href
            }), statement ? { statement } : null));
            let outputToProcess;
            if (Array.isArray(output) && output[0] && typeof output[0] === "object") {
              outputToProcess = output[0];
            } else if (output && typeof output === "object" && "signedMessage" in output && "signature" in output) {
              outputToProcess = output;
            } else {
              throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");
            }
            if ("signedMessage" in outputToProcess && "signature" in outputToProcess && (typeof outputToProcess.signedMessage === "string" || outputToProcess.signedMessage instanceof Uint8Array) && outputToProcess.signature instanceof Uint8Array) {
              message = typeof outputToProcess.signedMessage === "string" ? outputToProcess.signedMessage : new TextDecoder().decode(outputToProcess.signedMessage);
              signature = outputToProcess.signature;
            } else {
              throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields");
            }
          } else {
            if (!("signMessage" in resolvedWallet) || typeof resolvedWallet.signMessage !== "function" || !("publicKey" in resolvedWallet) || typeof resolvedWallet !== "object" || !resolvedWallet.publicKey || !("toBase58" in resolvedWallet.publicKey) || typeof resolvedWallet.publicKey.toBase58 !== "function") {
              throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");
            }
            message = [
              `${url.host} wants you to sign in with your Solana account:`,
              resolvedWallet.publicKey.toBase58(),
              ...statement ? ["", statement, ""] : [""],
              "Version: 1",
              `URI: ${url.href}`,
              `Issued At: ${(_c = (_b = options === null || options === void 0 ? void 0 : options.signInWithSolana) === null || _b === void 0 ? void 0 : _b.issuedAt) !== null && _c !== void 0 ? _c : (/* @__PURE__ */ new Date()).toISOString()}`,
              ...((_d = options === null || options === void 0 ? void 0 : options.signInWithSolana) === null || _d === void 0 ? void 0 : _d.notBefore) ? [`Not Before: ${options.signInWithSolana.notBefore}`] : [],
              ...((_e = options === null || options === void 0 ? void 0 : options.signInWithSolana) === null || _e === void 0 ? void 0 : _e.expirationTime) ? [`Expiration Time: ${options.signInWithSolana.expirationTime}`] : [],
              ...((_f = options === null || options === void 0 ? void 0 : options.signInWithSolana) === null || _f === void 0 ? void 0 : _f.chainId) ? [`Chain ID: ${options.signInWithSolana.chainId}`] : [],
              ...((_g = options === null || options === void 0 ? void 0 : options.signInWithSolana) === null || _g === void 0 ? void 0 : _g.nonce) ? [`Nonce: ${options.signInWithSolana.nonce}`] : [],
              ...((_h = options === null || options === void 0 ? void 0 : options.signInWithSolana) === null || _h === void 0 ? void 0 : _h.requestId) ? [`Request ID: ${options.signInWithSolana.requestId}`] : [],
              ...((_k = (_j = options === null || options === void 0 ? void 0 : options.signInWithSolana) === null || _j === void 0 ? void 0 : _j.resources) === null || _k === void 0 ? void 0 : _k.length) ? [
                "Resources",
                ...options.signInWithSolana.resources.map((resource) => `- ${resource}`)
              ] : []
            ].join("\n");
            const maybeSignature = await resolvedWallet.signMessage(new TextEncoder().encode(message), "utf8");
            if (!maybeSignature || !(maybeSignature instanceof Uint8Array)) {
              throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");
            }
            signature = maybeSignature;
          }
        }
        try {
          const { data, error } = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
            headers: this.headers,
            body: Object.assign({ chain: "solana", message, signature: (0, base64url_1.bytesToBase64URL)(signature) }, ((_l = credentials.options) === null || _l === void 0 ? void 0 : _l.captchaToken) ? { gotrue_meta_security: { captcha_token: (_m = credentials.options) === null || _m === void 0 ? void 0 : _m.captchaToken } } : null),
            xform: fetch_1._sessionResponse
          });
          if (error) {
            throw error;
          }
          if (!data || !data.session || !data.user) {
            const invalidTokenError = new errors_1.AuthInvalidTokenResponseError();
            return this._returnResult({ data: { user: null, session: null }, error: invalidTokenError });
          }
          if (data.session) {
            await this._saveSession(data.session);
            await this._notifyAllSubscribers("SIGNED_IN", data.session);
          }
          return this._returnResult({ data: Object.assign({}, data), error });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      async _exchangeCodeForSession(authCode) {
        const storageItem = await (0, helpers_1.getItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
        const [codeVerifier, redirectType] = (storageItem !== null && storageItem !== void 0 ? storageItem : "").split("/");
        try {
          const { data, error } = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/token?grant_type=pkce`, {
            headers: this.headers,
            body: {
              auth_code: authCode,
              code_verifier: codeVerifier
            },
            xform: fetch_1._sessionResponse
          });
          await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
          if (error) {
            throw error;
          }
          if (!data || !data.session || !data.user) {
            const invalidTokenError = new errors_1.AuthInvalidTokenResponseError();
            return this._returnResult({
              data: { user: null, session: null, redirectType: null },
              error: invalidTokenError
            });
          }
          if (data.session) {
            await this._saveSession(data.session);
            await this._notifyAllSubscribers("SIGNED_IN", data.session);
          }
          return this._returnResult({ data: Object.assign(Object.assign({}, data), { redirectType: redirectType !== null && redirectType !== void 0 ? redirectType : null }), error });
        } catch (error) {
          await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({
              data: { user: null, session: null, redirectType: null },
              error
            });
          }
          throw error;
        }
      }
      /**
       * Allows signing in with an OIDC ID token. The authentication provider used
       * should be enabled and configured.
       */
      async signInWithIdToken(credentials) {
        try {
          const { options, provider, token, access_token, nonce } = credentials;
          const res = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
            headers: this.headers,
            body: {
              provider,
              id_token: token,
              access_token,
              nonce,
              gotrue_meta_security: { captcha_token: options === null || options === void 0 ? void 0 : options.captchaToken }
            },
            xform: fetch_1._sessionResponse
          });
          const { data, error } = res;
          if (error) {
            return this._returnResult({ data: { user: null, session: null }, error });
          } else if (!data || !data.session || !data.user) {
            const invalidTokenError = new errors_1.AuthInvalidTokenResponseError();
            return this._returnResult({ data: { user: null, session: null }, error: invalidTokenError });
          }
          if (data.session) {
            await this._saveSession(data.session);
            await this._notifyAllSubscribers("SIGNED_IN", data.session);
          }
          return this._returnResult({ data, error });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      /**
       * Log in a user using magiclink or a one-time password (OTP).
       *
       * If the `{{ .ConfirmationURL }}` variable is specified in the email template, a magiclink will be sent.
       * If the `{{ .Token }}` variable is specified in the email template, an OTP will be sent.
       * If you're using phone sign-ins, only an OTP will be sent. You won't be able to send a magiclink for phone sign-ins.
       *
       * Be aware that you may get back an error message that will not distinguish
       * between the cases where the account does not exist or, that the account
       * can only be accessed via social login.
       *
       * Do note that you will need to configure a Whatsapp sender on Twilio
       * if you are using phone sign in with the 'whatsapp' channel. The whatsapp
       * channel is not supported on other providers
       * at this time.
       * This method supports PKCE when an email is passed.
       */
      async signInWithOtp(credentials) {
        var _a, _b, _c, _d, _e;
        try {
          if ("email" in credentials) {
            const { email, options } = credentials;
            let codeChallenge = null;
            let codeChallengeMethod = null;
            if (this.flowType === "pkce") {
              ;
              [codeChallenge, codeChallengeMethod] = await (0, helpers_1.getCodeChallengeAndMethod)(this.storage, this.storageKey);
            }
            const { error } = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/otp`, {
              headers: this.headers,
              body: {
                email,
                data: (_a = options === null || options === void 0 ? void 0 : options.data) !== null && _a !== void 0 ? _a : {},
                create_user: (_b = options === null || options === void 0 ? void 0 : options.shouldCreateUser) !== null && _b !== void 0 ? _b : true,
                gotrue_meta_security: { captcha_token: options === null || options === void 0 ? void 0 : options.captchaToken },
                code_challenge: codeChallenge,
                code_challenge_method: codeChallengeMethod
              },
              redirectTo: options === null || options === void 0 ? void 0 : options.emailRedirectTo
            });
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          if ("phone" in credentials) {
            const { phone, options } = credentials;
            const { data, error } = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/otp`, {
              headers: this.headers,
              body: {
                phone,
                data: (_c = options === null || options === void 0 ? void 0 : options.data) !== null && _c !== void 0 ? _c : {},
                create_user: (_d = options === null || options === void 0 ? void 0 : options.shouldCreateUser) !== null && _d !== void 0 ? _d : true,
                gotrue_meta_security: { captcha_token: options === null || options === void 0 ? void 0 : options.captchaToken },
                channel: (_e = options === null || options === void 0 ? void 0 : options.channel) !== null && _e !== void 0 ? _e : "sms"
              }
            });
            return this._returnResult({
              data: { user: null, session: null, messageId: data === null || data === void 0 ? void 0 : data.message_id },
              error
            });
          }
          throw new errors_1.AuthInvalidCredentialsError("You must provide either an email or phone number.");
        } catch (error) {
          await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      /**
       * Log in a user given a User supplied OTP or TokenHash received through mobile or email.
       */
      async verifyOtp(params) {
        var _a, _b;
        try {
          let redirectTo = void 0;
          let captchaToken = void 0;
          if ("options" in params) {
            redirectTo = (_a = params.options) === null || _a === void 0 ? void 0 : _a.redirectTo;
            captchaToken = (_b = params.options) === null || _b === void 0 ? void 0 : _b.captchaToken;
          }
          const { data, error } = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/verify`, {
            headers: this.headers,
            body: Object.assign(Object.assign({}, params), { gotrue_meta_security: { captcha_token: captchaToken } }),
            redirectTo,
            xform: fetch_1._sessionResponse
          });
          if (error) {
            throw error;
          }
          if (!data) {
            const tokenVerificationError = new Error("An error occurred on token verification.");
            throw tokenVerificationError;
          }
          const session = data.session;
          const user = data.user;
          if (session === null || session === void 0 ? void 0 : session.access_token) {
            await this._saveSession(session);
            await this._notifyAllSubscribers(params.type == "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN", session);
          }
          return this._returnResult({ data: { user, session }, error: null });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      /**
       * Attempts a single-sign on using an enterprise Identity Provider. A
       * successful SSO attempt will redirect the current page to the identity
       * provider authorization page. The redirect URL is implementation and SSO
       * protocol specific.
       *
       * You can use it by providing a SSO domain. Typically you can extract this
       * domain by asking users for their email address. If this domain is
       * registered on the Auth instance the redirect will use that organization's
       * currently active SSO Identity Provider for the login.
       *
       * If you have built an organization-specific login page, you can use the
       * organization's SSO Identity Provider UUID directly instead.
       */
      async signInWithSSO(params) {
        var _a, _b, _c, _d, _e;
        try {
          let codeChallenge = null;
          let codeChallengeMethod = null;
          if (this.flowType === "pkce") {
            ;
            [codeChallenge, codeChallengeMethod] = await (0, helpers_1.getCodeChallengeAndMethod)(this.storage, this.storageKey);
          }
          const result = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/sso`, {
            body: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, "providerId" in params ? { provider_id: params.providerId } : null), "domain" in params ? { domain: params.domain } : null), { redirect_to: (_b = (_a = params.options) === null || _a === void 0 ? void 0 : _a.redirectTo) !== null && _b !== void 0 ? _b : void 0 }), ((_c = params === null || params === void 0 ? void 0 : params.options) === null || _c === void 0 ? void 0 : _c.captchaToken) ? { gotrue_meta_security: { captcha_token: params.options.captchaToken } } : null), { skip_http_redirect: true, code_challenge: codeChallenge, code_challenge_method: codeChallengeMethod }),
            headers: this.headers,
            xform: fetch_1._ssoResponse
          });
          if (((_d = result.data) === null || _d === void 0 ? void 0 : _d.url) && (0, helpers_1.isBrowser)() && !((_e = params.options) === null || _e === void 0 ? void 0 : _e.skipBrowserRedirect)) {
            window.location.assign(result.data.url);
          }
          return this._returnResult(result);
        } catch (error) {
          await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      /**
       * Sends a reauthentication OTP to the user's email or phone number.
       * Requires the user to be signed-in.
       */
      async reauthenticate() {
        await this.initializePromise;
        return await this._acquireLock(-1, async () => {
          return await this._reauthenticate();
        });
      }
      async _reauthenticate() {
        try {
          return await this._useSession(async (result) => {
            const { data: { session }, error: sessionError } = result;
            if (sessionError)
              throw sessionError;
            if (!session)
              throw new errors_1.AuthSessionMissingError();
            const { error } = await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/reauthenticate`, {
              headers: this.headers,
              jwt: session.access_token
            });
            return this._returnResult({ data: { user: null, session: null }, error });
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      /**
       * Resends an existing signup confirmation email, email change email, SMS OTP or phone change OTP.
       */
      async resend(credentials) {
        try {
          const endpoint = `${this.url}/resend`;
          if ("email" in credentials) {
            const { email, type, options } = credentials;
            const { error } = await (0, fetch_1._request)(this.fetch, "POST", endpoint, {
              headers: this.headers,
              body: {
                email,
                type,
                gotrue_meta_security: { captcha_token: options === null || options === void 0 ? void 0 : options.captchaToken }
              },
              redirectTo: options === null || options === void 0 ? void 0 : options.emailRedirectTo
            });
            return this._returnResult({ data: { user: null, session: null }, error });
          } else if ("phone" in credentials) {
            const { phone, type, options } = credentials;
            const { data, error } = await (0, fetch_1._request)(this.fetch, "POST", endpoint, {
              headers: this.headers,
              body: {
                phone,
                type,
                gotrue_meta_security: { captcha_token: options === null || options === void 0 ? void 0 : options.captchaToken }
              }
            });
            return this._returnResult({
              data: { user: null, session: null, messageId: data === null || data === void 0 ? void 0 : data.message_id },
              error
            });
          }
          throw new errors_1.AuthInvalidCredentialsError("You must provide either an email or phone number and a type");
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      /**
       * Returns the session, refreshing it if necessary.
       *
       * The session returned can be null if the session is not detected which can happen in the event a user is not signed-in or has logged out.
       *
       * **IMPORTANT:** This method loads values directly from the storage attached
       * to the client. If that storage is based on request cookies for example,
       * the values in it may not be authentic and therefore it's strongly advised
       * against using this method and its results in such circumstances. A warning
       * will be emitted if this is detected. Use {@link #getUser()} instead.
       */
      async getSession() {
        await this.initializePromise;
        const result = await this._acquireLock(-1, async () => {
          return this._useSession(async (result2) => {
            return result2;
          });
        });
        return result;
      }
      /**
       * Acquires a global lock based on the storage key.
       */
      async _acquireLock(acquireTimeout, fn) {
        this._debug("#_acquireLock", "begin", acquireTimeout);
        try {
          if (this.lockAcquired) {
            const last = this.pendingInLock.length ? this.pendingInLock[this.pendingInLock.length - 1] : Promise.resolve();
            const result = (async () => {
              await last;
              return await fn();
            })();
            this.pendingInLock.push((async () => {
              try {
                await result;
              } catch (e2) {
              }
            })());
            return result;
          }
          return await this.lock(`lock:${this.storageKey}`, acquireTimeout, async () => {
            this._debug("#_acquireLock", "lock acquired for storage key", this.storageKey);
            try {
              this.lockAcquired = true;
              const result = fn();
              this.pendingInLock.push((async () => {
                try {
                  await result;
                } catch (e2) {
                }
              })());
              await result;
              while (this.pendingInLock.length) {
                const waitOn = [...this.pendingInLock];
                await Promise.all(waitOn);
                this.pendingInLock.splice(0, waitOn.length);
              }
              return await result;
            } finally {
              this._debug("#_acquireLock", "lock released for storage key", this.storageKey);
              this.lockAcquired = false;
            }
          });
        } finally {
          this._debug("#_acquireLock", "end");
        }
      }
      /**
       * Use instead of {@link #getSession} inside the library. It is
       * semantically usually what you want, as getting a session involves some
       * processing afterwards that requires only one client operating on the
       * session at once across multiple tabs or processes.
       */
      async _useSession(fn) {
        this._debug("#_useSession", "begin");
        try {
          const result = await this.__loadSession();
          return await fn(result);
        } finally {
          this._debug("#_useSession", "end");
        }
      }
      /**
       * NEVER USE DIRECTLY!
       *
       * Always use {@link #_useSession}.
       */
      async __loadSession() {
        this._debug("#__loadSession()", "begin");
        if (!this.lockAcquired) {
          this._debug("#__loadSession()", "used outside of an acquired lock!", new Error().stack);
        }
        try {
          let currentSession = null;
          const maybeSession = await (0, helpers_1.getItemAsync)(this.storage, this.storageKey);
          this._debug("#getSession()", "session from storage", maybeSession);
          if (maybeSession !== null) {
            if (this._isValidSession(maybeSession)) {
              currentSession = maybeSession;
            } else {
              this._debug("#getSession()", "session from storage is not valid");
              await this._removeSession();
            }
          }
          if (!currentSession) {
            return { data: { session: null }, error: null };
          }
          const hasExpired = currentSession.expires_at ? currentSession.expires_at * 1e3 - Date.now() < constants_1.EXPIRY_MARGIN_MS : false;
          this._debug("#__loadSession()", `session has${hasExpired ? "" : " not"} expired`, "expires_at", currentSession.expires_at);
          if (!hasExpired) {
            if (this.userStorage) {
              const maybeUser = await (0, helpers_1.getItemAsync)(this.userStorage, this.storageKey + "-user");
              if (maybeUser === null || maybeUser === void 0 ? void 0 : maybeUser.user) {
                currentSession.user = maybeUser.user;
              } else {
                currentSession.user = (0, helpers_1.userNotAvailableProxy)();
              }
            }
            if (this.storage.isServer && currentSession.user && !currentSession.user.__isUserNotAvailableProxy) {
              const suppressWarningRef = { value: this.suppressGetSessionWarning };
              currentSession.user = (0, helpers_1.insecureUserWarningProxy)(currentSession.user, suppressWarningRef);
              if (suppressWarningRef.value) {
                this.suppressGetSessionWarning = true;
              }
            }
            return { data: { session: currentSession }, error: null };
          }
          const { data: session, error } = await this._callRefreshToken(currentSession.refresh_token);
          if (error) {
            return this._returnResult({ data: { session: null }, error });
          }
          return this._returnResult({ data: { session }, error: null });
        } finally {
          this._debug("#__loadSession()", "end");
        }
      }
      /**
       * Gets the current user details if there is an existing session. This method
       * performs a network request to the Supabase Auth server, so the returned
       * value is authentic and can be used to base authorization rules on.
       *
       * @param jwt Takes in an optional access token JWT. If no JWT is provided, the JWT from the current session is used.
       */
      async getUser(jwt) {
        if (jwt) {
          return await this._getUser(jwt);
        }
        await this.initializePromise;
        const result = await this._acquireLock(-1, async () => {
          return await this._getUser();
        });
        if (result.data.user) {
          this.suppressGetSessionWarning = true;
        }
        return result;
      }
      async _getUser(jwt) {
        try {
          if (jwt) {
            return await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/user`, {
              headers: this.headers,
              jwt,
              xform: fetch_1._userResponse
            });
          }
          return await this._useSession(async (result) => {
            var _a, _b, _c;
            const { data, error } = result;
            if (error) {
              throw error;
            }
            if (!((_a = data.session) === null || _a === void 0 ? void 0 : _a.access_token) && !this.hasCustomAuthorizationHeader) {
              return { data: { user: null }, error: new errors_1.AuthSessionMissingError() };
            }
            return await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/user`, {
              headers: this.headers,
              jwt: (_c = (_b = data.session) === null || _b === void 0 ? void 0 : _b.access_token) !== null && _c !== void 0 ? _c : void 0,
              xform: fetch_1._userResponse
            });
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            if ((0, errors_1.isAuthSessionMissingError)(error)) {
              await this._removeSession();
              await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
            }
            return this._returnResult({ data: { user: null }, error });
          }
          throw error;
        }
      }
      /**
       * Updates user data for a logged in user.
       */
      async updateUser(attributes, options = {}) {
        await this.initializePromise;
        return await this._acquireLock(-1, async () => {
          return await this._updateUser(attributes, options);
        });
      }
      async _updateUser(attributes, options = {}) {
        try {
          return await this._useSession(async (result) => {
            const { data: sessionData, error: sessionError } = result;
            if (sessionError) {
              throw sessionError;
            }
            if (!sessionData.session) {
              throw new errors_1.AuthSessionMissingError();
            }
            const session = sessionData.session;
            let codeChallenge = null;
            let codeChallengeMethod = null;
            if (this.flowType === "pkce" && attributes.email != null) {
              ;
              [codeChallenge, codeChallengeMethod] = await (0, helpers_1.getCodeChallengeAndMethod)(this.storage, this.storageKey);
            }
            const { data, error: userError } = await (0, fetch_1._request)(this.fetch, "PUT", `${this.url}/user`, {
              headers: this.headers,
              redirectTo: options === null || options === void 0 ? void 0 : options.emailRedirectTo,
              body: Object.assign(Object.assign({}, attributes), { code_challenge: codeChallenge, code_challenge_method: codeChallengeMethod }),
              jwt: session.access_token,
              xform: fetch_1._userResponse
            });
            if (userError) {
              throw userError;
            }
            session.user = data.user;
            await this._saveSession(session);
            await this._notifyAllSubscribers("USER_UPDATED", session);
            return this._returnResult({ data: { user: session.user }, error: null });
          });
        } catch (error) {
          await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null }, error });
          }
          throw error;
        }
      }
      /**
       * Sets the session data from the current session. If the current session is expired, setSession will take care of refreshing it to obtain a new session.
       * If the refresh token or access token in the current session is invalid, an error will be thrown.
       * @param currentSession The current session that minimally contains an access token and refresh token.
       */
      async setSession(currentSession) {
        await this.initializePromise;
        return await this._acquireLock(-1, async () => {
          return await this._setSession(currentSession);
        });
      }
      async _setSession(currentSession) {
        try {
          if (!currentSession.access_token || !currentSession.refresh_token) {
            throw new errors_1.AuthSessionMissingError();
          }
          const timeNow = Date.now() / 1e3;
          let expiresAt = timeNow;
          let hasExpired = true;
          let session = null;
          const { payload } = (0, helpers_1.decodeJWT)(currentSession.access_token);
          if (payload.exp) {
            expiresAt = payload.exp;
            hasExpired = expiresAt <= timeNow;
          }
          if (hasExpired) {
            const { data: refreshedSession, error } = await this._callRefreshToken(currentSession.refresh_token);
            if (error) {
              return this._returnResult({ data: { user: null, session: null }, error });
            }
            if (!refreshedSession) {
              return { data: { user: null, session: null }, error: null };
            }
            session = refreshedSession;
          } else {
            const { data, error } = await this._getUser(currentSession.access_token);
            if (error) {
              throw error;
            }
            session = {
              access_token: currentSession.access_token,
              refresh_token: currentSession.refresh_token,
              user: data.user,
              token_type: "bearer",
              expires_in: expiresAt - timeNow,
              expires_at: expiresAt
            };
            await this._saveSession(session);
            await this._notifyAllSubscribers("SIGNED_IN", session);
          }
          return this._returnResult({ data: { user: session.user, session }, error: null });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { session: null, user: null }, error });
          }
          throw error;
        }
      }
      /**
       * Returns a new session, regardless of expiry status.
       * Takes in an optional current session. If not passed in, then refreshSession() will attempt to retrieve it from getSession().
       * If the current session's refresh token is invalid, an error will be thrown.
       * @param currentSession The current session. If passed in, it must contain a refresh token.
       */
      async refreshSession(currentSession) {
        await this.initializePromise;
        return await this._acquireLock(-1, async () => {
          return await this._refreshSession(currentSession);
        });
      }
      async _refreshSession(currentSession) {
        try {
          return await this._useSession(async (result) => {
            var _a;
            if (!currentSession) {
              const { data, error: error2 } = result;
              if (error2) {
                throw error2;
              }
              currentSession = (_a = data.session) !== null && _a !== void 0 ? _a : void 0;
            }
            if (!(currentSession === null || currentSession === void 0 ? void 0 : currentSession.refresh_token)) {
              throw new errors_1.AuthSessionMissingError();
            }
            const { data: session, error } = await this._callRefreshToken(currentSession.refresh_token);
            if (error) {
              return this._returnResult({ data: { user: null, session: null }, error });
            }
            if (!session) {
              return this._returnResult({ data: { user: null, session: null }, error: null });
            }
            return this._returnResult({ data: { user: session.user, session }, error: null });
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { user: null, session: null }, error });
          }
          throw error;
        }
      }
      /**
       * Gets the session data from a URL string
       */
      async _getSessionFromURL(params, callbackUrlType) {
        try {
          if (!(0, helpers_1.isBrowser)())
            throw new errors_1.AuthImplicitGrantRedirectError("No browser detected.");
          if (params.error || params.error_description || params.error_code) {
            throw new errors_1.AuthImplicitGrantRedirectError(params.error_description || "Error in URL with unspecified error_description", {
              error: params.error || "unspecified_error",
              code: params.error_code || "unspecified_code"
            });
          }
          switch (callbackUrlType) {
            case "implicit":
              if (this.flowType === "pkce") {
                throw new errors_1.AuthPKCEGrantCodeExchangeError("Not a valid PKCE flow url.");
              }
              break;
            case "pkce":
              if (this.flowType === "implicit") {
                throw new errors_1.AuthImplicitGrantRedirectError("Not a valid implicit grant flow url.");
              }
              break;
            default:
          }
          if (callbackUrlType === "pkce") {
            this._debug("#_initialize()", "begin", "is PKCE flow", true);
            if (!params.code)
              throw new errors_1.AuthPKCEGrantCodeExchangeError("No code detected.");
            const { data: data2, error: error2 } = await this._exchangeCodeForSession(params.code);
            if (error2)
              throw error2;
            const url = new URL(window.location.href);
            url.searchParams.delete("code");
            window.history.replaceState(window.history.state, "", url.toString());
            return { data: { session: data2.session, redirectType: null }, error: null };
          }
          const { provider_token, provider_refresh_token, access_token, refresh_token, expires_in, expires_at, token_type } = params;
          if (!access_token || !expires_in || !refresh_token || !token_type) {
            throw new errors_1.AuthImplicitGrantRedirectError("No session defined in URL");
          }
          const timeNow = Math.round(Date.now() / 1e3);
          const expiresIn = parseInt(expires_in);
          let expiresAt = timeNow + expiresIn;
          if (expires_at) {
            expiresAt = parseInt(expires_at);
          }
          const actuallyExpiresIn = expiresAt - timeNow;
          if (actuallyExpiresIn * 1e3 <= constants_1.AUTO_REFRESH_TICK_DURATION_MS) {
            console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${actuallyExpiresIn}s, should have been closer to ${expiresIn}s`);
          }
          const issuedAt = expiresAt - expiresIn;
          if (timeNow - issuedAt >= 120) {
            console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale", issuedAt, expiresAt, timeNow);
          } else if (timeNow - issuedAt < 0) {
            console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew", issuedAt, expiresAt, timeNow);
          }
          const { data, error } = await this._getUser(access_token);
          if (error)
            throw error;
          const session = {
            provider_token,
            provider_refresh_token,
            access_token,
            expires_in: expiresIn,
            expires_at: expiresAt,
            refresh_token,
            token_type,
            user: data.user
          };
          window.location.hash = "";
          this._debug("#_getSessionFromURL()", "clearing window.location.hash");
          return this._returnResult({ data: { session, redirectType: params.type }, error: null });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { session: null, redirectType: null }, error });
          }
          throw error;
        }
      }
      /**
       * Checks if the current URL contains parameters given by an implicit oauth grant flow (https://www.rfc-editor.org/rfc/rfc6749.html#section-4.2)
       */
      _isImplicitGrantCallback(params) {
        return Boolean(params.access_token || params.error_description);
      }
      /**
       * Checks if the current URL and backing storage contain parameters given by a PKCE flow
       */
      async _isPKCECallback(params) {
        const currentStorageContent = await (0, helpers_1.getItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
        return !!(params.code && currentStorageContent);
      }
      /**
       * Inside a browser context, `signOut()` will remove the logged in user from the browser session and log them out - removing all items from localstorage and then trigger a `"SIGNED_OUT"` event.
       *
       * For server-side management, you can revoke all refresh tokens for a user by passing a user's JWT through to `auth.api.signOut(JWT: string)`.
       * There is no way to revoke a user's access token jwt until it expires. It is recommended to set a shorter expiry on the jwt for this reason.
       *
       * If using `others` scope, no `SIGNED_OUT` event is fired!
       */
      async signOut(options = { scope: "global" }) {
        await this.initializePromise;
        return await this._acquireLock(-1, async () => {
          return await this._signOut(options);
        });
      }
      async _signOut({ scope } = { scope: "global" }) {
        return await this._useSession(async (result) => {
          var _a;
          const { data, error: sessionError } = result;
          if (sessionError) {
            return this._returnResult({ error: sessionError });
          }
          const accessToken = (_a = data.session) === null || _a === void 0 ? void 0 : _a.access_token;
          if (accessToken) {
            const { error } = await this.admin.signOut(accessToken, scope);
            if (error) {
              if (!((0, errors_1.isAuthApiError)(error) && (error.status === 404 || error.status === 401 || error.status === 403))) {
                return this._returnResult({ error });
              }
            }
          }
          if (scope !== "others") {
            await this._removeSession();
            await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
          }
          return this._returnResult({ error: null });
        });
      }
      onAuthStateChange(callback) {
        const id = (0, helpers_1.generateCallbackId)();
        const subscription = {
          id,
          callback,
          unsubscribe: () => {
            this._debug("#unsubscribe()", "state change callback with id removed", id);
            this.stateChangeEmitters.delete(id);
          }
        };
        this._debug("#onAuthStateChange()", "registered callback with id", id);
        this.stateChangeEmitters.set(id, subscription);
        (async () => {
          await this.initializePromise;
          await this._acquireLock(-1, async () => {
            this._emitInitialSession(id);
          });
        })();
        return { data: { subscription } };
      }
      async _emitInitialSession(id) {
        return await this._useSession(async (result) => {
          var _a, _b;
          try {
            const { data: { session }, error } = result;
            if (error)
              throw error;
            await ((_a = this.stateChangeEmitters.get(id)) === null || _a === void 0 ? void 0 : _a.callback("INITIAL_SESSION", session));
            this._debug("INITIAL_SESSION", "callback id", id, "session", session);
          } catch (err) {
            await ((_b = this.stateChangeEmitters.get(id)) === null || _b === void 0 ? void 0 : _b.callback("INITIAL_SESSION", null));
            this._debug("INITIAL_SESSION", "callback id", id, "error", err);
            console.error(err);
          }
        });
      }
      /**
       * Sends a password reset request to an email address. This method supports the PKCE flow.
       *
       * @param email The email address of the user.
       * @param options.redirectTo The URL to send the user to after they click the password reset link.
       * @param options.captchaToken Verification token received when the user completes the captcha on the site.
       */
      async resetPasswordForEmail(email, options = {}) {
        let codeChallenge = null;
        let codeChallengeMethod = null;
        if (this.flowType === "pkce") {
          ;
          [codeChallenge, codeChallengeMethod] = await (0, helpers_1.getCodeChallengeAndMethod)(
            this.storage,
            this.storageKey,
            true
            // isPasswordRecovery
          );
        }
        try {
          return await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/recover`, {
            body: {
              email,
              code_challenge: codeChallenge,
              code_challenge_method: codeChallengeMethod,
              gotrue_meta_security: { captcha_token: options.captchaToken }
            },
            headers: this.headers,
            redirectTo: options.redirectTo
          });
        } catch (error) {
          await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      /**
       * Gets all the identities linked to a user.
       */
      async getUserIdentities() {
        var _a;
        try {
          const { data, error } = await this.getUser();
          if (error)
            throw error;
          return this._returnResult({ data: { identities: (_a = data.user.identities) !== null && _a !== void 0 ? _a : [] }, error: null });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      async linkIdentity(credentials) {
        if ("token" in credentials) {
          return this.linkIdentityIdToken(credentials);
        }
        return this.linkIdentityOAuth(credentials);
      }
      async linkIdentityOAuth(credentials) {
        var _a;
        try {
          const { data, error } = await this._useSession(async (result) => {
            var _a2, _b, _c, _d, _e;
            const { data: data2, error: error2 } = result;
            if (error2)
              throw error2;
            const url = await this._getUrlForProvider(`${this.url}/user/identities/authorize`, credentials.provider, {
              redirectTo: (_a2 = credentials.options) === null || _a2 === void 0 ? void 0 : _a2.redirectTo,
              scopes: (_b = credentials.options) === null || _b === void 0 ? void 0 : _b.scopes,
              queryParams: (_c = credentials.options) === null || _c === void 0 ? void 0 : _c.queryParams,
              skipBrowserRedirect: true
            });
            return await (0, fetch_1._request)(this.fetch, "GET", url, {
              headers: this.headers,
              jwt: (_e = (_d = data2.session) === null || _d === void 0 ? void 0 : _d.access_token) !== null && _e !== void 0 ? _e : void 0
            });
          });
          if (error)
            throw error;
          if ((0, helpers_1.isBrowser)() && !((_a = credentials.options) === null || _a === void 0 ? void 0 : _a.skipBrowserRedirect)) {
            window.location.assign(data === null || data === void 0 ? void 0 : data.url);
          }
          return this._returnResult({
            data: { provider: credentials.provider, url: data === null || data === void 0 ? void 0 : data.url },
            error: null
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { provider: credentials.provider, url: null }, error });
          }
          throw error;
        }
      }
      async linkIdentityIdToken(credentials) {
        return await this._useSession(async (result) => {
          var _a;
          try {
            const { error: sessionError, data: { session } } = result;
            if (sessionError)
              throw sessionError;
            const { options, provider, token, access_token, nonce } = credentials;
            const res = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
              headers: this.headers,
              jwt: (_a = session === null || session === void 0 ? void 0 : session.access_token) !== null && _a !== void 0 ? _a : void 0,
              body: {
                provider,
                id_token: token,
                access_token,
                nonce,
                link_identity: true,
                gotrue_meta_security: { captcha_token: options === null || options === void 0 ? void 0 : options.captchaToken }
              },
              xform: fetch_1._sessionResponse
            });
            const { data, error } = res;
            if (error) {
              return this._returnResult({ data: { user: null, session: null }, error });
            } else if (!data || !data.session || !data.user) {
              return this._returnResult({
                data: { user: null, session: null },
                error: new errors_1.AuthInvalidTokenResponseError()
              });
            }
            if (data.session) {
              await this._saveSession(data.session);
              await this._notifyAllSubscribers("USER_UPDATED", data.session);
            }
            return this._returnResult({ data, error });
          } catch (error) {
            await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
            if ((0, errors_1.isAuthError)(error)) {
              return this._returnResult({ data: { user: null, session: null }, error });
            }
            throw error;
          }
        });
      }
      /**
       * Unlinks an identity from a user by deleting it. The user will no longer be able to sign in with that identity once it's unlinked.
       */
      async unlinkIdentity(identity) {
        try {
          return await this._useSession(async (result) => {
            var _a, _b;
            const { data, error } = result;
            if (error) {
              throw error;
            }
            return await (0, fetch_1._request)(this.fetch, "DELETE", `${this.url}/user/identities/${identity.identity_id}`, {
              headers: this.headers,
              jwt: (_b = (_a = data.session) === null || _a === void 0 ? void 0 : _a.access_token) !== null && _b !== void 0 ? _b : void 0
            });
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      /**
       * Generates a new JWT.
       * @param refreshToken A valid refresh token that was returned on login.
       */
      async _refreshAccessToken(refreshToken) {
        const debugName = `#_refreshAccessToken(${refreshToken.substring(0, 5)}...)`;
        this._debug(debugName, "begin");
        try {
          const startedAt = Date.now();
          return await (0, helpers_1.retryable)(async (attempt) => {
            if (attempt > 0) {
              await (0, helpers_1.sleep)(200 * Math.pow(2, attempt - 1));
            }
            this._debug(debugName, "refreshing attempt", attempt);
            return await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/token?grant_type=refresh_token`, {
              body: { refresh_token: refreshToken },
              headers: this.headers,
              xform: fetch_1._sessionResponse
            });
          }, (attempt, error) => {
            const nextBackOffInterval = 200 * Math.pow(2, attempt);
            return error && (0, errors_1.isAuthRetryableFetchError)(error) && // retryable only if the request can be sent before the backoff overflows the tick duration
            Date.now() + nextBackOffInterval - startedAt < constants_1.AUTO_REFRESH_TICK_DURATION_MS;
          });
        } catch (error) {
          this._debug(debugName, "error", error);
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: { session: null, user: null }, error });
          }
          throw error;
        } finally {
          this._debug(debugName, "end");
        }
      }
      _isValidSession(maybeSession) {
        const isValidSession = typeof maybeSession === "object" && maybeSession !== null && "access_token" in maybeSession && "refresh_token" in maybeSession && "expires_at" in maybeSession;
        return isValidSession;
      }
      async _handleProviderSignIn(provider, options) {
        const url = await this._getUrlForProvider(`${this.url}/authorize`, provider, {
          redirectTo: options.redirectTo,
          scopes: options.scopes,
          queryParams: options.queryParams
        });
        this._debug("#_handleProviderSignIn()", "provider", provider, "options", options, "url", url);
        if ((0, helpers_1.isBrowser)() && !options.skipBrowserRedirect) {
          window.location.assign(url);
        }
        return { data: { provider, url }, error: null };
      }
      /**
       * Recovers the session from LocalStorage and refreshes the token
       * Note: this method is async to accommodate for AsyncStorage e.g. in React native.
       */
      async _recoverAndRefresh() {
        var _a, _b;
        const debugName = "#_recoverAndRefresh()";
        this._debug(debugName, "begin");
        try {
          const currentSession = await (0, helpers_1.getItemAsync)(this.storage, this.storageKey);
          if (currentSession && this.userStorage) {
            let maybeUser = await (0, helpers_1.getItemAsync)(this.userStorage, this.storageKey + "-user");
            if (!this.storage.isServer && Object.is(this.storage, this.userStorage) && !maybeUser) {
              maybeUser = { user: currentSession.user };
              await (0, helpers_1.setItemAsync)(this.userStorage, this.storageKey + "-user", maybeUser);
            }
            currentSession.user = (_a = maybeUser === null || maybeUser === void 0 ? void 0 : maybeUser.user) !== null && _a !== void 0 ? _a : (0, helpers_1.userNotAvailableProxy)();
          } else if (currentSession && !currentSession.user) {
            if (!currentSession.user) {
              const separateUser = await (0, helpers_1.getItemAsync)(this.storage, this.storageKey + "-user");
              if (separateUser && (separateUser === null || separateUser === void 0 ? void 0 : separateUser.user)) {
                currentSession.user = separateUser.user;
                await (0, helpers_1.removeItemAsync)(this.storage, this.storageKey + "-user");
                await (0, helpers_1.setItemAsync)(this.storage, this.storageKey, currentSession);
              } else {
                currentSession.user = (0, helpers_1.userNotAvailableProxy)();
              }
            }
          }
          this._debug(debugName, "session from storage", currentSession);
          if (!this._isValidSession(currentSession)) {
            this._debug(debugName, "session is not valid");
            if (currentSession !== null) {
              await this._removeSession();
            }
            return;
          }
          const expiresWithMargin = ((_b = currentSession.expires_at) !== null && _b !== void 0 ? _b : Infinity) * 1e3 - Date.now() < constants_1.EXPIRY_MARGIN_MS;
          this._debug(debugName, `session has${expiresWithMargin ? "" : " not"} expired with margin of ${constants_1.EXPIRY_MARGIN_MS}s`);
          if (expiresWithMargin) {
            if (this.autoRefreshToken && currentSession.refresh_token) {
              const { error } = await this._callRefreshToken(currentSession.refresh_token);
              if (error) {
                console.error(error);
                if (!(0, errors_1.isAuthRetryableFetchError)(error)) {
                  this._debug(debugName, "refresh failed with a non-retryable error, removing the session", error);
                  await this._removeSession();
                }
              }
            }
          } else if (currentSession.user && currentSession.user.__isUserNotAvailableProxy === true) {
            try {
              const { data, error: userError } = await this._getUser(currentSession.access_token);
              if (!userError && (data === null || data === void 0 ? void 0 : data.user)) {
                currentSession.user = data.user;
                await this._saveSession(currentSession);
                await this._notifyAllSubscribers("SIGNED_IN", currentSession);
              } else {
                this._debug(debugName, "could not get user data, skipping SIGNED_IN notification");
              }
            } catch (getUserError) {
              console.error("Error getting user data:", getUserError);
              this._debug(debugName, "error getting user data, skipping SIGNED_IN notification", getUserError);
            }
          } else {
            await this._notifyAllSubscribers("SIGNED_IN", currentSession);
          }
        } catch (err) {
          this._debug(debugName, "error", err);
          console.error(err);
          return;
        } finally {
          this._debug(debugName, "end");
        }
      }
      async _callRefreshToken(refreshToken) {
        var _a, _b;
        if (!refreshToken) {
          throw new errors_1.AuthSessionMissingError();
        }
        if (this.refreshingDeferred) {
          return this.refreshingDeferred.promise;
        }
        const debugName = `#_callRefreshToken(${refreshToken.substring(0, 5)}...)`;
        this._debug(debugName, "begin");
        try {
          this.refreshingDeferred = new helpers_1.Deferred();
          const { data, error } = await this._refreshAccessToken(refreshToken);
          if (error)
            throw error;
          if (!data.session)
            throw new errors_1.AuthSessionMissingError();
          await this._saveSession(data.session);
          await this._notifyAllSubscribers("TOKEN_REFRESHED", data.session);
          const result = { data: data.session, error: null };
          this.refreshingDeferred.resolve(result);
          return result;
        } catch (error) {
          this._debug(debugName, "error", error);
          if ((0, errors_1.isAuthError)(error)) {
            const result = { data: null, error };
            if (!(0, errors_1.isAuthRetryableFetchError)(error)) {
              await this._removeSession();
            }
            (_a = this.refreshingDeferred) === null || _a === void 0 ? void 0 : _a.resolve(result);
            return result;
          }
          (_b = this.refreshingDeferred) === null || _b === void 0 ? void 0 : _b.reject(error);
          throw error;
        } finally {
          this.refreshingDeferred = null;
          this._debug(debugName, "end");
        }
      }
      async _notifyAllSubscribers(event, session, broadcast = true) {
        const debugName = `#_notifyAllSubscribers(${event})`;
        this._debug(debugName, "begin", session, `broadcast = ${broadcast}`);
        try {
          if (this.broadcastChannel && broadcast) {
            this.broadcastChannel.postMessage({ event, session });
          }
          const errors = [];
          const promises = Array.from(this.stateChangeEmitters.values()).map(async (x) => {
            try {
              await x.callback(event, session);
            } catch (e2) {
              errors.push(e2);
            }
          });
          await Promise.all(promises);
          if (errors.length > 0) {
            for (let i2 = 0; i2 < errors.length; i2 += 1) {
              console.error(errors[i2]);
            }
            throw errors[0];
          }
        } finally {
          this._debug(debugName, "end");
        }
      }
      /**
       * set currentSession and currentUser
       * process to _startAutoRefreshToken if possible
       */
      async _saveSession(session) {
        this._debug("#_saveSession()", session);
        this.suppressGetSessionWarning = true;
        await (0, helpers_1.removeItemAsync)(this.storage, `${this.storageKey}-code-verifier`);
        const sessionToProcess = Object.assign({}, session);
        const userIsProxy = sessionToProcess.user && sessionToProcess.user.__isUserNotAvailableProxy === true;
        if (this.userStorage) {
          if (!userIsProxy && sessionToProcess.user) {
            await (0, helpers_1.setItemAsync)(this.userStorage, this.storageKey + "-user", {
              user: sessionToProcess.user
            });
          } else if (userIsProxy) {
          }
          const mainSessionData = Object.assign({}, sessionToProcess);
          delete mainSessionData.user;
          const clonedMainSessionData = (0, helpers_1.deepClone)(mainSessionData);
          await (0, helpers_1.setItemAsync)(this.storage, this.storageKey, clonedMainSessionData);
        } else {
          const clonedSession = (0, helpers_1.deepClone)(sessionToProcess);
          await (0, helpers_1.setItemAsync)(this.storage, this.storageKey, clonedSession);
        }
      }
      async _removeSession() {
        this._debug("#_removeSession()");
        this.suppressGetSessionWarning = false;
        await (0, helpers_1.removeItemAsync)(this.storage, this.storageKey);
        await (0, helpers_1.removeItemAsync)(this.storage, this.storageKey + "-code-verifier");
        await (0, helpers_1.removeItemAsync)(this.storage, this.storageKey + "-user");
        if (this.userStorage) {
          await (0, helpers_1.removeItemAsync)(this.userStorage, this.storageKey + "-user");
        }
        await this._notifyAllSubscribers("SIGNED_OUT", null);
      }
      /**
       * Removes any registered visibilitychange callback.
       *
       * {@see #startAutoRefresh}
       * {@see #stopAutoRefresh}
       */
      _removeVisibilityChangedCallback() {
        this._debug("#_removeVisibilityChangedCallback()");
        const callback = this.visibilityChangedCallback;
        this.visibilityChangedCallback = null;
        try {
          if (callback && (0, helpers_1.isBrowser)() && (window === null || window === void 0 ? void 0 : window.removeEventListener)) {
            window.removeEventListener("visibilitychange", callback);
          }
        } catch (e2) {
          console.error("removing visibilitychange callback failed", e2);
        }
      }
      /**
       * This is the private implementation of {@link #startAutoRefresh}. Use this
       * within the library.
       */
      async _startAutoRefresh() {
        await this._stopAutoRefresh();
        this._debug("#_startAutoRefresh()");
        const ticker = setInterval(() => this._autoRefreshTokenTick(), constants_1.AUTO_REFRESH_TICK_DURATION_MS);
        this.autoRefreshTicker = ticker;
        if (ticker && typeof ticker === "object" && typeof ticker.unref === "function") {
          ticker.unref();
        } else if (typeof Deno !== "undefined" && typeof Deno.unrefTimer === "function") {
          Deno.unrefTimer(ticker);
        }
        setTimeout(async () => {
          await this.initializePromise;
          await this._autoRefreshTokenTick();
        }, 0);
      }
      /**
       * This is the private implementation of {@link #stopAutoRefresh}. Use this
       * within the library.
       */
      async _stopAutoRefresh() {
        this._debug("#_stopAutoRefresh()");
        const ticker = this.autoRefreshTicker;
        this.autoRefreshTicker = null;
        if (ticker) {
          clearInterval(ticker);
        }
      }
      /**
       * Starts an auto-refresh process in the background. The session is checked
       * every few seconds. Close to the time of expiration a process is started to
       * refresh the session. If refreshing fails it will be retried for as long as
       * necessary.
       *
       * If you set the {@link GoTrueClientOptions#autoRefreshToken} you don't need
       * to call this function, it will be called for you.
       *
       * On browsers the refresh process works only when the tab/window is in the
       * foreground to conserve resources as well as prevent race conditions and
       * flooding auth with requests. If you call this method any managed
       * visibility change callback will be removed and you must manage visibility
       * changes on your own.
       *
       * On non-browser platforms the refresh process works *continuously* in the
       * background, which may not be desirable. You should hook into your
       * platform's foreground indication mechanism and call these methods
       * appropriately to conserve resources.
       *
       * {@see #stopAutoRefresh}
       */
      async startAutoRefresh() {
        this._removeVisibilityChangedCallback();
        await this._startAutoRefresh();
      }
      /**
       * Stops an active auto refresh process running in the background (if any).
       *
       * If you call this method any managed visibility change callback will be
       * removed and you must manage visibility changes on your own.
       *
       * See {@link #startAutoRefresh} for more details.
       */
      async stopAutoRefresh() {
        this._removeVisibilityChangedCallback();
        await this._stopAutoRefresh();
      }
      /**
       * Runs the auto refresh token tick.
       */
      async _autoRefreshTokenTick() {
        this._debug("#_autoRefreshTokenTick()", "begin");
        try {
          await this._acquireLock(0, async () => {
            try {
              const now = Date.now();
              try {
                return await this._useSession(async (result) => {
                  const { data: { session } } = result;
                  if (!session || !session.refresh_token || !session.expires_at) {
                    this._debug("#_autoRefreshTokenTick()", "no session");
                    return;
                  }
                  const expiresInTicks = Math.floor((session.expires_at * 1e3 - now) / constants_1.AUTO_REFRESH_TICK_DURATION_MS);
                  this._debug("#_autoRefreshTokenTick()", `access token expires in ${expiresInTicks} ticks, a tick lasts ${constants_1.AUTO_REFRESH_TICK_DURATION_MS}ms, refresh threshold is ${constants_1.AUTO_REFRESH_TICK_THRESHOLD} ticks`);
                  if (expiresInTicks <= constants_1.AUTO_REFRESH_TICK_THRESHOLD) {
                    await this._callRefreshToken(session.refresh_token);
                  }
                });
              } catch (e2) {
                console.error("Auto refresh tick failed with error. This is likely a transient error.", e2);
              }
            } finally {
              this._debug("#_autoRefreshTokenTick()", "end");
            }
          });
        } catch (e2) {
          if (e2.isAcquireTimeout || e2 instanceof locks_1.LockAcquireTimeoutError) {
            this._debug("auto refresh token tick lock not available");
          } else {
            throw e2;
          }
        }
      }
      /**
       * Registers callbacks on the browser / platform, which in-turn run
       * algorithms when the browser window/tab are in foreground. On non-browser
       * platforms it assumes always foreground.
       */
      async _handleVisibilityChange() {
        this._debug("#_handleVisibilityChange()");
        if (!(0, helpers_1.isBrowser)() || !(window === null || window === void 0 ? void 0 : window.addEventListener)) {
          if (this.autoRefreshToken) {
            this.startAutoRefresh();
          }
          return false;
        }
        try {
          this.visibilityChangedCallback = async () => await this._onVisibilityChanged(false);
          window === null || window === void 0 ? void 0 : window.addEventListener("visibilitychange", this.visibilityChangedCallback);
          await this._onVisibilityChanged(true);
        } catch (error) {
          console.error("_handleVisibilityChange", error);
        }
      }
      /**
       * Callback registered with `window.addEventListener('visibilitychange')`.
       */
      async _onVisibilityChanged(calledFromInitialize) {
        const methodName = `#_onVisibilityChanged(${calledFromInitialize})`;
        this._debug(methodName, "visibilityState", document.visibilityState);
        if (document.visibilityState === "visible") {
          if (this.autoRefreshToken) {
            this._startAutoRefresh();
          }
          if (!calledFromInitialize) {
            await this.initializePromise;
            await this._acquireLock(-1, async () => {
              if (document.visibilityState !== "visible") {
                this._debug(methodName, "acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");
                return;
              }
              await this._recoverAndRefresh();
            });
          }
        } else if (document.visibilityState === "hidden") {
          if (this.autoRefreshToken) {
            this._stopAutoRefresh();
          }
        }
      }
      /**
       * Generates the relevant login URL for a third-party provider.
       * @param options.redirectTo A URL or mobile address to send the user to after they are confirmed.
       * @param options.scopes A space-separated list of scopes granted to the OAuth application.
       * @param options.queryParams An object of key-value pairs containing query parameters granted to the OAuth application.
       */
      async _getUrlForProvider(url, provider, options) {
        const urlParams = [`provider=${encodeURIComponent(provider)}`];
        if (options === null || options === void 0 ? void 0 : options.redirectTo) {
          urlParams.push(`redirect_to=${encodeURIComponent(options.redirectTo)}`);
        }
        if (options === null || options === void 0 ? void 0 : options.scopes) {
          urlParams.push(`scopes=${encodeURIComponent(options.scopes)}`);
        }
        if (this.flowType === "pkce") {
          const [codeChallenge, codeChallengeMethod] = await (0, helpers_1.getCodeChallengeAndMethod)(this.storage, this.storageKey);
          const flowParams = new URLSearchParams({
            code_challenge: `${encodeURIComponent(codeChallenge)}`,
            code_challenge_method: `${encodeURIComponent(codeChallengeMethod)}`
          });
          urlParams.push(flowParams.toString());
        }
        if (options === null || options === void 0 ? void 0 : options.queryParams) {
          const query = new URLSearchParams(options.queryParams);
          urlParams.push(query.toString());
        }
        if (options === null || options === void 0 ? void 0 : options.skipBrowserRedirect) {
          urlParams.push(`skip_http_redirect=${options.skipBrowserRedirect}`);
        }
        return `${url}?${urlParams.join("&")}`;
      }
      async _unenroll(params) {
        try {
          return await this._useSession(async (result) => {
            var _a;
            const { data: sessionData, error: sessionError } = result;
            if (sessionError) {
              return this._returnResult({ data: null, error: sessionError });
            }
            return await (0, fetch_1._request)(this.fetch, "DELETE", `${this.url}/factors/${params.factorId}`, {
              headers: this.headers,
              jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
            });
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      async _enroll(params) {
        try {
          return await this._useSession(async (result) => {
            var _a, _b;
            const { data: sessionData, error: sessionError } = result;
            if (sessionError) {
              return this._returnResult({ data: null, error: sessionError });
            }
            const body = Object.assign({ friendly_name: params.friendlyName, factor_type: params.factorType }, params.factorType === "phone" ? { phone: params.phone } : params.factorType === "totp" ? { issuer: params.issuer } : {});
            const { data, error } = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/factors`, {
              body,
              headers: this.headers,
              jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
            });
            if (error) {
              return this._returnResult({ data: null, error });
            }
            if (params.factorType === "totp" && data.type === "totp" && ((_b = data === null || data === void 0 ? void 0 : data.totp) === null || _b === void 0 ? void 0 : _b.qr_code)) {
              data.totp.qr_code = `data:image/svg+xml;utf-8,${data.totp.qr_code}`;
            }
            return this._returnResult({ data, error: null });
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      async _verify(params) {
        return this._acquireLock(-1, async () => {
          try {
            return await this._useSession(async (result) => {
              var _a;
              const { data: sessionData, error: sessionError } = result;
              if (sessionError) {
                return this._returnResult({ data: null, error: sessionError });
              }
              const body = Object.assign({ challenge_id: params.challengeId }, "webauthn" in params ? {
                webauthn: Object.assign(Object.assign({}, params.webauthn), { credential_response: params.webauthn.type === "create" ? (0, webauthn_1.serializeCredentialCreationResponse)(params.webauthn.credential_response) : (0, webauthn_1.serializeCredentialRequestResponse)(params.webauthn.credential_response) })
              } : { code: params.code });
              const { data, error } = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/factors/${params.factorId}/verify`, {
                body,
                headers: this.headers,
                jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
              });
              if (error) {
                return this._returnResult({ data: null, error });
              }
              await this._saveSession(Object.assign({ expires_at: Math.round(Date.now() / 1e3) + data.expires_in }, data));
              await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", data);
              return this._returnResult({ data, error });
            });
          } catch (error) {
            if ((0, errors_1.isAuthError)(error)) {
              return this._returnResult({ data: null, error });
            }
            throw error;
          }
        });
      }
      async _challenge(params) {
        return this._acquireLock(-1, async () => {
          try {
            return await this._useSession(async (result) => {
              var _a;
              const { data: sessionData, error: sessionError } = result;
              if (sessionError) {
                return this._returnResult({ data: null, error: sessionError });
              }
              const response = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/factors/${params.factorId}/challenge`, {
                body: params,
                headers: this.headers,
                jwt: (_a = sessionData === null || sessionData === void 0 ? void 0 : sessionData.session) === null || _a === void 0 ? void 0 : _a.access_token
              });
              if (response.error) {
                return response;
              }
              const { data } = response;
              if (data.type !== "webauthn") {
                return { data, error: null };
              }
              switch (data.webauthn.type) {
                case "create":
                  return {
                    data: Object.assign(Object.assign({}, data), { webauthn: Object.assign(Object.assign({}, data.webauthn), { credential_options: Object.assign(Object.assign({}, data.webauthn.credential_options), { publicKey: (0, webauthn_1.deserializeCredentialCreationOptions)(data.webauthn.credential_options.publicKey) }) }) }),
                    error: null
                  };
                case "request":
                  return {
                    data: Object.assign(Object.assign({}, data), { webauthn: Object.assign(Object.assign({}, data.webauthn), { credential_options: Object.assign(Object.assign({}, data.webauthn.credential_options), { publicKey: (0, webauthn_1.deserializeCredentialRequestOptions)(data.webauthn.credential_options.publicKey) }) }) }),
                    error: null
                  };
              }
            });
          } catch (error) {
            if ((0, errors_1.isAuthError)(error)) {
              return this._returnResult({ data: null, error });
            }
            throw error;
          }
        });
      }
      /**
       * {@see GoTrueMFAApi#challengeAndVerify}
       */
      async _challengeAndVerify(params) {
        const { data: challengeData, error: challengeError } = await this._challenge({
          factorId: params.factorId
        });
        if (challengeError) {
          return this._returnResult({ data: null, error: challengeError });
        }
        return await this._verify({
          factorId: params.factorId,
          challengeId: challengeData.id,
          code: params.code
        });
      }
      /**
       * {@see GoTrueMFAApi#listFactors}
       */
      async _listFactors() {
        var _a;
        const { data: { user }, error: userError } = await this.getUser();
        if (userError) {
          return { data: null, error: userError };
        }
        const data = {
          all: [],
          phone: [],
          totp: [],
          webauthn: []
        };
        for (const factor of (_a = user === null || user === void 0 ? void 0 : user.factors) !== null && _a !== void 0 ? _a : []) {
          data.all.push(factor);
          if (factor.status === "verified") {
            ;
            data[factor.factor_type].push(factor);
          }
        }
        return {
          data,
          error: null
        };
      }
      /**
       * {@see GoTrueMFAApi#getAuthenticatorAssuranceLevel}
       */
      async _getAuthenticatorAssuranceLevel() {
        var _a, _b;
        const { data: { session }, error: sessionError } = await this.getSession();
        if (sessionError) {
          return this._returnResult({ data: null, error: sessionError });
        }
        if (!session) {
          return {
            data: { currentLevel: null, nextLevel: null, currentAuthenticationMethods: [] },
            error: null
          };
        }
        const { payload } = (0, helpers_1.decodeJWT)(session.access_token);
        let currentLevel = null;
        if (payload.aal) {
          currentLevel = payload.aal;
        }
        let nextLevel = currentLevel;
        const verifiedFactors = (_b = (_a = session.user.factors) === null || _a === void 0 ? void 0 : _a.filter((factor) => factor.status === "verified")) !== null && _b !== void 0 ? _b : [];
        if (verifiedFactors.length > 0) {
          nextLevel = "aal2";
        }
        const currentAuthenticationMethods = payload.amr || [];
        return { data: { currentLevel, nextLevel, currentAuthenticationMethods }, error: null };
      }
      /**
       * Retrieves details about an OAuth authorization request.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       *
       * Returns authorization details including client info, scopes, and user information.
       * If the API returns a redirect_uri, it means consent was already given - the caller
       * should handle the redirect manually if needed.
       */
      async _getAuthorizationDetails(authorizationId) {
        try {
          return await this._useSession(async (result) => {
            const { data: { session }, error: sessionError } = result;
            if (sessionError) {
              return this._returnResult({ data: null, error: sessionError });
            }
            if (!session) {
              return this._returnResult({ data: null, error: new errors_1.AuthSessionMissingError() });
            }
            return await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/oauth/authorizations/${authorizationId}`, {
              headers: this.headers,
              jwt: session.access_token,
              xform: (data) => ({ data, error: null })
            });
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      /**
       * Approves an OAuth authorization request.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       */
      async _approveAuthorization(authorizationId, options) {
        try {
          return await this._useSession(async (result) => {
            const { data: { session }, error: sessionError } = result;
            if (sessionError) {
              return this._returnResult({ data: null, error: sessionError });
            }
            if (!session) {
              return this._returnResult({ data: null, error: new errors_1.AuthSessionMissingError() });
            }
            const response = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/oauth/authorizations/${authorizationId}/consent`, {
              headers: this.headers,
              jwt: session.access_token,
              body: { action: "approve" },
              xform: (data) => ({ data, error: null })
            });
            if (response.data && response.data.redirect_url) {
              if ((0, helpers_1.isBrowser)() && !(options === null || options === void 0 ? void 0 : options.skipBrowserRedirect)) {
                window.location.assign(response.data.redirect_url);
              }
            }
            return response;
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      /**
       * Denies an OAuth authorization request.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       */
      async _denyAuthorization(authorizationId, options) {
        try {
          return await this._useSession(async (result) => {
            const { data: { session }, error: sessionError } = result;
            if (sessionError) {
              return this._returnResult({ data: null, error: sessionError });
            }
            if (!session) {
              return this._returnResult({ data: null, error: new errors_1.AuthSessionMissingError() });
            }
            const response = await (0, fetch_1._request)(this.fetch, "POST", `${this.url}/oauth/authorizations/${authorizationId}/consent`, {
              headers: this.headers,
              jwt: session.access_token,
              body: { action: "deny" },
              xform: (data) => ({ data, error: null })
            });
            if (response.data && response.data.redirect_url) {
              if ((0, helpers_1.isBrowser)() && !(options === null || options === void 0 ? void 0 : options.skipBrowserRedirect)) {
                window.location.assign(response.data.redirect_url);
              }
            }
            return response;
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      /**
       * Lists all OAuth grants that the authenticated user has authorized.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       */
      async _listOAuthGrants() {
        try {
          return await this._useSession(async (result) => {
            const { data: { session }, error: sessionError } = result;
            if (sessionError) {
              return this._returnResult({ data: null, error: sessionError });
            }
            if (!session) {
              return this._returnResult({ data: null, error: new errors_1.AuthSessionMissingError() });
            }
            return await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/user/oauth/grants`, {
              headers: this.headers,
              jwt: session.access_token,
              xform: (data) => ({ data, error: null })
            });
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      /**
       * Revokes a user's OAuth grant for a specific client.
       * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
       */
      async _revokeOAuthGrant(options) {
        try {
          return await this._useSession(async (result) => {
            const { data: { session }, error: sessionError } = result;
            if (sessionError) {
              return this._returnResult({ data: null, error: sessionError });
            }
            if (!session) {
              return this._returnResult({ data: null, error: new errors_1.AuthSessionMissingError() });
            }
            await (0, fetch_1._request)(this.fetch, "DELETE", `${this.url}/user/oauth/grants`, {
              headers: this.headers,
              jwt: session.access_token,
              query: { client_id: options.clientId },
              noResolveJson: true
            });
            return { data: {}, error: null };
          });
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
      async fetchJwk(kid, jwks = { keys: [] }) {
        let jwk = jwks.keys.find((key) => key.kid === kid);
        if (jwk) {
          return jwk;
        }
        const now = Date.now();
        jwk = this.jwks.keys.find((key) => key.kid === kid);
        if (jwk && this.jwks_cached_at + constants_1.JWKS_TTL > now) {
          return jwk;
        }
        const { data, error } = await (0, fetch_1._request)(this.fetch, "GET", `${this.url}/.well-known/jwks.json`, {
          headers: this.headers
        });
        if (error) {
          throw error;
        }
        if (!data.keys || data.keys.length === 0) {
          return null;
        }
        this.jwks = data;
        this.jwks_cached_at = now;
        jwk = data.keys.find((key) => key.kid === kid);
        if (!jwk) {
          return null;
        }
        return jwk;
      }
      /**
       * Extracts the JWT claims present in the access token by first verifying the
       * JWT against the server's JSON Web Key Set endpoint
       * `/.well-known/jwks.json` which is often cached, resulting in significantly
       * faster responses. Prefer this method over {@link #getUser} which always
       * sends a request to the Auth server for each JWT.
       *
       * If the project is not using an asymmetric JWT signing key (like ECC or
       * RSA) it always sends a request to the Auth server (similar to {@link
       * #getUser}) to verify the JWT.
       *
       * @param jwt An optional specific JWT you wish to verify, not the one you
       *            can obtain from {@link #getSession}.
       * @param options Various additional options that allow you to customize the
       *                behavior of this method.
       */
      async getClaims(jwt, options = {}) {
        try {
          let token = jwt;
          if (!token) {
            const { data, error } = await this.getSession();
            if (error || !data.session) {
              return this._returnResult({ data: null, error });
            }
            token = data.session.access_token;
          }
          const { header, payload, signature, raw: { header: rawHeader, payload: rawPayload } } = (0, helpers_1.decodeJWT)(token);
          if (!(options === null || options === void 0 ? void 0 : options.allowExpired)) {
            (0, helpers_1.validateExp)(payload.exp);
          }
          const signingKey = !header.alg || header.alg.startsWith("HS") || !header.kid || !("crypto" in globalThis && "subtle" in globalThis.crypto) ? null : await this.fetchJwk(header.kid, (options === null || options === void 0 ? void 0 : options.keys) ? { keys: options.keys } : options === null || options === void 0 ? void 0 : options.jwks);
          if (!signingKey) {
            const { error } = await this.getUser(token);
            if (error) {
              throw error;
            }
            return {
              data: {
                claims: payload,
                header,
                signature
              },
              error: null
            };
          }
          const algorithm = (0, helpers_1.getAlgorithm)(header.alg);
          const publicKey = await crypto.subtle.importKey("jwk", signingKey, algorithm, true, [
            "verify"
          ]);
          const isValid = await crypto.subtle.verify(algorithm, publicKey, signature, (0, base64url_1.stringToUint8Array)(`${rawHeader}.${rawPayload}`));
          if (!isValid) {
            throw new errors_1.AuthInvalidJwtError("Invalid JWT signature");
          }
          return {
            data: {
              claims: payload,
              header,
              signature
            },
            error: null
          };
        } catch (error) {
          if ((0, errors_1.isAuthError)(error)) {
            return this._returnResult({ data: null, error });
          }
          throw error;
        }
      }
    };
    GoTrueClient2.nextInstanceID = {};
    exports.default = GoTrueClient2;
  }
});

// node_modules/@supabase/auth-js/dist/main/AuthAdminApi.js
var require_AuthAdminApi = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/AuthAdminApi.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var GoTrueAdminApi_1 = tslib_1.__importDefault(require_GoTrueAdminApi());
    var AuthAdminApi2 = GoTrueAdminApi_1.default;
    exports.default = AuthAdminApi2;
  }
});

// node_modules/@supabase/auth-js/dist/main/AuthClient.js
var require_AuthClient = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/AuthClient.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var GoTrueClient_1 = tslib_1.__importDefault(require_GoTrueClient());
    var AuthClient2 = GoTrueClient_1.default;
    exports.default = AuthClient2;
  }
});

// node_modules/@supabase/auth-js/dist/main/index.js
var require_main4 = __commonJS({
  "node_modules/@supabase/auth-js/dist/main/index.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.processLock = exports.lockInternals = exports.NavigatorLockAcquireTimeoutError = exports.navigatorLock = exports.AuthClient = exports.AuthAdminApi = exports.GoTrueClient = exports.GoTrueAdminApi = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var GoTrueAdminApi_1 = tslib_1.__importDefault(require_GoTrueAdminApi());
    exports.GoTrueAdminApi = GoTrueAdminApi_1.default;
    var GoTrueClient_1 = tslib_1.__importDefault(require_GoTrueClient());
    exports.GoTrueClient = GoTrueClient_1.default;
    var AuthAdminApi_1 = tslib_1.__importDefault(require_AuthAdminApi());
    exports.AuthAdminApi = AuthAdminApi_1.default;
    var AuthClient_1 = tslib_1.__importDefault(require_AuthClient());
    exports.AuthClient = AuthClient_1.default;
    tslib_1.__exportStar(require_types3(), exports);
    tslib_1.__exportStar(require_errors3(), exports);
    var locks_1 = require_locks();
    Object.defineProperty(exports, "navigatorLock", { enumerable: true, get: function() {
      return locks_1.navigatorLock;
    } });
    Object.defineProperty(exports, "NavigatorLockAcquireTimeoutError", { enumerable: true, get: function() {
      return locks_1.NavigatorLockAcquireTimeoutError;
    } });
    Object.defineProperty(exports, "lockInternals", { enumerable: true, get: function() {
      return locks_1.internals;
    } });
    Object.defineProperty(exports, "processLock", { enumerable: true, get: function() {
      return locks_1.processLock;
    } });
  }
});

// node_modules/@supabase/supabase-js/dist/main/lib/SupabaseAuthClient.js
var require_SupabaseAuthClient = __commonJS({
  "node_modules/@supabase/supabase-js/dist/main/lib/SupabaseAuthClient.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SupabaseAuthClient = void 0;
    var auth_js_1 = require_main4();
    var SupabaseAuthClient = class extends auth_js_1.AuthClient {
      constructor(options) {
        super(options);
      }
    };
    exports.SupabaseAuthClient = SupabaseAuthClient;
  }
});

// node_modules/@supabase/supabase-js/dist/main/SupabaseClient.js
var require_SupabaseClient = __commonJS({
  "node_modules/@supabase/supabase-js/dist/main/SupabaseClient.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    Object.defineProperty(exports, "__esModule", { value: true });
    var functions_js_1 = require_main();
    var postgrest_js_1 = require_cjs();
    var realtime_js_1 = require_main2();
    var storage_js_1 = require_main3();
    var constants_1 = require_constants4();
    var fetch_1 = require_fetch3();
    var helpers_1 = require_helpers3();
    var SupabaseAuthClient_1 = require_SupabaseAuthClient();
    var SupabaseClient2 = class {
      /**
       * Create a new client for use in the browser.
       * @param supabaseUrl The unique Supabase URL which is supplied when you create a new project in your project dashboard.
       * @param supabaseKey The unique Supabase Key which is supplied when you create a new project in your project dashboard.
       * @param options.db.schema You can switch in between schemas. The schema needs to be on the list of exposed schemas inside Supabase.
       * @param options.auth.autoRefreshToken Set to "true" if you want to automatically refresh the token before expiring.
       * @param options.auth.persistSession Set to "true" if you want to automatically save the user session into local storage.
       * @param options.auth.detectSessionInUrl Set to "true" if you want to automatically detects OAuth grants in the URL and signs in the user.
       * @param options.realtime Options passed along to realtime-js constructor.
       * @param options.storage Options passed along to the storage-js constructor.
       * @param options.global.fetch A custom fetch implementation.
       * @param options.global.headers Any additional headers to send with each network request.
       * @example
       * ```ts
       * import { createClient } from '@supabase/supabase-js'
       *
       * const supabase = createClient('https://xyzcompany.supabase.co', 'public-anon-key')
       * const { data } = await supabase.from('profiles').select('*')
       * ```
       */
      constructor(supabaseUrl2, supabaseKey, options) {
        var _a, _b, _c;
        this.supabaseUrl = supabaseUrl2;
        this.supabaseKey = supabaseKey;
        const baseUrl = (0, helpers_1.validateSupabaseUrl)(supabaseUrl2);
        if (!supabaseKey)
          throw new Error("supabaseKey is required.");
        this.realtimeUrl = new URL("realtime/v1", baseUrl);
        this.realtimeUrl.protocol = this.realtimeUrl.protocol.replace("http", "ws");
        this.authUrl = new URL("auth/v1", baseUrl);
        this.storageUrl = new URL("storage/v1", baseUrl);
        this.functionsUrl = new URL("functions/v1", baseUrl);
        const defaultStorageKey = `sb-${baseUrl.hostname.split(".")[0]}-auth-token`;
        const DEFAULTS = {
          db: constants_1.DEFAULT_DB_OPTIONS,
          realtime: constants_1.DEFAULT_REALTIME_OPTIONS,
          auth: Object.assign(Object.assign({}, constants_1.DEFAULT_AUTH_OPTIONS), { storageKey: defaultStorageKey }),
          global: constants_1.DEFAULT_GLOBAL_OPTIONS
        };
        const settings = (0, helpers_1.applySettingDefaults)(options !== null && options !== void 0 ? options : {}, DEFAULTS);
        this.storageKey = (_a = settings.auth.storageKey) !== null && _a !== void 0 ? _a : "";
        this.headers = (_b = settings.global.headers) !== null && _b !== void 0 ? _b : {};
        if (!settings.accessToken) {
          this.auth = this._initSupabaseAuthClient((_c = settings.auth) !== null && _c !== void 0 ? _c : {}, this.headers, settings.global.fetch);
        } else {
          this.accessToken = settings.accessToken;
          this.auth = new Proxy({}, {
            get: (_, prop) => {
              throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(prop)} is not possible`);
            }
          });
        }
        this.fetch = (0, fetch_1.fetchWithAuth)(supabaseKey, this._getAccessToken.bind(this), settings.global.fetch);
        this.realtime = this._initRealtimeClient(Object.assign({ headers: this.headers, accessToken: this._getAccessToken.bind(this) }, settings.realtime));
        if (this.accessToken) {
          this.accessToken().then((token) => this.realtime.setAuth(token)).catch((e2) => console.warn("Failed to set initial Realtime auth token:", e2));
        }
        this.rest = new postgrest_js_1.PostgrestClient(new URL("rest/v1", baseUrl).href, {
          headers: this.headers,
          schema: settings.db.schema,
          fetch: this.fetch
        });
        this.storage = new storage_js_1.StorageClient(this.storageUrl.href, this.headers, this.fetch, options === null || options === void 0 ? void 0 : options.storage);
        if (!settings.accessToken) {
          this._listenForAuthEvents();
        }
      }
      /**
       * Supabase Functions allows you to deploy and invoke edge functions.
       */
      get functions() {
        return new functions_js_1.FunctionsClient(this.functionsUrl.href, {
          headers: this.headers,
          customFetch: this.fetch
        });
      }
      /**
       * Perform a query on a table or a view.
       *
       * @param relation - The table or view name to query
       */
      from(relation) {
        return this.rest.from(relation);
      }
      // NOTE: signatures must be kept in sync with PostgrestClient.schema
      /**
       * Select a schema to query or perform an function (rpc) call.
       *
       * The schema needs to be on the list of exposed schemas inside Supabase.
       *
       * @param schema - The schema to query
       */
      schema(schema) {
        return this.rest.schema(schema);
      }
      // NOTE: signatures must be kept in sync with PostgrestClient.rpc
      /**
       * Perform a function call.
       *
       * @param fn - The function name to call
       * @param args - The arguments to pass to the function call
       * @param options - Named parameters
       * @param options.head - When set to `true`, `data` will not be returned.
       * Useful if you only need the count.
       * @param options.get - When set to `true`, the function will be called with
       * read-only access mode.
       * @param options.count - Count algorithm to use to count rows returned by the
       * function. Only applicable for [set-returning
       * functions](https://www.postgresql.org/docs/current/functions-srf.html).
       *
       * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
       * hood.
       *
       * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
       * statistics under the hood.
       *
       * `"estimated"`: Uses exact count for low numbers and planned count for high
       * numbers.
       */
      rpc(fn, args = {}, options = {
        head: false,
        get: false,
        count: void 0
      }) {
        return this.rest.rpc(fn, args, options);
      }
      /**
       * Creates a Realtime channel with Broadcast, Presence, and Postgres Changes.
       *
       * @param {string} name - The name of the Realtime channel.
       * @param {Object} opts - The options to pass to the Realtime channel.
       *
       */
      channel(name, opts = { config: {} }) {
        return this.realtime.channel(name, opts);
      }
      /**
       * Returns all Realtime channels.
       */
      getChannels() {
        return this.realtime.getChannels();
      }
      /**
       * Unsubscribes and removes Realtime channel from Realtime client.
       *
       * @param {RealtimeChannel} channel - The name of the Realtime channel.
       *
       */
      removeChannel(channel) {
        return this.realtime.removeChannel(channel);
      }
      /**
       * Unsubscribes and removes all Realtime channels from Realtime client.
       */
      removeAllChannels() {
        return this.realtime.removeAllChannels();
      }
      async _getAccessToken() {
        var _a, _b;
        if (this.accessToken) {
          return await this.accessToken();
        }
        const { data } = await this.auth.getSession();
        return (_b = (_a = data.session) === null || _a === void 0 ? void 0 : _a.access_token) !== null && _b !== void 0 ? _b : this.supabaseKey;
      }
      _initSupabaseAuthClient({ autoRefreshToken, persistSession, detectSessionInUrl, storage, userStorage, storageKey, flowType, lock, debug, throwOnError }, headers, fetch2) {
        const authHeaders = {
          Authorization: `Bearer ${this.supabaseKey}`,
          apikey: `${this.supabaseKey}`
        };
        return new SupabaseAuthClient_1.SupabaseAuthClient({
          url: this.authUrl.href,
          headers: Object.assign(Object.assign({}, authHeaders), headers),
          storageKey,
          autoRefreshToken,
          persistSession,
          detectSessionInUrl,
          storage,
          userStorage,
          flowType,
          lock,
          debug,
          throwOnError,
          fetch: fetch2,
          // auth checks if there is a custom authorizaiton header using this flag
          // so it knows whether to return an error when getUser is called with no session
          hasCustomAuthorizationHeader: Object.keys(this.headers).some((key) => key.toLowerCase() === "authorization")
        });
      }
      _initRealtimeClient(options) {
        return new realtime_js_1.RealtimeClient(this.realtimeUrl.href, Object.assign(Object.assign({}, options), { params: Object.assign({ apikey: this.supabaseKey }, options === null || options === void 0 ? void 0 : options.params) }));
      }
      _listenForAuthEvents() {
        const data = this.auth.onAuthStateChange((event, session) => {
          this._handleTokenChanged(event, "CLIENT", session === null || session === void 0 ? void 0 : session.access_token);
        });
        return data;
      }
      _handleTokenChanged(event, source, token) {
        if ((event === "TOKEN_REFRESHED" || event === "SIGNED_IN") && this.changedAccessToken !== token) {
          this.changedAccessToken = token;
          this.realtime.setAuth(token);
        } else if (event === "SIGNED_OUT") {
          this.realtime.setAuth();
          if (source == "STORAGE")
            this.auth.signOut();
          this.changedAccessToken = void 0;
        }
      }
    };
    exports.default = SupabaseClient2;
  }
});

// node_modules/@supabase/supabase-js/dist/main/index.js
var require_main5 = __commonJS({
  "node_modules/@supabase/supabase-js/dist/main/index.js"(exports) {
    "use strict";
    init_define_import_meta_env();
    var __createBinding2 = exports && exports.__createBinding || (Object.create ? (function(o2, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m2, k);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k];
        } };
      }
      Object.defineProperty(o2, k2, desc);
    }) : (function(o2, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      o2[k2] = m2[k];
    }));
    var __exportStar2 = exports && exports.__exportStar || function(m2, exports2) {
      for (var p2 in m2) if (p2 !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p2)) __createBinding2(exports2, m2, p2);
    };
    var __importDefault2 = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createClient = exports.SupabaseClient = exports.FunctionRegion = exports.FunctionsError = exports.FunctionsRelayError = exports.FunctionsFetchError = exports.FunctionsHttpError = exports.PostgrestError = void 0;
    var SupabaseClient_1 = __importDefault2(require_SupabaseClient());
    __exportStar2(require_main4(), exports);
    var postgrest_js_1 = require_cjs();
    Object.defineProperty(exports, "PostgrestError", { enumerable: true, get: function() {
      return postgrest_js_1.PostgrestError;
    } });
    var functions_js_1 = require_main();
    Object.defineProperty(exports, "FunctionsHttpError", { enumerable: true, get: function() {
      return functions_js_1.FunctionsHttpError;
    } });
    Object.defineProperty(exports, "FunctionsFetchError", { enumerable: true, get: function() {
      return functions_js_1.FunctionsFetchError;
    } });
    Object.defineProperty(exports, "FunctionsRelayError", { enumerable: true, get: function() {
      return functions_js_1.FunctionsRelayError;
    } });
    Object.defineProperty(exports, "FunctionsError", { enumerable: true, get: function() {
      return functions_js_1.FunctionsError;
    } });
    Object.defineProperty(exports, "FunctionRegion", { enumerable: true, get: function() {
      return functions_js_1.FunctionRegion;
    } });
    __exportStar2(require_main2(), exports);
    var SupabaseClient_2 = require_SupabaseClient();
    Object.defineProperty(exports, "SupabaseClient", { enumerable: true, get: function() {
      return __importDefault2(SupabaseClient_2).default;
    } });
    var createClient2 = (supabaseUrl2, supabaseKey, options) => {
      return new SupabaseClient_1.default(supabaseUrl2, supabaseKey, options);
    };
    exports.createClient = createClient2;
    function shouldShowDeprecationWarning() {
      if (typeof window !== "undefined") {
        return false;
      }
      if (typeof process === "undefined") {
        return false;
      }
      const processVersion = process["version"];
      if (processVersion === void 0 || processVersion === null) {
        return false;
      }
      const versionMatch = processVersion.match(/^v(\d+)\./);
      if (!versionMatch) {
        return false;
      }
      const majorVersion = parseInt(versionMatch[1], 10);
      return majorVersion <= 18;
    }
    if (shouldShowDeprecationWarning()) {
      console.warn(`\u26A0\uFE0F  Node.js 18 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 20 or later. For more information, visit: https://github.com/orgs/supabase/discussions/37217`);
    }
  }
});

// scripts/pricingBenchmarks.ts
init_define_import_meta_env();

// src/lib/chatEstimator/chatEngine.ts
init_define_import_meta_env();

// src/lib/estimateEngine.ts
init_define_import_meta_env();

// src/lib/marketPricingData.ts
init_define_import_meta_env();

// src/lib/zipCodeData.ts
init_define_import_meta_env();

// src/lib/pricingConfig.ts
init_define_import_meta_env();
var PRICING = {
  // Per Square Foot rates
  perSqFt: {
    interiorBase: 2.25,
    exteriorBase: 2.7,
    ceilings: 0.45,
    trim: 0.27,
    doors: 0.18,
    colorChange: 0.27,
    exteriorTrim: 0.36,
    multiStoryPerStory: 0.45,
    accessRestriction: 0.23,
    crownMolding: 0.15,
    wainscoting: 0.35,
    baseboards: 0.2,
    guttersDownspouts: 0.1,
    foundationWalls: 2,
    soffitsEaves: 0.18
  },
  // Fixed Price Items
  fixed: {
    kitchenCabinets: 2250,
    bathroomCabinets: 1125,
    laundryCabinets: 900,
    deck: 720,
    fence: 540,
    garageDoorSingle: 315,
    garageDoorDouble: 475,
    entryDoor: 225,
    standardCloset: 300,
    walkInCloset: 500,
    stairway: 450,
    railingsSimple: 200,
    railingsSpindles: 350,
    railingsBoth: 500,
    balcony: 400,
    popcornCeilingPerRoom: 350,
    wallpaperRemovalPerRoom: 400,
    powerWashing: 350,
    leadPaintTest: 150
  },
  // Per Unit rates
  perUnit: {
    interiorDoor: 175,
    closetDoor: 100,
    frenchDoor: 250,
    pocketDoor: 150,
    windowSingle: 75,
    windowDoubleHung: 100,
    windowFrenchPane: 150,
    windowBay: 200,
    exteriorWindowTrim: 85,
    fencePerLinearFt: 4.5,
    deckPerSqFt: 3.5,
    exteriorShutterPer: 95
  },
  // Multipliers
  multipliers: {
    minorRepair: 1.15,
    majorRepair: 1.35,
    highCostZip: 1.2,
    asapTimeline: 1.05,
    terseUserPadding: 1.1,
    commercial: 1.1,
    furnished: 1.03,
    dramaticColorChange: 1.08,
    poorCondition: 1.25,
    fairCondition: 1.1
  },
  // Confidence ranges
  confidence: {
    high: { minQuestions: 12, lowPct: 0.08, highPct: 0.08 },
    // +/- 8%
    medium: { minQuestions: 6, lowPct: 0.15, highPct: 0.15 },
    // +/- 15%
    low: { minQuestions: 0, lowPct: 0.25, highPct: 0.3 }
    // -25% / +30%
  },
  // Deck sizes (sq ft)
  deckSizes: {
    small: 100,
    medium: 250,
    large: 450
  },
  // Room sqft estimates (% of total when specific rooms selected)
  roomSqFtPercentages: {
    living_room: 0.15,
    kitchen: 0.12,
    master_bedroom: 0.12,
    bedroom_2: 0.08,
    bedroom_3: 0.08,
    bedroom_4: 0.07,
    bathroom_master: 0.06,
    bathroom_2: 0.04,
    bathroom_3: 0.03,
    dining_room: 0.08,
    office: 0.06,
    laundry: 0.03,
    hallway: 0.05,
    entryway: 0.03,
    garage: 0.1,
    bonus_room: 0.1
  }
};

// src/lib/zipCodeData.ts
var ZIP_TO_STATE = {
  "005": "NY",
  "006": "PR",
  "007": "PR",
  "008": "PR",
  "009": "PR",
  "010": "MA",
  "011": "MA",
  "012": "MA",
  "013": "MA",
  "014": "MA",
  "015": "MA",
  "016": "MA",
  "017": "MA",
  "018": "MA",
  "019": "MA",
  "020": "MA",
  "021": "MA",
  "022": "MA",
  "023": "MA",
  "024": "MA",
  "025": "MA",
  "026": "MA",
  "027": "MA",
  "028": "RI",
  "029": "RI",
  "030": "NH",
  "031": "NH",
  "032": "NH",
  "033": "NH",
  "034": "NH",
  "035": "VT",
  "036": "VT",
  "037": "VT",
  "038": "VT",
  "039": "ME",
  "040": "ME",
  "041": "ME",
  "042": "ME",
  "043": "ME",
  "044": "ME",
  "045": "ME",
  "046": "ME",
  "047": "ME",
  "048": "ME",
  "049": "ME",
  "050": "VT",
  "051": "VT",
  "052": "VT",
  "053": "VT",
  "054": "VT",
  "055": "MA",
  "056": "VT",
  "057": "VT",
  "058": "VT",
  "059": "VT",
  "060": "CT",
  "061": "CT",
  "062": "CT",
  "063": "CT",
  "064": "CT",
  "065": "CT",
  "066": "CT",
  "067": "CT",
  "068": "CT",
  "069": "CT",
  "070": "NJ",
  "071": "NJ",
  "072": "NJ",
  "073": "NJ",
  "074": "NJ",
  "075": "NJ",
  "076": "NJ",
  "077": "NJ",
  "078": "NJ",
  "079": "NJ",
  "080": "NJ",
  "081": "NJ",
  "082": "NJ",
  "083": "NJ",
  "084": "NJ",
  "085": "NJ",
  "086": "NJ",
  "087": "NJ",
  "088": "NJ",
  "089": "NJ",
  "100": "NY",
  "101": "NY",
  "102": "NY",
  "103": "NY",
  "104": "NY",
  "105": "NY",
  "106": "NY",
  "107": "NY",
  "108": "NY",
  "109": "NY",
  "110": "NY",
  "111": "NY",
  "112": "NY",
  "113": "NY",
  "114": "NY",
  "115": "NY",
  "116": "NY",
  "117": "NY",
  "118": "NY",
  "119": "NY",
  "120": "NY",
  "121": "NY",
  "122": "NY",
  "123": "NY",
  "124": "NY",
  "125": "NY",
  "126": "NY",
  "127": "NY",
  "128": "NY",
  "129": "NY",
  "130": "NY",
  "131": "NY",
  "132": "NY",
  "133": "NY",
  "134": "NY",
  "135": "NY",
  "136": "NY",
  "137": "NY",
  "138": "NY",
  "139": "NY",
  "140": "NY",
  "141": "NY",
  "142": "NY",
  "143": "NY",
  "144": "NY",
  "145": "NY",
  "146": "NY",
  "147": "NY",
  "148": "NY",
  "149": "NY",
  "150": "PA",
  "151": "PA",
  "152": "PA",
  "153": "PA",
  "154": "PA",
  "155": "PA",
  "156": "PA",
  "157": "PA",
  "158": "PA",
  "159": "PA",
  "160": "PA",
  "161": "PA",
  "162": "PA",
  "163": "PA",
  "164": "PA",
  "165": "PA",
  "166": "PA",
  "167": "PA",
  "168": "PA",
  "169": "PA",
  "170": "PA",
  "171": "PA",
  "172": "PA",
  "173": "PA",
  "174": "PA",
  "175": "PA",
  "176": "PA",
  "177": "PA",
  "178": "PA",
  "179": "PA",
  "180": "PA",
  "181": "PA",
  "182": "PA",
  "183": "PA",
  "184": "PA",
  "185": "PA",
  "186": "PA",
  "187": "PA",
  "188": "PA",
  "189": "PA",
  "190": "PA",
  "191": "PA",
  "192": "PA",
  "193": "PA",
  "194": "PA",
  "195": "PA",
  "196": "PA",
  "197": "DE",
  "198": "DE",
  "199": "DE",
  "200": "DC",
  "201": "VA",
  "202": "DC",
  "203": "DC",
  "204": "DC",
  "205": "DC",
  "206": "MD",
  "207": "MD",
  "208": "MD",
  "209": "MD",
  "210": "MD",
  "211": "MD",
  "212": "MD",
  "214": "MD",
  "215": "MD",
  "216": "MD",
  "217": "MD",
  "218": "MD",
  "219": "MD",
  "220": "VA",
  "221": "VA",
  "222": "VA",
  "223": "VA",
  "224": "VA",
  "225": "VA",
  "226": "VA",
  "227": "VA",
  "228": "VA",
  "229": "VA",
  "230": "VA",
  "231": "VA",
  "232": "VA",
  "233": "VA",
  "234": "VA",
  "235": "VA",
  "236": "VA",
  "237": "VA",
  "238": "VA",
  "239": "VA",
  "240": "VA",
  "241": "VA",
  "242": "VA",
  "243": "VA",
  "244": "VA",
  "245": "WV",
  "246": "WV",
  "247": "WV",
  "248": "WV",
  "249": "WV",
  "250": "WV",
  "251": "WV",
  "252": "WV",
  "253": "WV",
  "254": "WV",
  "255": "WV",
  "256": "WV",
  "257": "WV",
  "258": "WV",
  "259": "WV",
  "260": "WV",
  "261": "WV",
  "262": "WV",
  "263": "WV",
  "264": "WV",
  "265": "WV",
  "266": "WV",
  "267": "WV",
  "268": "WV",
  "270": "NC",
  "271": "NC",
  "272": "NC",
  "273": "NC",
  "274": "NC",
  "275": "NC",
  "276": "NC",
  "277": "NC",
  "278": "NC",
  "279": "NC",
  "280": "NC",
  "281": "NC",
  "282": "NC",
  "283": "NC",
  "284": "NC",
  "285": "NC",
  "286": "NC",
  "287": "NC",
  "288": "NC",
  "289": "NC",
  "290": "SC",
  "291": "SC",
  "292": "SC",
  "293": "SC",
  "294": "SC",
  "295": "SC",
  "296": "SC",
  "297": "NC",
  "298": "SC",
  "299": "SC",
  "300": "GA",
  "301": "GA",
  "302": "GA",
  "303": "GA",
  "304": "GA",
  "305": "GA",
  "306": "GA",
  "307": "GA",
  "308": "GA",
  "309": "GA",
  "310": "GA",
  "311": "GA",
  "312": "GA",
  "313": "GA",
  "314": "GA",
  "315": "GA",
  "316": "GA",
  "317": "GA",
  "318": "GA",
  "319": "GA",
  "320": "FL",
  "321": "FL",
  "322": "FL",
  "323": "FL",
  "324": "FL",
  "325": "FL",
  "326": "FL",
  "327": "FL",
  "328": "FL",
  "329": "FL",
  "330": "FL",
  "331": "FL",
  "332": "FL",
  "333": "FL",
  "334": "FL",
  "335": "FL",
  "336": "FL",
  "337": "FL",
  "338": "FL",
  "339": "FL",
  "340": "FL",
  "342": "FL",
  "344": "FL",
  "346": "FL",
  "347": "FL",
  "349": "FL",
  "350": "AL",
  "351": "AL",
  "352": "AL",
  "354": "AL",
  "355": "AL",
  "356": "AL",
  "357": "AL",
  "358": "AL",
  "359": "AL",
  "360": "AL",
  "361": "AL",
  "362": "AL",
  "363": "AL",
  "364": "AL",
  "365": "AL",
  "366": "AL",
  "367": "AL",
  "368": "AL",
  "369": "MS",
  "370": "TN",
  "371": "TN",
  "372": "TN",
  "373": "TN",
  "374": "TN",
  "375": "TN",
  "376": "TN",
  "377": "TN",
  "378": "TN",
  "379": "TN",
  "380": "TN",
  "381": "TN",
  "382": "TN",
  "383": "TN",
  "384": "TN",
  "385": "TN",
  "386": "MS",
  "387": "MS",
  "388": "MS",
  "389": "MS",
  "390": "MS",
  "391": "MS",
  "392": "MS",
  "393": "MS",
  "394": "MS",
  "395": "MS",
  "396": "MS",
  "397": "MS",
  "398": "GA",
  "399": "GA",
  "400": "KY",
  "401": "KY",
  "402": "KY",
  "403": "KY",
  "404": "KY",
  "405": "KY",
  "406": "KY",
  "407": "KY",
  "408": "KY",
  "409": "KY",
  "410": "KY",
  "411": "KY",
  "412": "KY",
  "413": "KY",
  "414": "KY",
  "415": "KY",
  "416": "KY",
  "417": "KY",
  "418": "KY",
  "420": "KY",
  "421": "KY",
  "422": "KY",
  "423": "KY",
  "424": "KY",
  "425": "KY",
  "426": "KY",
  "427": "KY",
  "430": "OH",
  "431": "OH",
  "432": "OH",
  "433": "OH",
  "434": "OH",
  "435": "OH",
  "436": "OH",
  "437": "OH",
  "438": "OH",
  "439": "OH",
  "440": "OH",
  "441": "OH",
  "442": "OH",
  "443": "OH",
  "444": "OH",
  "445": "OH",
  "446": "OH",
  "447": "OH",
  "448": "OH",
  "449": "OH",
  "450": "OH",
  "451": "OH",
  "452": "OH",
  "453": "OH",
  "454": "OH",
  "455": "OH",
  "456": "OH",
  "457": "OH",
  "458": "OH",
  "460": "IN",
  "461": "IN",
  "462": "IN",
  "463": "IN",
  "464": "IN",
  "465": "IN",
  "466": "IN",
  "467": "IN",
  "468": "IN",
  "469": "IN",
  "470": "IN",
  "471": "IN",
  "472": "IN",
  "473": "IN",
  "474": "IN",
  "475": "IN",
  "476": "IN",
  "477": "IN",
  "478": "IN",
  "479": "IN",
  "480": "MI",
  "481": "MI",
  "482": "MI",
  "483": "MI",
  "484": "MI",
  "485": "MI",
  "486": "MI",
  "487": "MI",
  "488": "MI",
  "489": "MI",
  "490": "MI",
  "491": "MI",
  "492": "MI",
  "493": "MI",
  "494": "MI",
  "495": "MI",
  "496": "MI",
  "497": "MI",
  "498": "MI",
  "499": "MI",
  "500": "IA",
  "501": "IA",
  "502": "IA",
  "503": "IA",
  "504": "IA",
  "505": "IA",
  "506": "IA",
  "507": "IA",
  "508": "IA",
  "509": "IA",
  "510": "IA",
  "511": "IA",
  "512": "IA",
  "513": "IA",
  "514": "IA",
  "515": "IA",
  "516": "IA",
  "520": "IA",
  "521": "IA",
  "522": "IA",
  "523": "IA",
  "524": "IA",
  "525": "IA",
  "526": "IA",
  "527": "IA",
  "528": "IA",
  "530": "WI",
  "531": "WI",
  "532": "WI",
  "534": "WI",
  "535": "WI",
  "537": "WI",
  "538": "WI",
  "539": "WI",
  "540": "MN",
  "541": "MN",
  "543": "WI",
  "544": "WI",
  "545": "WI",
  "546": "WI",
  "547": "WI",
  "548": "WI",
  "549": "WI",
  "550": "MN",
  "551": "MN",
  "553": "MN",
  "554": "MN",
  "555": "MN",
  "556": "MN",
  "557": "MN",
  "558": "MN",
  "559": "MN",
  "560": "MN",
  "561": "MN",
  "562": "MN",
  "563": "MN",
  "564": "MN",
  "565": "MN",
  "566": "MN",
  "567": "MN",
  "570": "SD",
  "571": "SD",
  "572": "SD",
  "573": "SD",
  "574": "SD",
  "575": "SD",
  "576": "SD",
  "577": "SD",
  "580": "ND",
  "581": "ND",
  "582": "ND",
  "583": "ND",
  "584": "ND",
  "585": "ND",
  "586": "ND",
  "587": "ND",
  "588": "ND",
  "590": "MT",
  "591": "MT",
  "592": "MT",
  "593": "MT",
  "594": "MT",
  "595": "MT",
  "596": "MT",
  "597": "MT",
  "598": "MT",
  "599": "MT",
  "600": "IL",
  "601": "IL",
  "602": "IL",
  "603": "IL",
  "604": "IL",
  "605": "IL",
  "606": "IL",
  "607": "IL",
  "608": "IL",
  "609": "IL",
  "610": "IL",
  "611": "IL",
  "612": "IL",
  "613": "IL",
  "614": "IL",
  "615": "IL",
  "616": "IL",
  "617": "IL",
  "618": "IL",
  "619": "IL",
  "620": "IL",
  "622": "IL",
  "623": "IL",
  "624": "IL",
  "625": "IL",
  "626": "IL",
  "627": "IL",
  "628": "IL",
  "629": "IL",
  "630": "MO",
  "631": "MO",
  "633": "MO",
  "634": "MO",
  "635": "MO",
  "636": "MO",
  "637": "MO",
  "638": "MO",
  "639": "MO",
  "640": "KS",
  "641": "MO",
  "644": "MO",
  "645": "MO",
  "646": "MO",
  "647": "MO",
  "648": "MO",
  "649": "MO",
  "650": "MO",
  "651": "MO",
  "652": "MO",
  "653": "MO",
  "654": "MO",
  "655": "MO",
  "656": "MO",
  "657": "MO",
  "658": "MO",
  "660": "KS",
  "661": "KS",
  "662": "KS",
  "664": "KS",
  "665": "KS",
  "666": "KS",
  "667": "KS",
  "668": "KS",
  "669": "KS",
  "670": "KS",
  "671": "KS",
  "672": "KS",
  "673": "KS",
  "674": "KS",
  "675": "KS",
  "676": "KS",
  "677": "KS",
  "678": "KS",
  "679": "KS",
  "680": "NE",
  "681": "NE",
  "683": "NE",
  "684": "NE",
  "685": "NE",
  "686": "NE",
  "687": "NE",
  "688": "NE",
  "689": "NE",
  "690": "NE",
  "691": "NE",
  "692": "NE",
  "693": "NE",
  "700": "LA",
  "701": "LA",
  "703": "LA",
  "704": "LA",
  "705": "LA",
  "706": "LA",
  "707": "LA",
  "708": "LA",
  "710": "LA",
  "711": "LA",
  "712": "LA",
  "713": "LA",
  "714": "LA",
  "716": "AR",
  "717": "AR",
  "718": "AR",
  "719": "AR",
  "720": "AR",
  "721": "AR",
  "722": "AR",
  "723": "AR",
  "724": "AR",
  "725": "AR",
  "726": "AR",
  "727": "AR",
  "728": "AR",
  "729": "AR",
  "730": "OK",
  "731": "OK",
  "733": "OK",
  "734": "OK",
  "735": "OK",
  "736": "OK",
  "737": "OK",
  "738": "OK",
  "739": "OK",
  "740": "OK",
  "741": "OK",
  "743": "OK",
  "744": "OK",
  "745": "OK",
  "746": "OK",
  "747": "OK",
  "748": "OK",
  "749": "OK",
  "750": "TX",
  "751": "TX",
  "752": "TX",
  "753": "TX",
  "754": "TX",
  "755": "TX",
  "756": "TX",
  "757": "TX",
  "758": "TX",
  "759": "TX",
  "760": "TX",
  "761": "TX",
  "762": "TX",
  "763": "TX",
  "764": "TX",
  "765": "TX",
  "766": "TX",
  "767": "TX",
  "768": "TX",
  "769": "TX",
  "770": "TX",
  "771": "TX",
  "772": "TX",
  "773": "TX",
  "774": "TX",
  "775": "TX",
  "776": "TX",
  "777": "TX",
  "778": "TX",
  "779": "TX",
  "780": "TX",
  "781": "TX",
  "782": "TX",
  "783": "TX",
  "784": "TX",
  "785": "TX",
  "786": "TX",
  "787": "TX",
  "788": "TX",
  "789": "TX",
  "790": "TX",
  "791": "TX",
  "792": "TX",
  "793": "TX",
  "794": "TX",
  "795": "TX",
  "796": "TX",
  "797": "TX",
  "798": "TX",
  "799": "TX",
  "800": "CO",
  "801": "CO",
  "802": "CO",
  "803": "CO",
  "804": "CO",
  "805": "CO",
  "806": "CO",
  "807": "CO",
  "808": "CO",
  "809": "CO",
  "810": "CO",
  "811": "CO",
  "812": "CO",
  "813": "CO",
  "814": "CO",
  "815": "CO",
  "816": "CO",
  "820": "WY",
  "821": "WY",
  "822": "WY",
  "823": "WY",
  "824": "WY",
  "825": "WY",
  "826": "WY",
  "827": "WY",
  "828": "WY",
  "829": "WY",
  "830": "WY",
  "831": "WY",
  "832": "ID",
  "833": "ID",
  "834": "ID",
  "835": "ID",
  "836": "ID",
  "837": "ID",
  "838": "ID",
  "840": "UT",
  "841": "UT",
  "842": "UT",
  "843": "UT",
  "844": "UT",
  "845": "UT",
  "846": "UT",
  "847": "UT",
  "850": "AZ",
  "851": "AZ",
  "852": "AZ",
  "853": "AZ",
  "855": "AZ",
  "856": "AZ",
  "857": "AZ",
  "859": "AZ",
  "860": "AZ",
  "863": "AZ",
  "864": "AZ",
  "865": "AZ",
  "870": "NM",
  "871": "NM",
  "872": "NM",
  "873": "NM",
  "874": "NM",
  "875": "NM",
  "877": "NM",
  "878": "NM",
  "879": "NM",
  "880": "NM",
  "881": "NM",
  "882": "NM",
  "883": "NM",
  "884": "NM",
  "889": "NV",
  "890": "NV",
  "891": "NV",
  "893": "NV",
  "894": "NV",
  "895": "NV",
  "897": "NV",
  "898": "NV",
  "900": "CA",
  "901": "CA",
  "902": "CA",
  "903": "CA",
  "904": "CA",
  "905": "CA",
  "906": "CA",
  "907": "CA",
  "908": "CA",
  "910": "CA",
  "911": "CA",
  "912": "CA",
  "913": "CA",
  "914": "CA",
  "915": "CA",
  "916": "CA",
  "917": "CA",
  "918": "CA",
  "919": "CA",
  "920": "CA",
  "921": "CA",
  "922": "CA",
  "923": "CA",
  "924": "CA",
  "925": "CA",
  "926": "CA",
  "927": "CA",
  "928": "CA",
  "930": "CA",
  "931": "CA",
  "932": "CA",
  "933": "CA",
  "934": "CA",
  "935": "CA",
  "936": "CA",
  "937": "CA",
  "938": "CA",
  "939": "CA",
  "940": "CA",
  "941": "CA",
  "943": "CA",
  "944": "CA",
  "945": "CA",
  "946": "CA",
  "947": "CA",
  "948": "CA",
  "949": "CA",
  "950": "CA",
  "951": "CA",
  "952": "CA",
  "953": "CA",
  "954": "CA",
  "955": "CA",
  "956": "CA",
  "957": "CA",
  "958": "CA",
  "959": "CA",
  "960": "CA",
  "961": "CA",
  "967": "HI",
  "968": "HI",
  "970": "OR",
  "971": "OR",
  "972": "OR",
  "973": "OR",
  "974": "OR",
  "975": "OR",
  "976": "OR",
  "977": "OR",
  "978": "OR",
  "979": "OR",
  "980": "WA",
  "981": "WA",
  "982": "WA",
  "983": "WA",
  "984": "WA",
  "985": "WA",
  "986": "WA",
  "988": "WA",
  "989": "WA",
  "990": "WA",
  "991": "WA",
  "992": "WA",
  "993": "WA",
  "994": "WA",
  "995": "AK",
  "996": "AK",
  "997": "AK",
  "998": "AK",
  "999": "AK"
};
function getStateFromZip(zip) {
  const prefix = zip.substring(0, 3);
  return ZIP_TO_STATE[prefix] || "";
}

// src/lib/marketPricingData.ts
var BASE_RATES = {
  // ===== Interior Surfaces (per sqft of paintable surface) =====
  interior: {
    walls_repaint: 1.5,
    // standard repaint, good condition
    walls_new_drywall: 1.85,
    // prime + 2 coats on fresh drywall
    walls_textured: 1.6,
    // textured (knockdown, orange peel)
    ceilings_flat: 1.65,
    // flat ceiling, overhead premium
    ceilings_textured: 1.75,
    // textured ceiling
    ceilings_vaulted: 2.2,
    // vaulted, height premium
    ceilings_popcorn_paint: 1.4
    // painting over popcorn (roller)
  },
  // ===== Trim & Millwork (per linear foot) =====
  trim: {
    baseboard_simple: 1.5,
    // 3" flat baseboard
    baseboard_detailed: 2.25,
    // 5"+ profiled baseboard
    baseboard_tall: 3,
    // 7"+ craftsman style
    crown_molding: 2.5,
    // standard crown
    crown_detailed: 3.5,
    // ornate/multi-piece crown
    chair_rail: 1.75,
    wainscoting_per_sqft: 3.5,
    // per sqft of wainscoting panel
    casing_per_linft: 1.25
    // door/window casing per lin ft
  },
  // ===== Doors (per door) =====
  doors: {
    interior_standard: 125,
    // one side, standard hollow-core
    interior_panel: 165,
    // raised panel, more detail
    interior_french: 225,
    // glass panes, cutting in
    closet_single: 85,
    closet_bifold: 135,
    closet_sliding: 150,
    pocket: 110,
    door_frame: 45,
    // per opening
    entry_door: 200,
    // exterior entry, both sides
    garage_single: 275,
    garage_double: 425
  },
  // ===== Windows (per window) =====
  windows: {
    frame_sill_simple: 55,
    // standard single window
    frame_sill_double_hung: 75,
    french_pane: 135,
    // multi-pane, lots of cutting
    bay_window: 185,
    exterior_trim: 65
    // exterior window surround
  },
  // ===== Cabinets (per set/unit) =====
  cabinets: {
    kitchen_small: 1800,
    // 10-15 door/drawer fronts
    kitchen_medium: 2800,
    // 15-25 door/drawer fronts
    kitchen_large: 4200,
    // 25-40+ door/drawer fronts
    bathroom_vanity: 450,
    laundry: 600,
    // Per sqft rate for custom sizing
    per_sqft: 12.5,
    // cabinet face per sqft
    per_door: 90,
    // per door/drawer-front equivalent (guides: $70-125 a door, drawers about half)
    kitchen_setup: 315
    // removing doors, degloss, masking the kitchen: fixed time whatever the door count
  },
  // ===== Closets (per closet) =====
  closets: {
    standard: 250,
    // walls + ceiling + shelf
    walkin_small: 400,
    walkin_large: 600
  },
  // ===== Stairways =====
  stairs: {
    walls_one_flight: 350,
    // walls along one flight
    risers_per_step: 25,
    // painting stair risers
    stringers_per_flight: 150,
    // stringer boards
    railing_simple_per_ft: 8,
    // simple handrail
    railing_spindles_per_ft: 18,
    // spindle railing per lin ft
    spindle_each: 6,
    // individual spindle/baluster
    newel_post: 45
    // per newel post
  },
  // ===== Specialty Items =====
  specialty: {
    // Fireplaces
    fireplace_brick_paint: 650,
    // paint brick surround
    fireplace_brick_whitewash: 550,
    // limewash/whitewash brick
    fireplace_stone: 750,
    // paint stone surround
    fireplace_mantel: 125,
    // mantel shelf + supports
    fireplace_full: 900,
    // surround + mantel + hearth
    // Beams & Structural
    beam_per_linft: 12,
    // exposed beam per linear foot
    beam_per_linft_vaulted: 18,
    // beam at height (scaffold/lift)
    // Built-ins
    bookcase_small: 350,
    // 3-4ft wide
    bookcase_large: 600,
    // 6ft+ wide, floor to ceiling
    shelving_unit: 275,
    // built-in shelf unit
    entertainment_center: 500,
    // Brick & Masonry
    whitewash_brick_per_sqft: 4.5,
    // German smear / limewash
    paint_brick_per_sqft: 3.75,
    paint_stone_per_sqft: 4.25,
    // Floors
    epoxy_garage_per_sqft: 6.5,
    // full system (etch + prime + coat + flake + topcoat)
    epoxy_garage_basic_per_sqft: 4.5,
    // basic solid color
    stain_concrete_per_sqft: 3.5,
    // Furniture
    // Per piece, for a REPAINT (the cheapest finish), already at the 10%-below-market basis of this file. Set from published pro prices: a dining chair
    // runs about $100-400 to refinish (Fixr, Angi, HomeAdvisor), a dresser $300-2,000 to refinish and "rarely over $600" to paint, a standard table about
    // $600 to refinish; stripping, restaining and detail are the multipliers in estimateEngine. (Earlier values sat at or under the bottom of those ranges.)
    furniture_dresser: 400,
    furniture_table_dining: 400,
    furniture_table_end: 140,
    furniture_chair: 160,
    // a dining chair; the kind of chair (arms, stool, rocker...) scales it, see CHAIR_KIND_FACTOR
    furniture_lounger: 175,
    furniture_bench: 150,
    furniture_bookcase: 325,
    furniture_nightstand: 170,
    furniture_desk: 375,
    furniture_cabinet: 375,
    // china cabinet, hutch, credenza, armoire; also the rate for a piece we have no name for
    furniture_per_sqft: 7.5,
    // custom sizing
    // Shutters
    shutter_interior: 75,
    // per panel
    shutter_exterior: 85,
    // per shutter
    // Accent work
    accent_wall_per_sqft: 2.25,
    // special color/faux finish
    accent_wall_geometric: 3.5,
    // tape patterns, geometric
    accent_wall_ombre: 4
    // gradient/ombre effect
  },
  // ===== Exterior Surfaces =====
  exterior: {
    // Siding by type (per sqft of wall)
    siding_stucco: 2.4,
    siding_wood: 2.2,
    siding_hardie: 2.1,
    siding_vinyl: 1.8,
    // rarely painted, but possible
    siding_brick: 3.25,
    // paint on brick
    siding_stone: 3.5,
    siding_aluminum: 2,
    // Trim & Details
    fascia_per_linft: 3.5,
    soffit_per_sqft: 2.25,
    gutter_per_linft: 2.5,
    corner_board_per_linft: 2.75,
    // Railings
    railing_simple_per_linft: 10,
    railing_spindle_per_linft: 22,
    railing_cable_per_linft: 8,
    // Decks & Fences
    deck_stain_per_sqft: 3.5,
    deck_paint_per_sqft: 4,
    fence_per_linft_6ft: 8.5,
    // 6ft privacy fence, both sides
    fence_per_linft_4ft: 6,
    // 4ft picket fence, both sides
    fence_per_linft_chain: 0,
    // can't paint chain link
    // Other
    foundation_per_linft: 5.5,
    // exposed foundation, 2ft band
    window_trim_each: 65,
    overhang_per_sqft: 2.5
    // patio cover / overhang
  },
  // ===== Prep Work =====
  prep: {
    prime_new_drywall_per_sqft: 0.55,
    prime_stained_wood_per_sqft: 0.85,
    // degloss + prime
    prime_bare_wood_per_sqft: 0.65,
    wallpaper_removal_per_sqft: 2.25,
    // remove + prep wall
    popcorn_removal_per_sqft: 2.5,
    // scrape + skim + prime
    texture_repair_per_sqft: 1.75,
    drywall_patch_small: 65,
    // per patch, < 6"
    drywall_patch_medium: 125,
    // per patch, 6"-24"
    drywall_patch_large: 275,
    // per patch, 24"+
    caulking_per_linft: 1.25,
    wood_rot_repair_minor: 150,
    // per area, small patches
    wood_rot_repair_moderate: 400,
    // per area
    wood_rot_repair_major: 800,
    // per area, structural
    power_washing: 0.25,
    // per sqft of surface
    power_washing_minimum: 250,
    // minimum charge
    sanding_degloss_per_sqft: 0.75,
    lead_paint_test: 150,
    lead_encapsulation_per_sqft: 3.5,
    mold_treatment_per_sqft: 4
  },
  // ===== Material Costs (included in rates above, but useful for transparency) =====
  materials: {
    paint_per_gallon_standard: 45,
    // ~400 sqft coverage per gallon
    paint_per_gallon_premium: 65,
    primer_per_gallon: 35,
    stain_per_gallon: 50,
    epoxy_per_gallon: 75,
    caulk_per_tube: 6,
    painters_tape_per_roll: 7
  }
};
var REGIONAL_MULTIPLIERS = {
  // ----- California -----
  "900": { multiplier: 1.45, market: "Los Angeles" },
  "901": { multiplier: 1.45, market: "Los Angeles" },
  "902": { multiplier: 1.4, market: "Inglewood/LA" },
  "903": { multiplier: 1.4, market: "Inglewood/LA" },
  "904": { multiplier: 1.35, market: "Santa Monica" },
  "905": { multiplier: 1.35, market: "Torrance" },
  "906": { multiplier: 1.35, market: "Whittier" },
  "907": { multiplier: 1.3, market: "Long Beach" },
  "908": { multiplier: 1.3, market: "Long Beach" },
  "910": { multiplier: 1.35, market: "Pasadena" },
  "911": { multiplier: 1.35, market: "Pasadena" },
  "912": { multiplier: 1.3, market: "Glendale" },
  "913": { multiplier: 1.25, market: "San Fernando Valley" },
  "914": { multiplier: 1.25, market: "Van Nuys" },
  "915": { multiplier: 1.2, market: "Burbank" },
  "916": { multiplier: 1.15, market: "San Bernardino" },
  "917": { multiplier: 1.1, market: "San Bernardino" },
  "918": { multiplier: 1.15, market: "Alhambra" },
  "919": { multiplier: 1.2, market: "San Diego North" },
  "920": { multiplier: 1.25, market: "San Diego" },
  "921": { multiplier: 1.25, market: "San Diego" },
  "922": { multiplier: 1.15, market: "Palm Springs" },
  "923": { multiplier: 1.1, market: "San Bernardino/Riverside" },
  "924": { multiplier: 1.1, market: "San Bernardino" },
  "925": { multiplier: 1.1, market: "Riverside" },
  "926": { multiplier: 1.3, market: "Santa Ana/OC" },
  "927": { multiplier: 1.35, market: "Orange County" },
  "928": { multiplier: 1.3, market: "Anaheim" },
  "930": { multiplier: 1.15, market: "Oxnard/Ventura" },
  "931": { multiplier: 1.2, market: "Santa Barbara" },
  "932": { multiplier: 1, market: "Bakersfield" },
  "933": { multiplier: 1, market: "Bakersfield" },
  "934": { multiplier: 1.15, market: "Santa Barbara" },
  "935": { multiplier: 1, market: "Mojave" },
  "936": { multiplier: 1, market: "Fresno" },
  "937": { multiplier: 1, market: "Fresno" },
  "939": { multiplier: 1.15, market: "Salinas" },
  "940": { multiplier: 1.5, market: "San Francisco" },
  "941": { multiplier: 1.5, market: "San Francisco" },
  "942": { multiplier: 1.45, market: "Sacramento" },
  "943": { multiplier: 1.4, market: "Palo Alto" },
  "944": { multiplier: 1.4, market: "San Mateo" },
  "945": { multiplier: 1.4, market: "Oakland" },
  "946": { multiplier: 1.4, market: "Oakland" },
  "947": { multiplier: 1.35, market: "Berkeley" },
  "948": { multiplier: 1.3, market: "Richmond" },
  "949": { multiplier: 1.35, market: "San Rafael" },
  "950": { multiplier: 1.35, market: "San Jose" },
  "951": { multiplier: 1.35, market: "San Jose" },
  "952": { multiplier: 1.1, market: "Stockton" },
  "953": { multiplier: 1.1, market: "Stockton" },
  "954": { multiplier: 1.25, market: "Santa Rosa" },
  "955": { multiplier: 1, market: "Eureka" },
  "956": { multiplier: 1.1, market: "Sacramento" },
  "957": { multiplier: 1.1, market: "Sacramento" },
  "958": { multiplier: 1.1, market: "Sacramento" },
  "959": { multiplier: 1, market: "Marysville" },
  "960": { multiplier: 1, market: "Redding" },
  "961": { multiplier: 1, market: "Reno area" },
  // ----- New York -----
  "100": { multiplier: 1.55, market: "New York City" },
  "101": { multiplier: 1.55, market: "New York City" },
  "102": { multiplier: 1.55, market: "New York City" },
  "103": { multiplier: 1.45, market: "Staten Island" },
  "104": { multiplier: 1.5, market: "Bronx" },
  "105": { multiplier: 1.4, market: "Westchester" },
  "106": { multiplier: 1.4, market: "White Plains" },
  "107": { multiplier: 1.35, market: "Yonkers" },
  "108": { multiplier: 1.3, market: "New Rochelle" },
  "109": { multiplier: 1.25, market: "Suffern" },
  "110": { multiplier: 1.45, market: "Queens" },
  "111": { multiplier: 1.5, market: "Brooklyn" },
  "112": { multiplier: 1.5, market: "Brooklyn" },
  "113": { multiplier: 1.45, market: "Flushing" },
  "114": { multiplier: 1.4, market: "Jamaica" },
  "115": { multiplier: 1.35, market: "Floral Park" },
  "116": { multiplier: 1.35, market: "Far Rockaway" },
  "117": { multiplier: 1.35, market: "Long Island" },
  "118": { multiplier: 1.35, market: "Hicksville" },
  "119": { multiplier: 1.3, market: "Long Island" },
  // ----- New York (upstate) -----
  "120": { multiplier: 1.05, market: "Albany" },
  "121": { multiplier: 1.05, market: "Albany" },
  "122": { multiplier: 1, market: "Albany" },
  "130": { multiplier: 0.95, market: "Syracuse" },
  "131": { multiplier: 0.95, market: "Syracuse" },
  "140": { multiplier: 0.9, market: "Buffalo" },
  "141": { multiplier: 0.9, market: "Buffalo" },
  "143": { multiplier: 0.85, market: "Niagara Falls" },
  "144": { multiplier: 0.9, market: "Rochester" },
  "145": { multiplier: 0.9, market: "Rochester" },
  "146": { multiplier: 0.9, market: "Rochester" },
  "148": { multiplier: 0.85, market: "Elmira" },
  // ----- New Jersey -----
  "070": { multiplier: 1.35, market: "Newark" },
  "071": { multiplier: 1.35, market: "Newark" },
  "072": { multiplier: 1.3, market: "Elizabeth" },
  "073": { multiplier: 1.3, market: "Jersey City" },
  "074": { multiplier: 1.25, market: "Paterson" },
  "075": { multiplier: 1.25, market: "Paterson" },
  "076": { multiplier: 1.25, market: "Hackensack" },
  "077": { multiplier: 1.25, market: "Red Bank" },
  "078": { multiplier: 1.2, market: "Dover" },
  "079": { multiplier: 1.15, market: "Summit" },
  "080": { multiplier: 1.15, market: "South Jersey" },
  "081": { multiplier: 1.1, market: "Camden" },
  "082": { multiplier: 1.1, market: "South Jersey" },
  "083": { multiplier: 1.1, market: "Atlantic City" },
  "085": { multiplier: 1.15, market: "Trenton" },
  "086": { multiplier: 1.15, market: "Trenton" },
  "087": { multiplier: 1.2, market: "Lakewood" },
  "088": { multiplier: 1.15, market: "New Brunswick" },
  "089": { multiplier: 1.15, market: "New Brunswick" },
  // ----- Massachusetts -----
  "010": { multiplier: 1.1, market: "Springfield" },
  "011": { multiplier: 1.1, market: "Springfield" },
  "012": { multiplier: 1.05, market: "Pittsfield" },
  "013": { multiplier: 1.1, market: "Greenfield" },
  "014": { multiplier: 1.15, market: "Worcester" },
  "015": { multiplier: 1.15, market: "Worcester" },
  "016": { multiplier: 1.15, market: "Worcester" },
  "017": { multiplier: 1.2, market: "Framingham" },
  "018": { multiplier: 1.25, market: "Woburn" },
  "019": { multiplier: 1.25, market: "Lynn" },
  "020": { multiplier: 1.4, market: "Boston" },
  "021": { multiplier: 1.4, market: "Boston" },
  "022": { multiplier: 1.3, market: "Boston" },
  "023": { multiplier: 1.25, market: "Brockton" },
  "024": { multiplier: 1.25, market: "Lexington" },
  "025": { multiplier: 1.2, market: "Buzzards Bay" },
  "026": { multiplier: 1.25, market: "Cape Cod" },
  "027": { multiplier: 1.2, market: "New Bedford" },
  // ----- Connecticut -----
  "060": { multiplier: 1.25, market: "Hartford" },
  "061": { multiplier: 1.25, market: "Hartford" },
  "062": { multiplier: 1.2, market: "Willimantic" },
  "063": { multiplier: 1.25, market: "New London" },
  "064": { multiplier: 1.2, market: "Meriden" },
  "065": { multiplier: 1.25, market: "New Haven" },
  "066": { multiplier: 1.3, market: "Bridgeport" },
  "067": { multiplier: 1.25, market: "Waterbury" },
  "068": { multiplier: 1.35, market: "Stamford" },
  "069": { multiplier: 1.3, market: "Danbury" },
  // ----- Pennsylvania -----
  "150": { multiplier: 1, market: "Pittsburgh" },
  "151": { multiplier: 1, market: "Pittsburgh" },
  "152": { multiplier: 1, market: "Pittsburgh" },
  "160": { multiplier: 0.85, market: "New Castle" },
  "161": { multiplier: 0.85, market: "New Castle" },
  "170": { multiplier: 0.95, market: "Harrisburg" },
  "171": { multiplier: 0.95, market: "Harrisburg" },
  "175": { multiplier: 0.95, market: "Lancaster" },
  "176": { multiplier: 0.9, market: "Lancaster" },
  "180": { multiplier: 1, market: "Lehigh Valley" },
  "181": { multiplier: 1, market: "Allentown" },
  "185": { multiplier: 0.9, market: "Scranton" },
  "186": { multiplier: 0.9, market: "Scranton" },
  "190": { multiplier: 1.2, market: "Philadelphia" },
  "191": { multiplier: 1.2, market: "Philadelphia" },
  // ----- Washington DC / Virginia / Maryland -----
  "200": { multiplier: 1.35, market: "Washington DC" },
  "201": { multiplier: 1.35, market: "Washington DC" },
  "202": { multiplier: 1.35, market: "Washington DC" },
  "203": { multiplier: 1.3, market: "DC Southeast" },
  "204": { multiplier: 1.3, market: "DC Northwest" },
  "205": { multiplier: 1.3, market: "DC" },
  "206": { multiplier: 1.3, market: "Southern MD" },
  "207": { multiplier: 1.25, market: "Southern MD" },
  "208": { multiplier: 1.3, market: "Suburban MD" },
  "209": { multiplier: 1.25, market: "Silver Spring" },
  "210": { multiplier: 1.2, market: "Baltimore" },
  "211": { multiplier: 1.2, market: "Baltimore" },
  "212": { multiplier: 1.2, market: "Baltimore" },
  "220": { multiplier: 1.3, market: "Northern Virginia" },
  "221": { multiplier: 1.3, market: "Arlington" },
  "222": { multiplier: 1.3, market: "Arlington" },
  "223": { multiplier: 1.25, market: "Alexandria" },
  "225": { multiplier: 1.1, market: "Fredericksburg" },
  "226": { multiplier: 1.15, market: "Winchester" },
  "230": { multiplier: 1.05, market: "Richmond" },
  "231": { multiplier: 1.05, market: "Richmond" },
  "232": { multiplier: 1.05, market: "Richmond" },
  "233": { multiplier: 1, market: "Norfolk" },
  "234": { multiplier: 1, market: "Virginia Beach" },
  "236": { multiplier: 1, market: "Newport News" },
  "240": { multiplier: 0.9, market: "Roanoke" },
  // ----- Florida -----
  "320": { multiplier: 1, market: "Jacksonville" },
  "321": { multiplier: 0.95, market: "Daytona Beach" },
  "322": { multiplier: 0.95, market: "Gainesville" },
  "323": { multiplier: 0.95, market: "Tallahassee" },
  "324": { multiplier: 0.9, market: "Panama City" },
  "325": { multiplier: 0.9, market: "Pensacola" },
  "326": { multiplier: 0.95, market: "Gainesville" },
  "327": { multiplier: 1, market: "Orlando" },
  "328": { multiplier: 1, market: "Orlando" },
  "329": { multiplier: 1, market: "Melbourne" },
  "330": { multiplier: 1.2, market: "Miami" },
  "331": { multiplier: 1.2, market: "Miami" },
  "332": { multiplier: 1.2, market: "Miami" },
  "333": { multiplier: 1.2, market: "Fort Lauderdale" },
  "334": { multiplier: 1.15, market: "West Palm Beach" },
  "335": { multiplier: 1.05, market: "Tampa" },
  "336": { multiplier: 1.05, market: "Tampa" },
  "337": { multiplier: 1.05, market: "St Petersburg" },
  "338": { multiplier: 1, market: "Lakeland" },
  "339": { multiplier: 1.1, market: "Fort Myers" },
  "340": { multiplier: 1.15, market: "Palm Beach" },
  "341": { multiplier: 1.15, market: "Naples" },
  "342": { multiplier: 1, market: "Manasota" },
  "344": { multiplier: 1.05, market: "Sarasota" },
  "346": { multiplier: 1.05, market: "Tampa" },
  "347": { multiplier: 1, market: "Orlando area" },
  // ----- Texas -----
  "750": { multiplier: 1, market: "Dallas" },
  "751": { multiplier: 1, market: "Dallas" },
  "752": { multiplier: 1, market: "Dallas" },
  "753": { multiplier: 0.95, market: "Dallas suburbs" },
  "754": { multiplier: 0.9, market: "Greenville" },
  "755": { multiplier: 0.85, market: "Texarkana" },
  "756": { multiplier: 0.85, market: "Longview" },
  "757": { multiplier: 0.85, market: "Tyler" },
  "760": { multiplier: 0.95, market: "Fort Worth" },
  "761": { multiplier: 0.95, market: "Fort Worth" },
  "762": { multiplier: 0.95, market: "Denton" },
  "763": { multiplier: 0.9, market: "Wichita Falls" },
  "764": { multiplier: 0.85, market: "Abilene" },
  "765": { multiplier: 0.9, market: "Waco" },
  "766": { multiplier: 0.9, market: "Waco" },
  "767": { multiplier: 0.85, market: "Waco" },
  "768": { multiplier: 0.85, market: "Brownwood" },
  "769": { multiplier: 0.85, market: "San Angelo" },
  "770": { multiplier: 1.05, market: "Houston" },
  "771": { multiplier: 1.05, market: "Houston" },
  "772": { multiplier: 1.05, market: "Houston" },
  "773": { multiplier: 1, market: "Houston suburbs" },
  "774": { multiplier: 0.95, market: "Houston suburbs" },
  "775": { multiplier: 0.95, market: "Galveston" },
  "776": { multiplier: 0.9, market: "Beaumont" },
  "777": { multiplier: 0.9, market: "Beaumont" },
  "778": { multiplier: 0.85, market: "Bryan" },
  "779": { multiplier: 0.85, market: "Victoria" },
  "780": { multiplier: 0.95, market: "San Antonio" },
  "781": { multiplier: 0.95, market: "San Antonio" },
  "782": { multiplier: 0.95, market: "San Antonio" },
  "783": { multiplier: 0.85, market: "Corpus Christi" },
  "784": { multiplier: 0.85, market: "Corpus Christi" },
  "785": { multiplier: 0.8, market: "McAllen" },
  "786": { multiplier: 1, market: "Austin" },
  "787": { multiplier: 1.05, market: "Austin" },
  "788": { multiplier: 0.85, market: "Del Rio" },
  "789": { multiplier: 0.8, market: "Lubbock" },
  "790": { multiplier: 0.8, market: "Amarillo" },
  "791": { multiplier: 0.8, market: "Amarillo" },
  "792": { multiplier: 0.8, market: "Midland/Odessa" },
  "793": { multiplier: 0.8, market: "Lubbock" },
  "794": { multiplier: 0.8, market: "Lubbock" },
  "795": { multiplier: 0.8, market: "Abilene" },
  "796": { multiplier: 0.8, market: "Abilene" },
  "797": { multiplier: 0.85, market: "Midland" },
  "798": { multiplier: 0.85, market: "El Paso" },
  "799": { multiplier: 0.85, market: "El Paso" },
  // ----- Illinois -----
  "600": { multiplier: 1.2, market: "Chicago" },
  "601": { multiplier: 1.15, market: "Chicago suburbs" },
  "602": { multiplier: 1.15, market: "Evanston" },
  "603": { multiplier: 1.15, market: "Oak Park" },
  "604": { multiplier: 1.1, market: "Aurora" },
  "605": { multiplier: 1.1, market: "South suburbs" },
  "606": { multiplier: 1.2, market: "Chicago" },
  "607": { multiplier: 1.1, market: "Chicago suburbs" },
  "608": { multiplier: 1.1, market: "Chicago suburbs" },
  "610": { multiplier: 0.95, market: "Rockford" },
  "611": { multiplier: 0.9, market: "Rockford" },
  "612": { multiplier: 0.85, market: "Rock Island" },
  "613": { multiplier: 0.85, market: "LaSalle" },
  "614": { multiplier: 0.85, market: "Galesburg" },
  "615": { multiplier: 0.9, market: "Peoria" },
  "616": { multiplier: 0.9, market: "Peoria" },
  "617": { multiplier: 0.85, market: "Bloomington" },
  "618": { multiplier: 0.85, market: "Champaign" },
  "619": { multiplier: 0.85, market: "Champaign" },
  "620": { multiplier: 0.85, market: "Springfield" },
  "622": { multiplier: 0.8, market: "East St Louis" },
  "623": { multiplier: 0.85, market: "Quincy" },
  "624": { multiplier: 0.8, market: "Effingham" },
  "625": { multiplier: 0.85, market: "Springfield" },
  "626": { multiplier: 0.85, market: "Springfield" },
  "627": { multiplier: 0.85, market: "Springfield" },
  "628": { multiplier: 0.8, market: "Centralia" },
  "629": { multiplier: 0.8, market: "Carbondale" },
  // ----- Washington State -----
  "980": { multiplier: 1.4, market: "Seattle" },
  "981": { multiplier: 1.4, market: "Seattle" },
  "982": { multiplier: 1.25, market: "Everett" },
  "983": { multiplier: 1.2, market: "Tacoma" },
  "984": { multiplier: 1.25, market: "Tacoma" },
  "985": { multiplier: 1.2, market: "Olympia" },
  "986": { multiplier: 1.15, market: "Portland/Vancouver WA" },
  "988": { multiplier: 0.95, market: "Wenatchee" },
  "989": { multiplier: 0.95, market: "Yakima" },
  "990": { multiplier: 0.95, market: "Spokane" },
  "991": { multiplier: 0.95, market: "Spokane" },
  "992": { multiplier: 0.9, market: "Spokane" },
  "993": { multiplier: 0.9, market: "Richland" },
  "994": { multiplier: 0.9, market: "Clarkston" },
  // ----- Oregon -----
  "970": { multiplier: 1.15, market: "Portland" },
  "971": { multiplier: 1.15, market: "Portland" },
  "972": { multiplier: 1.15, market: "Portland" },
  "973": { multiplier: 1.05, market: "Salem" },
  "974": { multiplier: 1.05, market: "Eugene" },
  "975": { multiplier: 0.95, market: "Medford" },
  "976": { multiplier: 0.9, market: "Klamath Falls" },
  "977": { multiplier: 0.9, market: "Bend" },
  "978": { multiplier: 0.9, market: "Pendleton" },
  "979": { multiplier: 0.9, market: "Boise area" },
  // ----- Colorado -----
  "800": { multiplier: 1.15, market: "Denver" },
  "801": { multiplier: 1.15, market: "Denver" },
  "802": { multiplier: 1.15, market: "Denver" },
  "803": { multiplier: 1.1, market: "Boulder" },
  "804": { multiplier: 1.05, market: "Denver suburbs" },
  "805": { multiplier: 1.1, market: "Longmont" },
  "806": { multiplier: 0.95, market: "Colorado Springs" },
  "807": { multiplier: 0.95, market: "Colorado Springs" },
  "808": { multiplier: 0.9, market: "Colorado Springs" },
  "809": { multiplier: 0.9, market: "Pueblo" },
  "810": { multiplier: 0.9, market: "Pueblo" },
  "811": { multiplier: 1, market: "Alamosa" },
  "812": { multiplier: 1, market: "Salida" },
  "813": { multiplier: 1, market: "Durango" },
  "814": { multiplier: 1.05, market: "Grand Junction" },
  "815": { multiplier: 1, market: "Grand Junction" },
  "816": { multiplier: 1, market: "Glenwood Springs" },
  // ----- Arizona -----
  "850": { multiplier: 1.05, market: "Phoenix" },
  "851": { multiplier: 1.05, market: "Phoenix" },
  "852": { multiplier: 1.05, market: "Mesa/Phoenix" },
  "853": { multiplier: 1, market: "Chandler" },
  "855": { multiplier: 0.95, market: "Globe" },
  "856": { multiplier: 1, market: "Tucson" },
  "857": { multiplier: 1, market: "Tucson" },
  "859": { multiplier: 0.95, market: "Show Low" },
  "860": { multiplier: 0.95, market: "Flagstaff" },
  "863": { multiplier: 1, market: "Prescott" },
  "864": { multiplier: 0.95, market: "Kingman" },
  "865": { multiplier: 0.95, market: "Yuma" },
  // ----- Nevada -----
  "889": { multiplier: 1.1, market: "Las Vegas" },
  "890": { multiplier: 1.1, market: "Las Vegas" },
  "891": { multiplier: 1.1, market: "Las Vegas" },
  "893": { multiplier: 0.95, market: "Ely" },
  "894": { multiplier: 1.1, market: "Reno" },
  "895": { multiplier: 1.1, market: "Reno" },
  // ----- Georgia -----
  "300": { multiplier: 1.05, market: "Atlanta" },
  "301": { multiplier: 1.05, market: "Atlanta" },
  "302": { multiplier: 1.05, market: "Atlanta" },
  "303": { multiplier: 1.05, market: "Atlanta" },
  "304": { multiplier: 0.95, market: "Statesboro" },
  "305": { multiplier: 0.9, market: "Gainesville" },
  "306": { multiplier: 0.85, market: "Athens" },
  "307": { multiplier: 0.85, market: "Chattanooga area" },
  "308": { multiplier: 0.85, market: "Augusta" },
  "309": { multiplier: 0.85, market: "Augusta" },
  "310": { multiplier: 0.85, market: "Macon" },
  "311": { multiplier: 0.85, market: "Atlanta suburbs" },
  "312": { multiplier: 0.85, market: "Macon" },
  "313": { multiplier: 0.85, market: "Savannah" },
  "314": { multiplier: 0.85, market: "Savannah" },
  "315": { multiplier: 0.8, market: "Waycross" },
  "316": { multiplier: 0.8, market: "Valdosta" },
  "317": { multiplier: 0.85, market: "Albany" },
  "318": { multiplier: 0.85, market: "Columbus" },
  "319": { multiplier: 0.85, market: "Columbus" },
  // ----- North Carolina -----
  "270": { multiplier: 0.95, market: "Greensboro" },
  "271": { multiplier: 0.95, market: "Winston-Salem" },
  "272": { multiplier: 0.95, market: "Greensboro" },
  "273": { multiplier: 0.95, market: "Greensboro" },
  "274": { multiplier: 0.95, market: "Greensboro" },
  "275": { multiplier: 1, market: "Raleigh" },
  "276": { multiplier: 1, market: "Raleigh" },
  "277": { multiplier: 1, market: "Durham" },
  "278": { multiplier: 0.9, market: "Rocky Mount" },
  "279": { multiplier: 0.85, market: "Elizabeth City" },
  "280": { multiplier: 1, market: "Charlotte" },
  "281": { multiplier: 1, market: "Charlotte" },
  "282": { multiplier: 1, market: "Charlotte" },
  "283": { multiplier: 0.9, market: "Fayetteville" },
  "284": { multiplier: 0.85, market: "Wilmington" },
  "285": { multiplier: 0.9, market: "Kinston" },
  "286": { multiplier: 0.85, market: "Hickory" },
  "287": { multiplier: 0.9, market: "Asheville" },
  "288": { multiplier: 0.9, market: "Asheville" },
  "289": { multiplier: 0.85, market: "Hendersonville" },
  // ----- Tennessee -----
  "370": { multiplier: 0.9, market: "Nashville" },
  "371": { multiplier: 0.9, market: "Nashville" },
  "372": { multiplier: 0.9, market: "Nashville" },
  "373": { multiplier: 0.85, market: "Chattanooga" },
  "374": { multiplier: 0.85, market: "Chattanooga" },
  "375": { multiplier: 0.8, market: "Johnson City" },
  "376": { multiplier: 0.8, market: "Johnson City" },
  "377": { multiplier: 0.85, market: "Knoxville" },
  "378": { multiplier: 0.85, market: "Knoxville" },
  "379": { multiplier: 0.8, market: "Knoxville" },
  "380": { multiplier: 0.85, market: "Memphis" },
  "381": { multiplier: 0.85, market: "Memphis" },
  "382": { multiplier: 0.8, market: "McKenzie" },
  "383": { multiplier: 0.8, market: "Jackson" },
  "384": { multiplier: 0.8, market: "Columbia" },
  "385": { multiplier: 0.8, market: "Cookeville" },
  // ----- Ohio -----
  "430": { multiplier: 0.9, market: "Columbus" },
  "431": { multiplier: 0.9, market: "Columbus" },
  "432": { multiplier: 0.9, market: "Columbus" },
  "433": { multiplier: 0.85, market: "Marion" },
  "434": { multiplier: 0.85, market: "Toledo" },
  "435": { multiplier: 0.85, market: "Toledo" },
  "436": { multiplier: 0.85, market: "Toledo" },
  "437": { multiplier: 0.85, market: "Zanesville" },
  "438": { multiplier: 0.8, market: "Zanesville" },
  "439": { multiplier: 0.8, market: "Steubenville" },
  "440": { multiplier: 0.9, market: "Cleveland" },
  "441": { multiplier: 0.9, market: "Cleveland" },
  "442": { multiplier: 0.85, market: "Akron" },
  "443": { multiplier: 0.85, market: "Akron" },
  "444": { multiplier: 0.85, market: "Youngstown" },
  "445": { multiplier: 0.85, market: "Youngstown" },
  "446": { multiplier: 0.85, market: "Canton" },
  "447": { multiplier: 0.8, market: "Canton" },
  "448": { multiplier: 0.8, market: "Mansfield" },
  "449": { multiplier: 0.8, market: "Mansfield" },
  "450": { multiplier: 0.9, market: "Cincinnati" },
  "451": { multiplier: 0.9, market: "Cincinnati" },
  "452": { multiplier: 0.9, market: "Cincinnati" },
  "453": { multiplier: 0.85, market: "Dayton" },
  "454": { multiplier: 0.85, market: "Dayton" },
  "455": { multiplier: 0.85, market: "Springfield" },
  "456": { multiplier: 0.8, market: "Chillicothe" },
  "457": { multiplier: 0.8, market: "Athens" },
  "458": { multiplier: 0.85, market: "Lima" },
  "459": { multiplier: 0.85, market: "Cincinnati area" },
  // ----- Michigan -----
  "480": { multiplier: 0.95, market: "Detroit suburbs" },
  "481": { multiplier: 0.95, market: "Ann Arbor" },
  "482": { multiplier: 0.9, market: "Detroit" },
  "483": { multiplier: 0.9, market: "Detroit" },
  "484": { multiplier: 0.9, market: "Flint" },
  "485": { multiplier: 0.85, market: "Flint" },
  "486": { multiplier: 0.85, market: "Saginaw" },
  "487": { multiplier: 0.8, market: "Bay City" },
  "488": { multiplier: 0.8, market: "Lansing" },
  "489": { multiplier: 0.8, market: "Lansing" },
  "490": { multiplier: 0.85, market: "Kalamazoo" },
  "491": { multiplier: 0.85, market: "Kalamazoo" },
  "492": { multiplier: 0.8, market: "Jackson" },
  "493": { multiplier: 0.85, market: "Grand Rapids" },
  "494": { multiplier: 0.85, market: "Grand Rapids" },
  "495": { multiplier: 0.8, market: "Grand Rapids" },
  "496": { multiplier: 0.8, market: "Traverse City" },
  "497": { multiplier: 0.75, market: "Gaylord" },
  "498": { multiplier: 0.75, market: "Iron Mountain" },
  "499": { multiplier: 0.75, market: "Iron Mountain" },
  // ----- Minnesota -----
  "550": { multiplier: 1.05, market: "Minneapolis" },
  "551": { multiplier: 1.05, market: "St Paul" },
  "553": { multiplier: 1, market: "Minneapolis suburbs" },
  "554": { multiplier: 1, market: "Minneapolis suburbs" },
  "555": { multiplier: 1, market: "Minneapolis suburbs" },
  "556": { multiplier: 0.85, market: "Duluth" },
  "557": { multiplier: 0.85, market: "Duluth" },
  "558": { multiplier: 0.8, market: "Duluth" },
  "559": { multiplier: 0.85, market: "Rochester" },
  "560": { multiplier: 0.8, market: "Mankato" },
  "561": { multiplier: 0.8, market: "Windom" },
  "562": { multiplier: 0.8, market: "Willmar" },
  "563": { multiplier: 0.8, market: "St Cloud" },
  "564": { multiplier: 0.8, market: "Brainerd" },
  "565": { multiplier: 0.75, market: "Detroit Lakes" },
  "566": { multiplier: 0.75, market: "Bemidji" },
  "567": { multiplier: 0.75, market: "Thief River Falls" },
  // ----- Missouri -----
  "630": { multiplier: 0.9, market: "St Louis" },
  "631": { multiplier: 0.9, market: "St Louis" },
  "634": { multiplier: 0.85, market: "Quincy area" },
  "635": { multiplier: 0.8, market: "Kirksville" },
  "636": { multiplier: 0.8, market: "Flat River" },
  "637": { multiplier: 0.8, market: "Cape Girardeau" },
  "638": { multiplier: 0.8, market: "Sikeston" },
  "639": { multiplier: 0.8, market: "Poplar Bluff" },
  "640": { multiplier: 0.9, market: "Kansas City" },
  "641": { multiplier: 0.9, market: "Kansas City" },
  "644": { multiplier: 0.85, market: "St Joseph" },
  "645": { multiplier: 0.8, market: "St Joseph" },
  "646": { multiplier: 0.8, market: "Chillicothe" },
  "647": { multiplier: 0.8, market: "Harrisonville" },
  "648": { multiplier: 0.85, market: "Joplin" },
  "650": { multiplier: 0.8, market: "Jefferson City" },
  "651": { multiplier: 0.8, market: "Jefferson City" },
  "652": { multiplier: 0.85, market: "Columbia" },
  "653": { multiplier: 0.8, market: "Sedalia" },
  "654": { multiplier: 0.8, market: "Rolla" },
  "655": { multiplier: 0.8, market: "Springfield" },
  "656": { multiplier: 0.8, market: "Springfield" },
  "657": { multiplier: 0.8, market: "Springfield" },
  "658": { multiplier: 0.8, market: "Springfield" },
  // ----- Hawaii -----
  "967": { multiplier: 1.55, market: "Honolulu" },
  "968": { multiplier: 1.55, market: "Honolulu" },
  // ----- Alaska -----
  "995": { multiplier: 1.4, market: "Anchorage" },
  "996": { multiplier: 1.4, market: "Anchorage" },
  "997": { multiplier: 1.45, market: "Fairbanks" },
  "998": { multiplier: 1.45, market: "Juneau" },
  "999": { multiplier: 1.5, market: "Ketchikan" },
  // ----- Metros that previously fell through to "National Average" -----
  "352": { multiplier: 0.9, market: "Birmingham" },
  "392": { multiplier: 0.8, market: "Jackson" },
  "402": { multiplier: 0.9, market: "Louisville" },
  "462": { multiplier: 0.88, market: "Indianapolis" },
  "532": { multiplier: 0.95, market: "Milwaukee" },
  "571": { multiplier: 0.85, market: "Sioux Falls" },
  "581": { multiplier: 0.85, market: "Fargo" },
  "591": { multiplier: 0.92, market: "Billings" },
  "681": { multiplier: 0.88, market: "Omaha" },
  "701": { multiplier: 0.95, market: "New Orleans" },
  "722": { multiplier: 0.82, market: "Little Rock" },
  "731": { multiplier: 0.85, market: "Oklahoma City" },
  "820": { multiplier: 0.92, market: "Cheyenne" },
  "837": { multiplier: 0.95, market: "Boise" },
  "840": { multiplier: 1, market: "Salt Lake City" },
  "841": { multiplier: 1, market: "Salt Lake City" },
  "871": { multiplier: 0.92, market: "Albuquerque" },
  "041": { multiplier: 1.05, market: "Portland ME" },
  "054": { multiplier: 1.05, market: "Burlington VT" },
  "294": { multiplier: 1, market: "Charleston SC" },
  "291": { multiplier: 0.92, market: "Columbia SC" }
};
var STATE_FALLBACK_MULTIPLIERS = {
  AL: 0.88,
  AR: 0.82,
  AZ: 1.02,
  CA: 1.2,
  CO: 1.1,
  CT: 1.25,
  DC: 1.35,
  DE: 1.1,
  FL: 1.05,
  GA: 0.98,
  HI: 1.55,
  IA: 0.86,
  ID: 0.95,
  IL: 1,
  IN: 0.88,
  KS: 0.86,
  KY: 0.88,
  LA: 0.92,
  MA: 1.25,
  MD: 1.15,
  ME: 1.02,
  MI: 0.9,
  MN: 0.98,
  MO: 0.88,
  MS: 0.8,
  MT: 0.92,
  NC: 0.95,
  ND: 0.85,
  NE: 0.88,
  NH: 1.1,
  NJ: 1.2,
  NM: 0.92,
  NV: 1.05,
  NY: 1.1,
  OH: 0.9,
  OK: 0.85,
  OR: 1.1,
  PA: 1,
  RI: 1.15,
  SC: 0.94,
  SD: 0.85,
  TN: 0.92,
  TX: 0.98,
  UT: 1,
  VA: 1.05,
  VT: 1.05,
  WA: 1.15,
  WI: 0.94,
  WV: 0.82,
  WY: 0.92,
  AK: 1.42
};
function getRegionalMultiplier(zipCode) {
  const prefix = zipCode.substring(0, 3);
  const exact = REGIONAL_MULTIPLIERS[prefix];
  if (exact) return exact;
  const state = getStateFromZip(zipCode);
  const stateLevel = state ? STATE_FALLBACK_MULTIPLIERS[state] : void 0;
  if (stateLevel) return { multiplier: stateLevel, market: `${state} (statewide average)` };
  return { multiplier: 1, market: "National Average" };
}

// src/lib/pricing/resolvedBaseRates.ts
init_define_import_meta_env();

// src/lib/pricing/referenceLibrary.ts
init_define_import_meta_env();

// src/lib/pricingData.ts
init_define_import_meta_env();
var LABOR_RATES = {
  // ---- Interior Walls ----
  interiorWalls: {
    repaintGoodCondition: { low: 1.5, mid: 2, high: 3, unit: "perSqFt" },
    repaintFairCondition: { low: 2, mid: 2.75, high: 3.75, unit: "perSqFt" },
    repaintPoorCondition: { low: 2.75, mid: 3.5, high: 5, unit: "perSqFt" },
    newDrywall: { low: 1.75, mid: 2.5, high: 3.5, unit: "perSqFt" },
    accentWall: { low: 2, mid: 3, high: 5, unit: "perSqFt" },
    texturedWalls: { low: 2, mid: 2.75, high: 4, unit: "perSqFt" }
  },
  // ---- Ceilings ----
  ceilings: {
    flat: { low: 1, mid: 1.5, high: 2.5, unit: "perSqFt" },
    textured: { low: 1.25, mid: 2, high: 3, unit: "perSqFt" },
    vaulted: { low: 2, mid: 3.5, high: 6, unit: "perSqFt" },
    cathedral: { low: 3, mid: 4.5, high: 7, unit: "perSqFt" },
    tray: { low: 1.5, mid: 2.5, high: 4, unit: "perSqFt" }
  },
  // ---- Trim / Baseboards (per linear foot) ----
  trim: {
    baseboard3in: { low: 1, mid: 1.5, high: 2.5, unit: "perLinFt" },
    baseboard5in: { low: 1.25, mid: 2, high: 3, unit: "perLinFt" },
    baseboard7in: { low: 1.5, mid: 2.5, high: 3.5, unit: "perLinFt" },
    doorCasing: { low: 1, mid: 1.75, high: 3, unit: "perLinFt" },
    windowCasing: { low: 1, mid: 1.75, high: 3, unit: "perLinFt" },
    crownMolding: { low: 2, mid: 3.5, high: 6, unit: "perLinFt" },
    crownMoldingHighCeiling: { low: 5, mid: 8, high: 15, unit: "perLinFt" },
    chairRail: { low: 1.5, mid: 3, high: 5, unit: "perLinFt" },
    pictureRail: { low: 1.5, mid: 3, high: 5, unit: "perLinFt" }
  },
  // ---- Interior Doors (per door) ----
  doors: {
    hollowCoreFlush: { low: 75, mid: 100, high: 150, unit: "perUnit" },
    hollowCorePanel: { low: 100, mid: 135, high: 175, unit: "perUnit" },
    solidPanel: { low: 100, mid: 150, high: 200, unit: "perUnit" },
    solidPanelBothSides: { low: 150, mid: 200, high: 275, unit: "perUnit" },
    frenchDoor: { low: 150, mid: 225, high: 350, unit: "perUnit" },
    bifoldSingle: { low: 50, mid: 75, high: 100, unit: "perUnit" },
    bifoldDouble: { low: 75, mid: 125, high: 200, unit: "perUnit" },
    slidingCloset: { low: 100, mid: 150, high: 200, unit: "perUnit" },
    pocketDoor: { low: 75, mid: 125, high: 175, unit: "perUnit" },
    dutchDoor: { low: 150, mid: 200, high: 300, unit: "perUnit" },
    entryDoorExterior: { low: 150, mid: 225, high: 350, unit: "perUnit" },
    doorFrame: { low: 30, mid: 45, high: 75, unit: "perUnit" }
  },
  // ---- Window Frames / Sills (per window unit) ----
  windows: {
    singlePane: { low: 50, mid: 75, high: 110, unit: "perUnit" },
    doubleHung: { low: 65, mid: 100, high: 150, unit: "perUnit" },
    frenchPane: { low: 100, mid: 150, high: 225, unit: "perUnit" },
    bayWindow: { low: 150, mid: 200, high: 300, unit: "perUnit" },
    pictureWindow: { low: 60, mid: 90, high: 130, unit: "perUnit" },
    windowTrimPerLinFt: { low: 1, mid: 2, high: 4, unit: "perLinFt" },
    windowSill: { low: 10, mid: 20, high: 35, unit: "perUnit" }
  },
  // ---- Kitchen Cabinets ----
  kitchenCabinets: {
    perLinearFoot: { low: 30, mid: 50, high: 75, unit: "perLinFt" },
    perDoorFace: { low: 90, mid: 130, high: 175, unit: "perUnit" },
    perDrawerFront: { low: 30, mid: 45, high: 65, unit: "perUnit" },
    smallKitchen: { low: 1800, mid: 2800, high: 4e3, unit: "perProject" },
    mediumKitchen: { low: 2800, mid: 4200, high: 5500, unit: "perProject" },
    largeKitchen: { low: 4e3, mid: 5500, high: 7500, unit: "perProject" },
    sprayFinish: { low: 40, mid: 65, high: 100, unit: "perLinFt" },
    brushRollFinish: { low: 30, mid: 50, high: 70, unit: "perLinFt" },
    bathroomVanity: { low: 400, mid: 750, high: 1200, unit: "perProject" },
    laundryRoom: { low: 350, mid: 600, high: 1e3, unit: "perProject" }
  },
  // ---- Exterior Siding (per sq ft of paintable surface) ----
  exteriorSiding: {
    stucco: { low: 1.5, mid: 2.5, high: 4, unit: "perSqFt" },
    woodLap: { low: 1.5, mid: 2.75, high: 4.5, unit: "perSqFt" },
    woodShingle: { low: 2, mid: 3.25, high: 5, unit: "perSqFt" },
    vinyl: { low: 1, mid: 2, high: 3, unit: "perSqFt" },
    hardieBoard: { low: 1.25, mid: 2.25, high: 3.5, unit: "perSqFt" },
    brick: { low: 1.4, mid: 2.75, high: 4.2, unit: "perSqFt" },
    stone: { low: 2, mid: 3.5, high: 5.5, unit: "perSqFt" },
    aluminum: { low: 1, mid: 1.75, high: 3, unit: "perSqFt" },
    composite: { low: 1.25, mid: 2.25, high: 3.5, unit: "perSqFt" },
    logCabin: { low: 2.5, mid: 4, high: 6, unit: "perSqFt" }
  },
  // ---- Exterior Trim / Fascia ----
  exteriorTrim: {
    fasciaBoard: { low: 2.5, mid: 4.5, high: 8, unit: "perLinFt" },
    soffitPerSqFt: { low: 2, mid: 3.5, high: 6, unit: "perSqFt" },
    soffitPerLinFt: { low: 2.5, mid: 4.5, high: 7, unit: "perLinFt" },
    cornerBoards: { low: 2, mid: 3.5, high: 5, unit: "perLinFt" },
    eavesPerLinFt: { low: 4, mid: 8, high: 14, unit: "perLinFt" },
    gutterPerLinFt: { low: 1.5, mid: 2.5, high: 4, unit: "perLinFt" },
    downspoutPer: { low: 25, mid: 45, high: 75, unit: "perUnit" },
    exteriorWindowTrim: { low: 50, mid: 85, high: 140, unit: "perUnit" }
  },
  // ---- Specialty Items ----
  specialty: {
    // Fireplaces
    fireplaceFullBrick: { low: 300, mid: 500, high: 1e3, unit: "perUnit" },
    fireplaceFullStone: { low: 350, mid: 600, high: 1200, unit: "perUnit" },
    fireplaceMantel: { low: 75, mid: 150, high: 300, unit: "perUnit" },
    fireplacePerSqFt: { low: 4, mid: 8, high: 15, unit: "perSqFt" },
    // Exposed Beams
    exposedBeamPerLinFt: { low: 5, mid: 10, high: 18, unit: "perLinFt" },
    exposedBeamStainPerLinFt: { low: 6, mid: 12, high: 20, unit: "perLinFt" },
    // Built-in Shelving / Bookcases
    builtInBookcaseSmall: { low: 200, mid: 350, high: 600, unit: "perUnit" },
    builtInBookcaseLarge: { low: 400, mid: 700, high: 1200, unit: "perUnit" },
    builtInShelvingPerSqFt: { low: 3, mid: 6, high: 10, unit: "perSqFt" },
    // Whitewashing / Limewash Brick
    whitewashBrickPerSqFt: { low: 1.5, mid: 3, high: 5, unit: "perSqFt" },
    limewashBrickPerSqFt: { low: 2.5, mid: 4.25, high: 6, unit: "perSqFt" },
    // Epoxy Garage Floors
    epoxyGarageFloorPerSqFt: { low: 4, mid: 7.5, high: 12, unit: "perSqFt" },
    polyasparticFloorPerSqFt: { low: 5, mid: 8.5, high: 14, unit: "perSqFt" },
    epoxyGarage1Car: { low: 1e3, mid: 1800, high: 3e3, unit: "perProject" },
    epoxyGarage2Car: { low: 1600, mid: 3e3, high: 5e3, unit: "perProject" },
    epoxyGarage3Car: { low: 2400, mid: 4500, high: 7e3, unit: "perProject" },
    // Furniture Painting
    furnitureDresser: { low: 200, mid: 300, high: 500, unit: "perUnit" },
    furnitureTable: { low: 200, mid: 400, high: 650, unit: "perUnit" },
    furnitureChair: { low: 100, mid: 150, high: 250, unit: "perUnit" },
    furnitureDiningSet: { low: 700, mid: 1e3, high: 1500, unit: "perUnit" },
    furnitureNightstand: { low: 75, mid: 125, high: 200, unit: "perUnit" },
    furnitureDesk: { low: 150, mid: 275, high: 450, unit: "perUnit" },
    furnitureBookcase: { low: 175, mid: 300, high: 500, unit: "perUnit" },
    // Railings / Spindles
    railingSimplePerLinFt: { low: 2, mid: 4, high: 8, unit: "perLinFt" },
    railingSpindlesPerLinFt: { low: 4, mid: 8, high: 14, unit: "perLinFt" },
    railingIronPerLinFt: { low: 5, mid: 10, high: 18, unit: "perLinFt" },
    spindleEach: { low: 3, mid: 5, high: 8, unit: "perUnit" },
    // Deck / Fence Staining
    deckStainPerSqFt: { low: 2.5, mid: 4, high: 6.5, unit: "perSqFt" },
    deckStainWithRailsPerSqFt: { low: 5, mid: 6.5, high: 8.5, unit: "perSqFt" },
    deckRailPerLinFt: { low: 4, mid: 6, high: 10, unit: "perLinFt" },
    deckStripAndStainPerSqFt: { low: 4, mid: 6.5, high: 9, unit: "perSqFt" },
    fenceStainPerSqFt: { low: 1, mid: 1.75, high: 3, unit: "perSqFt" },
    fencePaintPerLinFt: { low: 3, mid: 7, high: 14, unit: "perLinFt" },
    fenceStainPerLinFt: { low: 3, mid: 5.5, high: 9, unit: "perLinFt" },
    // Stair Risers / Stringers
    stairRisersPerStep: { low: 15, mid: 30, high: 50, unit: "perUnit" },
    stairStringersPerFlight: { low: 75, mid: 150, high: 250, unit: "perUnit" },
    stairwayFullPaint: { low: 350, mid: 450, high: 700, unit: "perUnit" },
    stairwayPerLinFt: { low: 4, mid: 8, high: 12, unit: "perLinFt" },
    // Wainscoting / Paneling
    wainscotingPerSqFt: { low: 4, mid: 6.5, high: 10, unit: "perSqFt" },
    wainscotingPerLinFt: { low: 4, mid: 8, high: 15, unit: "perLinFt" },
    beadboardPerSqFt: { low: 3.5, mid: 5.5, high: 8, unit: "perSqFt" },
    shiplap: { low: 3, mid: 5, high: 8, unit: "perSqFt" },
    raisedPanelPerSqFt: { low: 5, mid: 8, high: 12, unit: "perSqFt" },
    // Crown Molding
    crownMoldingPerLinFt: { low: 2, mid: 3.5, high: 6, unit: "perLinFt" },
    crownMoldingHighPerLinFt: { low: 5, mid: 8, high: 15, unit: "perLinFt" },
    // Chair Rail
    chairRailPerLinFt: { low: 1.5, mid: 3, high: 5, unit: "perLinFt" },
    // Shutters
    shutterInteriorPer: { low: 40, mid: 75, high: 120, unit: "perUnit" },
    shutterExteriorPer: { low: 45, mid: 85, high: 150, unit: "perUnit" },
    shutterExteriorLouverPer: { low: 50, mid: 95, high: 175, unit: "perUnit" },
    shutterExteriorPanelPer: { low: 40, mid: 70, high: 120, unit: "perUnit" }
  }
};
var PREP_WORK_PRICING = {
  // Priming
  primingNewDrywall: { low: 0.15, mid: 0.3, high: 0.5, unit: "perSqFt" },
  primingStainedWood: { low: 0.5, mid: 0.85, high: 1.5, unit: "perSqFt" },
  primingBareWood: { low: 0.35, mid: 0.6, high: 1, unit: "perSqFt" },
  primingOilBased: { low: 0.5, mid: 0.9, high: 1.5, unit: "perSqFt" },
  stainkillPrimer: { low: 0.4, mid: 0.75, high: 1.25, unit: "perSqFt" },
  // Wallpaper Removal
  wallpaperRemovalPerSqFt: { low: 0.75, mid: 1.5, high: 3, unit: "perSqFt" },
  wallpaperRemovalPerRoom: { low: 300, mid: 500, high: 800, unit: "perRoom" },
  wallpaperRemovalMultiLayer: { low: 1.5, mid: 2.5, high: 4.5, unit: "perSqFt" },
  // Popcorn Ceiling Removal
  popcornRemovalPerSqFt: { low: 1, mid: 2, high: 3.5, unit: "perSqFt" },
  popcornRemovalAndPaint: { low: 2, mid: 3.5, high: 6, unit: "perSqFt" },
  popcornRemovalPerRoom: { low: 250, mid: 450, high: 750, unit: "perRoom" },
  // Lead Paint
  leadPaintTestingPerUnit: { low: 15, mid: 35, high: 75, unit: "perUnit" },
  leadPaintTestingPerHome: { low: 100, mid: 250, high: 500, unit: "perProject" },
  leadPaintEncapsulation: { low: 4, mid: 7, high: 10, unit: "perSqFt" },
  leadPaintFullRemoval: { low: 8, mid: 12, high: 17, unit: "perSqFt" },
  leadPaintDisposal: { low: 3, mid: 4, high: 5, unit: "perSqFt" },
  // Caulking
  caulkingPerLinFt: { low: 0.5, mid: 1, high: 2, unit: "perLinFt" },
  caulkingMinorProject: { low: 100, mid: 200, high: 400, unit: "perProject" },
  caulkingMajorProject: { low: 300, mid: 550, high: 800, unit: "perProject" },
  // Drywall Repair
  drywallRepairMinor: { low: 50, mid: 125, high: 250, unit: "perPatch" },
  drywallRepairModerate: { low: 150, mid: 350, high: 600, unit: "perRoom" },
  drywallRepairMajor: { low: 400, mid: 700, high: 1200, unit: "perRoom" },
  drywallRepairPerSqFt: { low: 1.5, mid: 2.5, high: 3.5, unit: "perSqFt" },
  drywallHangAndFinish: { low: 2.5, mid: 4, high: 6, unit: "perSqFt" },
  // Wood Rot Repair
  woodRotMinor: { low: 100, mid: 250, high: 500, unit: "perRepair" },
  woodRotModerate: { low: 300, mid: 600, high: 1e3, unit: "perRepair" },
  woodRotMajor: { low: 600, mid: 1100, high: 2500, unit: "perRepair" },
  woodRotPerSqFt: { low: 5, mid: 15, high: 40, unit: "perSqFt" },
  woodSidingReplacePerSqFt: { low: 6, mid: 9.5, high: 19, unit: "perSqFt" },
  // Pressure Washing
  pressureWashPerSqFt: { low: 0.15, mid: 0.35, high: 0.55, unit: "perSqFt" },
  pressureWashDeck: { low: 100, mid: 200, high: 400, unit: "perProject" },
  pressureWashDriveway: { low: 100, mid: 200, high: 350, unit: "perProject" },
  pressureWashHouse: { low: 200, mid: 400, high: 750, unit: "perProject" },
  // Sanding / Deglossing
  sandingPerSqFt: { low: 0.5, mid: 0.85, high: 1.5, unit: "perSqFt" },
  deglossChemicalPerSqFt: { low: 0.4, mid: 0.75, high: 1.25, unit: "perSqFt" },
  paintStrippingPerSqFt: { low: 0.75, mid: 1.5, high: 3, unit: "perSqFt" },
  // Surface Patching / Skim Coating
  skimCoatPerSqFt: { low: 1, mid: 1.75, high: 3, unit: "perSqFt" },
  textureMatchPerSqFt: { low: 1, mid: 2, high: 4, unit: "perSqFt" }
};

// src/lib/pricing/referenceLibrary.ts
var GUARANTEED_PRICE_FACTOR = 0.9;
var RATE_KEYS = {
  // Interior walls
  interior_walls_repaint_good: "interior.walls.repaint_good",
  interior_walls_repaint_fair: "interior.walls.repaint_fair",
  interior_walls_repaint_poor: "interior.walls.repaint_poor",
  interior_walls_new_drywall: "interior.walls.new_drywall",
  interior_walls_textured: "interior.walls.textured",
  interior_walls_accent: "interior.walls.accent",
  // Ceilings
  interior_ceiling_flat: "interior.ceiling.flat",
  interior_ceiling_textured: "interior.ceiling.textured",
  interior_ceiling_vaulted: "interior.ceiling.vaulted",
  interior_ceiling_popcorn_paint: "interior.ceiling.popcorn_paint",
  // Trim (linear foot)
  trim_baseboard_3in: "trim.baseboard.3in",
  trim_baseboard_5in: "trim.baseboard.5in",
  trim_baseboard_7in: "trim.baseboard.7in",
  trim_crown_standard: "trim.crown.standard",
  trim_crown_detailed: "trim.crown.detailed",
  trim_chair_rail: "trim.chair_rail",
  trim_wainscoting_per_sqft: "trim.wainscoting.per_sqft",
  // Doors (each)
  door_interior_standard: "door.interior.standard",
  door_interior_panel: "door.interior.panel",
  door_interior_french: "door.interior.french",
  door_closet_single: "door.closet.single",
  door_closet_bifold: "door.closet.bifold",
  door_closet_sliding: "door.closet.sliding",
  door_pocket: "door.pocket",
  door_frame: "door.frame",
  door_entry_exterior: "door.entry_exterior",
  door_garage_single: "door.garage.single",
  door_garage_double: "door.garage.double",
  // Windows (each)
  window_single: "window.single",
  window_double_hung: "window.double_hung",
  window_french_pane: "window.french_pane",
  window_bay: "window.bay",
  window_exterior_trim: "window.exterior_trim",
  // Cabinets
  cabinet_kitchen_small: "cabinet.kitchen.small",
  cabinet_kitchen_medium: "cabinet.kitchen.medium",
  cabinet_kitchen_large: "cabinet.kitchen.large",
  cabinet_bathroom_vanity: "cabinet.bathroom.vanity",
  cabinet_laundry: "cabinet.laundry",
  // Exterior siding (per sqft)
  exterior_siding_stucco: "exterior.siding.stucco",
  exterior_siding_wood: "exterior.siding.wood",
  exterior_siding_hardie: "exterior.siding.hardie",
  exterior_siding_vinyl: "exterior.siding.vinyl",
  exterior_siding_brick: "exterior.siding.brick",
  exterior_siding_stone: "exterior.siding.stone",
  exterior_siding_aluminum: "exterior.siding.aluminum",
  // Prep
  prep_wallpaper_removal_per_sqft: "prep.wallpaper_removal.per_sqft",
  prep_popcorn_removal_per_sqft: "prep.popcorn_removal.per_sqft",
  prep_caulking_per_linft: "prep.caulking.per_linft",
  prep_power_wash_per_sqft: "prep.power_wash.per_sqft",
  prep_sanding_degloss_per_sqft: "prep.sanding_degloss.per_sqft",
  prep_prime_new_drywall_per_sqft: "prep.prime.new_drywall_per_sqft",
  prep_prime_stained_wood_per_sqft: "prep.prime.stained_wood_per_sqft",
  prep_drywall_patch_small: "prep.drywall_patch.small",
  prep_drywall_patch_medium: "prep.drywall_patch.medium",
  prep_drywall_patch_large: "prep.drywall_patch.large",
  // Exterior features and small-job items (added when the estimator learned to price a single item on its own)
  exterior_shutter_each: "exterior.shutter.each",
  exterior_fence_6ft: "exterior.fence.6ft",
  exterior_fence_4ft: "exterior.fence.4ft",
  exterior_deck_stain: "exterior.deck.stain",
  exterior_deck_paint: "exterior.deck.paint",
  exterior_fascia: "exterior.fascia.per_linft",
  exterior_gutter: "exterior.gutter.per_linft",
  exterior_window_trim_each: "exterior.window_trim.each",
  stairs_railing_simple: "stairs.railing.simple_per_ft",
  stairs_railing_spindles: "stairs.railing.spindles_per_ft",
  min_job_charge: "job.minimum_charge"
};
var STORE = /* @__PURE__ */ new Map();
function push(key, entry) {
  const existing = STORE.get(key);
  if (existing) existing.push(entry);
  else STORE.set(key, [entry]);
}
function getRate(key, basis = "guaranteed", preferUnit) {
  const entries = STORE.get(key);
  if (!entries || entries.length === 0) return null;
  const normalized = entries.map((e2) => ({
    ...e2,
    marketValue: e2.marketBasis === false ? e2.value / GUARANTEED_PRICE_FACTOR : e2.value
  }));
  const byUnit = /* @__PURE__ */ new Map();
  for (const n of normalized) {
    const g = byUnit.get(n.unit) ?? [];
    g.push(n);
    byUnit.set(n.unit, g);
  }
  let chosen = null;
  if (preferUnit && byUnit.has(preferUnit)) {
    chosen = { unit: preferUnit, items: byUnit.get(preferUnit) };
  } else {
    for (const [unit, items] of byUnit.entries()) {
      if (!chosen || items.length > chosen.items.length) chosen = { unit, items };
    }
  }
  if (!chosen) return null;
  const comparable = chosen.items.filter((i2) => !/mismatch|combines|proxy/i.test(i2.notes ?? ""));
  const pool = (comparable.length > 0 ? comparable : chosen.items).map((i2) => i2.marketValue).sort((x, y) => x - y);
  const mid = pool.length >> 1;
  const mean = pool.length % 2 ? pool[mid] : (pool[mid - 1] + pool[mid]) / 2;
  const final = basis === "guaranteed" ? mean * GUARANTEED_PRICE_FACTOR : mean;
  return {
    value: Math.round(final * 100) / 100,
    unit: chosen.unit,
    sources: chosen.items.map((i2) => i2.source),
    count: chosen.items.length
  };
}
var USER_ADDITIONS = [
  // Per-item figures from published 2026 contractor cost guides (Angi, HomeGuide, Homewyse, Fixr,
  // estimators.us and local painter price pages), fed in October 2026. Each value is the typical (mid)
  // figure of the range the guides gave; the averaging above blends it with what was already here,
  // so nothing is overwritten.
  { key: RATE_KEYS.interior_walls_repaint_good, entry: { value: 1.5, unit: "perSqFt", source: "web-2026-10 (walls $1-2 per sq ft of wall)", marketBasis: true } },
  { key: RATE_KEYS.interior_ceiling_flat, entry: { value: 2, unit: "perSqFt", source: "web-2026-10 (ceilings $1-3; Homewyse $1.38-2.98)", marketBasis: true } },
  { key: RATE_KEYS.trim_baseboard_3in, entry: { value: 3, unit: "perLinFt", source: "web-2026-10 (baseboard/trim $1-5 per linear ft; Homewyse $2.30-4.88)", marketBasis: true } },
  { key: RATE_KEYS.door_interior_standard, entry: { value: 125, unit: "perUnit", source: "web-2026-10 (interior door avg $75-150, national avg about $125)", marketBasis: true } },
  { key: RATE_KEYS.cabinet_kitchen_small, entry: { value: 2200, unit: "perProject", source: "web-2026-10 (small galley kitchen $800-3,000; $50-125 per door)", marketBasis: true } },
  { key: RATE_KEYS.cabinet_kitchen_medium, entry: { value: 4500, unit: "perProject", source: "web-2026-10 (typical kitchen $2,000-7,000)", marketBasis: true } },
  { key: RATE_KEYS.cabinet_kitchen_large, entry: { value: 7e3, unit: "perProject", source: "web-2026-10 (large kitchen up to $12,000)", marketBasis: true } },
  { key: RATE_KEYS.cabinet_bathroom_vanity, entry: { value: 210, unit: "perProject", source: "web-2026-10 (vanity $60-120 small, $180-360 for a 72 inch)", marketBasis: true } },
  { key: RATE_KEYS.cabinet_bathroom_vanity, entry: { value: 260, unit: "perProject", source: "web-2026-10 (cabinet painters $25-75/hr, labor 80-85 percent)", marketBasis: true } },
  { key: RATE_KEYS.cabinet_bathroom_vanity, entry: { value: 90, unit: "perProject", source: "web-2026-10 (small 24 inch vanity $60-120)", marketBasis: true } },
  { key: RATE_KEYS.cabinet_bathroom_vanity, entry: { value: 270, unit: "perProject", source: "web-2026-10 (72 inch vanity $180-360)", marketBasis: true } },
  { key: RATE_KEYS.exterior_siding_vinyl, entry: { value: 2.25, unit: "perSqFt", source: "web-2026-10 (vinyl $1.50-3.00)", marketBasis: true } },
  { key: RATE_KEYS.exterior_siding_wood, entry: { value: 3.25, unit: "perSqFt", source: "web-2026-10 (wood $2.00-4.50)", marketBasis: true } },
  { key: RATE_KEYS.exterior_siding_stucco, entry: { value: 3, unit: "perSqFt", source: "web-2026-10 (stucco $2.00-4.00)", marketBasis: true } },
  { key: RATE_KEYS.exterior_siding_brick, entry: { value: 3.75, unit: "perSqFt", source: "web-2026-10 (brick $2.50-5.00)", marketBasis: true } },
  { key: RATE_KEYS.prep_popcorn_removal_per_sqft, entry: { value: 2.7, unit: "perSqFt", source: "web-2026-10 (removal only $1.87-3.52; scrape $1-2)", marketBasis: true } },
  { key: RATE_KEYS.prep_wallpaper_removal_per_sqft, entry: { value: 2.8, unit: "perSqFt", source: "web-2026-10 ($1-5 per sq ft; about $800 per room)", marketBasis: true } },
  { key: RATE_KEYS.prep_power_wash_per_sqft, entry: { value: 0.3, unit: "perSqFt", source: "web-2026-10 (house wash $0.15-0.50 per sq ft)", marketBasis: true } },
  { key: RATE_KEYS.exterior_shutter_each, entry: { value: 120, unit: "perUnit", source: "web-2026-10 (shutters $45-85 to $114-235 each)", marketBasis: true } },
  { key: RATE_KEYS.exterior_fence_6ft, entry: { value: 7, unit: "perLinFt", source: "web-2026-10 (privacy fence $1.50-3.50 one coat up to $5-14)", marketBasis: true } },
  { key: RATE_KEYS.exterior_deck_stain, entry: { value: 3.2, unit: "perSqFt", source: "web-2026-10 (deck stain $1.50-5.50 incl. cleaning)", marketBasis: true } },
  { key: RATE_KEYS.exterior_deck_paint, entry: { value: 4.5, unit: "perSqFt", source: "web-2026-10 (deck paint $3-6)", marketBasis: true } },
  { key: RATE_KEYS.exterior_fascia, entry: { value: 4.5, unit: "perLinFt", source: "web-2026-10 (fascia/soffit $3-6; Homewyse $4.39-8.42)", marketBasis: true } },
  { key: RATE_KEYS.exterior_gutter, entry: { value: 3.5, unit: "perLinFt", source: "web-2026-10 (gutters $2-5 per linear ft)", marketBasis: true } },
  { key: RATE_KEYS.exterior_window_trim_each, entry: { value: 90, unit: "perUnit", source: "web-2026-10 (window trim $25-150 each)", marketBasis: true } },
  { key: RATE_KEYS.door_garage_single, entry: { value: 330, unit: "perUnit", source: "web-2026-10 (garage door $150-550)", marketBasis: true } },
  { key: RATE_KEYS.door_garage_double, entry: { value: 450, unit: "perUnit", source: "web-2026-10 (garage door $150-550, double at the upper end)", marketBasis: true } },
  { key: RATE_KEYS.door_entry_exterior, entry: { value: 200, unit: "perUnit", source: "web-2026-10 (front door $125-300)", marketBasis: true } },
  { key: RATE_KEYS.min_job_charge, entry: { value: 350, unit: "perProject", source: "web-2026-10 (painter minimum job fee $250-500)", marketBasis: true } }
];
function seedFromMarketPricingData() {
  const src = "marketPricingData.ts";
  const preDiscounted = false;
  const i2 = BASE_RATES.interior;
  push(RATE_KEYS.interior_walls_repaint_good, { value: i2.walls_repaint, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.interior_walls_new_drywall, { value: i2.walls_new_drywall, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.interior_walls_textured, { value: i2.walls_textured, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.interior_ceiling_flat, { value: i2.ceilings_flat, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.interior_ceiling_textured, { value: i2.ceilings_textured, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.interior_ceiling_vaulted, { value: i2.ceilings_vaulted, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.interior_ceiling_popcorn_paint, { value: i2.ceilings_popcorn_paint, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  const t2 = BASE_RATES.trim;
  push(RATE_KEYS.trim_baseboard_3in, { value: t2.baseboard_simple, unit: "perLinFt", source: src, marketBasis: preDiscounted, notes: '3" flat baseboard' });
  push(RATE_KEYS.trim_baseboard_5in, { value: t2.baseboard_detailed, unit: "perLinFt", source: src, marketBasis: preDiscounted, notes: '5"+ profiled' });
  push(RATE_KEYS.trim_baseboard_7in, { value: t2.baseboard_tall, unit: "perLinFt", source: src, marketBasis: preDiscounted, notes: '7"+ craftsman' });
  push(RATE_KEYS.trim_crown_standard, { value: t2.crown_molding, unit: "perLinFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.trim_crown_detailed, { value: t2.crown_detailed, unit: "perLinFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.trim_chair_rail, { value: t2.chair_rail, unit: "perLinFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.trim_wainscoting_per_sqft, { value: t2.wainscoting_per_sqft, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  const d2 = BASE_RATES.doors;
  push(RATE_KEYS.door_interior_standard, { value: d2.interior_standard, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_interior_panel, { value: d2.interior_panel, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_interior_french, { value: d2.interior_french, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_closet_single, { value: d2.closet_single, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_closet_bifold, { value: d2.closet_bifold, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_closet_sliding, { value: d2.closet_sliding, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_pocket, { value: d2.pocket, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_frame, { value: d2.door_frame, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_entry_exterior, { value: d2.entry_door, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_garage_single, { value: d2.garage_single, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_garage_double, { value: d2.garage_double, unit: "perUnit", source: src, marketBasis: preDiscounted });
  const w2 = BASE_RATES.windows;
  push(RATE_KEYS.window_single, { value: w2.frame_sill_simple, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.window_double_hung, { value: w2.frame_sill_double_hung, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.window_french_pane, { value: w2.french_pane, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.window_bay, { value: w2.bay_window, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.window_exterior_trim, { value: w2.exterior_trim, unit: "perUnit", source: src, marketBasis: preDiscounted });
  const c2 = BASE_RATES.cabinets;
  push(RATE_KEYS.cabinet_kitchen_small, { value: c2.kitchen_small, unit: "perProject", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.cabinet_kitchen_medium, { value: c2.kitchen_medium, unit: "perProject", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.cabinet_kitchen_large, { value: c2.kitchen_large, unit: "perProject", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.cabinet_bathroom_vanity, { value: c2.bathroom_vanity, unit: "perProject", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.cabinet_laundry, { value: c2.laundry, unit: "perProject", source: src, marketBasis: preDiscounted });
  const e2 = BASE_RATES.exterior;
  push(RATE_KEYS.exterior_siding_stucco, { value: e2.siding_stucco, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.exterior_siding_wood, { value: e2.siding_wood, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.exterior_siding_hardie, { value: e2.siding_hardie, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.exterior_siding_vinyl, { value: e2.siding_vinyl, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.exterior_siding_brick, { value: e2.siding_brick, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.exterior_siding_stone, { value: e2.siding_stone, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.exterior_siding_aluminum, { value: e2.siding_aluminum, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  const p2 = BASE_RATES.prep;
  push(RATE_KEYS.prep_wallpaper_removal_per_sqft, { value: p2.wallpaper_removal_per_sqft, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.prep_popcorn_removal_per_sqft, { value: p2.popcorn_removal_per_sqft, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.prep_caulking_per_linft, { value: p2.caulking_per_linft, unit: "perLinFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.prep_power_wash_per_sqft, { value: p2.power_washing, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.prep_sanding_degloss_per_sqft, { value: p2.sanding_degloss_per_sqft, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.prep_prime_new_drywall_per_sqft, { value: p2.prime_new_drywall_per_sqft, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.prep_prime_stained_wood_per_sqft, { value: p2.prime_stained_wood_per_sqft, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.prep_drywall_patch_small, { value: p2.drywall_patch_small, unit: "perPatch", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.prep_drywall_patch_medium, { value: p2.drywall_patch_medium, unit: "perPatch", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.prep_drywall_patch_large, { value: p2.drywall_patch_large, unit: "perPatch", source: src, marketBasis: preDiscounted });
}
function seedFromPricingConfig() {
  const src = "pricingConfig.ts";
  const preDiscounted = false;
  const p2 = PRICING;
  push(RATE_KEYS.interior_walls_repaint_good, { value: p2.perSqFt.interiorBase, unit: "perSqFt", source: src, marketBasis: preDiscounted, notes: 'flat per-sqft "interiorBase" combines walls+ceiling base' });
  push(RATE_KEYS.exterior_siding_stucco, { value: p2.perSqFt.exteriorBase, unit: "perSqFt", source: src, marketBasis: preDiscounted, notes: 'flat "exteriorBase" \u2014 stucco proxy' });
  push(RATE_KEYS.interior_ceiling_flat, { value: p2.perSqFt.ceilings, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.trim_baseboard_3in, { value: p2.perSqFt.baseboards, unit: "perSqFt", source: src, marketBasis: preDiscounted, notes: "stored as per-sqft in pricingConfig, unit mismatch vs other sources" });
  push(RATE_KEYS.trim_crown_standard, { value: p2.perSqFt.crownMolding, unit: "perSqFt", source: src, marketBasis: preDiscounted, notes: "stored as per-sqft, unit mismatch vs other sources" });
  push(RATE_KEYS.trim_wainscoting_per_sqft, { value: p2.perSqFt.wainscoting, unit: "perSqFt", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.cabinet_kitchen_medium, { value: p2.fixed.kitchenCabinets, unit: "perProject", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.cabinet_bathroom_vanity, { value: p2.fixed.bathroomCabinets, unit: "perProject", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.cabinet_laundry, { value: p2.fixed.laundryCabinets, unit: "perProject", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_garage_single, { value: p2.fixed.garageDoorSingle, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_garage_double, { value: p2.fixed.garageDoorDouble, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_entry_exterior, { value: p2.fixed.entryDoor, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_interior_standard, { value: p2.perUnit.interiorDoor, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_closet_single, { value: p2.perUnit.closetDoor, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_interior_french, { value: p2.perUnit.frenchDoor, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.door_pocket, { value: p2.perUnit.pocketDoor, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.window_single, { value: p2.perUnit.windowSingle, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.window_double_hung, { value: p2.perUnit.windowDoubleHung, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.window_french_pane, { value: p2.perUnit.windowFrenchPane, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.window_bay, { value: p2.perUnit.windowBay, unit: "perUnit", source: src, marketBasis: preDiscounted });
  push(RATE_KEYS.window_exterior_trim, { value: p2.perUnit.exteriorWindowTrim, unit: "perUnit", source: src, marketBasis: preDiscounted });
}
function seedFromPricingData() {
  const pushBand = (key, unit, band, label, notes) => {
    push(key, { value: band.low, unit, source: `pricingData.ts:${label}:low`, marketBasis: true, notes });
    push(key, { value: band.mid, unit, source: `pricingData.ts:${label}:mid`, marketBasis: true, notes });
    push(key, { value: band.high, unit, source: `pricingData.ts:${label}:high`, marketBasis: true, notes });
  };
  const iw = LABOR_RATES.interiorWalls;
  pushBand(RATE_KEYS.interior_walls_repaint_good, "perSqFt", iw.repaintGoodCondition, "interiorWalls.repaintGood");
  pushBand(RATE_KEYS.interior_walls_repaint_fair, "perSqFt", iw.repaintFairCondition, "interiorWalls.repaintFair");
  pushBand(RATE_KEYS.interior_walls_repaint_poor, "perSqFt", iw.repaintPoorCondition, "interiorWalls.repaintPoor");
  pushBand(RATE_KEYS.interior_walls_new_drywall, "perSqFt", iw.newDrywall, "interiorWalls.newDrywall");
  pushBand(RATE_KEYS.interior_walls_accent, "perSqFt", iw.accentWall, "interiorWalls.accent");
  pushBand(RATE_KEYS.interior_walls_textured, "perSqFt", iw.texturedWalls, "interiorWalls.textured");
  const c2 = LABOR_RATES.ceilings;
  pushBand(RATE_KEYS.interior_ceiling_flat, "perSqFt", c2.flat, "ceilings.flat");
  pushBand(RATE_KEYS.interior_ceiling_textured, "perSqFt", c2.textured, "ceilings.textured");
  pushBand(RATE_KEYS.interior_ceiling_vaulted, "perSqFt", c2.vaulted, "ceilings.vaulted");
  const t2 = LABOR_RATES.trim;
  pushBand(RATE_KEYS.trim_baseboard_3in, "perLinFt", t2.baseboard3in, "trim.baseboard3in");
  pushBand(RATE_KEYS.trim_baseboard_5in, "perLinFt", t2.baseboard5in, "trim.baseboard5in");
  pushBand(RATE_KEYS.trim_baseboard_7in, "perLinFt", t2.baseboard7in, "trim.baseboard7in");
  pushBand(RATE_KEYS.trim_crown_standard, "perLinFt", t2.crownMolding, "trim.crownMolding");
  pushBand(RATE_KEYS.trim_chair_rail, "perLinFt", t2.chairRail, "trim.chairRail");
  const d2 = LABOR_RATES.doors;
  pushBand(RATE_KEYS.door_interior_standard, "perUnit", d2.hollowCoreFlush, "doors.hollowCoreFlush");
  pushBand(RATE_KEYS.door_interior_panel, "perUnit", d2.solidPanel, "doors.solidPanel");
  pushBand(RATE_KEYS.door_interior_french, "perUnit", d2.frenchDoor, "doors.frenchDoor");
  pushBand(RATE_KEYS.door_closet_bifold, "perUnit", d2.bifoldDouble, "doors.bifoldDouble");
  pushBand(RATE_KEYS.door_closet_sliding, "perUnit", d2.slidingCloset, "doors.slidingCloset");
  pushBand(RATE_KEYS.door_pocket, "perUnit", d2.pocketDoor, "doors.pocketDoor");
  pushBand(RATE_KEYS.door_entry_exterior, "perUnit", d2.entryDoorExterior, "doors.entryDoorExterior");
  pushBand(RATE_KEYS.door_frame, "perUnit", d2.doorFrame, "doors.doorFrame");
  const w2 = LABOR_RATES.windows;
  pushBand(RATE_KEYS.window_single, "perUnit", w2.singlePane, "windows.singlePane");
  pushBand(RATE_KEYS.window_double_hung, "perUnit", w2.doubleHung, "windows.doubleHung");
  pushBand(RATE_KEYS.window_french_pane, "perUnit", w2.frenchPane, "windows.frenchPane");
  pushBand(RATE_KEYS.window_bay, "perUnit", w2.bayWindow, "windows.bayWindow");
  const kc = LABOR_RATES.kitchenCabinets;
  pushBand(RATE_KEYS.cabinet_kitchen_small, "perProject", kc.smallKitchen, "cabinets.smallKitchen");
  pushBand(RATE_KEYS.cabinet_kitchen_medium, "perProject", kc.mediumKitchen, "cabinets.mediumKitchen");
  pushBand(RATE_KEYS.cabinet_kitchen_large, "perProject", kc.largeKitchen, "cabinets.largeKitchen");
  pushBand(RATE_KEYS.cabinet_bathroom_vanity, "perProject", kc.bathroomVanity, "cabinets.bathroomVanity");
  pushBand(RATE_KEYS.cabinet_laundry, "perProject", kc.laundryRoom, "cabinets.laundryRoom");
  const es = LABOR_RATES.exteriorSiding;
  pushBand(RATE_KEYS.exterior_siding_stucco, "perSqFt", es.stucco, "exterior.stucco");
  pushBand(RATE_KEYS.exterior_siding_wood, "perSqFt", es.woodLap, "exterior.woodLap");
  pushBand(RATE_KEYS.exterior_siding_hardie, "perSqFt", es.hardieBoard, "exterior.hardieBoard");
  pushBand(RATE_KEYS.exterior_siding_vinyl, "perSqFt", es.vinyl, "exterior.vinyl");
  pushBand(RATE_KEYS.exterior_siding_brick, "perSqFt", es.brick, "exterior.brick");
  pushBand(RATE_KEYS.exterior_siding_stone, "perSqFt", es.stone, "exterior.stone");
  pushBand(RATE_KEYS.exterior_siding_aluminum, "perSqFt", es.aluminum, "exterior.aluminum");
  pushBand(RATE_KEYS.prep_wallpaper_removal_per_sqft, "perSqFt", PREP_WORK_PRICING.wallpaperRemovalPerSqFt, "prep.wallpaperRemoval");
  pushBand(RATE_KEYS.prep_popcorn_removal_per_sqft, "perSqFt", PREP_WORK_PRICING.popcornRemovalPerSqFt, "prep.popcornRemoval");
  pushBand(RATE_KEYS.prep_caulking_per_linft, "perLinFt", PREP_WORK_PRICING.caulkingPerLinFt, "prep.caulking");
  pushBand(RATE_KEYS.prep_power_wash_per_sqft, "perSqFt", PREP_WORK_PRICING.pressureWashPerSqFt, "prep.pressureWash");
  pushBand(RATE_KEYS.prep_sanding_degloss_per_sqft, "perSqFt", PREP_WORK_PRICING.sandingPerSqFt, "prep.sanding");
  pushBand(RATE_KEYS.prep_prime_new_drywall_per_sqft, "perSqFt", PREP_WORK_PRICING.primingNewDrywall, "prep.primingNewDrywall");
  pushBand(RATE_KEYS.prep_prime_stained_wood_per_sqft, "perSqFt", PREP_WORK_PRICING.primingStainedWood, "prep.primingStainedWood");
  pushBand(RATE_KEYS.prep_drywall_patch_small, "perPatch", PREP_WORK_PRICING.drywallRepairMinor, "prep.drywallRepairMinor");
}
function seedExtras() {
  const src = "marketPricingData.ts";
  const e2 = BASE_RATES.exterior;
  const seed2 = (key, value, unit) => push(key, { value, unit, source: src, marketBasis: false });
  seed2(RATE_KEYS.exterior_shutter_each, BASE_RATES.specialty.shutter_exterior, "perUnit");
  seed2(RATE_KEYS.exterior_fence_6ft, e2.fence_per_linft_6ft, "perLinFt");
  seed2(RATE_KEYS.exterior_fence_4ft, e2.fence_per_linft_4ft, "perLinFt");
  seed2(RATE_KEYS.exterior_deck_stain, e2.deck_stain_per_sqft, "perSqFt");
  seed2(RATE_KEYS.exterior_deck_paint, e2.deck_paint_per_sqft, "perSqFt");
  seed2(RATE_KEYS.exterior_fascia, e2.fascia_per_linft, "perLinFt");
  seed2(RATE_KEYS.exterior_gutter, e2.gutter_per_linft, "perLinFt");
  seed2(RATE_KEYS.exterior_window_trim_each, e2.window_trim_each, "perUnit");
  seed2(RATE_KEYS.stairs_railing_simple, BASE_RATES.stairs.railing_simple_per_ft, "perLinFt");
  seed2(RATE_KEYS.stairs_railing_spindles, BASE_RATES.stairs.railing_spindles_per_ft, "perLinFt");
  seed2(RATE_KEYS.min_job_charge, 300, "perProject");
}
function applyUserAdditions() {
  for (const { key, entry } of USER_ADDITIONS) push(key, entry);
}
seedFromMarketPricingData();
seedFromPricingConfig();
seedFromPricingData();
seedExtras();
applyUserAdditions();

// src/lib/pricing/resolvedBaseRates.ts
function resolve(key, fallback) {
  if (!key) return fallback;
  const r = getRate(key, "guaranteed");
  return r ? r.value : fallback;
}
var i = BASE_RATES.interior;
var t = BASE_RATES.trim;
var d = BASE_RATES.doors;
var w = BASE_RATES.windows;
var c = BASE_RATES.cabinets;
var cl = BASE_RATES.closets;
var st = BASE_RATES.stairs;
var sp = BASE_RATES.specialty;
var e = BASE_RATES.exterior;
var p = BASE_RATES.prep;
var m = BASE_RATES.materials;
var MIN_JOB_CHARGE = resolve(RATE_KEYS.min_job_charge, 300);
var RESOLVED_BASE_RATES = {
  interior: {
    walls_repaint: resolve(RATE_KEYS.interior_walls_repaint_good, i.walls_repaint),
    walls_new_drywall: resolve(RATE_KEYS.interior_walls_new_drywall, i.walls_new_drywall),
    walls_textured: resolve(RATE_KEYS.interior_walls_textured, i.walls_textured),
    ceilings_flat: resolve(RATE_KEYS.interior_ceiling_flat, i.ceilings_flat),
    ceilings_textured: resolve(RATE_KEYS.interior_ceiling_textured, i.ceilings_textured),
    ceilings_vaulted: resolve(RATE_KEYS.interior_ceiling_vaulted, i.ceilings_vaulted),
    ceilings_popcorn_paint: resolve(RATE_KEYS.interior_ceiling_popcorn_paint, i.ceilings_popcorn_paint)
  },
  trim: {
    baseboard_simple: resolve(RATE_KEYS.trim_baseboard_3in, t.baseboard_simple),
    baseboard_detailed: resolve(RATE_KEYS.trim_baseboard_5in, t.baseboard_detailed),
    baseboard_tall: resolve(RATE_KEYS.trim_baseboard_7in, t.baseboard_tall),
    crown_molding: resolve(RATE_KEYS.trim_crown_standard, t.crown_molding),
    crown_detailed: resolve(RATE_KEYS.trim_crown_detailed, t.crown_detailed),
    chair_rail: resolve(RATE_KEYS.trim_chair_rail, t.chair_rail),
    wainscoting_per_sqft: resolve(RATE_KEYS.trim_wainscoting_per_sqft, t.wainscoting_per_sqft),
    casing_per_linft: t.casing_per_linft
  },
  doors: {
    interior_standard: resolve(RATE_KEYS.door_interior_standard, d.interior_standard),
    interior_panel: resolve(RATE_KEYS.door_interior_panel, d.interior_panel),
    interior_french: resolve(RATE_KEYS.door_interior_french, d.interior_french),
    closet_single: resolve(RATE_KEYS.door_closet_single, d.closet_single),
    closet_bifold: resolve(RATE_KEYS.door_closet_bifold, d.closet_bifold),
    closet_sliding: resolve(RATE_KEYS.door_closet_sliding, d.closet_sliding),
    pocket: resolve(RATE_KEYS.door_pocket, d.pocket),
    door_frame: resolve(RATE_KEYS.door_frame, d.door_frame),
    entry_door: resolve(RATE_KEYS.door_entry_exterior, d.entry_door),
    garage_single: resolve(RATE_KEYS.door_garage_single, d.garage_single),
    garage_double: resolve(RATE_KEYS.door_garage_double, d.garage_double)
  },
  windows: {
    frame_sill_simple: resolve(RATE_KEYS.window_single, w.frame_sill_simple),
    frame_sill_double_hung: resolve(RATE_KEYS.window_double_hung, w.frame_sill_double_hung),
    french_pane: resolve(RATE_KEYS.window_french_pane, w.french_pane),
    bay_window: resolve(RATE_KEYS.window_bay, w.bay_window),
    exterior_trim: resolve(RATE_KEYS.window_exterior_trim, w.exterior_trim)
  },
  cabinets: {
    kitchen_small: resolve(RATE_KEYS.cabinet_kitchen_small, c.kitchen_small),
    kitchen_medium: resolve(RATE_KEYS.cabinet_kitchen_medium, c.kitchen_medium),
    kitchen_large: resolve(RATE_KEYS.cabinet_kitchen_large, c.kitchen_large),
    bathroom_vanity: resolve(RATE_KEYS.cabinet_bathroom_vanity, c.bathroom_vanity),
    laundry: resolve(RATE_KEYS.cabinet_laundry, c.laundry),
    per_sqft: c.per_sqft,
    per_door: c.per_door,
    kitchen_setup: c.kitchen_setup
  },
  closets: { ...cl },
  stairs: {
    ...st,
    railing_simple_per_ft: resolve(RATE_KEYS.stairs_railing_simple, st.railing_simple_per_ft),
    railing_spindles_per_ft: resolve(RATE_KEYS.stairs_railing_spindles, st.railing_spindles_per_ft)
  },
  specialty: { ...sp, shutter_exterior: resolve(RATE_KEYS.exterior_shutter_each, sp.shutter_exterior) },
  exterior: {
    siding_stucco: resolve(RATE_KEYS.exterior_siding_stucco, e.siding_stucco),
    siding_wood: resolve(RATE_KEYS.exterior_siding_wood, e.siding_wood),
    siding_hardie: resolve(RATE_KEYS.exterior_siding_hardie, e.siding_hardie),
    siding_vinyl: resolve(RATE_KEYS.exterior_siding_vinyl, e.siding_vinyl),
    siding_brick: resolve(RATE_KEYS.exterior_siding_brick, e.siding_brick),
    siding_stone: resolve(RATE_KEYS.exterior_siding_stone, e.siding_stone),
    siding_aluminum: resolve(RATE_KEYS.exterior_siding_aluminum, e.siding_aluminum),
    fascia_per_linft: resolve(RATE_KEYS.exterior_fascia, e.fascia_per_linft),
    soffit_per_sqft: e.soffit_per_sqft,
    gutter_per_linft: resolve(RATE_KEYS.exterior_gutter, e.gutter_per_linft),
    corner_board_per_linft: e.corner_board_per_linft,
    railing_simple_per_linft: e.railing_simple_per_linft,
    railing_spindle_per_linft: e.railing_spindle_per_linft,
    railing_cable_per_linft: e.railing_cable_per_linft,
    deck_stain_per_sqft: resolve(RATE_KEYS.exterior_deck_stain, e.deck_stain_per_sqft),
    deck_paint_per_sqft: resolve(RATE_KEYS.exterior_deck_paint, e.deck_paint_per_sqft),
    fence_per_linft_6ft: resolve(RATE_KEYS.exterior_fence_6ft, e.fence_per_linft_6ft),
    fence_per_linft_4ft: resolve(RATE_KEYS.exterior_fence_4ft, e.fence_per_linft_4ft),
    fence_per_linft_chain: e.fence_per_linft_chain,
    foundation_per_linft: e.foundation_per_linft,
    window_trim_each: resolve(RATE_KEYS.exterior_window_trim_each, e.window_trim_each),
    overhang_per_sqft: e.overhang_per_sqft
  },
  prep: {
    prime_new_drywall_per_sqft: resolve(RATE_KEYS.prep_prime_new_drywall_per_sqft, p.prime_new_drywall_per_sqft),
    prime_stained_wood_per_sqft: resolve(RATE_KEYS.prep_prime_stained_wood_per_sqft, p.prime_stained_wood_per_sqft),
    prime_bare_wood_per_sqft: p.prime_bare_wood_per_sqft,
    wallpaper_removal_per_sqft: resolve(RATE_KEYS.prep_wallpaper_removal_per_sqft, p.wallpaper_removal_per_sqft),
    popcorn_removal_per_sqft: resolve(RATE_KEYS.prep_popcorn_removal_per_sqft, p.popcorn_removal_per_sqft),
    texture_repair_per_sqft: p.texture_repair_per_sqft,
    drywall_patch_small: resolve(RATE_KEYS.prep_drywall_patch_small, p.drywall_patch_small),
    drywall_patch_medium: resolve(RATE_KEYS.prep_drywall_patch_medium, p.drywall_patch_medium),
    drywall_patch_large: resolve(RATE_KEYS.prep_drywall_patch_large, p.drywall_patch_large),
    caulking_per_linft: resolve(RATE_KEYS.prep_caulking_per_linft, p.caulking_per_linft),
    wood_rot_repair_minor: p.wood_rot_repair_minor,
    wood_rot_repair_moderate: p.wood_rot_repair_moderate,
    wood_rot_repair_major: p.wood_rot_repair_major,
    power_washing: resolve(RATE_KEYS.prep_power_wash_per_sqft, p.power_washing),
    power_washing_minimum: p.power_washing_minimum,
    sanding_degloss_per_sqft: resolve(RATE_KEYS.prep_sanding_degloss_per_sqft, p.sanding_degloss_per_sqft),
    lead_paint_test: p.lead_paint_test,
    lead_encapsulation_per_sqft: p.lead_encapsulation_per_sqft,
    mold_treatment_per_sqft: p.mold_treatment_per_sqft
  },
  materials: { ...m }
};

// src/lib/surfaceAreaEngine.ts
init_define_import_meta_env();
var STANDARD_ROOMS = {
  master_bedroom: {
    label: "Master Bedroom",
    widthFt: 14,
    lengthFt: 16,
    wallSqFt: 432,
    // (14+16)*2*8 = 480 minus ~48 for door/window/closet openings
    ceilingSqFt: 224,
    trimLinearFt: 56,
    // perimeter minus door/closet openings ~4ft
    doors: 1,
    windows: 2,
    closets: 1
  },
  bedroom_2: {
    label: "Bedroom",
    widthFt: 12,
    lengthFt: 12,
    wallSqFt: 336,
    // 384 minus ~48
    ceilingSqFt: 144,
    trimLinearFt: 44,
    doors: 1,
    windows: 1,
    closets: 1
  },
  bedroom_3: {
    label: "Bedroom (Small)",
    widthFt: 10,
    lengthFt: 10,
    wallSqFt: 272,
    // 320 minus ~48
    ceilingSqFt: 100,
    trimLinearFt: 36,
    doors: 1,
    windows: 1,
    closets: 1
  },
  bedroom_4: {
    label: "Bedroom (Small)",
    widthFt: 10,
    lengthFt: 10,
    wallSqFt: 272,
    ceilingSqFt: 100,
    trimLinearFt: 36,
    doors: 1,
    windows: 1,
    closets: 1
  },
  bedroom_5: {
    label: "Bedroom",
    widthFt: 12,
    lengthFt: 12,
    wallSqFt: 336,
    ceilingSqFt: 144,
    trimLinearFt: 44,
    doors: 1,
    windows: 1,
    closets: 1
  },
  living_room: {
    label: "Living Room",
    widthFt: 16,
    lengthFt: 20,
    wallSqFt: 504,
    // 576 minus ~72 for larger openings
    ceilingSqFt: 320,
    trimLinearFt: 64,
    doors: 1,
    windows: 3,
    closets: 0
  },
  dining_room: {
    label: "Dining Room",
    widthFt: 12,
    lengthFt: 14,
    wallSqFt: 368,
    // 416 minus ~48
    ceilingSqFt: 168,
    trimLinearFt: 48,
    doors: 1,
    windows: 1,
    closets: 0
  },
  kitchen: {
    label: "Kitchen",
    widthFt: 12,
    lengthFt: 14,
    wallSqFt: 240,
    // 416 minus ~176 for cabinets, backsplash, appliance areas
    ceilingSqFt: 168,
    trimLinearFt: 30,
    // less trim due to cabinets
    doors: 1,
    windows: 1,
    closets: 0
  },
  bathroom_master: {
    label: "Master Bath",
    widthFt: 10,
    lengthFt: 12,
    wallSqFt: 260,
    // 352 minus ~92 for shower/tub, vanity, mirror
    ceilingSqFt: 120,
    trimLinearFt: 36,
    doors: 1,
    windows: 1,
    closets: 0
  },
  bathroom_2: {
    label: "Bathroom",
    widthFt: 8,
    lengthFt: 10,
    wallSqFt: 200,
    // 288 minus ~88
    ceilingSqFt: 80,
    trimLinearFt: 30,
    doors: 1,
    windows: 1,
    closets: 0
  },
  bathroom_3: {
    label: "Half Bath",
    widthFt: 5,
    lengthFt: 8,
    wallSqFt: 160,
    // 208 minus ~48
    ceilingSqFt: 40,
    trimLinearFt: 22,
    doors: 1,
    windows: 0,
    closets: 0
  },
  office: {
    label: "Office/Den",
    widthFt: 10,
    lengthFt: 12,
    wallSqFt: 304,
    // 352 minus ~48
    ceilingSqFt: 120,
    trimLinearFt: 40,
    doors: 1,
    windows: 1,
    closets: 1
  },
  laundry: {
    label: "Laundry Room",
    widthFt: 6,
    lengthFt: 8,
    wallSqFt: 160,
    // 224 minus ~64 for appliance area
    ceilingSqFt: 48,
    trimLinearFt: 24,
    doors: 1,
    windows: 0,
    closets: 0
  },
  hallway: {
    label: "Hallway",
    widthFt: 4,
    lengthFt: 15,
    wallSqFt: 240,
    // long narrow, lots of wall
    ceilingSqFt: 60,
    trimLinearFt: 30,
    doors: 0,
    windows: 0,
    closets: 0
  },
  entryway: {
    label: "Entryway/Foyer",
    widthFt: 8,
    lengthFt: 8,
    wallSqFt: 200,
    // 256 minus ~56 for front door, openings
    ceilingSqFt: 64,
    trimLinearFt: 28,
    doors: 1,
    windows: 1,
    closets: 1
  },
  garage: {
    label: "Garage (2-car)",
    widthFt: 20,
    lengthFt: 22,
    wallSqFt: 560,
    // 672 minus ~112 for garage door opening
    ceilingSqFt: 440,
    trimLinearFt: 0,
    // typically no trim
    doors: 1,
    windows: 0,
    closets: 0
  },
  bonus_room: {
    label: "Bonus/Family Room",
    widthFt: 14,
    lengthFt: 18,
    wallSqFt: 448,
    // 512 minus ~64
    ceilingSqFt: 252,
    trimLinearFt: 58,
    doors: 1,
    windows: 2,
    closets: 0
  }
};
var ITEM_SURFACE_AREAS = {
  // Doors (both sides = full area, but typically paint one side + edges)
  door: {
    standard: { sqft: 21, description: "Standard interior door (3x7, one side + edges)" },
    french: { sqft: 28, description: "French door (glass panes add detail work)" },
    closet_single: { sqft: 14, description: "Single closet door" },
    closet_bifold: { sqft: 24, description: "Bifold closet door pair" },
    closet_sliding: { sqft: 28, description: "Sliding closet doors (pair)" },
    pocket: { sqft: 18, description: "Pocket door" },
    entry_exterior: { sqft: 28, description: "Exterior entry door (both sides)" },
    garage_single: { sqft: 128, description: "Single garage door" },
    garage_double: { sqft: 192, description: "Double garage door" }
  },
  // Door frame/casing: ~16 linear ft per standard door opening, 3.5" wide = ~4.7 sqft
  doorFrame: { sqft: 4.7, linearFt: 16, description: "Door frame/casing per opening" },
  // Windows
  window: {
    single: { sqft: 3.5, description: "Single window frame/sill/casing" },
    double_hung: { sqft: 5, description: "Double-hung window frame/sill" },
    french_pane: { sqft: 8, description: "French pane window (multi-pane detail)" },
    bay: { sqft: 12, description: "Bay window frame/sill/seat" },
    exterior_trim: { sqft: 4, description: "Exterior window trim surround" }
  },
  // Trim profiles — priced per linear foot, convert to sqft for surface area
  trim: {
    baseboard_3in: { sqftPerLinFt: 0.25, description: '3" baseboard' },
    baseboard_5in: { sqftPerLinFt: 0.42, description: '5.25" baseboard' },
    baseboard_7in: { sqftPerLinFt: 0.58, description: '7" baseboard' },
    crown_molding: { sqftPerLinFt: 0.38, description: 'Crown molding (~4.5")' },
    chair_rail: { sqftPerLinFt: 0.25, description: 'Chair rail (~3")' },
    wainscoting_per_sqft: { sqftPerLinFt: 1, description: "Wainscoting (per sqft of panel)" }
  },
  // Cabinets — total paintable surface area per typical set
  cabinets: {
    kitchen_small: { sqft: 120, description: "Small kitchen (10-15 doors/drawer fronts)" },
    kitchen_medium: { sqft: 200, description: "Medium kitchen (15-25 doors/drawer fronts)" },
    kitchen_large: { sqft: 320, description: "Large kitchen (25-40+ doors/drawer fronts)" },
    bathroom: { sqft: 30, description: "Bathroom vanity" },
    laundry: { sqft: 40, description: "Laundry room cabinets" }
  },
  // Closets — interior walls
  closet: {
    standard: { sqft: 80, description: "Standard reach-in closet (walls + ceiling + shelf)" },
    walkin: { sqft: 200, description: "Walk-in closet" }
  },
  // Stairways
  stairway: {
    walls_only: { sqft: 180, description: "Stairway walls (one flight, ~13 steps)" },
    walls_and_railings: { sqft: 220, description: "Stairway walls + railing/handrail" },
    full: { sqft: 300, description: "Stairway walls + railings + risers + stringers" },
    railing_per_ft: { sqft: 1.5, description: "Stair railing per linear foot" },
    spindle_each: { sqft: 1.2, description: "Per spindle/baluster" }
  },
  // Specialty items
  specialty: {
    fireplace_brick: { sqft: 80, description: "Brick fireplace surround (standard)" },
    fireplace_stone: { sqft: 80, description: "Stone fireplace surround" },
    fireplace_mantel: { sqft: 12, description: "Fireplace mantel shelf + supports" },
    fireplace_full: { sqft: 120, description: "Full fireplace (surround + mantel + hearth)" },
    exposed_beam: { sqft: 8, description: "Exposed beam per linear foot (3-sided, 6x8)" },
    builtin_bookcase: { sqft: 60, description: "Built-in bookcase (6ft wide x 8ft tall)" },
    builtin_shelving: { sqft: 40, description: "Built-in shelving unit" },
    whitewash_brick_wall: { sqft: 1, description: "Whitewashing per sqft of brick" },
    epoxy_floor: { sqft: 1, description: "Epoxy garage floor per sqft" },
    furniture_dresser: { sqft: 35, description: "Dresser (all surfaces)" },
    furniture_table: { sqft: 25, description: "Dining table" },
    furniture_chair: { sqft: 12, description: "Chair" },
    furniture_bookcase: { sqft: 40, description: "Freestanding bookcase" },
    furniture_nightstand: { sqft: 12, description: "Nightstand" },
    furniture_desk: { sqft: 30, description: "Desk" },
    accent_wall: { sqft: 1, description: "Accent wall per sqft (special color/technique)" },
    shutter_interior: { sqft: 8, description: "Interior plantation shutter (per panel)" },
    shutter_exterior: { sqft: 10, description: "Exterior shutter (per shutter)" }
  },
  // Exterior items
  exterior: {
    siding_per_sqft: { sqft: 1, description: "Exterior siding per sqft" },
    fascia_per_linft: { sqft: 0.67, description: 'Fascia board per linear foot (8" board)' },
    soffit_per_sqft: { sqft: 1, description: "Soffit per sqft" },
    gutter_per_linft: { sqft: 0.33, description: 'Gutter per linear foot (4" face)' },
    railing_simple: { sqft: 2, description: "Simple exterior railing per linear foot" },
    railing_spindles: { sqft: 4, description: "Spindle railing per linear foot" },
    deck_per_sqft: { sqft: 1, description: "Deck surface per sqft (stain/seal)" },
    fence_per_sqft: { sqft: 2, description: "Fence per linear foot (6ft tall, both sides)" },
    foundation_per_linft: { sqft: 2, description: "Foundation wall per linear foot (exposed 2ft)" }
  }
};
var CEILING_HEIGHTS = {
  standard: 8,
  nine_foot: 9,
  ten_plus: 10,
  twelve_plus: 12,
  vaulted_mixed: 12
  // average for vaulted
};
function estimateHouseLayout(sqft, bedrooms, excludedRooms = [], bathrooms, includeExtraRooms = []) {
  const beds = bedrooms || estimateBedroomCount(sqft);
  const rooms = [];
  const isStudio = sqft <= 600 && !bedrooms;
  if (isStudio) {
    rooms.push("living_room", "kitchen", "bathroom_2");
  } else {
    rooms.push("living_room", "kitchen", "hallway", "entryway");
    rooms.push("master_bedroom");
    if (beds >= 2) rooms.push("bedroom_2");
    if (beds >= 3) rooms.push("bedroom_3");
    if (beds >= 4) rooms.push("bedroom_4");
    if (beds >= 5) rooms.push("bedroom_5");
    const bathCount = bathrooms ?? (beds >= 3 ? 3 : beds >= 2 ? 2 : 1);
    if (bathCount >= 1) rooms.push("bathroom_master");
    if (bathCount >= 2) rooms.push("bathroom_2");
    if (bathCount >= 3) rooms.push("bathroom_3");
    if (beds >= 3 || sqft >= 1800) rooms.push("dining_room");
    if (sqft >= 2e3) rooms.push("office");
    if (sqft >= 2500) rooms.push("bonus_room");
    if (sqft >= 1200) rooms.push("laundry");
    for (const extra of includeExtraRooms) if (!rooms.includes(extra)) rooms.push(extra);
  }
  let totalWall = 0, totalCeiling = 0, totalTrim = 0, totalDoors = 0, totalWindows = 0, totalClosets = 0;
  let templateFloorSqFt = 0;
  const remaining = [...excludedRooms];
  for (const r of rooms) {
    const spec = STANDARD_ROOMS[r];
    if (spec) templateFloorSqFt += spec.widthFt * spec.lengthFt;
  }
  const keptRooms = [];
  for (const r of rooms) {
    const at = remaining.indexOf(r);
    if (at >= 0) {
      remaining.splice(at, 1);
      continue;
    }
    keptRooms.push(r);
    const spec = STANDARD_ROOMS[r];
    if (spec) {
      totalWall += spec.wallSqFt;
      totalCeiling += spec.ceilingSqFt;
      totalTrim += spec.trimLinearFt;
      totalDoors += spec.doors;
      totalWindows += spec.windows;
      totalClosets += spec.closets;
    }
  }
  const scale = templateFloorSqFt > 0 ? sqft / templateFloorSqFt : 1;
  const clampedScale = Math.min(2, Math.max(0.5, scale));
  return {
    rooms: keptRooms,
    totalWallSqFt: Math.round(totalWall * clampedScale),
    totalCeilingSqFt: Math.round(totalCeiling * clampedScale),
    totalTrimLinFt: Math.round(totalTrim * clampedScale),
    totalDoors,
    totalWindows,
    totalClosets
  };
}
function estimateBedroomCount(sqft) {
  if (sqft < 800) return 1;
  if (sqft < 1200) return 2;
  if (sqft < 2e3) return 3;
  if (sqft < 3e3) return 4;
  return 5;
}
function calculateExteriorSurface(sqft, stories = 1, _sidingType = "stucco") {
  const footprint = sqft / Math.max(stories, 1);
  const side = Math.sqrt(footprint);
  const perimeter = side * 4;
  const wallHeightPerStory = 9;
  const totalWallHeight = wallHeightPerStory * stories;
  const grossWall = perimeter * totalWallHeight;
  const wallSqFt = Math.round(grossWall * 0.85);
  return {
    wallSqFt,
    trimLinFt: Math.round(perimeter * 1.5),
    // fascia + corner boards
    soffitSqFt: Math.round(perimeter * 1.5),
    // ~1.5ft overhang
    gutterLinFt: Math.round(perimeter),
    windowTrimCount: Math.round(sqft / 150),
    // ~1 window per 150 sqft
    stories
  };
}
var LABOR_COMPLEXITY = {
  // Surface condition
  repaint_good: 1,
  // clean repaint, good condition
  repaint_fair: 1.1,
  // some prep needed
  repaint_poor: 1.3,
  // significant prep
  new_drywall: 1.15,
  // needs full prime
  new_wood_unprimed: 1.25,
  // prime + paint
  stained_wood_to_paint: 1.35,
  // degloss + prime + paint
  previously_wallpapered: 1.2,
  // after removal, wall needs prep
  // Height/access
  standard_height: 1,
  // 8-9ft
  tall_ceiling: 1.15,
  // 10-12ft
  vaulted: 1.3,
  // 12ft+, angles
  second_story_exterior: 1.2,
  third_story_exterior: 1.5,
  // Detail level
  simple_flat: 1,
  // flat walls, basic
  textured_wall: 1.05,
  // textured drywall
  detailed_trim: 1.15,
  // intricate profiles
  multi_pane_windows: 1.3,
  // french panes, lots of cutting in
  spindle_railings: 1.4,
  // per-spindle detail work
  cabinet_refinish: 1.3,
  // spray prep + multiple coats
  // Material-specific
  brick_paint: 1.2,
  // porous, needs more paint
  brick_whitewash: 1.1,
  // lime wash technique
  stucco: 1.1,
  // textured, uses more paint
  wood_siding: 1,
  hardie_board: 0.95,
  // smooth, paints easily
  vinyl: 0.9,
  // easiest
  epoxy_floor: 1.5,
  // multi-step process (etch, prime, coat, topcoat)
  // Color change
  same_color: 1,
  different_color: 1.1,
  // extra coat
  dramatic_change: 1.2
  // dark to light or vice versa, 3+ coats
};

// src/lib/chatEstimator/details.ts
init_define_import_meta_env();

// src/lib/chatEstimator/extractors.ts
init_define_import_meta_env();

// src/lib/chatEstimator/dateParsing.ts
init_define_import_meta_env();

// src/lib/chatEstimator/scopeWords.ts
init_define_import_meta_env();
var NOT_A_LIMIT = [
  "got",
  "have",
  "had",
  "looking",
  "trying",
  "hoping",
  "curious",
  "checking",
  "wondering",
  "be",
  "get",
  "did",
  "do",
  "really",
  "so",
  "ask",
  "asking",
  "to",
  "in case",
  "because",
  "thinking",
  "moved",
  "bought",
  "would",
  "let",
  "say",
  "said",
  "told",
  "tell",
  "think",
  "know",
  "see",
  "figure",
  "a quick",
  "a question",
  "a little",
  "a bit",
  "one more",
  "making",
  "started",
  "wanted to know"
];
var WANT_IT = "(?:want|need|wanted|needed|hope|like|would like)s?\\s+(?:it|this|that|them|things|to|you|me|us|some|a\\s+(?:price|quote|estimate|ballpark)|the\\s+(?:job|work|price))\\b";
var LEADING = new RegExp(`\\b(?:only|just)\\s+(?!${WANT_IT})(?!(?:${NOT_A_LIMIT.join("|")})\\b)[a-z0-9]`, "i");

// src/lib/chatEstimator/items.ts
init_define_import_meta_env();
var ITEM_PATTERNS = [
  { key: "nightstand", re: "night[\\s-]?stands?|bed[\\s-]?side tables?", label: ["nightstand", "nightstands"] },
  { key: "table_end", re: "(?:end|side|coffee|accent|console|sofa) tables?", label: ["small table", "small tables"] },
  { key: "table_dining", re: "(?:dining |kitchen |patio |picnic |farm ?house )?tables?", label: ["table", "tables"] },
  { key: "dresser", re: "dressers?|chests? of drawers|chests?|head[\\s-]?boards?|cribs?|bed ?frames?", label: ["dresser", "dressers"] },
  { key: "bookcase", re: "book[\\s-]?cases?|book[\\s-]?shel(?:f|ves)|shelving units?|etageres?", label: ["bookcase", "bookcases"] },
  { key: "desk", re: "desks?", label: ["desk", "desks"] },
  { key: "bench", re: "benches|bench|ottomans?", label: ["bench", "benches"] },
  { key: "lounger", re: "loungers?|chaises?(?: lounges?)?|lounge chairs?", label: ["lounger", "loungers"] },
  { key: "cabinet", re: "(?:china|curio|bar|media|file|storage|display) cabinets?|hutchs?|hutches|buffets?|sideboards?|credenzas?|armoires?|wardrobes?|tv stands?|entertainment centers?", label: ["cabinet", "cabinets"] },
  { key: "chair", re: "chairs?|stools?|bar ?stools?|rockers?|rocking chairs?|high ?chairs?", label: ["chair", "chairs"] }
];
function itemLabel(key, count) {
  const l = ITEM_PATTERNS.find((p2) => p2.key === key)?.label ?? [key, key + "s"];
  return count === 1 ? l[0] : l[1];
}
function itemsPhrase(items) {
  const counts = /* @__PURE__ */ new Map();
  for (const i2 of items) counts.set(i2, (counts.get(i2) ?? 0) + 1);
  const parts = [...counts.entries()].map(([k, n]) => n === 1 ? `a ${itemLabel(k, 1)}` : `${n} ${itemLabel(k, n)}`);
  return parts.length > 1 ? parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1] : parts[0] ?? "the pieces";
}

// src/lib/chatEstimator/details.ts
function isIsolatedDetailJob(c2) {
  return (c2.projectType === "interior" || c2.projectType === "both") && c2.interiorWalls === "no" && c2.interiorCeilings === "no" && c2.cabinets === "none" && c2.surfacesAddressed && (c2.crownMolding === "yes" || c2.chairRail === "yes" || c2.wainscoting === "yes" || c2.interiorTrim === "yes");
}
var TRIM_FEET_PER_ROOM = 44;

// src/lib/chatEstimator/itemInterviews.ts
init_define_import_meta_env();

// src/lib/chatEstimator/itemSpecs.ts
init_define_import_meta_env();
var o = (value, label, match, mult, extra = {}) => ({ value, label, match, mult, ...extra });
var has = (c2, s) => c2.specialtyServices.includes(s);
var outside = (c2) => c2.projectType === "exterior" || c2.projectType === "both";
var onHouse = (c2) => outside(c2) && c2.exteriorBody !== "no" && !c2.standaloneStructure;
var GOOD = /\b(?:good|great|fine|solid|sound|excellent|decent|ok|okay|no (?:problems|issues))\b/;
var WORN = /\b(?:faded|worn|chalky|dull|dirty|scuffed|some wear|weathered|mildew|gr[ae]y)\b/;
var BAD = /\b(?:peel(?:ing|s)?|flak(?:ing|y)|chip(?:ping|ped)|rust(?:y|ed)?|rot(?:ted|ten)?|cracked|cracking|damaged|bad|rough|terrible|awful|falling apart|heavy wear|loose|broken)\b/;
var ITEM_SPECS = [
  // ——————————————————————————————————— Staircase railing (inside)
  {
    key: "stair_rail",
    thing: "staircase railing",
    present: (c2) => c2.stairways === "yes" && ["railings_only", "walls_and_railings", "full"].includes(c2.stairwayDetails),
    lineKeys: ["stairs"],
    priority: 34.82,
    questions: [
      {
        key: "material",
        label: "what the railing is made of",
        hint: "Wood, or iron/metal?",
        ask: ["What's the railing made of: wood, wrought iron, or another metal?", "Is the railing wood, or is it iron or metal?"],
        clarify: "Wood is the most common. Wrought iron and metal balusters take more time (rust prep, a special primer, lots of small surfaces) so they are priced higher.",
        example: "Say 'wood', 'wood with iron balusters' or 'wrought iron'.",
        when: (c2) => !c2.interiorRailingMaterial || c2.interiorRailingMaterial === "wood",
        options: [
          o("iron", "wrought iron", /\b(?:wrought|iron)\b/, 1, { said: /\bwrought iron\b|\biron (?:rail|baluster|spindle)/, ctxPatch: { interiorRailingMaterial: "wrought_iron" } }),
          o("metal", "metal", /\b(?:metal|steel|aluminum|aluminium)\b/, 1, { ctxPatch: { interiorRailingMaterial: "metal" } }),
          o("wood", "wood", /\b(?:wood|wooden|oak|pine|maple)\b/, 1)
        ]
      },
      {
        key: "now",
        label: "whether the railing is painted or stained now",
        hint: "Painted, stained, or bare?",
        ask: ["Is the railing painted right now, or is it stained or varnished wood?", "What's on the railing now: paint, stain or varnish, or bare wood?"],
        clarify: "Painted wood just needs a scuff sand and new paint. Stained or varnished wood has to be sanded and primed with a bonding primer before it can be painted, which adds real labor.",
        example: "Say 'painted white', 'stained oak' or 'bare wood'.",
        when: (_c, a) => a.material !== "iron" && a.material !== "metal",
        options: [
          o("stained", "stained/varnished now", /\b(?:stain|stained|varnish|varnished|natural|dark wood|clear coat|polyurethane|oak)\b/, 1.15, { said: /\b(?:stained|varnished) (?:rail|banister|baluster|stair)|(?:rail|banister|baluster|stair)\w*[^.,;]{0,20}\b(?:stained|varnished)\b/ }),
          o("bare", "bare wood", /\b(?:bare|raw|unfinished|new wood|never (?:been )?(?:painted|stained))\b/, 1.1),
          o("painted", "painted now", /\b(?:paint|painted|white|enamel)\b/, 1)
        ]
      },
      {
        key: "goal",
        label: "what you want done to the railing",
        hint: "Paint it, restain, or strip?",
        ask: ["What do you want done: paint it, restain it, or strip it back and refinish?", "Is the plan to paint it, re-stain it, or strip it down and refinish?"],
        clarify: "Going from stain to paint needs primer. Keeping it stained means sanding and restaining. Stripping to bare wood and refinishing is the most work.",
        example: "Say 'paint it white', 'restain it' or 'strip and refinish'.",
        when: (_c, a) => a.now === "stained" || a.now === "bare",
        options: [
          o("strip", "strip and refinish", /\b(?:strip|stripped|stripping|refinish|refinishing|bare wood|down to)\b/, 1.7),
          o("restain", "restain", /\b(?:re-?stain|stain it|keep (?:it )?stained|keep the stain|same stain|varnish)\b/, 1.3),
          o("paint", "stain to paint", /\b(?:paint|painted|white|black|go (?:to|with))\b/, 1.3)
        ]
      },
      {
        key: "style",
        label: "how many spindles the railing has",
        hint: "Plain rail, or lots of spindles?",
        ask: ["Is it a plain rail with a few posts, or does it have lots of spindles (balusters)?", "Does the railing have spindles between the rail and the stairs, or is it more solid?"],
        clarify: "Every spindle has four sides and often a turned profile, so spindles are what take the time. A solid half-wall is priced like wall.",
        example: "Say 'lots of spindles', 'just a plain rail' or 'a solid half wall'.",
        when: (c2) => c2.stairwayDetails === "railings_only",
        options: [
          o("spindles", "spindle balusters", /\b(?:spindles?|balusters?|pickets?|lots|many|ornate|turned)\b/, 1, { ctxPatch: { railingType: "spindles" } }),
          o("solid", "solid/half wall", /\b(?:solid|half[\s-]?wall|panel|closed|wall)\b/, 0.7, { ctxPatch: { railingType: "simple" } }),
          o("simple", "plain rail", /\b(?:plain|simple|just (?:a )?rail|few|cable|post)\b/, 1, { ctxPatch: { railingType: "simple" } })
        ]
      },
      {
        key: "condition",
        label: "what shape the railing is in",
        hint: "What shape is it in?",
        ask: ["What shape is the railing in: good, worn, or peeling and damaged?", "How's it holding up: fine, a bit worn, or peeling and beat up?"],
        clarify: "Peeling, chipped or rusty railings need scraping and repair before any paint goes on.",
        example: "Say 'good shape', 'a little worn' or 'peeling in spots'.",
        options: [
          o("bad", "peeling/damaged", BAD, 1.25),
          o("worn", "worn", WORN, 1.08),
          o("good", "good shape", GOOD, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Railing outside (deck, porch, balcony)
  {
    key: "ext_rail",
    thing: "exterior railing",
    present: (c2) => c2.railings === "yes" && outside(c2),
    lineKeys: ["railings"],
    priority: 34.81,
    questions: [
      {
        key: "material",
        label: "what the railing is made of",
        hint: "Wood, metal, or other?",
        ask: ["What's the railing made of: wood, metal or iron, aluminum, cable, or composite/vinyl?", "Is the railing wood, metal, or something like composite or vinyl?"],
        clarify: "Wood and iron are painted or stained. Composite and vinyl usually shouldn't be painted at all, and cable rail only has its posts painted.",
        example: "Say 'wood', 'wrought iron' or 'composite'.",
        when: (c2) => !c2.exteriorRailingMaterial || c2.exteriorRailingMaterial === "wood",
        options: [
          o("iron", "iron/metal", /\b(?:iron|metal|steel)\b/, 1, { ctxPatch: { exteriorRailingMaterial: "metal" } }),
          o("aluminum", "aluminum", /\b(?:alumin(?:um|ium))\b/, 1.1),
          o("cable", "cable rail", /\bcable\b/, 1, { ctxPatch: { exteriorRailingMaterial: "cable" } }),
          o("composite", "composite/vinyl (may not be paintable)", /\b(?:composite|vinyl|trex|pvc|plastic)\b/, 1, { ctxPatch: { exteriorRailingMaterial: "composite" } }),
          o("wood", "wood", /\b(?:wood|wooden|cedar|redwood|pine|treated)\b/, 1)
        ]
      },
      {
        key: "now",
        label: "what is on the railing now",
        hint: "Bare, stained, or painted?",
        ask: ["Is the wood bare, stained, or painted right now?", "What's on the railing now: nothing (bare wood), stain, or paint?"],
        clarify: "New bare wood needs a seal coat (and time to dry out if it is brand new). Painted wood needs scraping and sanding first, and stain going to paint needs primer.",
        example: "Say 'bare gray wood', 'stained' or 'painted white'.",
        when: (c2, a) => c2.deck !== "yes" && (a.material === "wood" || a.material === void 0),
        options: [
          o("painted", "painted now (scrape and sand)", /\b(?:paint|painted|white)\b/, 1.2),
          o("stained", "stained now", /\b(?:stain|stained|sealed|sealer)\b/, 1),
          o("bare", "bare wood", /\b(?:bare|raw|new|unfinished|weathered|gr[ae]y|never)\b/, 1.1)
        ]
      },
      {
        key: "goal",
        label: "whether you want the railing painted or stained",
        hint: "Paint, or stain/seal?",
        ask: ["Do you want the railing painted, or stained or sealed?", "Paint it, or stain and seal it?"],
        clarify: "Stain and sealer soak into the wood and are quicker to apply. Paint covers completely, takes a primer coat and lasts differently.",
        example: "Say 'paint' or 'stain'.",
        when: (c2, a) => c2.deck !== "yes" && (a.material === "wood" || a.material === void 0),
        options: [
          o("paint", "paint (primed)", /\b(?:paint|painted|primer|color|solid)\b/, 1.15),
          o("stain", "stain/seal", /\b(?:stain|seal|sealer|sealant|clear|transparent|natural|waterproof)\b/, 0.9)
        ]
      },
      {
        key: "height",
        label: "how high off the ground the railing is",
        hint: "Ground level, or upstairs?",
        ask: ["Is the railing at ground level, or up on a second floor?", "How high up is it: ground level, or a second-story deck or balcony?"],
        clarify: "A second-story railing means ladder or scaffold work, which adds time.",
        example: "Say 'ground level' or 'second story'.",
        when: (c2) => c2.deck !== "yes",
        // a deck's own height answer covers its railing
        options: [
          o("upper", "second story", /\b(?:second|2nd|upper|upstairs|third|high|balcony|story)\b/, 1.25),
          o("ground", "ground level", /\b(?:ground|first|low|main|level)\b/, 1)
        ]
      },
      {
        key: "condition",
        label: "what shape the railing is in",
        hint: "What shape is it in?",
        ask: ["What shape is the railing in: fine, weathered, or peeling and rusty?", "How's the railing holding up: solid, weathered and gray, or peeling or rusting?"],
        clarify: "Weathered wood needs washing and sanding. Peeling paint and rust need scraping, wire brushing and a rust-blocking primer first.",
        example: "Say 'good', 'weathered' or 'peeling and rusty'.",
        when: (c2) => c2.deck !== "yes",
        // on a deck, the deck's own condition answer covers it
        options: [
          o("bad", "peeling/rusty", BAD, 1.4),
          o("worn", "weathered", WORN, 1.2),
          o("good", "good shape", GOOD, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Deck (its height, underside, railings and condition are asked from topics.ts)
  {
    key: "deck",
    thing: "deck",
    present: (c2) => c2.deck === "yes",
    lineKeys: ["deck"],
    priority: 34.645,
    questions: [
      {
        key: "material",
        label: "what the deck is made of",
        hint: "Wood, composite, or concrete?",
        ask: ["What's the deck made of: wood, composite, or a concrete slab?", "Is it a wood deck, composite (like Trex), or concrete?"],
        clarify: "Wood decks are the usual paint or stain job. Composite usually shouldn't be painted (it needs special paint if so), and concrete takes a masonry coating.",
        example: "Say 'wood', 'composite' or 'concrete'.",
        options: [
          o("concrete", "concrete (masonry coating)", /\b(?:concrete|slab|cement|pavers?)\b/, 1.2, { said: /\bconcrete (?:deck|patio|slab)\b/ }),
          o("composite", "composite (special paint)", /\b(?:composite|trex|azek|vinyl|pvc|plastic)\b/, 0.9, { said: /\b(?:composite|trex|azek)\b/ }),
          o("wood", "wood", /\b(?:wood|wooden|cedar|redwood|pine|treated|pressure[\s-]treated|ipe)\b/, 1)
        ]
      },
      {
        key: "now",
        label: "what is on the deck now",
        hint: "Bare, stained, or painted?",
        ask: ["Is the wood bare, stained, or painted right now?", "What's on the deck now: nothing (bare wood), stain, or paint?"],
        clarify: "New bare wood needs a seal coat (and time to dry out if it is brand new). Painted wood needs scraping and sanding first, and stain going to paint needs primer.",
        example: "Say 'bare gray wood', 'stained' or 'painted white'.",
        when: (_c, a) => a.material === "wood" || a.material === void 0,
        options: [
          o("painted", "painted now (scrape and sand)", /\b(?:paint|painted|white)\b/, 1.2),
          o("stained", "stained now", /\b(?:stain|stained|sealed|sealer)\b/, 1),
          o("bare", "bare wood", /\b(?:bare|raw|new|unfinished|weathered|gr[ae]y|never)\b/, 1.1)
        ]
      },
      {
        key: "goal",
        label: "whether you want the deck painted or stained",
        hint: "Paint, or stain/seal?",
        ask: ["Do you want the deck painted, or stained or sealed?", "Paint it, or stain and seal it?"],
        clarify: "Stain and sealer soak into the wood and are quicker to apply. Paint covers completely, takes a primer coat and lasts differently.",
        example: "Say 'paint' or 'stain'.",
        when: (_c, a) => a.material === "wood" || a.material === void 0,
        options: [
          o("paint", "paint (primed)", /\b(?:paint|painted|primer|color|solid)\b/, 1.15),
          o("stain", "stain/seal", /\b(?:stain|seal|sealer|sealant|clear|transparent|natural|waterproof)\b/, 0.9)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Fence
  {
    key: "fence",
    thing: "fence",
    present: (c2) => c2.fence === "yes",
    lineKeys: ["fence"],
    priority: 34.52,
    questions: [
      {
        key: "material",
        label: "what the fence is made of",
        hint: "Wood, metal, vinyl, or block?",
        ask: ["What's the fence made of: wood, metal or wrought iron, vinyl, or a block wall?", "Is it a wood fence, or metal, vinyl or block?"],
        clarify: "Wood fences are the usual paint or stain job. Metal needs rust treatment, block needs masonry primer, and vinyl usually shouldn't be painted.",
        example: "Say 'wood', 'wrought iron' or 'block wall'.",
        when: (c2) => c2.fenceType !== "chain_link",
        options: [
          o("block", "block wall", /\b(?:block|cmu|cinder|masonry|brick|stucco)\b/, 1.3),
          o("iron", "iron/metal", /\b(?:iron|metal|steel|alumin(?:um|ium))\b/, 1.1),
          o("vinyl", "vinyl (usually not painted)", /\bvinyl|pvc|plastic\b/, 0.8),
          o("wood", "wood", /\b(?:wood|wooden|cedar|redwood|pine|picket|privacy|board)\b/, 1)
        ]
      },
      {
        key: "now",
        label: "what is on the fence now",
        hint: "Bare, stained, or painted?",
        ask: ["Is the wood bare, stained, or painted right now?", "What's on the fence now: nothing (bare wood), stain, or paint?"],
        clarify: "New bare wood needs a seal coat (and time to dry out if it is brand new). Painted fences need scraping and sanding first, and stain going to paint needs primer.",
        example: "Say 'bare gray wood', 'stained' or 'painted white'.",
        when: (_c, a) => a.material === "wood" || a.material === void 0,
        options: [
          o("painted", "painted now (scrape and sand)", /\b(?:paint|painted|white)\b/, 1.2),
          o("stained", "stained now", /\b(?:stain|stained|sealed|sealer)\b/, 1),
          o("bare", "bare wood", /\b(?:bare|raw|new|unfinished|weathered|gr[ae]y|never)\b/, 1.1)
        ]
      },
      {
        key: "goal",
        label: "whether you want the fence painted or stained",
        hint: "Paint, or stain/seal?",
        ask: ["Do you want the fence painted, or stained or sealed?", "Paint it, or stain and seal it?"],
        clarify: "Stain and sealer soak into the wood and are quicker to apply. Paint covers completely, takes a primer coat and lasts differently.",
        example: "Say 'paint' or 'stain'.",
        when: (_c, a) => a.material === "wood" || a.material === void 0,
        options: [
          o("paint", "paint (primed)", /\b(?:paint|painted|primer|color|solid)\b/, 1.15),
          o("stain", "stain/seal", /\b(?:stain|seal|sealer|sealant|clear|transparent|natural|waterproof)\b/, 0.9)
        ]
      },
      {
        key: "sides",
        label: "whether one side or both sides of the fence are done",
        hint: "One side, or both?",
        ask: ["Do you want both sides of the fence done, or just your side?", "Both sides, or only the side you see?"],
        clarify: "Both sides roughly doubles the work. A fence shared with a neighbor is often just your side.",
        example: "Say 'both sides' or 'just my side'.",
        options: [
          o("both", "both sides", /\b(?:both|two sides|each side|all sides|inside and out)\b/, 1),
          o("one", "one side only", /\b(?:one|just (?:my|our|the|this)|only (?:my|our|the|this)|my side|our side|front side|one side|single)\b/, 0.55)
        ]
      },
      {
        key: "condition",
        label: "what shape the fence is in",
        hint: "Fine, mildewed, or rotting?",
        ask: ["What shape is it in: pretty good, gray and mildewy, or peeling with some loose or rotted boards?", "How's the fence holding up: fine, weathered, or falling apart in spots?"],
        clarify: "Mildew and gray wood need a wash first. Peeling paint gets scraped, and rotted or loose boards need carpentry before painting.",
        example: "Say 'pretty good', 'gray and mildewy' or 'some rotted boards'.",
        options: [
          o("bad", "peeling/rotted boards", BAD, 1.35),
          o("worn", "needs a wash first", WORN, 1.15),
          o("good", "good shape", GOOD, 1)
        ]
      },
      {
        key: "gates",
        label: "how many gates the fence has",
        hint: "How many gates?",
        ask: ["How many gates does the fence have?", "Any gates in it, and how many?"],
        clarify: "Each gate has two faces plus a frame and edges, so each one is priced on its own.",
        example: "Say 'none', 'one' or 'three'.",
        options: [
          o("many", "3+ gates", /\b(?:three|3|four|4|five|5|several|many|a few)\b/, 1, { add: { description: "Fence gates (3 or more)", amount: 350, category: "Exterior" } }),
          o("some", "1-2 gates", /\b(?:one|1|two|2|a gate|a couple|single|double)\b/, 1, { add: { description: "Fence gate(s)", amount: 140, category: "Exterior" } }),
          o("none", "no gates", /\b(?:no|none|zero|nope|without)\b/, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Front door
  {
    key: "entry_door",
    thing: "front door",
    present: (c2) => c2.entryDoor === "yes",
    lineKeys: ["entry_door"],
    priority: 34.91,
    questions: [
      {
        key: "finish",
        label: "what the front door is finished with now",
        hint: "Painted or stained now?",
        ask: ["Is the front door painted now, or is it stained or varnished wood?", "What's the front door's finish: paint, or a stain or varnish?"],
        clarify: "A painted door is the simplest. Stained or varnished wood needs sanding, stripping and several coats of a weather-grade finish, so it takes two or three times as long.",
        example: "Say 'painted', 'stained wood' or 'stained, and I want it painted'.",
        options: [
          o("stain_to_paint", "stained, going to paint", /\b(?:stain\w*|varnish\w*)\b.*\b(?:paint|painted|white|black)\b|\bpaint\b.*\b(?:over|instead)\b/, 1.8),
          o("stain", "stained/varnished (refinish)", /\b(?:stain|stained|varnish|varnished|natural|wood grain|clear|refinish|stripped?)\b/, 2.2),
          o("paint", "painted", /\b(?:paint|painted|fiberglass|steel|white|enamel)\b/, 1)
        ]
      },
      {
        key: "glass",
        label: "whether the door has glass, sidelights or a transom",
        hint: "Glass, sidelights, transom?",
        ask: ["Does the door have glass, side windows (sidelights) or a transom window above it?", "Any glass in or around the door, like sidelights or a transom?"],
        clarify: "Glass and sidelights have to be masked or cut in around, and each extra frame adds time.",
        example: "Say 'no glass', 'a glass insert' or 'two sidelights'.",
        options: [
          o("sidelights", "sidelights/transom", /\b(?:sidelights?|side lights?|side windows?|transom)\b/, 1.5),
          o("glass", "glass inserts", /\b(?:glass|window|panes?|lites?)\b/, 1.2),
          o("none", "plain door", /\b(?:no|none|plain|solid|nope|just a door)\b/, 1)
        ]
      },
      {
        key: "double",
        label: "whether it is a single or a double door",
        hint: "Single or double door?",
        ask: ["Is it a single door, or a double door?", "One door or a pair?"],
        clarify: "A pair of doors is nearly twice the surface.",
        example: "Say 'single' or 'double doors'.",
        options: [
          o("double", "double door", /\b(?:double|pair|two doors|french|both doors|2 doors)\b/, 1.8),
          o("single", "single door", /\b(?:single|one|just one|regular|standard|1)\b/, 1)
        ]
      },
      {
        key: "sides",
        label: "whether the inside of the door is painted too",
        hint: "Outside only, or both sides?",
        ask: ["Do you want just the outside of the door, or the inside and the frame as well?", "Outside face only, or both sides and the frame?"],
        clarify: "The inside face, the edges and the frame count as real extra surface.",
        example: "Say 'outside only' or 'both sides and the frame'.",
        when: (c2) => !onHouse(c2),
        options: [
          o("both", "both sides and frame", /\b(?:both|inside|frame|jamb|all|everything|each side)\b/, 1),
          o("outside", "outside face only", /\b(?:outside|exterior|just the front|one side|only|front)\b/, 0.65)
        ]
      },
      {
        key: "condition",
        label: "what shape the front door is in",
        hint: "Faded, peeling, or fine?",
        ask: ["What shape is the door in: good, faded and sun-beaten, or peeling and damaged?", "How's the door holding up: fine, faded, or peeling?"],
        clarify: "Sun-baked or peeling finish needs sanding and spot repair before any new coat will stick.",
        example: "Say 'good', 'faded' or 'peeling'.",
        when: (c2) => !onHouse(c2),
        options: [
          o("bad", "peeling/damaged", BAD, 1.4),
          o("worn", "faded", WORN, 1.15),
          o("good", "good shape", GOOD, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Garage door
  {
    key: "garage_door",
    thing: "garage door",
    present: (c2) => c2.garageDoor !== "none",
    lineKeys: ["garage_door"],
    priority: 34.92,
    questions: [
      {
        key: "material",
        label: "what the garage door is made of",
        hint: "Steel, wood, or other?",
        ask: ["What's the garage door made of: steel, wood, aluminum or fiberglass?", "Is the garage door steel, wood, or something else?"],
        clarify: "Steel is the most common and the simplest to paint. Wood needs more sanding and more coats.",
        example: "Say 'steel' or 'wood'.",
        options: [
          o("wood", "wood", /\b(?:wood|wooden|cedar)\b/, 1.4),
          o("other", "aluminum/fiberglass", /\b(?:alumin(?:um|ium)|fiberglass|vinyl|composite)\b/, 1),
          o("steel", "steel", /\b(?:steel|metal|insulated|standard|normal)\b/, 1)
        ]
      },
      {
        key: "style",
        label: "what style the garage door is",
        hint: "Flat, paneled, or carriage?",
        ask: ["Is the door flat, paneled, or carriage-style with trim and decorative hardware?", "What style: smooth and flat, raised panels, or carriage-house?"],
        clarify: "Raised panels and carriage-style doors have a lot more edges and detail than a flat door.",
        example: "Say 'paneled', 'flat' or 'carriage-house style'.",
        when: (c2) => !onHouse(c2),
        options: [
          o("carriage", "carriage style", /\b(?:carriage|decorative|trim|hardware|windows?)\b/, 1.4),
          o("panel", "paneled", /\b(?:panel|panels|paneled|raised)\b/, 1.15),
          o("flat", "flat", /\b(?:flat|smooth|plain|simple)\b/, 1)
        ]
      },
      {
        key: "inside",
        label: "whether the inside of the garage door is painted too",
        hint: "Outside only, or inside too?",
        ask: ["Do you want the inside of the garage door painted too, or only the outside?", "Just the outside face of the door, or the inside as well?"],
        clarify: "The inside face is a whole extra side to paint.",
        example: "Say 'outside only' or 'both sides'.",
        options: [
          o("both", "inside too", /\b(?:both|inside|each side|two sides|yes)\b/, 1.7),
          o("outside", "outside only", /\b(?:outside|exterior|just the front|one side|only|no)\b/, 1)
        ]
      },
      {
        key: "condition",
        label: "what shape the garage door is in",
        hint: "Faded, peeling, or rusty?",
        ask: ["What shape is it in: good, faded and chalky, or peeling and rusty?", "How's the garage door's finish: fine, faded, or peeling and rusting?"],
        clarify: "Rust and peeling mean scraping, rust treatment and primer first.",
        example: "Say 'faded', 'good' or 'peeling'.",
        when: (c2) => !onHouse(c2),
        options: [
          o("bad", "peeling/rusty", BAD, 1.5),
          o("worn", "faded/chalky", WORN, 1.1),
          o("good", "good shape", GOOD, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Outside shutters
  {
    key: "ext_shutters",
    thing: "exterior shutters",
    present: (c2) => c2.exteriorShutters === "yes",
    lineKeys: ["ext_shutters"],
    priority: 29.96,
    questions: [
      {
        key: "style",
        label: "what style the shutters are",
        hint: "Louvered, panel, or plank?",
        ask: ["Are the shutters louvered (slatted), solid panel, or board-and-batten?", "What style are the shutters: louvered, flat panel, or plank-style?"],
        clarify: "Louvered shutters take about twice as long because every slat is painted individually.",
        example: "Say 'louvered' or 'flat panel'.",
        options: [
          o("louvered", "louvered", /\b(?:louver\w*|slat\w*|blinds?)\b/, 1.7),
          o("batten", "board-and-batten", /\b(?:board|batten|plank)\b/, 1.1),
          o("panel", "panel", /\b(?:panel|panels|solid|flat|raised)\b/, 1)
        ]
      },
      {
        key: "material",
        label: "what the shutters are made of",
        hint: "Wood, vinyl, or composite?",
        ask: ["What are the shutters made of: wood, vinyl, composite or aluminum?", "Wood shutters, or vinyl or composite?"],
        clarify: "Vinyl and composite need paint made for them and lighter colors; wood is the usual paint job.",
        example: "Say 'wood' or 'vinyl'.",
        options: [
          o("vinyl", "vinyl/composite", /\b(?:vinyl|composite|plastic|pvc|alumin(?:um|ium))\b/, 1),
          o("wood", "wood", /\b(?:wood|wooden|cedar)\b/, 1.1)
        ]
      },
      {
        key: "now",
        label: "what is on the shutters now",
        hint: "Bare, stained, or painted?",
        ask: ["Is the wood bare, stained, or painted right now?", "What's on the shutters now: nothing (bare wood), stain, or paint?"],
        clarify: "New bare wood needs a seal coat (and time to dry out if it is brand new). Painted wood needs scraping and sanding first, and stain going to paint needs primer.",
        example: "Say 'bare gray wood', 'stained' or 'painted white'.",
        when: (_c, a) => a.material === "wood" || a.material === void 0,
        options: [
          o("painted", "painted now (scrape and sand)", /\b(?:paint|painted|white)\b/, 1.2),
          o("stained", "stained now", /\b(?:stain|stained|sealed|sealer)\b/, 1),
          o("bare", "bare wood", /\b(?:bare|raw|new|unfinished|weathered|gr[ae]y|never)\b/, 1.1)
        ]
      },
      {
        key: "goal",
        label: "whether you want the shutters painted or stained",
        hint: "Paint, or stain/seal?",
        ask: ["Do you want the shutters painted, or stained or sealed?", "Paint it, or stain and seal it?"],
        clarify: "Stain and sealer soak into the wood and are quicker to apply. Paint covers completely, takes a primer coat and lasts differently.",
        example: "Say 'paint' or 'stain'.",
        when: (_c, a) => a.material === "wood" || a.material === void 0,
        options: [
          o("paint", "paint (primed)", /\b(?:paint|painted|primer|color|solid)\b/, 1.15),
          o("stain", "stain/seal", /\b(?:stain|seal|sealer|sealant|clear|transparent|natural|waterproof)\b/, 0.9)
        ]
      },
      {
        key: "height",
        label: "whether the shutters are upstairs",
        hint: "Ground floor, or upstairs?",
        ask: ["Are the shutters all on the ground floor, or are some upstairs?", "Any shutters on a second floor?"],
        clarify: "Upstairs shutters need ladder time.",
        example: "Say 'all ground floor' or 'some upstairs'.",
        when: (c2) => !onHouse(c2),
        options: [
          o("upper", "some upstairs", /\b(?:upstairs|second|2nd|upper|some|both|top|yes)\b/, 1.3),
          o("ground", "ground floor", /\b(?:ground|first|downstairs|all|low|no)\b/, 1)
        ]
      },
      {
        key: "removal",
        label: "whether the shutters can come off the house",
        hint: "Take them off, or paint in place?",
        ask: ["Can the shutters come off the house to be sprayed, or should they be painted in place?", "Okay to take the shutters down for painting, or do they stay up?"],
        clarify: "Taking them off to spray is quicker and gives a smoother finish; painting in place is slower.",
        example: "Say 'take them off' or 'paint in place'.",
        when: (c2) => !onHouse(c2),
        options: [
          o("inplace", "painted in place", /\b(?:in place|on the house|stay|leave them|up|don'?t remove)\b/, 1),
          o("off", "removed and sprayed", /\b(?:off|remove|take (?:them )?(?:down|off)|spray|yes|sure)\b/, 0.85)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Inside doors
  {
    key: "int_doors",
    thing: "interior doors",
    present: (c2) => c2.interiorDoors !== "none" && !!c2.doorsIncluded,
    lineKeys: ["doors"],
    priority: 29.915,
    questions: [
      {
        key: "style",
        label: "what style the doors are",
        hint: "Flat, paneled, or glass?",
        ask: ["What style are the doors: flat and smooth, paneled (raised or shaker), or French doors with glass panes?", "Are the doors plain flat slabs, paneled, or glass-pane French doors?"],
        clarify: "Paneled doors take about a third more time than flat ones, and glass-pane doors take two to three times as long because every pane is cut in.",
        example: "Say 'flat', 'six-panel' or 'French doors'.",
        options: [
          o("french", "French/glass-pane doors", /\b(?:french|glass|panes?|lites?|divided)\b/, 2.5),
          o("mixed", "mix of door styles", /\b(?:mix|mixed|both|different|variety)\b/, 1.6),
          o("panel", "paneled doors", /\b(?:panel\w*|shaker|raised|six[\s-]?panel|craftsman)\b/, 1.3),
          o("flat", "flat doors", /\b(?:flat|smooth|plain|slab|hollow|simple)\b/, 1)
        ]
      },
      {
        key: "sides",
        label: "whether both sides of the doors are painted",
        hint: "Both sides, or one?",
        ask: ["Both sides of each door and the edges, or just the room side?", "Do you want both faces of the doors done, or only one?"],
        clarify: "Both sides plus the edges is the full price. One side only is about half.",
        example: "Say 'both sides' or 'just the room side'.",
        options: [
          o("both", "both sides", /\b(?:both|each side|two sides|front and back|all|yes|edges)\b/, 1),
          o("one", "one side only", /\b(?:one|just|only|room side|single)\b/, 0.6)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Windows
  {
    key: "windows",
    thing: "windows",
    present: (c2) => c2.interiorWindows !== "none" || c2.exteriorWindows !== "none",
    lineKeys: ["windows", "ext_windows"],
    priority: 29.925,
    questions: [
      {
        key: "style",
        label: "what style the windows are",
        hint: "Plain panes, or many small panes?",
        ask: ["What kind of windows are they: standard single or double-hung, or many small panes (divided lite), or large bay or bow windows?", "Are the windows plain, or divided into lots of small panes?"],
        clarify: "Windows divided into small panes take two to four times as long as a plain window, because every pane is cut in separately.",
        example: "Say 'standard', 'lots of small panes' or 'a big bay window'.",
        options: [
          o("divided", "divided-pane windows", /\b(?:divided|small panes?|muntin\w*|grids?|grilles?|many panes?|lots of panes|colonial|french|lites?)\b/, 2.5),
          o("bay", "bay/bow windows", /\b(?:bay|bow|picture|large|big)\b/, 1.5),
          o("standard", "standard windows", /\b(?:standard|regular|normal|plain|single|double[\s-]?hung|slider|casement|simple)\b/, 1)
        ]
      },
      {
        key: "material",
        label: "what the window frames are made of",
        hint: "Wood, vinyl, or aluminum?",
        ask: ["What are the window frames made of: wood, vinyl, aluminum or clad?", "Wood frames, or vinyl or aluminum?"],
        clarify: "Wood frames are the normal paint job. Vinyl and aluminum usually are not painted, or need a special bonding paint.",
        example: "Say 'wood' or 'vinyl'.",
        options: [
          o("wood", "wood frames", /\b(?:wood|wooden)\b/, 1),
          o("other", "vinyl/aluminum frames (special paint)", /\b(?:vinyl|alumin(?:um|ium)|clad|fiberglass)\b/, 1.15)
        ]
      },
      {
        key: "height",
        label: "whether any windows are on an upper floor",
        hint: "Ground floor, or upstairs?",
        ask: ["Are all the windows on the ground floor, or are some on a second floor?", "Any windows upstairs that need a tall ladder?"],
        clarify: "Second-floor windows outside mean ladder work, which adds about a quarter.",
        example: "Say 'all ground floor' or 'half are upstairs'.",
        when: (c2) => c2.exteriorWindows !== "none",
        options: [
          o("upper", "some upstairs", /\b(?:upstairs|second|2nd|upper|some|half|several|both|yes)\b/, 1.3),
          o("ground", "ground floor", /\b(?:ground|first|downstairs|all|low|no)\b/, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Gutters
  {
    key: "gutters",
    thing: "gutters",
    present: (c2) => c2.gutters === "yes",
    lineKeys: ["gutters"],
    priority: 34.93,
    questions: [
      {
        key: "material",
        label: "what the gutters are made of",
        hint: "Aluminum, steel, copper, or vinyl?",
        ask: ["What are the gutters made of: aluminum, steel, copper or vinyl?", "Are the gutters metal (aluminum or steel), copper, or vinyl?"],
        clarify: "Aluminum and steel need a bonding primer. Copper is normally left alone (its green patina is the finish) and vinyl usually shouldn't be painted.",
        example: "Say 'aluminum', 'steel' or 'vinyl'.",
        options: [
          o("steel", "steel/galvanized", /\b(?:steel|galvanized|iron)\b/, 1.15),
          o("other", "copper/vinyl (special handling)", /\b(?:copper|vinyl|plastic)\b/, 1),
          o("aluminum", "aluminum", /\b(?:alumin(?:um|ium)|metal|seamless)\b/, 1)
        ]
      },
      {
        key: "condition",
        label: "what shape the gutters are in",
        hint: "Fine, peeling, or rusty?",
        ask: ["What shape are the gutters in: good, faded, or rusty and peeling?", "Are the gutters in good shape, or rusting and peeling?"],
        clarify: "Rust gets wire-brushed and primed with a rust blocker before painting.",
        example: "Say 'good', 'faded' or 'rusty'.",
        when: (c2) => !onHouse(c2),
        options: [
          o("bad", "rusty/peeling", BAD, 1.3),
          o("worn", "faded", WORN, 1.08),
          o("good", "good shape", GOOD, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— A separate building (shed, barn, gazebo...)
  {
    key: "outbuilding",
    thing: "separate building",
    present: (c2) => !!c2.standaloneStructure,
    lineKeys: ["ext_body"],
    priority: 34.94,
    questions: [
      {
        key: "siding",
        label: "what the building is covered with",
        hint: "Smooth, rough, or metal?",
        ask: ["What's the outside of it: smooth lap siding, rough plywood (T1-11) or board-and-batten, or metal?", "What's the outside surface: smooth siding, rough-sawn plywood or board-and-batten, or metal or vinyl?"],
        clarify: "Rough plywood and board-and-batten soak up 25 to 40 percent more paint and take more brushwork. Metal needs a bonding primer.",
        example: "Say 'T1-11', 'smooth siding' or 'metal'.",
        options: [
          o("rough", "rough T1-11/board-and-batten", /\b(?:t1[\s-]?11|plywood|board|batten|rough|rustic|log|shake)\b/, 1.3),
          o("metal", "metal", /\b(?:metal|steel|alumin(?:um|ium)|corrugated|tin)\b/, 1.1),
          o("smooth", "smooth siding", /\b(?:smooth|lap|vinyl|stucco|hardie|plain|regular|standard)\b/, 1)
        ]
      },
      {
        key: "height",
        label: "how tall the building is",
        hint: "Under 10 feet, or taller?",
        ask: ["How tall are the walls: under about ten feet, or taller than that?", "Is it a low building (ten feet or under), or taller?"],
        clarify: "Anything over about ten feet needs extension ladders or a lift.",
        example: "Say 'about 8 feet' or 'two stories tall'.",
        options: [
          o("tall", "over 10 ft tall", /\b(?:tall|two[\s-]?stor\w+|2[\s-]?stor\w+|loft|1[1-9]|2\d|over (?:ten|10)|higher|barn|high)\b/, 1.25),
          o("low", "under 10 ft", /\b(?:under|low|short|single|one[\s-]?stor\w+|[5-9]|ten|10|small|standard)\b/, 1)
        ]
      },
      {
        key: "extras",
        label: "what else on the building gets painted",
        hint: "Outside only, or trim/inside too?",
        ask: ["Is it just the outside walls, or also the trim and doors, or the inside as well?", "Outside walls only, or the trim, doors and inside too?"],
        clarify: "Trim and doors are small add-ons. The inside is priced as its own set of walls.",
        example: "Say 'outside only' or 'inside and out'.",
        options: [
          o("inside", "inside as well", /\b(?:inside|interior|in and out|both|everything|all)\b/, 1.5),
          o("trim", "trim and doors too", /\b(?:trim|doors?|windows?|roof)\b/, 1.1),
          o("outside", "outside walls only", /\b(?:outside|exterior|just|only|walls|no)\b/, 1)
        ]
      },
      {
        key: "condition",
        label: "what shape the building is in",
        hint: "Good, peeling, or rotting?",
        ask: ["What shape is it in: good, peeling, or has some rot or mildew?", "How is the paint and wood holding up: fine, peeling, or rotting in spots?"],
        clarify: "Peeling means scraping and priming, and rot has to be repaired before painting.",
        example: "Say 'good', 'peeling' or 'some rot'.",
        options: [
          o("bad", "peeling/rot/mildew", BAD, 1.4),
          o("worn", "worn/faded", WORN, 1.1),
          o("good", "good shape", GOOD, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Patio cover / overhang / pergola
  {
    key: "patio_cover",
    thing: "patio cover",
    present: (c2) => c2.overhangs === "yes",
    lineKeys: ["overhangs"],
    priority: 34.71,
    questions: [
      {
        key: "structure",
        label: "what kind of cover it is",
        hint: "Solid, open slats, or beadboard?",
        ask: ["Is it a solid ceiling, open slats and beams (like a pergola), or beadboard?", "Is the cover solid on top, open with slats, or a tongue-and-groove ceiling?"],
        clarify: "Open slats and beams have four faces each, so they take longer than a flat solid ceiling for the same size.",
        example: "Say 'solid', 'open slats' or 'beadboard'.",
        options: [
          o("open", "open slats/beams", /\b(?:open|slats?|beams?|rafters?|pergola|lattice|louver\w*)\b/, 1.6),
          o("beadboard", "beadboard/tongue-and-groove", /\b(?:beadboard|bead board|tongue|groove|planks?)\b/, 1.3),
          o("solid", "solid ceiling", /\b(?:solid|flat|plain|stucco|drywall|plaster)\b/, 1)
        ]
      },
      {
        key: "material",
        label: "what the cover is made of",
        hint: "Wood, stucco, or aluminum?",
        ask: ["What's it made of: wood, stucco, or aluminum?", "Is the cover wood, stucco or aluminum?"],
        clarify: "Aluminum covers are usually factory-finished and don't hold paint well. Stucco needs a masonry primer.",
        example: "Say 'wood', 'stucco' or 'aluminum'.",
        options: [
          o("aluminum", "aluminum (special prep)", /\b(?:alumin(?:um|ium)|metal|vinyl)\b/, 1.3),
          o("stucco", "stucco", /\bstucco|plaster\b/, 1.1),
          o("wood", "wood", /\b(?:wood|wooden|cedar|redwood)\b/, 1)
        ]
      },
      {
        key: "now",
        label: "what is on the cover now",
        hint: "Bare, stained, or painted?",
        ask: ["Is the wood bare, stained, or painted right now?", "What's on the cover now: nothing (bare wood), stain, or paint?"],
        clarify: "New bare wood needs a seal coat (and time to dry out if it is brand new). Painted wood needs scraping and sanding first, and stain going to paint needs primer.",
        example: "Say 'bare gray wood', 'stained' or 'painted white'.",
        when: (_c, a) => a.material === "wood" || a.material === void 0,
        options: [
          o("painted", "painted now (scrape and sand)", /\b(?:paint|painted|white)\b/, 1.2),
          o("stained", "stained now", /\b(?:stain|stained|sealed|sealer)\b/, 1),
          o("bare", "bare wood", /\b(?:bare|raw|new|unfinished|weathered|gr[ae]y|never)\b/, 1.1)
        ]
      },
      {
        key: "goal",
        label: "whether you want the cover painted or stained",
        hint: "Paint, or stain/seal?",
        ask: ["Do you want the cover painted, or stained or sealed?", "Paint it, or stain and seal it?"],
        clarify: "Stain and sealer soak into the wood and are quicker to apply. Paint covers completely, takes a primer coat and lasts differently.",
        example: "Say 'paint' or 'stain'.",
        when: (_c, a) => a.material === "wood" || a.material === void 0,
        options: [
          o("paint", "paint (primed)", /\b(?:paint|painted|primer|color|solid)\b/, 1.15),
          o("stain", "stain/seal", /\b(?:stain|seal|sealer|sealant|clear|transparent|natural|waterproof)\b/, 0.9)
        ]
      },
      {
        key: "height",
        label: "how high the underside is",
        hint: "About how high up is it?",
        ask: ["About how high is the underside: under 9 feet, 9 to 12, or higher?", "How high is the ceiling of the cover?"],
        clarify: "Overhead work is slower and needs taller ladders or scaffold the higher it goes.",
        example: "Say 'about 8 feet' or '12 feet'.",
        options: [
          o("high", "over 12 ft high", /\b(?:1[3-9]|2\d|over (?:12|twelve)|very high|two[\s-]?stor\w+)\b/, 1.4),
          o("mid", "9-12 ft high", /\b(?:9|10|11|12|nine|ten|eleven|twelve|medium|tall)\b/, 1.2),
          o("low", "under 9 ft", /\b(?:[5-8]|eight|seven|low|short|standard|under)\b/, 1)
        ]
      },
      {
        key: "posts",
        label: "whether the posts or columns holding it up get painted",
        hint: "Paint the posts or columns too?",
        ask: ["Are there posts or columns holding it up that should be painted too?", "Should the posts or columns under the cover get painted as well?"],
        clarify: "Posts and columns have four sides and a base to cut in around, so they're priced on top of the ceiling and beams.",
        example: "Say 'yes, the posts too' or 'no, just the ceiling'.",
        dismissive: "yes",
        options: [
          o("no", "ceiling/beams only", /\b(?:no|nope|nah|none|just the (?:ceiling|top|beams?)|only the (?:ceiling|top|beams?)|skip|don'?t)\b/, 1),
          o("yes", "posts/columns too", /\b(?:yes|yeah|yep|yup|sure|please|posts?|columns?|pillars?|both|all|everything|too)\b/, 1, { add: { description: "Patio cover posts/columns", amount: 180, category: "Exterior" } })
        ]
      },
      {
        key: "condition",
        label: "what shape the cover is in",
        hint: "Good, peeling, or stained?",
        ask: ["What shape is it in: good, peeling paint, or stained wood you want painted?", "How does it look now: fine, peeling, or natural or stained wood?"],
        clarify: "Peeling paint is scraped first, and stained wood needs primer before it can be painted.",
        example: "Say 'good', 'peeling' or 'stained'.",
        options: [
          o("bad", "peeling or stained-to-paint", /\b(?:peel\w*|flak\w*|stain\w*|varnish\w*|bare|weathered|damaged|bad|rot\w*)\b/, 1.3),
          o("good", "good shape", GOOD, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Fireplace and mantel
  {
    key: "fireplace",
    thing: "fireplace",
    present: (c2) => has(c2, "fireplace") || c2.fireplaceType !== "",
    lineKeys: ["fireplace"],
    priority: 30.4,
    questions: [
      {
        key: "material",
        label: "what the fireplace is made of",
        hint: "Brick, stone, or tile?",
        ask: ["What's the fireplace made of: brick, stone, tile, or plaster?", "Is the fireplace brick, stone or tile?"],
        clarify: "Brick is the usual one. Stone and tile can be painted, but they need a bonding primer and are less durable.",
        example: "Say 'brick' or 'stone with a wood mantel'.",
        options: [
          o("tile", "stone/tile (bonding primer)", /\b(?:stone|tile|marble|granite|slate)\b/, 1.2),
          o("plaster", "plaster/drywall", /\b(?:plaster|drywall|smooth|stucco)\b/, 0.9),
          o("brick", "brick", /\b(?:brick|masonry)\b/, 1)
        ]
      },
      {
        key: "look",
        label: "what look you want for the fireplace",
        hint: "Paint, whitewash, or limewash?",
        ask: ["What look do you want: solid paint, a whitewash, a soft limewash, or a German schmear (mortar wash)?", "Painted solid, whitewashed, limewashed, or German schmear?"],
        clarify: "Solid paint is the simplest. Limewash and German schmear are more skilled techniques: schmear involves mortar work and is priced the highest.",
        example: "Say 'just paint it white', 'limewash' or 'German schmear'.",
        options: [
          o("schmear", "German schmear", /\b(?:schmear|smear|mortar wash)\b/, 1.7),
          o("limewash", "limewash", /\blime[\s-]?wash\b/, 1.4),
          o("whitewash", "whitewash", /\bwhite[\s-]?wash\b/, 1.1),
          o("paint", "solid paint", /\b(?:paint|painted|solid|white|black|color)\b/, 1)
        ]
      },
      {
        key: "height",
        label: "how big the fireplace is",
        hint: "Fireplace only, or to the ceiling?",
        ask: ["How big is it: just the fireplace face, up to the mantel, or all the way to the ceiling?", "Is it only the fireplace itself, or does it run up to the ceiling?"],
        clarify: "A full-height chimney breast is much more surface and needs a taller ladder.",
        example: "Say 'just the front', 'up to the mantel' or 'floor to ceiling'.",
        options: [
          o("ceiling", "floor to ceiling", /\b(?:ceiling|floor to|full|whole wall|all the way|vaulted|chimney)\b/, 1.4),
          o("face", "fireplace face only", /\b(?:face|front|just|only|mantel|small|surround)\b/, 1)
        ]
      },
      {
        key: "soot",
        label: "whether the fireplace has soot staining",
        hint: "Any soot or smoke staining?",
        ask: ["Is there soot or smoke staining on it?", "Any black soot or smoke marks on the brick or surround?"],
        clarify: "Soot has to be cleaned and sealed first, or it bleeds through the paint.",
        example: "Say 'no', 'a little' or 'quite a bit'.",
        options: [
          o("heavy", "heavy soot (cleaning and sealing)", /\b(?:heavy|a lot|quite a bit|lots|bad|black|very|thick|yes)\b/, 1, { add: { description: "Fireplace soot cleaning and sealing", amount: 200 } }),
          o("light", "light soot", /\b(?:light|little|some|slight|bit|minor)\b/, 1.05),
          o("none", "no soot", /\b(?:no|none|clean|nope|not)\b/, 1)
        ]
      },
      {
        key: "firebox",
        label: "whether the inside of the firebox is painted",
        hint: "Paint the inside of the firebox?",
        ask: ["Do you want the inside of the firebox painted too?", "Should the inside firebox be painted with heat-resistant paint?"],
        clarify: "The firebox needs a special high-heat paint, usually black, priced separately.",
        example: "Say 'yes' or 'no, leave the inside'.",
        options: [
          o("yes", "firebox painted (high-heat paint)", /^\W*(?:yes|yeah|yep|sure|please|inside too|do it)\b/, 1, { add: { description: "Firebox high-heat paint", amount: 175 } }),
          o("no", "firebox left as is", /\b(?:no|nope|leave|skip|just)\b/, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Exposed beams
  {
    key: "beams",
    thing: "beams",
    present: (c2) => has(c2, "beams"),
    lineKeys: ["beams"],
    priority: 30.5,
    questions: [
      {
        key: "height",
        label: "how high the ceiling is",
        hint: "How high is the ceiling?",
        ask: ["How high is the ceiling the beams are on: standard (8 to 9 feet), 10 to 12 feet, or higher or vaulted?", "About how tall is the ceiling where the beams are?"],
        clarify: "Height is the biggest factor for beams: tall and vaulted ceilings need scaffolding or a lift.",
        example: "Say 'about 9 feet', '12 feet' or 'vaulted'.",
        options: [
          o("vaulted", "high or vaulted (scaffold)", /\b(?:vaulted|cathedral|1[3-9]|2\d|very high|scaffold|lift|high)\b/, 1.7),
          o("tall", "10-12 ft", /\b(?:10|11|12|ten|eleven|twelve|tall)\b/, 1.3),
          o("standard", "standard height", /\b(?:8|9|eight|nine|standard|normal|regular)\b/, 1)
        ]
      },
      {
        key: "finish",
        label: "what the beams are finished with and what you want",
        hint: "Stained now? Paint, restain, or whitewash?",
        ask: ["What do you want done with the beams: paint them, restain them, or whitewash them? And are they stained or painted now?", "Are the beams stained or painted now, and what's the plan: paint, restain or whitewash?"],
        clarify: "Going from stained wood to paint needs a stain blocker and primer. Restaining means sanding. Whitewashing is a different technique.",
        example: "Say 'stained now, paint them white', 'restain' or 'whitewash'.",
        options: [
          o("stain_to_paint", "stained, going to paint", /\b(?:stain\w*|dark|natural|wood)\b.*\b(?:paint|white|black)\b/, 1.35),
          o("restain", "restain", /\b(?:re-?stain|stain)\b/, 1.3),
          o("whitewash", "whitewash", /\bwhite[\s-]?wash|pickl\w*\b/, 1.2),
          o("paint", "paint over paint", /\b(?:paint|painted|white|same)\b/, 1)
        ]
      },
      {
        key: "type",
        label: "what the beams are",
        hint: "Real wood, faux, or coffered?",
        ask: ["Are they solid wood beams, faux hollow beams, or a coffered or tray ceiling?", "Real wood beams, faux beams, or a coffered ceiling?"],
        clarify: "Faux beams are smooth and quicker; rough solid or reclaimed wood soaks up much more finish; coffered ceilings have lots of faces.",
        example: "Say 'solid rough wood', 'faux' or 'coffered'.",
        options: [
          o("rough", "rough/reclaimed solid wood", /\b(?:rough|reclaimed|rustic|solid|real|hand[\s-]?hewn|rough[\s-]?sawn|wood)\b/, 1.2),
          o("coffer", "coffered/tray", /\b(?:coffer\w*|tray)\b/, 1.2),
          o("faux", "faux beams", /\b(?:faux|fake|hollow|foam|polyurethane|box|smooth)\b/, 0.85)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Brick and masonry
  {
    key: "brick",
    thing: "brick",
    present: (c2) => has(c2, "brick") || c2.brickSqft != null,
    lineKeys: ["brick"],
    priority: 30.6,
    questions: [
      {
        key: "now",
        label: "whether the brick has been painted before",
        hint: "Raw, or painted before?",
        ask: ["Has the brick been painted or sealed before, or is it raw brick?", "Is it bare brick, or has it been painted already?"],
        clarify: "Raw brick takes whatever finish you like. Painted brick can't take limewash or whitewash without stripping, and peeling paint has to be scraped first.",
        example: "Say 'raw brick', 'painted and in good shape' or 'painted and peeling'.",
        options: [
          o("peeling", "painted and peeling (scrape/strip)", /\b(?:peel\w*|flak\w*|sealed|failing|chip\w*)\b/, 1.3),
          o("painted", "painted before", /\b(?:paint|painted|coat\w*)\b/, 1),
          o("raw", "raw brick", /\b(?:raw|bare|unpainted|natural|never|original|exposed|no)\b/, 1)
        ]
      },
      {
        key: "condition",
        label: "what condition the mortar and brick are in",
        hint: "Any white powder or crumbling?",
        ask: ["Any white powder, crumbling mortar or damp spots on it?", "Does the brick or mortar show white powder, crumbling or moisture?"],
        clarify: "White powder (efflorescence) and crumbling mortar have to be cleaned and repaired first, or the paint fails.",
        example: "Say 'no', 'a bit of white powder' or 'crumbling mortar'.",
        options: [
          o("bad", "crumbling mortar/moisture", /\b(?:crumbl\w*|damp|moist\w*|water|leak\w*|cracked|loose|bad|a lot)\b/, 1.35),
          o("powder", "white powder (efflorescence) to clean", /\b(?:powder\w*|white|efflorescence|salt\w*|a bit|some|little)\b/, 1.15),
          o("good", "sound", /\b(?:no|none|good|fine|clean|nope|solid)\b/, 1)
        ]
      },
      {
        key: "height",
        label: "how high the brick is",
        hint: "One story, or two plus chimney?",
        ask: ["How high does the brick go: one story, two stories, or a chimney too?", "Is the brick on the ground floor only, or higher up or on a chimney?"],
        clarify: "A second story or a chimney needs ladders or a lift and adds about half again.",
        example: "Say 'just one story' or 'up the chimney'.",
        when: (c2) => outside(c2),
        options: [
          o("tall", "second story or chimney", /\b(?:two|2|second|chimney|upper|tall|high|three|3)\b/, 1.5),
          o("one", "one story", /\b(?:one|1|single|ground|low|first|short)\b/, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Garage floor / epoxy
  {
    key: "epoxy",
    thing: "epoxy floor",
    present: (c2) => has(c2, "epoxy") || c2.epoxyGarageSqft != null,
    lineKeys: ["epoxy"],
    priority: 30.7,
    questions: [
      {
        key: "now",
        label: "what the floor is like now",
        hint: "Bare, coated, or sealed?",
        ask: ["What's the floor like now: bare concrete, an old coating or paint, or sealed?", "Is the concrete bare, painted or coated already, or sealed?"],
        clarify: "An old coating has to be ground off first, and sealer stops new epoxy from bonding, so both add prep.",
        example: "Say 'bare concrete', 'old epoxy peeling' or 'sealed'.",
        options: [
          o("coated", "old coating to remove", /\b(?:coat\w*|paint\w*|epoxy|peel\w*|old)\b/, 1.25),
          o("sealed", "sealed (grind first)", /\b(?:seal\w*|stain\w*|polished)\b/, 1.1),
          o("bare", "bare concrete", /\b(?:bare|raw|plain|new|unfinished|concrete)\b/, 1)
        ]
      },
      {
        key: "condition",
        label: "what condition the concrete is in",
        hint: "Cracks, pits, or oil stains?",
        ask: ["Any cracks, pits, flaking spots or oil stains in the floor?", "How's the concrete itself: smooth, a few cracks, lots of cracks and pitting, or heavy oil stains?"],
        clarify: "Cracks and pits have to be filled and ground smooth, and heavy oil has to be treated before anything will stick.",
        example: "Say 'a few hairline cracks', 'lots of cracks' or 'oil stains'.",
        options: [
          o("many", "many cracks or pitting (repair)", /\b(?:many|lots|wide|spall\w*|pits?|pitted|pitting|bad|deep|large|big cracks)\b/, 1.4),
          o("oil", "oil stains (degrease)", /\b(?:oil|grease|stains?|heavy)\b/, 1.2),
          o("few", "a few cracks", /\b(?:few|some|hairline|small|minor|crack\w*|little)\b/, 1.15),
          o("good", "smooth and sound", /\b(?:no|none|good|smooth|clean|fine|nope)\b/, 1)
        ]
      },
      {
        key: "finish",
        label: "what epoxy finish you want",
        hint: "Solid, flake, or metallic?",
        ask: ["What finish do you want: a plain solid color, color flakes, or a metallic?", "Solid color, decorative flake, or metallic epoxy?"],
        clarify: "Solid color is the basic system. Flake adds a broadcast and a topcoat, and metallic is the most involved.",
        example: "Say 'solid gray', 'flake' or 'metallic'.",
        when: (c2) => !c2.epoxyType,
        options: [
          o("metallic", "metallic epoxy", /\bmetallic\b/, 1.8),
          o("flake", "flake system", /\b(?:flake\w*|chips?|speckle\w*|decorative|full system)\b/, 1.4),
          o("solid", "solid color", /\b(?:solid|plain|basic|simple|one color|gray|grey)\b/, 1)
        ]
      },
      {
        key: "moisture",
        label: "whether the floor gets damp",
        hint: "Does the floor ever get damp?",
        ask: ["Does the floor ever get damp, with white powder or damp patches after rain?", "Any moisture problems with the slab?"],
        clarify: "Moisture coming up through the slab makes epoxy peel, so it needs a moisture-barrier primer.",
        example: "Say 'no' or 'it gets damp sometimes'.",
        options: [
          o("damp", "damp slab (moisture barrier)", /\b(?:damp|moist\w*|wet|sometimes|yes|white powder|leak\w*|water)\b/, 1.2),
          o("dry", "dry", /\b(?:no|dry|never|nope|fine|not)\b/, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Built-ins and bookcases
  {
    key: "built_ins",
    thing: "built-in shelving",
    present: (c2) => has(c2, "built_ins") || c2.builtInCount != null,
    lineKeys: ["built_ins"],
    priority: 29.75,
    questions: [
      {
        key: "now",
        label: "what the built-ins are finished with now",
        hint: "Painted, stained, or laminate?",
        ask: ["Are the built-ins painted now, stained wood, or laminate?", "What are they finished with now: paint, stain, or laminate?"],
        clarify: "Stained wood and laminate need degloss and a bonding primer before paint, which adds a quarter or so.",
        example: "Say 'painted white', 'stained oak' or 'laminate'.",
        options: [
          o("stained", "stained/laminate (degloss and prime)", /\b(?:stain\w*|varnish\w*|laminate|melamine|thermofoil|oak|natural)\b/, 1.25),
          o("painted", "painted now", /\b(?:paint\w*|white|enamel|mdf)\b/, 1)
        ]
      },
      {
        key: "shape",
        label: "what the built-ins are like",
        hint: "Open shelves, or doors too?",
        ask: ["Are they open shelves only, or do they have doors and drawers too?", "Just shelves, or shelves with cabinet doors and drawers?"],
        clarify: "Every shelf has five faces plus the back, and each door or drawer front is priced like a cabinet door.",
        example: "Say 'open shelves' or 'shelves with doors at the bottom'.",
        options: [
          o("doors", "shelves plus doors/drawers", /\b(?:doors?|drawers?|cabinet\w*|both)\b/, 1.3),
          o("open", "open shelves", /\b(?:open|shelves|shelf|just|only|bookcase)\b/, 1)
        ]
      },
      {
        key: "height",
        label: "how tall the built-ins are",
        hint: "Standard height, or floor to ceiling?",
        ask: ["How tall are they: standard height, or floor to ceiling with a ladder needed?", "Do they go up past what a normal ladder reaches?"],
        clarify: "Anything above about eight feet means ladder work.",
        example: "Say 'about 6 feet' or 'floor to ceiling'.",
        options: [
          o("tall", "floor to ceiling", /\b(?:ceiling|tall|high|floor to|10|9|ladder|over (?:8|eight))\b/, 1.15),
          o("standard", "standard height", /\b(?:standard|normal|short|[3-7]|six|five|four|low)\b/, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Furniture
  {
    key: "furniture",
    thing: "furniture",
    present: (c2) => c2.furnitureItems.length > 0,
    lineKeys: ["furniture"],
    priority: 29.97,
    questions: [
      {
        key: "material",
        label: "what the furniture is made of",
        hint: "Solid wood, veneer, laminate, or metal?",
        ask: ["What's it made of: solid wood, veneer, laminate (like a flat-pack piece), or metal?", "Is the furniture solid wood, veneer, laminate or metal?"],
        clarify: "Veneer is thin and can't be stripped hard. Laminate needs a bonding primer, and metal needs rust treatment and a metal primer.",
        example: "Say 'solid oak', 'veneer', 'laminate' or 'wrought iron'.",
        options: [
          o("metal", "metal (rust treatment, metal primer)", /\b(?:metal|iron|steel|alumin(?:um|ium)|wrought)\b/, 1.25),
          o("laminate", "laminate (bonding primer)", /\b(?:laminate|particle\s?board|mdf|melamine|ikea|flat[\s-]?pack|thermofoil)\b/, 1.25),
          o("veneer", "veneer", /\bveneer\b/, 1),
          o("wood", "solid wood", /\b(?:solid|wood|wooden|oak|pine|maple|cherry|walnut|teak|cedar)\b/, 1)
        ]
      },
      {
        key: "detail",
        label: "how detailed the furniture is",
        hint: "Plain, or carved with spindles?",
        ask: ["Is it plain, or does it have carvings, spindles or lots of detail?", "Smooth and simple, or lots of spindles and carved detail?"],
        clarify: "Spindles and carving take a lot of brush time, so heavily detailed pieces are priced higher.",
        example: "Say 'plain', 'some detail' or 'heavy carving'.",
        options: [
          o("heavy", "heavy carving or spindles", /\b(?:heavy|carv\w*|spindles?|ornate|intricate|lots|detailed|fancy)\b/, 1.5),
          o("some", "some detail", /\b(?:some|bit|little|moderate|trim|routed)\b/, 1.2),
          o("plain", "plain", /\b(?:plain|simple|smooth|flat|modern|no|clean)\b/, 1)
        ]
      },
      {
        key: "where",
        label: "whether the furniture lives outside",
        hint: "Indoor, or outdoor use?",
        ask: ["Does it live inside the house, or out on a patio or deck?", "Is it used inside, or outside in the weather?"],
        clarify: "Outdoor pieces need an exterior-grade finish and more prep for weathering.",
        example: "Say 'inside' or 'it's patio furniture'.",
        when: (c2) => c2.projectType !== "interior" || c2.furnitureItems.some((i2) => /lounger|bench|table_dining|chair/.test(i2)),
        options: [
          o("outdoor", "outdoor use (exterior-grade finish)", /\b(?:outdoor|outside|patio|deck|garden|porch|yard|pool)\b/, 1.2),
          o("indoor", "kept inside", /\b(?:indoor|inside|house|living|bedroom|kitchen|dining room)\b/, 1)
        ]
      }
    ]
  },
  // ——————————————————————————————————— Closets
  {
    key: "closets",
    thing: "closets",
    present: (c2) => c2.closets !== "none",
    lineKeys: ["closets"],
    priority: 29.935,
    questions: [
      {
        key: "shelves",
        label: "what the closet shelving is",
        hint: "Wire, wood, or laminate shelves?",
        ask: ["What are the closet shelves: wire, wood, or laminate?", "Wire shelving, wood shelves, or laminate?"],
        clarify: "Wire shelving is slow to paint and often not worth it; wood shelves are normal; laminate needs a bonding primer.",
        example: "Say 'wire', 'wood' or 'laminate'.",
        options: [
          o("laminate", "laminate shelves", /\b(?:laminate|melamine|white shelves)\b/, 1.3),
          o("wood", "wood shelves", /\b(?:wood|wooden|shelves)\b/, 1.2),
          o("wire", "wire shelving (left alone)", /\b(?:wire|rod|none|no shelves|just a rod)\b/, 1)
        ]
      },
      {
        key: "contents",
        label: "whether the closets are empty",
        hint: "Empty, or full of stuff?",
        ask: ["Will the closets be emptied for the painters, or will we work around clothes and shelves?", "Empty closets, or full?"],
        clarify: "A full closet has to be masked and cut in around, which adds a lot of time.",
        example: "Say 'empty' or 'full of stuff'.",
        options: [
          o("full", "full (work around contents)", /\b(?:full|clothes|stuff|work around|not empty|contents|items)\b/, 1.3),
          o("empty", "empty", /\b(?:empty|cleared|nothing|will empty|vacant|yes)\b/, 1)
        ]
      }
    ]
  }
];

// src/lib/chatEstimator/itemInterviews.ts
var SPECS = ITEM_SPECS;
var itemTopicId = (spec, q) => `item_${spec.key}_${q.key}`;
function answersFor(ctx, specKey) {
  const out = {};
  for (const [k, v] of Object.entries(ctx.itemAnswers ?? {})) if (k.startsWith(specKey + ".")) out[k.slice(specKey.length + 1)] = v;
  return out;
}
var seedOf = (c2) => `${c2.zipCode}|${c2.projectType}|${c2.squareFeet}|${Object.keys(c2.itemAnswers ?? {}).length}|${c2.responseLengths.join(",")}`;
function pick(variants, seedStr) {
  let h = 0;
  for (let i2 = 0; i2 < seedStr.length; i2++) h = h * 31 + seedStr.charCodeAt(i2) >>> 0;
  return variants[h % variants.length];
}
function itemTopics() {
  const topics = [];
  for (const spec of SPECS) {
    spec.questions.forEach((q, i2) => {
      const id = itemTopicId(spec, q);
      topics.push({
        id,
        priority: spec.priority + i2 * 1e-3,
        relevant: (c2) => spec.present(c2) && (!q.when || q.when(c2, answersFor(c2, spec.key))),
        alreadyAnswered: (c2) => (c2.itemAnswers ?? {})[`${spec.key}.${q.key}`] != null || (c2.extAnswered ?? []).includes(id),
        ask: (c2) => pick(q.ask, seedOf(c2)),
        clarify: () => q.clarify,
        example: () => q.example
      });
    });
  }
  return topics;
}
function applyItemAnswers(lines, ctx, regionalMult) {
  const extra = [];
  for (const spec of SPECS) {
    if (!spec.present(ctx)) continue;
    const answers = answersFor(ctx, spec.key);
    let mult = 1;
    const notes = [];
    for (const q of spec.questions) {
      const v = answers[q.key];
      const o2 = v != null ? q.options.find((opt) => opt.value === v) : void 0;
      if (!o2) continue;
      if (o2.mult && o2.mult !== 1) {
        mult *= o2.mult;
        notes.push(o2.label);
      }
      if (o2.add) extra.push({ category: o2.add.category ?? "Prep Work", description: o2.add.description, amount: o2.add.amount * regionalMult, key: `${spec.key}_${q.key}` });
    }
    if (mult === 1) continue;
    for (const line of lines) {
      if (!line.key || !spec.lineKeys.includes(line.key)) continue;
      line.amount *= mult;
      line.description += ` \u2014 ${notes.join(", ")}`;
    }
  }
  return [...lines, ...extra];
}

// src/lib/estimateEngine.ts
var CABINET_FINISH_MULTIPLIER = { painted: 1, primed: 0.93, bare_wood: 1.18, stained: 1.25, laminate: 1.28 };
var WOOD_FINISH_MULTIPLIER = { painted: 1, primed: 0.95, bare_wood: 1.15, stained: 1.3 };
var WOOD_FINISH_NOTE = { bare_wood: "bare wood: sand + prime", stained: "stained: degloss + prime", primed: "pre-primed", painted: "" };
var woodFinishFactor = (finish, ctx) => ctx.hasStainedWood === "yes" ? 1 : WOOD_FINISH_MULTIPLIER[finish] ?? 1;
var CABINET_FINISH_NOTE = { bare_wood: ", bare wood: sand + primer", stained: ", stained: degloss + stain-blocking primer", laminate: ", laminate: adhesion primer", primed: ", pre-primed", painted: "" };
var CEILING_HEIGHT_FACTOR = { standard: 1, nine_foot: 1.05, ten_plus: 1.25, twelve_plus: 1.6, vaulted_mixed: 2 };
var CEILING_HEIGHT_LABEL = { standard: "standard (8 ft)", nine_foot: "9 ft", ten_plus: "10 to 11 ft", twelve_plus: "12 ft or more", vaulted_mixed: "vaulted or cathedral (16 ft and up)" };
var CEILING_ACCESS_CHARGE = { twelve_plus: 300, vaulted_mixed: 600 };
function repeatUnitFactor(units) {
  return units >= 50 ? 0.33 : units >= 25 ? 0.44 : units >= 10 ? 0.55 : units >= 4 ? 0.7 : units >= 2 ? 0.88 : 1;
}
var ONE_COAT_FACTOR = 0.85;
var TOUCH_UP_FACTOR = 0.7;
var CHAIR_KIND_FACTOR = { dining: 1, arm: 1.3, stool: 0.85, rocker: 1.4, upholstered: 1.15 };
var CABINET_STYLE_FACTOR = { slab: 1, shaker: 1.06, raised: 1.12, detailed: 1.18 };
var CABINET_CONDITION_FACTOR = { good: 1, grain: 1.1, worn: 1.15 };
function doorCountFactor(n) {
  return n <= 2 ? 1 : n <= 5 ? 0.92 : n <= 10 ? 0.85 : n <= 20 ? 0.78 : 0.72;
}
var DOOR_ON_SITE_FACTOR = 0.88;
var TIER_FACTOR = { full: 1, one_coat: ONE_COAT_FACTOR, touch_up: TOUCH_UP_FACTOR };
function interiorTreatmentBlend(ctx, rooms, surface) {
  const turnover = ctx.propertyType === "rental" && ctx.occupancy === "vacant";
  const fallback = ctx.interiorColorChange === "same" && !turnover ? "one_coat" : "full";
  const treatments = ctx.roomTreatments ?? {};
  let total = 0;
  let weighted = 0;
  let full = 0;
  let oneCoat = false;
  let touchUp = false;
  for (const r of rooms) {
    const spec = STANDARD_ROOMS[r];
    const area = spec ? surface === "wall" ? spec.wallSqFt : spec.ceilingSqFt : 0;
    if (area <= 0) continue;
    const tier = treatments[r] ?? fallback;
    total += area;
    weighted += area * TIER_FACTOR[tier];
    if (tier === "full") full += area;
    else if (tier === "one_coat") oneCoat = true;
    else touchUp = true;
  }
  if (total === 0) return { factor: TIER_FACTOR[fallback], fullShare: fallback === "full" ? 1 : 0, oneCoat: fallback === "one_coat", touchUp: false };
  return { factor: weighted / total, fullShare: full / total, oneCoat, touchUp };
}
var GUTTER_MASKING_SHARE = 0.4;
function calculateEstimate(ctx) {
  const lineItems = [];
  let volumeEfficiencyUsed = 1;
  const sqft = ctx.squareFeet || estimateSqftFromBedrooms(ctx.bedroomCount) || 1500;
  const { multiplier: regionalMult } = getRegionalMultiplier(ctx.zipCode);
  const ceilingHeight = CEILING_HEIGHTS[ctx.ceilingHeight] || 8;
  const off = (key) => ctx.excludedItems.includes(key);
  const layout = getLayout(ctx, sqft);
  const fullLayout = ctx.excludedRooms.length > 0 ? getLayout({ ...ctx, excludedRooms: [] }, sqft) : layout;
  const roomFraction = getRoomFraction(ctx);
  const trimShare = fullLayout.totalTrimLinFt > 0 ? layout.totalTrimLinFt / fullLayout.totalTrimLinFt : 1;
  const roomShare = fullLayout.rooms.length > 0 ? layout.rooms.length / fullLayout.rooms.length : 1;
  const roomGone = (r) => ctx.excludedRooms.includes(r);
  const detailOnly = isIsolatedDetailJob(ctx);
  const detailFeet = detailOnly && ctx.detailRoomCount ? ctx.detailRoomCount * TRIM_FEET_PER_ROOM : null;
  const allBathsGone = fullLayout.rooms.filter((r) => r.startsWith("bathroom")).every(roomGone) && fullLayout.rooms.some((r) => r.startsWith("bathroom"));
  const conditionMultiplier = getConditionMultiplier(ctx);
  if (ctx.projectType === "interior" || ctx.projectType === "both") {
    const tallShare = ctx.tallCeilingShare ?? 1;
    const heightRatio = 1 + (ceilingHeight / 8 - 1) * tallShare;
    const effectiveWallSqFt = Math.round(layout.totalWallSqFt * heightRatio * roomFraction);
    const volEff = volumeEfficiency(effectiveWallSqFt);
    const tallCeilingFactor = CEILING_HEIGHT_FACTOR[ctx.ceilingHeight] ?? 1;
    const heightNote = ctx.ceilingHeight !== "standard" && CEILING_HEIGHT_LABEL[ctx.ceilingHeight] ? ` (${CEILING_HEIGHT_LABEL[ctx.ceilingHeight]} ceilings)` : "";
    const tallWallFactorRaw = 1 + (tallCeilingFactor - 1) / 2;
    const tallWallFactor = 1 + (tallWallFactorRaw - 1) * tallShare;
    volumeEfficiencyUsed = volEff;
    if (ctx.interiorWalls !== "no" && !off("walls")) {
      const wallRate = getWallRate(ctx);
      const textureMultiplier = ctx.wallTexture === "heavy_texture" ? 1.15 : ctx.wallTexture === "textured" ? 1.05 : 1;
      const wallBlend = interiorTreatmentBlend(ctx, layout.rooms, "wall");
      const colorEfficiency = wallBlend.factor;
      const treatmentNote = wallBlend.oneCoat || wallBlend.touchUp ? ` (${[wallBlend.oneCoat ? "same-color rooms, one coat" : "", wallBlend.touchUp ? "touch-up rooms" : ""].filter(Boolean).join(", ")})` : "";
      lineItems.push({
        category: "Interior",
        description: `Interior Walls${heightNote}${treatmentNote}`,
        amount: effectiveWallSqFt * wallRate * textureMultiplier * colorEfficiency * regionalMult * conditionMultiplier * volEff * tallWallFactor,
        key: "walls"
      });
    }
    if (ctx.accentWalls === "yes" && !off("accent_walls")) {
      const count = ctx.accentWallCount || 1;
      const accentSqFt = Math.min(Math.round(effectiveWallSqFt * 0.15), count * 130);
      lineItems.push({
        category: "Interior",
        description: count > 1 ? `Accent Walls (${count})` : "Accent Wall",
        // a separate color means its own setup and extra cut-in along the neighbouring walls
        amount: Math.max(accentSqFt * RESOLVED_BASE_RATES.specialty.accent_wall_per_sqft, count * 90) * regionalMult,
        key: "accent_walls"
      });
    }
    if (ctx.interiorCeilings === "yes" && !off("ceilings")) {
      const ceilingSqFt = Math.round(layout.totalCeilingSqFt * roomFraction);
      const ceilingRate = getCeilingRate(ctx);
      lineItems.push({
        category: "Interior",
        description: `Ceilings${heightNote}`,
        amount: ceilingSqFt * ceilingRate * regionalMult * volEff * (ctx.ceilingType === "vaulted" ? 1 : 1 + (tallCeilingFactor - 1) * tallShare) * interiorTreatmentBlend(ctx, layout.rooms, "ceiling").factor,
        key: "ceilings"
      });
      if (ctx.ceilingColorChange === "different" || ctx.ceilingColorChange === "dramatic") {
        lineItems.push({
          category: "Interior",
          description: ctx.ceilingColorChange === "dramatic" ? "Ceiling Color Change (dark to light, extra coats)" : "Ceiling Color Change (extra coat)",
          amount: ceilingSqFt * ceilingRate * (ctx.ceilingColorChange === "dramatic" ? 0.5 : 0.3) * regionalMult * volEff
        });
      }
    }
    if (ctx.interiorTrim === "yes" && !off("trim")) {
      const trimLinFt = ctx.trimLinearFeet ? Math.round(ctx.trimLinearFeet * trimShare) : detailFeet ?? Math.round(layout.totalTrimLinFt * roomFraction);
      const trimRate = getTrimRate(ctx);
      const trimCond = ctx.trimCondition || (ctx.projectCondition === "new_construction" ? "new" : "existing_good");
      lineItems.push({
        category: "Interior",
        description: `Trim & Baseboards${ctx.trimLinearFeet ? ` (${trimLinFt} lin ft)` : ""}${WOOD_FINISH_NOTE[ctx.trimFinish] ? ` (${WOOD_FINISH_NOTE[ctx.trimFinish]})` : ""}`,
        amount: trimLinFt * trimRate * regionalMult * conditionMultiplier * volEff * woodFinishFactor(ctx.trimFinish, ctx),
        key: "trim"
      });
      if (trimCond === "new" || trimCond === "mixed") {
        const newTrimFraction = trimCond === "mixed" ? 0.5 : 1;
        const caulkFillLinFt = Math.round(trimLinFt * newTrimFraction);
        lineItems.push({
          category: "Prep Work",
          description: `Trim Prep \u2014 Caulk & Fill Nail Holes (${caulkFillLinFt} lin ft)`,
          amount: caulkFillLinFt * (RESOLVED_BASE_RATES.prep.caulking_per_linft + 0.5) * regionalMult
        });
      }
      if (trimCond === "existing_fair") {
        lineItems.push({
          category: "Prep Work",
          description: "Trim Prep \u2014 Sand & Degloss",
          amount: trimLinFt * ITEM_SURFACE_AREAS.trim.baseboard_3in.sqftPerLinFt * RESOLVED_BASE_RATES.prep.sanding_degloss_per_sqft * regionalMult
        });
      }
    }
    if (ctx.crownMolding === "yes" && !off("crown")) {
      const crownLinFt = ctx.crownLinearFeet ? Math.round(ctx.crownLinearFeet * trimShare) : detailFeet ?? Math.round(layout.totalTrimLinFt * roomFraction * 0.8);
      lineItems.push({
        category: "Interior",
        description: `${ctx.crownLinearFeet ? `Crown Molding (${crownLinFt} lin ft)` : "Crown Molding"}${heightNote}`,
        amount: crownLinFt * RESOLVED_BASE_RATES.trim.crown_molding * regionalMult * (1 + (tallCeilingFactor - 1) * 0.7 * tallShare),
        // reaching crown at height costs more
        key: "crown"
      });
    }
    if (ctx.chairRail === "yes" && !off("chair_rail")) {
      const railFt = ctx.chairRailLinearFeet ? Math.round(ctx.chairRailLinearFeet * trimShare) : detailFeet ?? Math.round(layout.totalTrimLinFt * roomFraction * 0.8);
      lineItems.push({
        category: "Interior",
        description: ctx.chairRailLinearFeet ? `Chair Rail (${railFt} lin ft)` : "Chair Rail",
        amount: railFt * RESOLVED_BASE_RATES.trim.chair_rail * regionalMult,
        key: "chair_rail"
      });
    }
    if (ctx.wainscoting === "yes" && !off("wainscoting")) {
      const wainscotSqFt = ctx.wainscotSqft ? Math.round(ctx.wainscotSqft * trimShare) : detailFeet ? Math.round(detailFeet * 3) : Math.round(effectiveWallSqFt * 0.15);
      lineItems.push({
        category: "Interior",
        description: ctx.wainscotSqft ? `Wainscoting / Paneling (${wainscotSqFt} sq ft)` : "Wainscoting / Paneling",
        amount: wainscotSqFt * RESOLVED_BASE_RATES.trim.wainscoting_per_sqft * regionalMult,
        key: "wainscoting"
      });
    }
    if (ctx.interiorDoors !== "none" && !off("doors")) {
      const doorCount = ctx.doorCount || Math.round(layout.totalDoors * roomFraction);
      const doorTypes = ctx.doorTypes.length > 0 ? ctx.doorTypes : ["standard"];
      const materialFactor = ctx.doorMaterial === "metal" || ctx.doorMaterial === "fiberglass" ? 0.85 : ctx.doorMaterial === "mixed" ? 0.92 : 1;
      const doorsRideAlong = ctx.interiorWalls !== "no" || ctx.interiorCeilings === "yes" || ctx.cabinets !== "none";
      let doorTotal = 0;
      for (const type of doorTypes) {
        const countForType = Math.ceil(doorCount / doorTypes.length);
        const rate = getDoorRate(type);
        doorTotal += countForType * rate;
      }
      lineItems.push({
        category: "Interior",
        description: `Interior Doors (${doorCount})${WOOD_FINISH_NOTE[ctx.doorFinish] ? ` (${WOOD_FINISH_NOTE[ctx.doorFinish]})` : ""}`,
        // (no wall-area volume discount here: doors have their own, by count and by whether the crew is already on site)
        amount: doorTotal * materialFactor * regionalMult * conditionMultiplier * doorCountFactor(doorCount) * (doorsRideAlong ? DOOR_ON_SITE_FACTOR : 1) * woodFinishFactor(ctx.doorFinish, ctx),
        key: "doors"
      });
      if (ctx.doorFrames === "yes") {
        lineItems.push({
          category: "Interior",
          description: "Door Frames & Casings",
          amount: doorCount * RESOLVED_BASE_RATES.doors.door_frame * regionalMult,
          key: "door_frames"
        });
      }
    }
    if (ctx.interiorWindows !== "none" && !off("windows")) {
      const winCount = ctx.windowCount || Math.round(layout.totalWindows * roomFraction);
      const winTypes = ctx.windowTypes.length > 0 ? ctx.windowTypes : ["single"];
      let winTotal = 0;
      for (const type of winTypes) {
        const countForType = Math.ceil(winCount / winTypes.length);
        const rate = getWindowRate(type);
        winTotal += countForType * rate;
      }
      lineItems.push({
        category: "Interior",
        description: `Window Frames/Sills (${winCount})`,
        amount: winTotal * regionalMult * volEff,
        key: "windows"
      });
    }
    if (ctx.cabinets !== "none") {
      const inferred = ctx.cabinets === "bathroom" || ctx.cabinets === "laundry" ? [ctx.cabinets] : ["kitchen"];
      const locations = (ctx.cabinetLocations.length > 0 ? ctx.cabinetLocations : inferred).filter(
        (l) => !off(`cabinets:${l}`) && !(l === "kitchen" && roomGone("kitchen")) && !(l === "bathroom" && allBathsGone) && !(l === "laundry" && roomGone("laundry"))
      );
      const finishMultiplier = CABINET_FINISH_MULTIPLIER[ctx.cabinetFinish];
      const cabinetComplexity = finishMultiplier ?? (ctx.hasStainedWood === "yes" ? LABOR_COMPLEXITY.cabinet_refinish : 1);
      const finishNote = CABINET_FINISH_NOTE[ctx.cabinetFinish] ?? "";
      const scopeMultiplier = ctx.cabinetScope === "inside_too" ? 1.5 : 1;
      const cabinetDetailFactor = (CABINET_STYLE_FACTOR[ctx.cabinetStyle ?? ""] ?? 1) * (CABINET_CONDITION_FACTOR[ctx.cabinetCondition ?? ""] ?? 1) * (ctx.interiorColorChange === "dramatic" ? 1.2 : ctx.interiorColorChange === "different" ? 1.1 : 1);
      const detailNote = [ctx.cabinetStyle && ctx.cabinetStyle !== "slab" ? ctx.cabinetStyle + " doors" : "", ctx.cabinetCondition === "grain" ? "grain filling" : ctx.cabinetCondition === "worn" ? "repairs first" : "", ctx.interiorColorChange === "dramatic" ? "dark to light, extra coats" : ctx.interiorColorChange === "different" ? "new color, extra coat" : ""].filter(Boolean).join(", ");
      for (const loc of locations) {
        const rate = loc === "kitchen" && ctx.cabinetDoorCount ? ctx.cabinetDoorCount * RESOLVED_BASE_RATES.cabinets.per_door + RESOLVED_BASE_RATES.cabinets.kitchen_setup : getCabinetRate(loc, sqft);
        const desc = ctx.cabinetScope === "inside_too" ? `${capitalize(loc)} Cabinets (inside + out${finishNote})` : `${capitalize(loc)} Cabinets${finishNote ? ` (${finishNote.replace(/^, /, "")})` : ""}`;
        lineItems.push({
          category: "Interior",
          description: detailNote ? `${desc} (${detailNote})` : desc,
          // spraying (masking, set-up, a smooth factory-like finish) costs more than brushing and rolling
          amount: rate * scopeMultiplier * regionalMult * cabinetComplexity * (ctx.cabinetMethod === "sprayed" ? 1.2 : 1) * cabinetDetailFactor,
          key: `cabinets:${loc}`
        });
      }
    }
    if (ctx.closets !== "none" && !off("closets")) {
      const closetCount = ctx.closetCount || Math.round(layout.totalClosets * roomFraction) || 2;
      const shelvingAdd = ctx.closetShelving === "extensive" ? 250 : ctx.closetShelving === "built_in" ? 150 : ctx.closetShelving === "wire" ? 35 : 0;
      if (ctx.closets === "standard") {
        lineItems.push({
          category: "Interior",
          description: `Closets (${closetCount})${shelvingAdd ? " + shelving" : ""}`,
          amount: closetCount * (RESOLVED_BASE_RATES.closets.standard + shelvingAdd) * regionalMult,
          key: "closets"
        });
      } else if (ctx.closets === "walkin") {
        lineItems.push({
          category: "Interior",
          description: `Walk-in Closets (${closetCount})${shelvingAdd ? " + shelving" : ""}`,
          amount: closetCount * (RESOLVED_BASE_RATES.closets.walkin_small + shelvingAdd * 1.5) * regionalMult,
          key: "closets"
        });
      } else if (ctx.closets === "both") {
        const half = Math.ceil(closetCount / 2);
        lineItems.push({
          category: "Interior",
          description: `Standard Closets (${half})${shelvingAdd ? " + shelving" : ""}`,
          amount: half * (RESOLVED_BASE_RATES.closets.standard + shelvingAdd) * regionalMult
        });
        lineItems.push({
          category: "Interior",
          description: `Walk-in Closets (${closetCount - half})${shelvingAdd ? " + shelving" : ""}`,
          amount: (closetCount - half) * (RESOLVED_BASE_RATES.closets.walkin_small + shelvingAdd * 1.5) * regionalMult
        });
      }
    }
    if (ctx.stairways === "yes" && !off("stairs")) {
      const stairCount = ctx.stairwayCount || 1;
      let stairTotal = 0;
      const railingMaterialFactor = ctx.interiorRailingMaterial === "wrought_iron" ? 1.4 : ctx.interiorRailingMaterial === "metal" ? 1.1 : 1;
      if (ctx.stairwayDetails === "railings_only") {
        const railFt = ctx.stairRailFeet || 14 * stairCount;
        const rate = ctx.railingType === "spindles" || ctx.railingType === "both" ? RESOLVED_BASE_RATES.stairs.railing_spindles_per_ft : RESOLVED_BASE_RATES.stairs.railing_simple_per_ft;
        stairTotal = railFt * rate * railingMaterialFactor;
      } else if (ctx.stairwayDetails === "walls_only" || !ctx.stairwayDetails) {
        stairTotal = stairCount * RESOLVED_BASE_RATES.stairs.walls_one_flight;
      } else if (ctx.stairwayDetails === "walls_and_railings") {
        const railingCost = RESOLVED_BASE_RATES.stairs.railing_simple_per_ft * 12 * railingMaterialFactor;
        stairTotal = stairCount * (RESOLVED_BASE_RATES.stairs.walls_one_flight + railingCost);
      } else if (ctx.stairwayDetails === "full") {
        const railingCost = RESOLVED_BASE_RATES.stairs.railing_spindles_per_ft * 12 * railingMaterialFactor;
        stairTotal = stairCount * (RESOLVED_BASE_RATES.stairs.walls_one_flight + railingCost + RESOLVED_BASE_RATES.stairs.risers_per_step * 13 + RESOLVED_BASE_RATES.stairs.stringers_per_flight);
      }
      lineItems.push({
        category: "Interior",
        description: `${ctx.stairwayDetails === "railings_only" ? "Stair Railing" : "Stairways"} (${ctx.stairwayDetails === "railings_only" ? `${ctx.stairRailFeet || 14 * stairCount} ft` : stairCount})${ctx.interiorRailingMaterial === "wrought_iron" ? " \u2014 wrought iron detail" : ""}`,
        amount: stairTotal * regionalMult,
        key: "stairs"
      });
    }
    if (ctx.interiorShutters === "yes" && !off("interior_shutters")) {
      const shutterCount = ctx.interiorShutterCount || Math.round(layout.totalWindows * roomFraction * 0.5) || 6;
      lineItems.push({
        category: "Interior",
        description: ctx.interiorShutterCount ? `Interior Shutters (${shutterCount})` : `Interior Shutters (~${shutterCount})`,
        amount: shutterCount * RESOLVED_BASE_RATES.specialty.shutter_interior * regionalMult,
        key: "interior_shutters"
      });
    }
    if (ctx.specialtyServices.includes("fireplace") && !off("fireplace")) {
      const fpCount = ctx.fireplaceCount || 1;
      let fpRate = RESOLVED_BASE_RATES.specialty.fireplace_full;
      switch (ctx.fireplaceType) {
        case "brick_paint":
          fpRate = RESOLVED_BASE_RATES.specialty.fireplace_brick_paint;
          break;
        case "brick_whitewash":
          fpRate = RESOLVED_BASE_RATES.specialty.fireplace_brick_whitewash;
          break;
        case "stone":
          fpRate = RESOLVED_BASE_RATES.specialty.fireplace_stone;
          break;
        case "mantel_only":
          fpRate = RESOLVED_BASE_RATES.specialty.fireplace_mantel;
          break;
        case "full":
          fpRate = RESOLVED_BASE_RATES.specialty.fireplace_full;
          break;
      }
      lineItems.push({
        category: "Specialty",
        description: `Fireplace (${ctx.fireplaceType || "full"})`,
        amount: fpCount * fpRate * regionalMult,
        key: "fireplace"
      });
    }
    if (ctx.specialtyServices.includes("beams") && !off("beams")) {
      const beamFt = ctx.beamLinearFeet || 40;
      const beamRate = ctx.beamLocation === "vaulted" ? RESOLVED_BASE_RATES.specialty.beam_per_linft_vaulted : RESOLVED_BASE_RATES.specialty.beam_per_linft;
      lineItems.push({
        category: "Specialty",
        description: `Exposed Beams (${beamFt} lin ft)`,
        amount: beamFt * beamRate * regionalMult,
        key: "beams"
      });
    }
    if (ctx.specialtyServices.includes("built_ins") && !off("built_ins")) {
      const count = ctx.builtInCount || 2;
      lineItems.push({
        category: "Specialty",
        description: `Built-in Shelving/Bookcases (${count})`,
        amount: count * RESOLVED_BASE_RATES.specialty.bookcase_small * regionalMult,
        key: "built_ins"
      });
    }
    if (ctx.specialtyServices.includes("epoxy") && !off("epoxy")) {
      const garageSqft = ctx.epoxyGarageSqft || Math.round(sqft * 0.15);
      const epoxyRate = ctx.epoxyType === "full_system" ? RESOLVED_BASE_RATES.specialty.epoxy_garage_per_sqft : RESOLVED_BASE_RATES.specialty.epoxy_garage_basic_per_sqft;
      lineItems.push({
        category: "Specialty",
        description: `Epoxy Garage Floor (${garageSqft} sqft)`,
        amount: garageSqft * epoxyRate * regionalMult,
        key: "epoxy"
      });
    }
    if (ctx.specialtyServices.includes("brick") && !off("brick")) {
      const brickSqft = ctx.brickSqft || 100;
      const brickRate = ctx.brickTreatment === "whitewash" ? RESOLVED_BASE_RATES.specialty.whitewash_brick_per_sqft : RESOLVED_BASE_RATES.specialty.paint_brick_per_sqft;
      lineItems.push({
        category: "Specialty",
        description: `${ctx.brickTreatment === "whitewash" ? "Whitewash" : "Paint"} Brick/Stone (${brickSqft} sqft)`,
        amount: brickSqft * brickRate * regionalMult,
        key: "brick"
      });
    }
    if (ctx.interiorColorChange === "different" && ctx.accentWalls !== "yes" && ctx.interiorWalls !== "no" && !off("walls")) {
      const totalRooms = layout.rooms.length || 1;
      const excluded = Math.min(ctx.colorChangeExcludedRoomCount ?? 0, totalRooms - 1);
      const scopeFraction = (ctx.colorChangeScope === "most_of_house" || ctx.colorChangeScope === "some_rooms") && excluded > 0 ? Math.max(0, (totalRooms - excluded) / totalRooms) : 1;
      const treatedShare = ctx.roomTreatments && Object.keys(ctx.roomTreatments).length > 0 ? interiorTreatmentBlend(ctx, layout.rooms, "wall").fullShare : 1;
      const extraCoatSqFt = effectiveWallSqFt * (LABOR_COMPLEXITY.different_color - 1) * scopeFraction * treatedShare;
      lineItems.push({
        category: "Interior",
        description: excluded > 0 ? `Color Change (extra coat, ${excluded} room${excluded === 1 ? "" : "s"} excluded)` : "Color Change (extra coat)",
        amount: extraCoatSqFt * RESOLVED_BASE_RATES.interior.walls_repaint * regionalMult * volEff
      });
    }
    const colorsLeft = ctx.colorCount ? Math.max(2, Math.round(ctx.colorCount * roomShare)) : 0;
    if (ctx.colorChangeScope === "multiple_colors" && colorsLeft > 2 && ctx.interiorWalls !== "no" && !off("walls")) {
      const extraColors = Math.min(colorsLeft - 2, 8);
      const flat = extraColors * 140;
      const byArea = extraColors * 0.05 * effectiveWallSqFt * RESOLVED_BASE_RATES.interior.walls_repaint;
      lineItems.push({
        category: "Interior",
        description: `Multi-Color Cut-In (${colorsLeft} colors)`,
        amount: (flat + byArea) / 2 * regionalMult
      });
    }
  }
  const furnitureList = ctx.chairCount ? [...ctx.furnitureItems.filter((i2) => i2 !== "chair"), ...Array.from({ length: ctx.chairCount }, () => "chair")] : ctx.furnitureItems;
  if (ctx.specialtyServices.includes("furniture") && furnitureList.length > 0 && !off("furniture")) {
    let furnitureTotal = 0;
    for (const item of furnitureList) {
      const key = `furniture_${item}`;
      const rate = RESOLVED_BASE_RATES.specialty[key] || RESOLVED_BASE_RATES.specialty.furniture_cabinet;
      const kindFactor = item === "chair" ? CHAIR_KIND_FACTOR[ctx.chairKind ?? "dining"] ?? 1 : 1;
      furnitureTotal += (typeof rate === "number" ? rate : 375) * kindFactor;
    }
    const treatmentFactor = ctx.furnitureTreatment === "strip_refinish" ? 1.6 : ctx.furnitureTreatment === "restain" ? 1.25 : 1;
    const sandingFactor = ctx.furnitureSanding && ctx.furnitureTreatment !== "strip_refinish" ? 1.15 : 1;
    const materialFactor = ctx.furnitureMaterial === "metal" ? 1.15 : 1;
    furnitureTotal *= treatmentFactor * sandingFactor * materialFactor;
    const treatmentLabel = ctx.furnitureTreatment === "strip_refinish" ? ", stripped and refinished" : ctx.furnitureTreatment === "restain" ? ", restained" : ctx.furnitureSanding ? ", sanded" : "";
    lineItems.push({
      category: "Specialty",
      description: `Furniture Painting (${furnitureList.length} piece${furnitureList.length === 1 ? "" : "s"}${treatmentLabel})`,
      amount: furnitureTotal * regionalMult,
      key: "furniture"
    });
  }
  if ((ctx.projectType === "interior" || ctx.projectType === "both") && CEILING_ACCESS_CHARGE[ctx.ceilingHeight] && (ctx.interiorCeilings === "yes" || ctx.interiorWalls !== "no" || ctx.crownMolding === "yes") && !off("ceiling_access")) {
    lineItems.push({
      category: "Interior",
      description: `Ladder / Scaffold Access for ${CEILING_HEIGHT_LABEL[ctx.ceilingHeight]} Ceilings`,
      amount: CEILING_ACCESS_CHARGE[ctx.ceilingHeight] * regionalMult * (ctx.tallCeilingShare ?? 1),
      key: "ceiling_access"
    });
  }
  const unitsPainted = ctx.propertyType === "multi_unit" && (ctx.projectType === "interior" || ctx.projectType === "both") && ctx.unitCount && ctx.unitCount > 0 ? ctx.unitCount : 0;
  if (unitsPainted > 0 && !off("units")) {
    if (ctx.commonAreas === "yes" && !off("common_areas")) {
      const commonSqft = ctx.commonAreaSqft ?? Math.round(unitsPainted * 70);
      lineItems.push({
        category: "Interior",
        description: `Common Areas: hallways, stairwells, lobby (${commonSqft} sq ft)`,
        amount: commonSqft * getWallRate(ctx) * 1.15 * regionalMult,
        key: "common_areas"
      });
    }
  }
  const bodyPainted = ctx.exteriorBody !== "no" && !off("ext_body");
  const houseStyleFactor = ctx.houseStyle === "ornate" ? 1.25 : 1;
  const trimMaterialFactor = ctx.trimMaterial === "aluminum" || ctx.trimMaterial === "vinyl" ? 0.85 : ctx.trimMaterial === "stucco" ? 1 : 1.15;
  if (ctx.projectType === "exterior" || ctx.projectType === "both") {
    const buildings = ctx.propertyType === "multi_unit" && ctx.buildingCount && ctx.buildingCount > 1 ? ctx.buildingCount : 1;
    const one = calculateExteriorSurface(sqft / buildings, ctx.stories || 1, ctx.sidingType);
    const extSurface = buildings === 1 ? one : {
      ...one,
      wallSqFt: one.wallSqFt * buildings,
      trimLinFt: one.trimLinFt * buildings,
      soffitSqFt: one.soffitSqFt * buildings,
      gutterLinFt: one.gutterLinFt * buildings,
      windowTrimCount: one.windowTrimCount * buildings
    };
    const sidingRate = getSidingRate(ctx.sidingType);
    const extWallArea = ctx.exteriorScope === "partial" ? Math.round(extSurface.wallSqFt * 0.5) : extSurface.wallSqFt;
    if (bodyPainted) lineItems.push({
      category: "Exterior",
      description: `Exterior Body / Siding${ctx.houseStyle === "ornate" ? " (detailed architectural style)" : ""}`,
      amount: extWallArea * sidingRate * regionalMult * conditionMultiplier * houseStyleFactor,
      key: "ext_body"
    });
    if (!bodyPainted) {
    } else if (ctx.stuccoCondition === "new_stucco") {
      lineItems.push({
        category: "Prep Work",
        description: "New Stucco Primer/Sealer",
        amount: extWallArea * RESOLVED_BASE_RATES.prep.prime_new_drywall_per_sqft * 1.2 * regionalMult
      });
    } else if (ctx.stuccoCondition === "needs_repair") {
      lineItems.push({
        category: "Prep Work",
        description: "Stucco Repair & Patching",
        amount: extWallArea * RESOLVED_BASE_RATES.prep.texture_repair_per_sqft * 0.15 * regionalMult
        // ~15% of wall needs patching
      });
    }
    if ((ctx.exteriorTrim === "yes" || ctx.soffitsEaves === "yes") && !off("ext_trim")) {
      const trimPart = ctx.exteriorTrim === "yes" ? extSurface.trimLinFt * RESOLVED_BASE_RATES.exterior.fascia_per_linft : 0;
      const soffitPart = ctx.soffitsEaves === "yes" ? extSurface.soffitSqFt * RESOLVED_BASE_RATES.exterior.soffit_per_sqft : 0;
      const trimMaterialNote = ctx.trimMaterial === "aluminum" || ctx.trimMaterial === "vinyl" ? " (aluminum/vinyl trim)" : ctx.trimMaterial === "wood" ? " (wood trim)" : "";
      lineItems.push({
        category: "Exterior",
        description: `Trim, Fascia, Soffits & Eaves${ctx.houseStyle === "ornate" ? " (detailed architectural style)" : ""}${trimMaterialNote}${ctx.exteriorSides && ctx.exteriorSides < 4 ? ` (${ctx.exteriorSides} side${ctx.exteriorSides === 1 ? "" : "s"} of the house)` : ""}`,
        amount: (trimPart + soffitPart) * regionalMult * houseStyleFactor * trimMaterialFactor * (ctx.exteriorSides && ctx.exteriorSides < 4 ? ctx.exteriorSides / 4 : 1),
        key: "ext_trim"
      });
    }
    if (ctx.exteriorShutters === "yes" && !off("ext_shutters")) {
      const shutterCount = ctx.exteriorShutterCount || 8;
      lineItems.push({
        category: "Exterior",
        description: `Exterior Shutters (${shutterCount})`,
        amount: shutterCount * RESOLVED_BASE_RATES.specialty.shutter_exterior * regionalMult,
        key: "ext_shutters"
      });
    }
    const extDoorFactor = bodyPainted ? DOOR_ON_SITE_FACTOR : 1;
    if (off("garage_door")) {
    } else if (ctx.garageDoor === "single") {
      lineItems.push({ category: "Exterior", description: "Garage Door (Single)", amount: RESOLVED_BASE_RATES.doors.garage_single * regionalMult * extDoorFactor, key: "garage_door" });
    } else if (ctx.garageDoor === "double") {
      lineItems.push({ category: "Exterior", description: "Garage Door (Double)", amount: RESOLVED_BASE_RATES.doors.garage_double * regionalMult * extDoorFactor, key: "garage_door" });
    }
    if (ctx.entryDoor === "yes" && !off("entry_door")) {
      lineItems.push({ category: "Exterior", description: "Entry Door", amount: RESOLVED_BASE_RATES.doors.entry_door * regionalMult * extDoorFactor, key: "entry_door" });
    }
    if (ctx.railings === "yes" && !off("railings")) {
      const railingFt = ctx.stairRailFeet || Math.round(Math.sqrt(sqft / (ctx.stories || 1)) * 0.3) || 20;
      const materialMult = ctx.exteriorRailingMaterial === "metal" ? 1.2 : ctx.exteriorRailingMaterial === "composite" ? 0.8 : ctx.exteriorRailingMaterial === "cable" ? 0.6 : 1;
      switch (ctx.railingType) {
        case "simple":
          lineItems.push({
            category: "Exterior",
            description: `Railings (Simple${ctx.exteriorRailingMaterial === "metal" ? ", metal" : ""})`,
            amount: railingFt * RESOLVED_BASE_RATES.exterior.railing_simple_per_linft * materialMult * regionalMult,
            key: "railings"
          });
          break;
        case "spindles":
          lineItems.push({
            category: "Exterior",
            description: `Railings (Spindles${ctx.exteriorRailingMaterial === "metal" ? ", metal" : ""})`,
            amount: railingFt * RESOLVED_BASE_RATES.exterior.railing_spindle_per_linft * materialMult * regionalMult,
            key: "railings"
          });
          break;
        case "both":
          lineItems.push({
            category: "Exterior",
            description: "Railings (Multiple Types)",
            amount: railingFt * (RESOLVED_BASE_RATES.exterior.railing_simple_per_linft + RESOLVED_BASE_RATES.exterior.railing_spindle_per_linft) / 2 * materialMult * regionalMult,
            key: "railings"
          });
          break;
        default:
          lineItems.push({
            category: "Exterior",
            description: "Railings",
            amount: railingFt * RESOLVED_BASE_RATES.exterior.railing_simple_per_linft * materialMult * regionalMult,
            key: "railings"
          });
      }
    }
    if (ctx.balconies === "yes" && !off("balconies")) {
      const balcCount = ctx.balconyCount || 1;
      const balcAmount = balcCount * (60 * RESOLVED_BASE_RATES.exterior.deck_paint_per_sqft + 20 * RESOLVED_BASE_RATES.exterior.railing_simple_per_linft);
      lineItems.push({ category: "Exterior", description: `Balconies (${balcCount})`, amount: balcAmount * regionalMult, key: "balconies" });
    }
    if (ctx.deck === "yes" && !off("deck")) {
      const deckSizes = { small: 100, medium: 250, large: 450 };
      const deckSqft = ctx.deckSqft || deckSizes[ctx.deckSize] || deckSizes.medium;
      const conditionFactor = ctx.deckCondition === "weathered" ? 1.15 : ctx.deckCondition === "peeling" ? 1.4 : ctx.deckCondition === "rotted" ? 1.4 : 1;
      const conditionNote = ctx.deckCondition === "weathered" ? ", weathered wood" : ctx.deckCondition === "peeling" ? ", strip and sand" : ctx.deckCondition === "rotted" ? ", board repair" : "";
      const deckRate = RESOLVED_BASE_RATES.exterior.deck_stain_per_sqft * regionalMult * conditionFactor;
      lineItems.push({
        category: "Exterior",
        description: ctx.deckSqft ? `Deck (${deckSqft} sq ft${conditionNote})` : "Deck",
        amount: deckSqft * deckRate,
        key: "deck"
      });
      if (ctx.deckCondition === "rotted") {
        lineItems.push({ category: "Prep Work", description: "Deck Board Repair Allowance", amount: Math.max(250, deckSqft * 1.25) * regionalMult, key: "deck_repair" });
      }
      if (ctx.deckUnderside === "yes" && (ctx.deckLevel === "raised" || ctx.deckLevel === "second_story")) {
        lineItems.push({ category: "Exterior", description: `Deck Underside (${deckSqft} sq ft)`, amount: deckSqft * deckRate * 0.65, key: "deck_underside" });
        lineItems.push({ category: "Access", description: ctx.deckLevel === "second_story" ? "Scaffold / Lift Access (second-story deck)" : "Ladder & Scaffold Access (raised deck)", amount: (ctx.deckLevel === "second_story" ? 400 : 150) * regionalMult, key: "deck_access" });
      }
    }
    if (ctx.fence === "yes" && !off("fence")) {
      const fenceFt = ctx.fenceLinearFeet || 100;
      const fenceRate = ctx.fenceType === "picket_4ft" ? RESOLVED_BASE_RATES.exterior.fence_per_linft_4ft : ctx.fenceType === "chain_link" ? RESOLVED_BASE_RATES.exterior.fence_per_linft_chain : RESOLVED_BASE_RATES.exterior.fence_per_linft_6ft;
      const usualHeight = ctx.fenceType === "picket_4ft" || ctx.fenceType === "chain_link" ? 4 : 6;
      const heightFactor = ctx.fenceHeightFt ? Math.min(2, Math.max(0.5, 0.4 + 0.6 * (ctx.fenceHeightFt / usualHeight))) : 1;
      const fenceLabel = ctx.fenceType === "picket_4ft" ? "Picket Fence" : ctx.fenceType === "chain_link" ? "Chain Link Fence" : "Fence";
      lineItems.push({
        category: "Exterior",
        description: `${fenceLabel} (${fenceFt} ft${ctx.fenceHeightFt ? `, ${ctx.fenceHeightFt} ft tall` : ""})`,
        amount: fenceFt * fenceRate * heightFactor * regionalMult,
        key: "fence"
      });
    }
    if (ctx.gutters === "yes" && !off("gutters")) {
      lineItems.push({
        category: "Exterior",
        description: "Gutters & Downspouts",
        amount: extSurface.gutterLinFt * RESOLVED_BASE_RATES.exterior.gutter_per_linft * regionalMult,
        key: "gutters"
      });
    } else if (ctx.gutters !== "yes" && bodyPainted && !off("gutter_masking")) {
      lineItems.push({
        category: "Exterior",
        description: "Masking and painting around gutters & downspouts (not painted)",
        amount: extSurface.gutterLinFt * RESOLVED_BASE_RATES.exterior.gutter_per_linft * GUTTER_MASKING_SHARE * regionalMult,
        key: "gutter_masking"
      });
    }
    if (ctx.foundation === "yes" && !off("foundation")) {
      const perimeterFt = Math.round(Math.sqrt(sqft / (ctx.stories || 1)) * 4);
      lineItems.push({
        category: "Exterior",
        description: "Foundation Walls",
        amount: perimeterFt * RESOLVED_BASE_RATES.exterior.foundation_per_linft * regionalMult,
        key: "foundation"
      });
    }
    if (ctx.exteriorWindows !== "none" && !off("ext_windows")) {
      const extWinCount = ctx.exteriorWindowCount || extSurface.windowTrimCount;
      lineItems.push({
        category: "Exterior",
        description: `Exterior Window Trim (${extWinCount})`,
        amount: extWinCount * RESOLVED_BASE_RATES.exterior.window_trim_each * regionalMult,
        key: "ext_windows"
      });
    }
    if (ctx.overhangs === "yes" && !off("overhangs")) {
      const overhangSqFt = ctx.overhangSqft || Math.round(Math.sqrt(sqft / (ctx.stories || 1)) * 4 * 3);
      lineItems.push({
        category: "Exterior",
        description: ctx.overhangSqft ? `Porch Ceiling / Patio Cover (${overhangSqFt} sq ft)` : "Overhangs / Patio Covers",
        amount: overhangSqFt * RESOLVED_BASE_RATES.exterior.overhang_per_sqft * regionalMult,
        key: "overhangs"
      });
    }
    if (bodyPainted && (ctx.stories || 1) > 1) {
      const extraStories = (ctx.stories || 1) - 1;
      const storyPremium = extraStories === 1 ? LABOR_COMPLEXITY.second_story_exterior : LABOR_COMPLEXITY.third_story_exterior;
      const accessSurcharge = extWallArea * sidingRate * regionalMult * (storyPremium - 1);
      lineItems.push({
        category: "Exterior",
        description: `Multi-story Access (${ctx.stories} stories)`,
        amount: accessSurcharge
      });
    }
    if (bodyPainted && ctx.propertyType === "multi_unit" && (ctx.stories || 1) >= 2 && !off("ext_access")) {
      const nb = ctx.buildingCount && ctx.buildingCount > 0 ? ctx.buildingCount : 1;
      const perBuilding = (ctx.stories || 1) >= 3 ? 2400 : 800;
      lineItems.push({
        category: "Exterior",
        description: `Lift / Scaffold Access (${nb} building${nb === 1 ? "" : "s"}, ${ctx.stories} stories)`,
        amount: nb * perBuilding * regionalMult,
        key: "ext_access"
      });
    }
    if (bodyPainted && (ctx.accessRestrictions === "some" || ctx.accessRestrictions === "significant")) {
      const factor = ctx.accessRestrictions === "significant" ? 0.15 : 0.07;
      lineItems.push({
        category: "Exterior",
        description: "Access Restriction Surcharge",
        amount: extWallArea * sidingRate * regionalMult * factor
      });
    }
    if (bodyPainted && ctx.exteriorColorChange === "different") {
      const extraCoat = extWallArea * sidingRate * regionalMult * (LABOR_COMPLEXITY.different_color - 1);
      lineItems.push({
        category: "Exterior",
        description: "Exterior Color Change",
        amount: extraCoat
      });
    }
  }
  const washGoesWithBody = off("ext_body") && ctx.exteriorBody !== "no" && !ctx.pressureWashSqft;
  if (ctx.prepWork.includes("power_washing") && !off("power_washing") && !washGoesWithBody) {
    const pwSqft = ctx.projectType === "interior" ? 0 : ctx.pressureWashSqft || sqft;
    const pwAmount = Math.max(pwSqft * RESOLVED_BASE_RATES.prep.power_washing, RESOLVED_BASE_RATES.prep.power_washing_minimum);
    lineItems.push({ category: "Prep Work", description: ctx.pressureWashSqft ? `Pressure Washing (${pwSqft} sq ft)` : "Power Washing", amount: pwAmount * regionalMult, key: "power_washing" });
  }
  if (ctx.prepWork.includes("lead_test")) {
    lineItems.push({ category: "Prep Work", description: "Lead Paint Testing", amount: RESOLVED_BASE_RATES.prep.lead_paint_test * regionalMult });
  }
  if (ctx.prepWork.includes("wallpaper_removal") && !off("wallpaper_removal")) {
    const rooms = Math.max(1, Math.round((ctx.wallpaperRooms || 1) * roomShare));
    const wpSqft = rooms * 300;
    lineItems.push({
      category: "Prep Work",
      description: `Wallpaper Removal (${rooms} rooms)`,
      amount: wpSqft * RESOLVED_BASE_RATES.prep.wallpaper_removal_per_sqft * regionalMult,
      key: "wallpaper_removal"
    });
  }
  if (ctx.prepWork.includes("popcorn_removal") && !off("popcorn_removal")) {
    const rooms = Math.max(1, Math.round((ctx.popcornCeilingRooms || 1) * (ctx.popcornCeilingSqft ? 1 : roomShare)));
    const pcSqft = ctx.popcornCeilingSqft ? Math.round(ctx.popcornCeilingSqft * roomShare) : rooms * 150;
    lineItems.push({
      category: "Prep Work",
      description: ctx.popcornCeilingSqft ? `Popcorn Ceiling Removal (${pcSqft} sq ft)` : `Popcorn Ceiling Removal (${rooms} rooms)`,
      amount: pcSqft * RESOLVED_BASE_RATES.prep.popcorn_removal_per_sqft * regionalMult,
      key: "popcorn_removal"
    });
  }
  if (ctx.prepWork.includes("stain_cover") || ctx.hasStainedWood === "yes") {
    const stainedLinFt = Math.round(layout.totalTrimLinFt * roomFraction * 0.5);
    if (stainedLinFt > 0) {
      lineItems.push({
        category: "Prep Work",
        description: "Stained Wood Prep (degloss + prime)",
        amount: stainedLinFt * ITEM_SURFACE_AREAS.trim.baseboard_3in.sqftPerLinFt * RESOLVED_BASE_RATES.prep.prime_stained_wood_per_sqft * regionalMult
      });
    }
  }
  if (ctx.projectCondition === "new_construction") {
    const primeSqFt = Math.round(layout.totalWallSqFt * roomFraction + layout.totalCeilingSqFt * roomFraction);
    if (primeSqFt > 0) {
      lineItems.push({
        category: "Prep Work",
        description: "New Drywall Prime Coat",
        amount: primeSqFt * RESOLVED_BASE_RATES.prep.prime_new_drywall_per_sqft * regionalMult
      });
    }
  }
  if (ctx.prepWork.includes("mold_treatment")) {
    const moldSqft = 60;
    lineItems.push({
      category: "Prep Work",
      description: "Mold/Mildew Treatment",
      amount: moldSqft * RESOLVED_BASE_RATES.prep.mold_treatment_per_sqft * regionalMult
    });
  }
  if (ctx.multiTripRequired === "yes") {
    lineItems.push({
      category: "Scheduling",
      description: "Return Trip (sequenced/cure-time work)",
      amount: (sqft > 2500 ? 250 : 150) * regionalMult
    });
  }
  if (ctx.specialEquipment === "scaffolding") {
    lineItems.push({ category: "Access", description: "Scaffolding Rental", amount: 300 * regionalMult });
  } else if (ctx.specialEquipment === "lift") {
    lineItems.push({ category: "Access", description: "Boom Lift Rental", amount: 450 * regionalMult });
  }
  if (ctx.fixtureRemoval === "minor") {
    lineItems.push({ category: "Prep Work", description: "Fixture Removal & Reinstall", amount: 60 * regionalMult });
  } else if (ctx.fixtureRemoval === "extensive") {
    lineItems.push({ category: "Prep Work", description: "Extensive Fixture Removal & Reinstall", amount: 200 * regionalMult });
  }
  if (ctx.hardwareReplacement === "yes") {
    lineItems.push({ category: "Add-On", description: "Hardware Installation (labor; hardware cost separate)", amount: 75 * regionalMult });
  }
  const isPickyMarket = regionalMult >= 1.3;
  const ownerIsLikelyPicky = ctx.propertyType !== "rental" && ctx.propertyType !== "multi_unit" && ctx.propertyType !== "commercial";
  if (isPickyMarket && ownerIsLikelyPicky && (ctx.projectType === "interior" || ctx.projectType === "both")) {
    lineItems.push({
      category: "Scheduling",
      description: "Touch-Up Callback Allowance (high-end market)",
      amount: Math.round((regionalMult - 1) * 300)
    });
  }
  if (ctx.projectType === "interior" || ctx.projectType === "both") {
    const has2 = (k) => lineItems.some((l) => l.key === k);
    const surfaces = ["walls", "ceilings", "trim"];
    const included = surfaces.filter(has2);
    const takenOff = surfaces.filter((s) => ctx.excludedItems.includes(s));
    const wallsMissing = !has2("walls") && ctx.interiorWalls === "no";
    if (included.length > 0 && (takenOff.length > 0 || wallsMissing)) {
      const base2 = lineItems.filter((l) => l.key && surfaces.includes(l.key)).reduce((s, l) => s + l.amount, 0);
      const extra = base2 * Math.min(0.09, 0.03 * Math.max(takenOff.length, 1) + (wallsMissing ? 0.03 : 0));
      if (extra > 1) lineItems.push({ category: "Prep Work", description: "Masking & protecting surfaces left unpainted", amount: extra });
    }
  }
  if (unitsPainted > 0 && !off("units")) {
    const scale = unitsPainted * repeatUnitFactor(unitsPainted);
    const inside = (item) => item.key !== "common_areas" && (item.category === "Interior" || (item.category === "Specialty" || item.category === "Prep Work") && (ctx.projectType === "interior" || !/exterior|siding|stucco|pressure|wash|fence|deck|gutter|soffit|fascia/i.test(item.description)));
    for (let i2 = 0; i2 < lineItems.length; i2++) {
      if (inside(lineItems[i2])) lineItems[i2] = { ...lineItems[i2], amount: lineItems[i2].amount * scale, description: `${lineItems[i2].description} x ${unitsPainted} units` };
    }
  }
  lineItems.splice(0, lineItems.length, ...applyItemAnswers(lineItems, ctx, regionalMult));
  for (const [key, tier] of Object.entries(ctx.areaTreatments ?? {})) {
    for (let i2 = 0; i2 < lineItems.length; i2++) {
      if (lineItems[i2].key !== key) continue;
      lineItems[i2] = { ...lineItems[i2], amount: lineItems[i2].amount * TIER_FACTOR[tier], description: `${lineItems[i2].description} (${tier === "one_coat" ? "one-coat refresh" : "touch-up"})` };
    }
  }
  let subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const minCharge = MIN_JOB_CHARGE * regionalMult;
  if (subtotal < minCharge) {
    lineItems.push({ category: "Scheduling", description: "Minimum service charge (small job)", amount: minCharge - subtotal });
    subtotal = minCharge;
  }
  const multipliers = [];
  if (ctx.propertyType === "commercial") {
    multipliers.push({ label: "Commercial Property", factor: 1.1 });
    const openLayout = sqft >= 1e3 ? 0.68 : sqft >= 500 ? 0.84 : 1;
    if (openLayout < 1 && (ctx.projectType === "interior" || ctx.projectType === "both")) multipliers.push({ label: "Open Commercial Layout (fewer rooms, doors and trim)", factor: openLayout });
  }
  if (ctx.propertyType === "rental") {
    multipliers.push({ label: "Standard Turnover Finish (rental/pre-sale)", factor: ctx.occupancy === "vacant" ? 0.62 : 0.93 });
  }
  if (ctx.propertyType === "multi_unit") {
    if (unitsPainted > 0) {
      if (ctx.occupancy === "vacant") multipliers.push({ label: "Vacant Units (turnover pricing)", factor: 0.95 });
      else if (ctx.occupancy === "furnished" || ctx.occupancy === "occupied") multipliers.push({ label: "Occupied Units (tenant access and scheduling)", factor: 1.1 });
    } else {
      multipliers.push({ label: "Multi-Unit Volume Discount", factor: 0.9 });
    }
  }
  if (ctx.timeline === "asap") {
    multipliers.push({ label: "Rush Scheduling", factor: 1.1 });
  }
  if (ctx.afterHoursRequired === "yes") {
    multipliers.push({ label: "After-Hours/Weekend Scheduling", factor: 1.12 });
  }
  if (ctx.yearBuilt && ctx.yearBuilt < 1978 && (ctx.projectType === "interior" || ctx.projectType === "both")) {
    multipliers.push({ label: "Pre-1978 Lead-Safe Practices", factor: 1.15 });
  }
  if (ctx.paintGrade === "premium") {
    multipliers.push({ label: "Premium Paint", factor: 1.08 });
  } else if (ctx.paintGrade === "economy") {
    multipliers.push({ label: "Economy Paint", factor: 0.97 });
  }
  if (ctx.lowVocRequested === "yes") {
    multipliers.push({ label: "Low-VOC / Eco-Friendly Paint", factor: 1.05 });
  }
  if (ctx.projectType === "interior" && (ctx.accessRestrictions === "some" || ctx.accessRestrictions === "significant")) {
    multipliers.push({
      label: "Difficult Access",
      factor: ctx.accessRestrictions === "significant" ? 1.12 : 1.05
    });
  }
  if (ctx.occupancy === "furnished" || ctx.occupancy === "occupied") {
    multipliers.push({ label: "Furnished / Occupied", factor: LABOR_COMPLEXITY.repaint_fair });
  }
  if (ctx.exteriorCondition === "poor") {
    multipliers.push({ label: "Poor Exterior Condition", factor: 1.2 });
  } else if (ctx.exteriorCondition === "fair") {
    multipliers.push({ label: "Fair Exterior Condition", factor: 1.08 });
  }
  if (ctx.interiorColorChange === "dramatic") {
    multipliers.push({ label: "Dramatic Color Change", factor: LABOR_COMPLEXITY.dramatic_change });
  }
  if (ctx.prepWork.includes("drywall_repair")) {
    if (ctx.drywallRepairExtent === "major") {
      multipliers.push({ label: "Major Drywall Repair", factor: 1.25 });
    } else if (ctx.drywallRepairExtent === "moderate") {
      multipliers.push({ label: "Moderate Repairs", factor: 1.12 });
    }
  }
  if (ctx.prepWork.includes("wood_rot")) {
    if (ctx.woodRotExtent === "major") {
      multipliers.push({ label: "Major Wood Rot Repair", factor: 1.25 });
    } else if (ctx.woodRotExtent === "moderate") {
      multipliers.push({ label: "Moderate Wood Rot", factor: 1.12 });
    }
  }
  if (ctx.responseStyle === "terse") {
    multipliers.push({ label: "Price Padding (fewer details)", factor: 1.1 });
  }
  const combinedMultiplier = multipliers.reduce((m2, item) => m2 * item.factor, 1);
  const total = Math.round(subtotal * combinedMultiplier);
  const { confidence, confidenceNote, lowPct, highPct } = calculateConfidence(ctx);
  return {
    lineItems,
    subtotal: Math.round(subtotal),
    multipliers,
    total,
    lowRange: Math.round(total * (1 - lowPct)),
    highRange: Math.round(total * (1 + highPct)),
    confidence,
    confidenceNote,
    volumeEfficiency: volumeEfficiencyUsed < 0.995 ? Math.round(volumeEfficiencyUsed * 1e3) / 1e3 : void 0
  };
}
function volumeEfficiency(wallSqFt) {
  if (wallSqFt <= 600) return 1;
  const t2 = Math.min(1, Math.log(wallSqFt / 600) / Math.log(4500 / 600));
  return 1 - 0.2 * t2;
}
function getLayout(ctx, sqft) {
  if (ctx.interiorScope === "specific_rooms" && ctx.selectedRooms.length > 0) {
    let totalWall = 0, totalCeiling = 0, totalTrim = 0, totalDoors = 0, totalWindows = 0, totalClosets = 0;
    const keptRooms = ctx.selectedRooms.filter((r) => !ctx.excludedRooms.includes(r));
    const lone = keptRooms.length === 1 ? STANDARD_ROOMS[keptRooms[0]] : void 0;
    const loneScale = lone && ctx.squareFeet && ctx.squareFeet <= 4e3 && (ctx.squareFeet <= 600 || ["bonus_room", "garage", "living_room"].includes(keptRooms[0])) ? Math.min(4, Math.max(0.5, ctx.squareFeet / (lone.widthFt * lone.lengthFt))) : 1;
    for (const room of keptRooms) {
      const spec = STANDARD_ROOMS[room];
      if (spec) {
        totalWall += spec.wallSqFt * loneScale;
        totalCeiling += spec.ceilingSqFt * loneScale;
        totalTrim += spec.trimLinearFt * loneScale;
        totalDoors += spec.doors;
        totalWindows += spec.windows;
        totalClosets += spec.closets;
      }
    }
    return {
      rooms: keptRooms,
      totalWallSqFt: totalWall,
      totalCeilingSqFt: totalCeiling,
      totalTrimLinFt: totalTrim,
      totalDoors,
      totalWindows,
      totalClosets
    };
  }
  return estimateHouseLayout(sqft, ctx.bedroomCount || void 0, ctx.excludedRooms, ctx.bathroomCount || void 0, ctx.includedExtraRooms);
}
function getRoomFraction(ctx) {
  if (ctx.projectType === "exterior") return 0;
  if (ctx.interiorScope === "whole_house" || ctx.interiorScope === "") return 1;
  return 1;
}
function getWallRate(ctx) {
  if (ctx.projectCondition === "new_construction") return RESOLVED_BASE_RATES.interior.walls_new_drywall;
  if (ctx.ceilingType === "popcorn" || ctx.ceilingType === "mixed") return RESOLVED_BASE_RATES.interior.walls_textured;
  return RESOLVED_BASE_RATES.interior.walls_repaint;
}
function getCeilingRate(ctx) {
  switch (ctx.ceilingType) {
    case "vaulted":
      return RESOLVED_BASE_RATES.interior.ceilings_vaulted;
    case "popcorn":
      return RESOLVED_BASE_RATES.interior.ceilings_popcorn_paint;
    case "mixed":
      return RESOLVED_BASE_RATES.interior.ceilings_textured;
    default:
      return RESOLVED_BASE_RATES.interior.ceilings_flat;
  }
}
function getTrimRate(ctx) {
  if (ctx.hasStainedWood === "yes") return RESOLVED_BASE_RATES.trim.baseboard_detailed;
  return RESOLVED_BASE_RATES.trim.baseboard_simple;
}
function getDoorRate(type) {
  switch (type) {
    case "french":
      return RESOLVED_BASE_RATES.doors.interior_french;
    case "closet":
      return RESOLVED_BASE_RATES.doors.closet_bifold;
    case "pocket":
      return RESOLVED_BASE_RATES.doors.pocket;
    default:
      return RESOLVED_BASE_RATES.doors.interior_standard;
  }
}
function getWindowRate(type) {
  switch (type) {
    case "double_hung":
      return RESOLVED_BASE_RATES.windows.frame_sill_double_hung;
    case "french_pane":
      return RESOLVED_BASE_RATES.windows.french_pane;
    case "bay":
      return RESOLVED_BASE_RATES.windows.bay_window;
    default:
      return RESOLVED_BASE_RATES.windows.frame_sill_simple;
  }
}
function getCabinetRate(location, sqft) {
  switch (location) {
    case "kitchen":
      if (sqft < 1200) return RESOLVED_BASE_RATES.cabinets.kitchen_small;
      if (sqft < 2500) return RESOLVED_BASE_RATES.cabinets.kitchen_medium;
      return RESOLVED_BASE_RATES.cabinets.kitchen_large;
    case "bathroom":
      return RESOLVED_BASE_RATES.cabinets.bathroom_vanity;
    case "laundry":
      return RESOLVED_BASE_RATES.cabinets.laundry;
    default:
      return RESOLVED_BASE_RATES.cabinets.kitchen_medium;
  }
}
function estimateSqftFromBedrooms(bedroomCount) {
  if (!bedroomCount) return null;
  const BY_BEDROOM = { 1: 750, 2: 1050, 3: 1450, 4: 1900, 5: 2400 };
  return BY_BEDROOM[bedroomCount] ?? (bedroomCount >= 6 ? 2400 + (bedroomCount - 5) * 400 : 1500);
}
function getSidingRate(sidingType) {
  switch (sidingType) {
    case "stucco":
      return RESOLVED_BASE_RATES.exterior.siding_stucco;
    case "wood":
      return RESOLVED_BASE_RATES.exterior.siding_wood;
    case "hardie":
      return RESOLVED_BASE_RATES.exterior.siding_hardie;
    case "vinyl":
      return RESOLVED_BASE_RATES.exterior.siding_vinyl;
    case "brick":
      return RESOLVED_BASE_RATES.exterior.siding_brick;
    case "stone":
      return RESOLVED_BASE_RATES.exterior.siding_stone;
    case "aluminum":
      return RESOLVED_BASE_RATES.exterior.siding_aluminum;
    case "mixed":
      return (RESOLVED_BASE_RATES.exterior.siding_stucco + RESOLVED_BASE_RATES.exterior.siding_wood) / 2;
    default:
      return RESOLVED_BASE_RATES.exterior.siding_stucco;
  }
}
function getConditionMultiplier(ctx) {
  if (ctx.projectCondition === "new_construction") return LABOR_COMPLEXITY.new_drywall;
  if (ctx.hasStainedWood === "yes") return LABOR_COMPLEXITY.stained_wood_to_paint;
  if (ctx.projectCondition === "renovation") return LABOR_COMPLEXITY.repaint_fair;
  return LABOR_COMPLEXITY.repaint_good;
}
function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function calculateConfidence(ctx) {
  const q = ctx.answeredQuestions;
  if (q >= 12 && ctx.responseStyle !== "terse") {
    return {
      confidence: "high",
      confidenceNote: "Detailed information provided.",
      lowPct: 0.08,
      highPct: 0.08
    };
  }
  if (q >= 6) {
    return {
      confidence: "medium",
      confidenceNote: "A site visit will refine the price.",
      lowPct: 0.15,
      highPct: 0.15
    };
  }
  return {
    confidence: "low",
    confidenceNote: "Limited details provided \u2014 price padded for unknowns.",
    lowPct: 0.25,
    highPct: 0.3
  };
}

// src/lib/supabase.ts
init_define_import_meta_env();

// node_modules/@supabase/supabase-js/dist/esm/wrapper.mjs
init_define_import_meta_env();
var index = __toESM(require_main5(), 1);
var {
  PostgrestError,
  FunctionsHttpError,
  FunctionsFetchError,
  FunctionsRelayError,
  FunctionsError,
  FunctionRegion,
  SupabaseClient,
  createClient,
  GoTrueAdminApi,
  GoTrueClient,
  AuthAdminApi,
  AuthClient,
  navigatorLock,
  NavigatorLockAcquireTimeoutError,
  lockInternals,
  processLock,
  SIGN_OUT_SCOPES,
  AuthError,
  AuthApiError,
  AuthUnknownError,
  CustomAuthError,
  AuthSessionMissingError,
  AuthInvalidTokenResponseError,
  AuthInvalidCredentialsError,
  AuthImplicitGrantRedirectError,
  AuthPKCEGrantCodeExchangeError,
  AuthRetryableFetchError,
  AuthWeakPasswordError,
  AuthInvalidJwtError,
  isAuthError,
  isAuthApiError,
  isAuthSessionMissingError,
  isAuthImplicitGrantRedirectError,
  isAuthRetryableFetchError,
  isAuthWeakPasswordError,
  RealtimePresence,
  RealtimeChannel,
  RealtimeClient,
  REALTIME_LISTEN_TYPES,
  REALTIME_POSTGRES_CHANGES_LISTEN_EVENT,
  REALTIME_PRESENCE_LISTEN_EVENTS,
  REALTIME_SUBSCRIBE_STATES,
  REALTIME_CHANNEL_STATES
} = index.default || index;

// src/lib/supabase.ts
var supabaseUrl = "https://myyfsducpmynmfqeqlox.supabase.co";
var supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15eWZzZHVjcG15bm1mcWVxbG94Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzOTIyMTksImV4cCI6MjA4MDk2ODIxOX0.CuCEa871CqT6ZK0DF5Y1jhuUwCHIfid1_sKPzG-8V-s";
var supabase = createClient(supabaseUrl, supabaseAnonKey);

// src/lib/zipLookup.ts
init_define_import_meta_env();

// src/lib/chatEstimator/conversationReview.ts
init_define_import_meta_env();

// src/lib/chatEstimator/clarify.ts
init_define_import_meta_env();

// src/lib/chatEstimator/retractions.ts
init_define_import_meta_env();
var RETRACT_CUE = new RegExp(
  "\\b(?:i\\s+)?(?:changed my mind|change my mind|changing my mind|never\\s?mind|nvm|wait,?\\s+no|scratch (?:that|it)|strike that|forget (?:it|that|about|the|all)|actually,?\\s+(?:no|skip|let'?s skip|don'?t|leave|forget|take)|cancel (?:that|it)|take (?:that|it|them) (?:out|off)|on second thought|not anymore|oops,?\\s+no|no wait)\\b",
  "i"
);

// src/lib/chatEstimator/conflicts.ts
init_define_import_meta_env();
function conflictQuestion(c2) {
  const [a, b] = [c2.values[0], c2.values[c2.values.length - 1]];
  return c2.asked === 0 ? `I thought you said ${a} ${c2.label}, but now I see ${b}. Which one is it?` : `I still need to know which is right: ${a} or ${b} ${c2.label}?`;
}

// src/lib/chatEstimator/defaultAssumptions.ts
init_define_import_meta_env();

// src/lib/pricing/situations.ts
init_define_import_meta_env();

// src/lib/chatEstimator/intents.ts
init_define_import_meta_env();

// src/lib/chatEstimator/derivation.ts
init_define_import_meta_env();

// src/lib/chatEstimator/topics.ts
init_define_import_meta_env();
function pick2(variants, seedStr) {
  let h = 0;
  for (let i2 = 0; i2 < seedStr.length; i2++) h = h * 31 + seedStr.charCodeAt(i2) >>> 0;
  return variants[h % variants.length];
}
var seed = (ctx) => `${ctx.zipCode}|${ctx.projectType}|${ctx.selectedRooms.join(",")}|${ctx.responseLengths.join(",")}|${ctx.squareFeet}|${ctx.bedroomCount}|${ctx.propertyType}`;
function roomLabel(room) {
  switch (room) {
    case "master_bedroom":
      return "master bedroom";
    case "bedroom_2":
      return "bedroom";
    case "bedroom_3":
      return "bedroom";
    case "bedroom_4":
      return "bedroom";
    case "living_room":
      return "living room";
    case "dining_room":
      return "dining room";
    case "kitchen":
      return "kitchen";
    case "bathroom_master":
      return "master bath";
    case "bathroom_2":
      return "bathroom";
    case "bathroom_3":
      return "half bath";
    case "office":
      return "office";
    case "laundry":
      return "laundry room";
    case "hallway":
      return "hallway";
    case "entryway":
      return "entryway";
    case "garage":
      return "garage";
    case "bonus_room":
      return "bonus room";
    default:
      return "room";
  }
}
var hasTiming = (c2) => !!(c2.timeline || c2.startDate || c2.endDate || c2.datesFlexible);
var isNarrowInteriorJob = (c2) => c2.interiorWalls === "no" && c2.surfacesAddressed && (isIsolatedDetailJob(c2) || c2.specialtyServices.includes("fireplace") || c2.specialtyServices.includes("epoxy") || c2.closets !== "none" || c2.furnitureItems.length > 0 || c2.stairwayDetails === "railings_only" || c2.doorsIncluded === true || c2.cabinets !== "none" || c2.trimLinearFeet != null || c2.popcornCeilingSqft != null || c2.prepWork.includes("popcorn_removal") || c2.interiorTrim === "yes" || c2.interiorCeilings === "yes");
function detailLabel(c2) {
  const parts = [c2.chairRail === "yes" ? "chair rail" : "", c2.crownMolding === "yes" ? "crown moulding" : "", c2.wainscoting === "yes" ? "wainscoting" : "", c2.interiorTrim === "yes" ? "baseboards" : ""].filter(Boolean);
  return parts.length > 1 ? parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1] : parts[0] ?? "trim";
}
var cabinetsInJob = (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.cabinets !== "none";
function componentKind(c2) {
  if (c2.itemsOnly) return "";
  const off = c2.interiorWalls === "no" && c2.interiorCeilings !== "yes" && c2.interiorTrim !== "yes" && c2.interiorDoors === "none" && c2.surfacesAddressed;
  if (!off || c2.projectType !== "interior" && c2.projectType !== "both") return "";
  if (c2.cabinets !== "none") return "cabinets";
  if (c2.stairwayDetails === "railings_only") return "railing";
  if (c2.fireplaceType === "mantel_only") return "mantel";
  if (c2.specialtyServices.includes("built_ins") && c2.closets === "none") return "builtins";
  return "";
}
var skipUpsells = (c2) => c2.itemsOnly || !!c2.touchUpOnly || componentKind(c2) !== "" || isIsolatedDetailJob(c2) || (c2.specialtyServices.includes("fireplace") || c2.specialtyServices.includes("epoxy")) && c2.interiorWalls === "no" && c2.surfacesAddressed || c2.interiorWalls === "no" && c2.interiorCeilings === "no" && c2.surfacesAddressed && (c2.furnitureItems.length > 0 || c2.closets !== "none");
var isCommercialLike = (c2) => c2.propertyType === "commercial" || c2.propertyType === "multi_unit";
function isStandaloneOnlyJob(c2) {
  if (c2.standaloneStructure || c2.itemsOnly || componentKind(c2) !== "") return true;
  if (c2.projectType === "exterior" && c2.exteriorBody === "no") return true;
  const furnitureOnly = c2.furnitureItems.length > 0 && c2.selectedRooms.length === 0 && c2.interiorScope === "" && !c2.squareFeet && !c2.bedroomCount;
  return furnitureOnly && (c2.projectType === "interior" || c2.projectType === "");
}
function isExteriorJob(c2) {
  return (c2.projectType === "exterior" || c2.projectType === "both") && c2.exteriorBody !== "no" && !c2.standaloneStructure;
}
function paintingJob(c2) {
  if (!c2.projectType) return false;
  const washOnly = c2.projectType === "exterior" && c2.exteriorBody === "no" && c2.prepWork.includes("power_washing") && c2.fence === "none" && c2.deck === "none" && !c2.standaloneStructure;
  return !washOnly;
}
function extDone(c2, id) {
  return (c2.extAnswered ?? []).includes(id);
}
var TOPICS = [
  // ——————————————————————————————————————————
  // Project type — only ask if truly ambiguous
  // ——————————————————————————————————————————
  {
    id: "project_type",
    priority: 10,
    relevant: () => true,
    alreadyAnswered: (c2) => !!c2.projectType,
    ask: (c2) => pick2(
      [
        "Quick one, is this interior, exterior, or both?",
        "Are we working on the inside, the outside, or both?",
        "Is this interior or exterior painting?",
        "Are we painting the inside, the outside, or both?",
        "What are we tackling, the inside, the outside, or both?",
        "Just so I scope this right, is it inside, outside, or both?"
      ],
      seed(c2)
    ),
    clarify: () => "Interior means inside the house \u2014 walls, ceilings, trim, etc. Exterior means the outside \u2014 siding, trim, fascia, that sort of thing.",
    example: () => "For instance: 'interior' would be painting the bedrooms and living room. 'Exterior' would be painting the outside of the house."
  },
  // ——————————————————————————————————————————
  // Multi-unit properties (duplex, apartment building, townhomes...): inside or outside first (project_type, above), then how many units are
  // being painted (inside) or how many buildings there are (outside). The other inside questions are then about a typical unit, asked once.
  // ——————————————————————————————————————————
  {
    id: "unit_count",
    priority: 12,
    relevant: (c2) => c2.propertyType === "multi_unit" && (c2.projectType === "interior" || c2.projectType === "both") && c2.unitCount == null,
    alreadyAnswered: (c2) => c2.unitCount != null || extDone(c2, "unit_count"),
    ask: (c2) => c2.unitsTotal ? "You mentioned " + c2.unitsTotal + " units. Are all " + c2.unitsTotal + " being painted, or only some of them? A number is fine, like 'all " + c2.unitsTotal + "' or 'just two'." : pick2(
      ["How many units are being painted? A number is fine, like '12', 'all 8' or 'two of the six'.", "How many units are we painting? Just give me a number, like '6' or 'all 10'."],
      seed(c2)
    ),
    clarify: () => "I price one typical unit and then work out the rest from how many units there are, since identical units go faster and cost less each than a one-off job.",
    example: () => "Something like '12', 'all 8', 'a dozen' or 'just two of the six'."
  },
  {
    id: "building_count",
    priority: 12.5,
    relevant: (c2) => c2.propertyType === "multi_unit" && (c2.projectType === "exterior" || c2.projectType === "both") && c2.buildingCount == null,
    alreadyAnswered: (c2) => c2.buildingCount != null || extDone(c2, "building_count"),
    ask: () => "How many buildings are being painted? A number is fine.",
    clarify: () => "Each building needs its own setup and access equipment, so the number of buildings matters as much as their size.",
    example: () => "Something like '1', '3 buildings' or 'two'."
  },
  {
    id: "ceiling_height",
    priority: 30.2,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.surfacesAddressed && (c2.interiorWalls !== "no" || c2.interiorCeilings !== "no" || c2.crownMolding === "yes") && !c2.ceilingHeightKnown,
    alreadyAnswered: (c2) => !!c2.ceilingHeightKnown || c2.ceilingHeight !== "standard" || extDone(c2, "ceiling_height"),
    ask: (c2) => c2.propertyType === "multi_unit" && c2.unitCount != null ? "In a typical unit, are the ceilings standard height (around 8 feet), or taller? If taller, about how tall: 9 ft, 10 ft, 12 ft or more, or vaulted?" : pick2(
      [
        "Are the ceilings standard height, around 8 feet, or taller? If taller, about how tall (9 ft, 10 ft, 12 ft or more, or vaulted)?",
        "Are the ceilings standard height (about 8 feet), or higher? If higher, roughly how tall: 9 ft, 10 ft, 12 ft or more, or vaulted?"
      ],
      seed(c2)
    ),
    clarify: () => "Taller ceilings mean more wall area and, above about 9 to 10 feet, ladders or scaffolding and slower work, so the height changes the price.",
    example: () => "Say 'yes, standard', '9 ft', '10 foot ceilings', '12 ft or more', 'vaulted' or just 'high ceilings'."
  },
  {
    // Hallways, stairwells, lobbies and laundry rooms are extra scope on a multi-unit job.
    id: "common_areas",
    priority: 31.5,
    relevant: (c2) => c2.propertyType === "multi_unit" && (c2.projectType === "interior" || c2.projectType === "both") && c2.unitCount != null,
    alreadyAnswered: (c2) => c2.commonAreas !== "" || extDone(c2, "common_areas"),
    ask: () => "Are the common areas part of the job too, like the hallways, stairwells, lobby or laundry room?",
    clarify: () => "Hallways, stairwells, lobbies and laundry rooms are painted separately from the units, usually with more protection and access work, so I price them as their own item.",
    example: () => "Say 'yes, the hallways and stairwells' or 'no, just the units'."
  },
  {
    id: "balcony_count",
    priority: 34.9,
    relevant: (c2) => c2.balconies === "yes" && c2.balconyCount == null,
    alreadyAnswered: (c2) => c2.balconyCount != null || extDone(c2, "balcony_count"),
    ask: (c2) => c2.propertyType === "multi_unit" ? "About how many balconies are there in all, across the buildings?" : "About how many balconies are there?",
    clarify: () => "Each balcony is priced on its own (floor and railing), so I need a rough count.",
    example: () => "Something like '12 balconies' or 'about 24'."
  },
  {
    // Outside on a multi-unit property: the parts that are not the wall.
    id: "ext_mu_access",
    priority: 48.97,
    relevant: (c2) => c2.propertyType === "multi_unit" && isExteriorJob(c2) && c2.balconies === "none" && c2.railings === "none",
    alreadyAnswered: (c2) => c2.balconies !== "none" || c2.railings !== "none" || extDone(c2, "ext_mu_access"),
    ask: () => "Do the buildings have balconies, outside stairwells, railings or breezeways that need painting too?",
    clarify: () => "On apartment buildings these are often a big part of the job: balcony floors and railings, exterior stairs and landings, and walkways.",
    example: () => "Say 'yes, balconies and the stairs' or 'no, just the walls'."
  },
  // ——————————————————————————————————————————
  // Room selection
  // ——————————————————————————————————————————
  {
    id: "which_rooms",
    priority: 15,
    relevant: (c2) => c2.projectType === "interior" || c2.projectType === "both",
    alreadyAnswered: (c2) => c2.interiorScope === "whole_house" || c2.selectedRooms.length > 0 || isNarrowInteriorJob(c2),
    ask: (c2) => {
      const t2 = c2.additionalDetails.toLowerCase();
      const vague = /(a room|just a room|one room)/.test(t2);
      if (vague) {
        return "Got it, which room?";
      }
      return pick2(
        [
          "Which rooms are we painting?",
          "Which room or rooms should we price out?",
          "What rooms are on the list?",
          "Which spaces are we covering?",
          "What rooms are getting painted?",
          "What all needs paint?"
        ],
        seed(c2)
      );
    },
    clarify: () => "Just give me the type of room \u2014 'master bedroom', 'kids room', 'kitchen', 'living room'. Whatever you've got.",
    example: () => "Like 'master bedroom and kids room' or 'just the kitchen' or 'living room, dining room, hallway'."
  },
  // ——————————————————————————————————————————
  // Room size — ask after we know which room, if still vague
  // ——————————————————————————————————————————
  {
    id: "room_size",
    priority: 20,
    relevant: (c2) => c2.projectType !== "exterior" && c2.interiorScope === "specific_rooms" && c2.selectedRooms.length === 1 && !c2.squareFeet,
    alreadyAnswered: (c2) => {
      const d2 = c2.additionalDetails.toLowerCase();
      return !!(c2.squareFeet || /\b(small|medium|large|\d+x\d+|\d+\s*sq)/.test(d2));
    },
    ask: (c2) => {
      const label = roomLabel(c2.selectedRooms[0]);
      return pick2(
        [
          `About how big is that ${label}? Small, medium, large, or do you happen to know the dimensions?`,
          `How big is the ${label} \u2014 rough size or actual dimensions, either works.`,
          `What size ${label} are we talking? Small, medium, or large is fine if you don't know exact numbers.`
        ],
        seed(c2)
      );
    },
    clarify: () => "Rough idea is fine \u2014 small is about 10\xD710, medium is 12\xD714, large is 16\xD718 or bigger. If you know exact dimensions that's even better.",
    example: () => "You could say 'small', or '11 by 12', or '144 square feet', or 'medium size, probably 12 by 12'."
  },
  // ——————————————————————————————————————————
  // Whole-house / whole-space square footage
  // ——————————————————————————————————————————
  {
    id: "house_size",
    priority: 22,
    relevant: (c2) => c2.projectType !== "exterior" && c2.interiorScope === "whole_house" && !c2.squareFeet && !isNarrowInteriorJob(c2),
    alreadyAnswered: (c2) => !!c2.squareFeet,
    ask: (c2) => {
      if (c2.propertyType === "multi_unit" && c2.unitCount != null) {
        return "About how big is a typical unit, in square feet? If they vary, give me the sizes you know (like 'studios 500, one-bedrooms 700, twos 950', or with how many of each) and I'll work out the average. Or how many bedrooms?";
      }
      if (isCommercialLike(c2)) {
        return pick2(
          [
            "About how big is the space, in total square feet?",
            "What's the total square footage we're working with?",
            "Roughly how many square feet is the space?"
          ],
          seed(c2)
        );
      }
      if (c2.bedroomCount) {
        return pick2(
          [
            "And about how many square feet is the place?",
            "Got the bedroom count. Do you also know roughly how many square feet it is?"
          ],
          seed(c2)
        );
      }
      return pick2(
        [
          "About how big is the place?",
          "Roughly how big is it?",
          "What's the size of the place?"
        ],
        seed(c2)
      );
    },
    clarify: (c2) => isCommercialLike(c2) ? "I'll use it to estimate the total wall + ceiling area \u2014 a rough square footage is fine." : "I'll use it to estimate the total wall + ceiling area. You can say something like '1,800 square feet' or '3 bedroom 2 bath'.",
    example: (c2) => isCommercialLike(c2) ? "E.g., '3000 sqft' or 'not sure, maybe 5000?'" : "E.g., '1500 sqft' or '4 bedrooms' or 'not sure, maybe 2000?'"
  },
  // ——————————————————————————————————————————
  // Bathroom count — bathrooms don't scale with bedrooms the way the engine's internal default assumes (a "2 bed,
  // 1 bath" place is common), so the customer's own count wins when they give one.
  // ——————————————————————————————————————————
  {
    id: "bathroom_count",
    priority: 23,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.interiorScope === "whole_house" && c2.bedroomCount != null && !isNarrowInteriorJob(c2) && !isCommercialLike(c2) && c2.propertyType !== "multi_unit",
    alreadyAnswered: (c2) => c2.bathroomCount != null,
    ask: (c2) => pick2(["And how many bathrooms does it have?", "How many bathrooms?"], seed(c2)),
    clarify: () => "Just the number of bathrooms, full or half \u2014 each one is its own room to price in, and it doesn't always scale with the bedroom count.",
    example: () => "Just a number, like 'one' or 'two and a half'."
  },
  // ——————————————————————————————————————————
  // Stories (interior) — a two-story whole-house job has a stairwell to paint, which the exterior-only "stories"
  // question above doesn't cover for an interior-only job.
  // ——————————————————————————————————————————
  {
    id: "interior_stories",
    priority: 23.3,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.interiorScope === "whole_house" && !c2.stories && !isCommercialLike(c2) && c2.propertyType !== "multi_unit" && !isNarrowInteriorJob(c2),
    alreadyAnswered: (c2) => !!c2.stories,
    ask: (c2) => pick2(["Is it a one-story place, or two?", "One level, or two stories?"], seed(c2)),
    clarify: () => "A two-story home means a stairwell to paint too \u2014 tall walls, and usually a railing \u2014 which is more work than the same square footage on one level.",
    example: () => "Just say 'one story' or 'two story'."
  },
  // ——————————————————————————————————————————
  // Surfaces — what in the room(s) is getting painted
  // ——————————————————————————————————————————
  {
    id: "surfaces",
    priority: 25,
    relevant: (c2) => c2.projectType === "interior" || c2.projectType === "both",
    alreadyAnswered: (c2) => (
      // Answered once ANY surface scope field has moved off its default —
      // this used to require interiorWalls === 'yes' specifically, which
      // "trim only" (walls: no, ceilings: no, trim: yes, doors: none) never
      // satisfies, so the topic kept re-asking a scope the customer had
      // already given. surfacesAddressed covers the OPPOSITE gap: a
      // narrative "everything" confirmation (e.g. "ceilings painted, walls
      // painted, trim and doors painted") that never sets any field to
      // "no"/"none" at all, since that IS the (identical-looking) default —
      // see the field comments in types.ts.
      c2.surfacesAddressed || c2.interiorWalls === "no" || c2.additionalDetails.toLowerCase().includes("walls only") || c2.additionalDetails.toLowerCase().includes("whole room")
    ),
    ask: (c2) => {
      if (c2.interiorTrim === "no" && c2.interiorCeilings !== "no" && c2.interiorDoors !== "none") {
        return "No trim, got it. What about the ceilings and the doors, are those getting painted?";
      }
      if (c2.interiorCeilings === "no" && c2.interiorTrim !== "no") {
        return "No ceilings, got it. And the trim and doors, are those getting painted too?";
      }
      if (c2.propertyType === "multi_unit" && c2.unitCount != null) return "In a typical unit, what all is getting painted (walls, ceilings, trim, doors)?";
      const hasKitchen = c2.selectedRooms.includes("kitchen");
      if (hasKitchen) {
        return "For the kitchen, what all is getting painted, and are the cabinets included?";
      }
      return "Which surfaces are we painting?";
    },
    clarify: () => "Some folks just want walls refreshed. Others want the whole package \u2014 walls, ceiling, trim, doors, closets. Either works. You can also mix and match.",
    example: () => "'Just walls' is common. Or 'walls and ceiling, no trim'. Or 'everything except the doors'."
  },
  // ——————————————————————————————————————————
  // Room mix — a whole-house job is priced off a template of rooms guessed from the square footage (and bedroom/bath
  // count), not a list the customer gave room by room. Said out loud, so a place that's missing a room the template
  // assumes (or has one it doesn't) gets corrected before the price is built on the wrong mix.
  // ——————————————————————————————————————————
  {
    id: "room_assumption",
    priority: 26,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.interiorScope === "whole_house" && !!c2.squareFeet && !isNarrowInteriorJob(c2) && !isCommercialLike(c2) && c2.propertyType !== "multi_unit",
    alreadyAnswered: (c2) => c2.roomAssumptionAddressed,
    ask: (c2) => {
      const sqft = c2.squareFeet || 0;
      const common = sqft >= 2500 ? "a living room, dining room, kitchen, hallway, laundry room, and a family/bonus room or office" : sqft < 1e3 ? "a living room, kitchen and hallway" : "a living room, dining area, kitchen, hallway and laundry room";
      const beds = c2.bedroomCount ? `${c2.bedroomCount} bedroom${c2.bedroomCount === 1 ? "" : "s"}` : "";
      const baths = c2.bathroomCount ? `${c2.bathroomCount} bathroom${c2.bathroomCount === 1 ? "" : "s"}` : "";
      const given = [beds, baths].filter(Boolean).join(" and ");
      const rooms = given ? `your ${given}, plus ${common}` : common;
      return `For ${sqft.toLocaleString()} sq ft, I'm assuming ${rooms} \u2014 sound right, or is something different (missing, or not actually part of this)?`;
    },
    clarify: () => "Just the general room mix, not a full list \u2014 flag anything that's off from that (a room it's missing, or one that isn't actually there).",
    example: () => "'That's right' is the most common answer. Or name what's different \u2014 'no office' or 'there's also a den'."
  },
  // ——————————————————————————————————————————
  // Exterior interview: size, then what else beyond the siding gets painted (one question each), the windows, the shape the
  // outside is in and the repairs it needs, and the color. Each is asked once; location and timing come after.
  // ——————————————————————————————————————————
  {
    id: "ext_size",
    priority: 46,
    relevant: (c2) => (isExteriorJob(c2) || !!c2.standaloneStructure) && !c2.squareFeet && !c2.bedroomCount,
    alreadyAnswered: (c2) => !!c2.squareFeet || !!c2.bedroomCount,
    ask: (c2) => c2.standaloneStructure ? `About how big is the ${c2.standaloneStructure}, in square feet? Or its length and width.` : c2.propertyType === "multi_unit" ? "About how big are the buildings, in total square feet of all of them together? Or the number of units and roughly how big each is." : pick2(
      [
        "About how big is the house, in square feet?",
        "Roughly how many square feet is the house? A rough number is fine."
      ],
      seed(c2)
    ),
    clarify: () => "The size of the house (the living space, not the lot) is what I use to estimate how much surface there is to paint.",
    example: () => "Something like '2,000 square feet', or '4 bedrooms' if you don't know the number."
  },
  {
    id: "ext_doors",
    priority: 48.2,
    relevant: (c2) => isExteriorJob(c2) && c2.entryDoor !== "yes",
    alreadyAnswered: (c2) => c2.entryDoor === "yes" || extDone(c2, "ext_doors"),
    ask: (c2) => pick2(["What about the front door, is that getting painted?", "Is the front door part of the job?"], seed(c2)),
    clarify: () => "I mean the front entry door, and any other exterior doors you want painted.",
    example: () => "Just say 'yes, the front door' or 'no'."
  },
  {
    id: "ext_garage",
    priority: 48.3,
    relevant: (c2) => isExteriorJob(c2) && c2.garageDoor === "none",
    alreadyAnswered: (c2) => c2.garageDoor !== "none" || extDone(c2, "ext_garage"),
    ask: (c2) => pick2(["And the garage door?", "Does the garage door get painted too?"], seed(c2)),
    clarify: () => "Garage doors are painted separately from the walls, so I want to know whether to include them.",
    example: () => "Just say 'yes, one garage door', 'yes, two' or 'no'."
  },
  {
    id: "ext_garage_count",
    priority: 48.35,
    relevant: (c2) => (isExteriorJob(c2) || c2.exteriorBody === "no") && c2.garageDoor === "single",
    alreadyAnswered: (c2) => c2.garageDoor === "double" || extDone(c2, "ext_garage_count"),
    ask: () => "Is that one garage door, or two?",
    clarify: () => "A two-car garage often has two single doors or one wide double door; either way I just need to know how many there are.",
    example: () => "Just say 'one' or 'two'."
  },
  {
    id: "ext_gutters",
    priority: 48.4,
    relevant: (c2) => isExteriorJob(c2) && c2.gutters !== "yes",
    alreadyAnswered: (c2) => c2.gutters === "yes" || extDone(c2, "ext_gutters"),
    ask: (c2) => pick2(["Do the gutters and downspouts need painting too?", "What about the gutters and downspouts, are those getting painted?"], seed(c2)),
    clarify: () => "Gutters and downspouts can be painted to match the house.",
    example: () => "Just say 'yes, the gutters too' or 'no'."
  },
  {
    id: "ext_windows",
    priority: 48.6,
    relevant: (c2) => isExteriorJob(c2) && c2.exteriorWindows === "none",
    alreadyAnswered: (c2) => c2.exteriorWindows !== "none" || extDone(c2, "ext_windows"),
    ask: (c2) => pick2(["What kind of windows does the house have? Vinyl windows don't need painting.", "What are the windows made of?"], seed(c2)),
    clarify: () => "Vinyl windows are usually left alone. Wood windows (and French-pane windows with lots of little panes) take real painting time, and aluminum frames sometimes just need the trim around them done.",
    example: () => "Just say 'vinyl', 'wood', 'aluminum', 'French pane', or 'a mix'."
  },
  {
    id: "ext_window_count",
    priority: 48.7,
    relevant: (c2) => isExteriorJob(c2) && c2.exteriorWindows !== "none" && !c2.exteriorWindowCount,
    alreadyAnswered: (c2) => !!c2.exteriorWindowCount || extDone(c2, "ext_window_count"),
    ask: (c2) => pick2(["About how many windows are getting painted?", "How many windows would that be?"], seed(c2)),
    clarify: () => "A rough count of the windows that need painting is fine.",
    example: () => "Something like '12 windows' or 'about 20'."
  },
  {
    id: "ext_condition",
    priority: 48.8,
    relevant: (c2) => isExteriorJob(c2),
    alreadyAnswered: (c2) => extDone(c2, "ext_condition"),
    ask: (c2) => pick2(["How is the paint holding up on the outside right now?", "What shape is the outside in right now?"], seed(c2)),
    clarify: () => "I mean whether the paint is in decent shape, or fading, peeling or flaking. Peeling paint needs extra prep.",
    example: () => "Something like 'it's faded but fine' or 'peeling in a few spots'."
  },
  {
    id: "ext_repairs",
    priority: 48.9,
    relevant: (c2) => isExteriorJob(c2),
    alreadyAnswered: (c2) => extDone(c2, "ext_repairs"),
    ask: (c2) => pick2(["Is there any repair work needed before painting?", "Any repairs needed first, like rotted wood, cracks or gaps?"], seed(c2)),
    clarify: () => "Repairs are things like rotted wood to replace, cracks in the stucco, or gaps that need caulking before the paint goes on.",
    example: () => "Something like 'a few rotted boards' or 'no repairs needed'."
  },
  {
    id: "ext_color",
    priority: 49,
    relevant: (c2) => isExteriorJob(c2),
    alreadyAnswered: (c2) => !!c2.exteriorColorChange || extDone(c2, "ext_color"),
    ask: (c2) => pick2(["Is the house staying the same color, or going a different color?", "Are you keeping the current color, or changing it?"], seed(c2)),
    clarify: () => "A new color usually takes an extra coat, and a big change like dark to light takes more.",
    example: () => "Just say 'same color' or 'a different color'."
  },
  // ——————————————————————————————————————————
  // The paint itself: a brand if they have one, how nice, and the finish. These change the price (premium paint costs more, and a
  // customer who says the painter can choose gets the usual mid-grade assumption) and are passed to painters.
  // ——————————————————————————————————————————
  {
    id: "paint_brand",
    priority: 49.5,
    relevant: (c2) => paintingJob(c2),
    alreadyAnswered: (c2) => !!c2.paintBrand || extDone(c2, "paint_brand"),
    ask: (c2) => pick2(
      [
        "Any preference on the paint itself, like a brand, standard or premium quality, or a finish? Or just leave all of that to the painter?",
        "Do you have a paint in mind (a brand, standard or premium, a finish like eggshell or satin), or should the painter choose?",
        ...Object.values(c2.itemAnswers ?? {}).some((v) => /stain|restain|strip/.test(v)) ? ["Is there a paint or stain brand you prefer, or is it up to the painter?"] : []
      ],
      seed(c2)
    ),
    clarify: () => "Some customers love a particular brand, like Sherwin-Williams, Benjamin Moore or Behr, or want premium paint or a certain finish (flat, eggshell, satin, gloss). If you don't have a preference, the painter picks a good one for each surface.",
    example: () => "Just say 'painter's choice', or something like 'premium Benjamin Moore, satin'."
  },
  {
    id: "paint_grade",
    priority: 49.6,
    relevant: (c2) => paintingJob(c2),
    alreadyAnswered: (c2) => !!c2.paintGrade || extDone(c2, "paint_grade") || extDone(c2, "paint_brand") || c2.paintBrand === "painter_choice" || c2.paintBrand === "customer_provided",
    // "the painter can choose" (or the customer buying the paint) covers the grade too (a grade they volunteer is still noted)
    ask: (c2) => pick2(
      [
        "Would you like standard mid-grade paint, or a premium line?",
        "Standard mid-grade paint, or a deluxe premium paint?"
      ],
      seed(c2)
    ),
    clarify: () => "Standard mid-grade paint is what most painters use and holds up well. Premium lines (like Emerald or Aura) cost more per gallon but cover better, last longer and look richer.",
    example: () => "Just say 'standard', 'premium', or 'budget'."
  },
  {
    id: "paint_finish",
    priority: 49.7,
    relevant: (c2) => paintingJob(c2),
    alreadyAnswered: (c2) => !!c2.paintFinish || extDone(c2, "paint_finish") || extDone(c2, "paint_brand") || !!c2.paintBrand || c2.paintBrand === "painter_choice" || c2.paintBrand === "customer_provided",
    // ...and the finish
    ask: (c2) => pick2(
      [
        "Do you have a finish in mind, or should the painter pick the right one for each surface?",
        "Any particular finish you want, or is the painter free to choose?"
      ],
      seed(c2)
    ),
    clarify: () => "The finish is how shiny the paint is: flat or matte, eggshell, satin, semi-gloss or gloss. Painters normally choose the right one for each surface, like flat on ceilings and semi-gloss on trim.",
    example: () => "Just say 'eggshell', 'satin', or 'painter's choice'."
  },
  // ——————————————————————————————————————————
  // Building up the job: if only some surfaces were named ("just walls"), suggest the rest one at a time (ceilings, then
  // baseboards, then doors) the way a good salesperson would, each only once, and never one the customer ruled out.
  // ——————————————————————————————————————————
  {
    id: "upsell_ceilings",
    priority: 27,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.surfacesAddressed && c2.interiorCeilings === "no" && !(c2.excludedSurfaces ?? []).includes("ceilings") && !skipUpsells(c2),
    alreadyAnswered: (c2) => c2.interiorCeilings !== "no",
    ask: (c2) => pick2(
      [
        "Want me to add the ceilings too? Fresh ceilings make fresh walls look even better.",
        "Should we include the ceilings? They're easy to do while we're already painting the walls."
      ],
      seed(c2)
    ),
    clarify: () => "I mean painting the ceilings in those rooms along with the walls. It's quick to add while the crew is already there.",
    example: () => "Just say 'yes, add the ceilings' or 'no, leave the ceilings'."
  },
  {
    id: "upsell_trim",
    priority: 28,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.surfacesAddressed && c2.interiorTrim === "no" && !(c2.excludedSurfaces ?? []).includes("trim") && !skipUpsells(c2),
    alreadyAnswered: (c2) => c2.interiorTrim !== "no",
    ask: (c2) => pick2(
      [
        "How about the baseboards? Crisp, clean baseboards give the whole room a finished look.",
        "What about the baseboards? Fresh ones frame the new wall color nicely."
      ],
      seed(c2)
    ),
    clarify: () => "Baseboards are the trim along the bottom of the walls. Painting them along with the walls gives a cleaner, finished result.",
    example: () => "Just say 'yes, the baseboards too' or 'no, leave them'."
  },
  {
    id: "upsell_doors",
    priority: 29,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.surfacesAddressed && c2.interiorDoors === "none" && !skipUpsells(c2) && !(c2.excludedSurfaces ?? []).includes("doors") && !(c2.excludedSurfaces ?? []).includes("trim"),
    // turned down the baseboards: nobody paints doors without trim, so don't suggest them (the closing "anything else?" still lets them mention doors)
    alreadyAnswered: (c2) => c2.interiorDoors !== "none",
    ask: (c2) => pick2(
      [
        "And the doors? Freshly painted doors tie the whole room together.",
        "Would you like the doors done too? It's the finishing touch that makes a room look new."
      ],
      seed(c2)
    ),
    clarify: () => "I mean the interior doors in those rooms. Painting them at the same time as everything else keeps the whole space looking consistent.",
    example: () => "Just say 'yes, do the doors' or 'no, skip the doors'."
  },
  // ——————————————————————————————————————————
  // Special trim features — a bigger, nicer home is more likely to have crown molding, chair rail or wainscoting, none
  // of which are priced the same as plain baseboards, so a large home asks once rather than relying on it coming up.
  // ——————————————————————————————————————————
  {
    id: "upsell_special_trim",
    priority: 36.5,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.interiorTrim === "yes" && (c2.squareFeet ?? 0) >= 2200 && c2.crownMolding === "no" && c2.chairRail === "no" && c2.wainscoting === "no" && !extDone(c2, "upsell_special_trim"),
    alreadyAnswered: (c2) => c2.crownMolding === "yes" || c2.chairRail === "yes" || c2.wainscoting === "yes" || extDone(c2, "upsell_special_trim"),
    ask: (c2) => pick2(["A place this size often has some detail trim \u2014 any crown molding, chair rail or wainscoting to price in?", "Does it have any crown molding, chair rail or wainscoting we should include?"], seed(c2)),
    clarify: () => "Those are priced separately from plain baseboards since they add real cutting-in time \u2014 crown where the wall meets the ceiling, chair rail partway up the wall, wainscoting as a paneled lower section.",
    example: () => "'No, just plain trim' is the most common answer. Or name what it has \u2014 'crown molding in the living and dining room'."
  },
  {
    // A whole inside, or a kitchen, with the trim in: the cabinets are the next thing worth asking about (they are the biggest single add-on there).
    id: "upsell_cabinets",
    priority: 29.5,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.surfacesAddressed && c2.interiorTrim === "yes" && c2.cabinets === "none" && (c2.interiorScope === "whole_house" || c2.selectedRooms.includes("kitchen")) && !(c2.excludedSurfaces ?? []).includes("cabinets"),
    alreadyAnswered: (c2) => c2.cabinets !== "none",
    ask: (c2) => pick2(
      [
        "And the kitchen cabinets? Painted cabinets are the biggest makeover in the house. Want them included?",
        "Are the kitchen cabinets part of this too? They're a big job on their own, so I'd like to price them in if so."
      ],
      seed(c2)
    ),
    clarify: () => "I mean the kitchen cabinets: the doors and drawer fronts and the frames. Painting them is its own line in the price, so it helps to know if you want it.",
    example: () => "Just say 'yes, the kitchen cabinets too', 'cabinets in the kitchen and bathrooms', or 'no, leave the cabinets'."
  },
  {
    // Closets are part of a bedroom, a hallway or entry, or the whole inside, but only when the customer wants them painted: asked once the
    // surfaces are settled, never assumed.
    id: "closets_included",
    priority: 29.6,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.surfacesAddressed && c2.closets === "none" && !skipUpsells(c2) && !isCommercialLike(c2) && !(c2.excludedSurfaces ?? []).includes("closets") && (c2.interiorScope === "whole_house" || c2.selectedRooms.some((r) => /bedroom|hallway|entryway/.test(r))),
    alreadyAnswered: (c2) => c2.closets !== "none" || extDone(c2, "closets_included"),
    ask: (c2) => pick2(
      c2.interiorScope === "whole_house" ? ["Are the closets getting painted too?", "Should I include the insides of the closets?"] : ["Do the closets in there get painted too?", "Are the closets part of it, or just the room itself?"],
      seed(c2)
    ),
    clarify: () => "I mean the inside of any closets: walls, ceiling and door. They're priced each, so it helps to know if they're in.",
    example: () => "Say 'yes, the closets too', 'a walk-in closet' or 'no, just the rooms'."
  },
  {
    // With the trim in, a closet usually brings shelves and rods that are painted too (a separate bit of labor).
    id: "closet_shelves",
    priority: 29.61,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.closets !== "none" && c2.interiorTrim === "yes" && c2.closetShelving === "none" && !skipUpsells(c2),
    alreadyAnswered: (c2) => c2.closetShelving !== "none" || extDone(c2, "closet_shelves") || c2.closetCount == null,
    ask: (c2) => pick2(
      ["Do the closets have shelves (and rods) that need painting too?", "Since the trim is in, do the closets have shelving that gets painted as well?"],
      seed(c2)
    ),
    clarify: () => "Closet shelves and the cleats and rods under them take their own time to paint, so I price them separately from the closet walls.",
    example: () => "Say 'yes, built-in shelves', 'wire shelving' or 'no shelves'."
  },
  {
    // Cabinets and vanities: what they are finished with now decides the prep (bare wood needs primer, stained wood must be deglossed and sealed against bleed-through,
    // factory-primed needs the least, laminate needs a special adhesion primer), so it changes the price.
    id: "cabinet_finish",
    priority: 29.8,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.cabinets !== "none",
    alreadyAnswered: (c2) => c2.cabinetFinish !== "",
    ask: (c2) => pick2(
      [
        "Are the cabinets (and any vanities) already painted? If not, what are they now: bare wood, stained or varnished wood, or pre-primed?",
        "Have the cabinets been painted before? If they haven't, are they bare wood, stained, or already primed?"
      ],
      seed(c2)
    ),
    clarify: () => "The current finish changes the prep. Painted ones just need a good clean and sanding. Bare wood needs primer first, and stained or varnished wood has to be deglossed and sealed with a stain-blocking primer so the stain doesn't bleed through the paint.",
    example: () => "E.g., 'they're painted white now', 'bare wood', 'stained oak', 'pre-primed', or 'laminate'."
  },
  // Cabinets as the whole job (no walls, ceilings, trim or doors): the questions that are about the cabinets themselves.
  {
    id: "cabinet_count",
    priority: 29.7,
    relevant: (c2) => cabinetsInJob(c2) && c2.cabinetDoorCount == null,
    alreadyAnswered: (c2) => c2.cabinetDoorCount != null || extDone(c2, "cabinet_count"),
    ask: (c2) => pick2(["About how many cabinet doors and drawer fronts are there in all? A rough estimate is fine.", "Roughly how many cabinet doors and drawers are we talking about? A ballpark is fine, count each door and each drawer face."], seed(c2)),
    clarify: () => "Cabinets are priced by the door and drawer front, so a rough count (count each door and each drawer face) gets the price close.",
    example: () => "Something like '30 doors and drawers' or 'about 24'."
  },
  {
    // Flat slab doors are the least work; shaker and raised panels have recessed panels and grooves to cut in and clean; glass fronts, arches and glaze are the most.
    id: "cabinet_style",
    priority: 29.81,
    relevant: (c2) => cabinetsInJob(c2) && !c2.cabinetStyle,
    alreadyAnswered: (c2) => !!c2.cabinetStyle || extDone(c2, "cabinet_style"),
    ask: (c2) => pick2(["What style are the cabinet doors: flat slab, shaker (a recessed flat panel), raised panel, or something more detailed like glass fronts or arches?", "Are the doors flat slabs, shaker, raised panel, or more detailed (glass, arches, glaze)?"], seed(c2)),
    clarify: () => "Flat slab doors are quickest. Shaker and raised-panel doors have panels, grooves and corners to cut in and clean, and glass fronts, arches or a glaze take longer still.",
    example: () => "Say 'flat', 'shaker', 'raised panel' or 'glass fronts'."
  },
  {
    // Heavy visible grain (oak) has to be filled to get a smooth painted finish; chips, grease and dings have to be cleaned and repaired first.
    id: "cabinet_condition",
    priority: 29.815,
    relevant: (c2) => cabinetsInJob(c2) && !c2.cabinetCondition,
    alreadyAnswered: (c2) => !!c2.cabinetCondition || extDone(c2, "cabinet_condition"),
    ask: (c2) => pick2(["How are the cabinets holding up: smooth and in good shape, heavy wood grain like oak, or worn with chips, grease or damage?", "Are they in good shape, or do they have heavy visible grain (like oak), or chips, grease and dings that need fixing first?"], seed(c2)),
    clarify: () => "Heavy grain like oak has to be filled for a smooth painted finish, and chips, grease and dings need cleaning and repair first. Both add time.",
    example: () => "Say 'good shape', 'oak with heavy grain' or 'worn and greasy'."
  },
  {
    id: "cabinet_scope",
    priority: 29.82,
    relevant: (c2) => cabinetsInJob(c2) && c2.cabinetScope !== "inside_too",
    alreadyAnswered: (c2) => c2.cabinetScope === "inside_too" || extDone(c2, "cabinet_scope"),
    ask: (c2) => pick2(["Do you want the inside of the cabinet boxes painted too, or just the doors, drawer fronts and frames?", "Just the outsides (doors, drawer fronts, frames), or the insides of the boxes as well?"], seed(c2)),
    clarify: () => "Painting the insides adds a lot of time (tight spaces, more coats), so it costs more. Most people paint just the outsides.",
    example: () => "Say 'outsides only' or 'yes, the insides too'."
  },
  {
    id: "cabinet_method",
    priority: 29.84,
    relevant: (c2) => cabinetsInJob(c2) && !c2.cabinetMethod,
    alreadyAnswered: (c2) => !!c2.cabinetMethod || extDone(c2, "cabinet_method"),
    ask: (c2) => pick2(["Sprayed for the smoothest, factory-like finish, or brushed and rolled?", "Do you want them sprayed or brushed and rolled? Spraying looks smoother and costs more."], seed(c2)),
    clarify: () => "Spraying gives a smooth, factory-like finish with no brush marks but takes more masking and set-up, so it costs more. Brushed and rolled is the standard way and still looks good.",
    example: () => "Say 'sprayed', 'brushed is fine', or 'painter's choice'."
  },
  {
    id: "cabinet_hardware",
    priority: 29.86,
    relevant: (c2) => cabinetsInJob(c2) && c2.hardwareReplacement !== "yes",
    alreadyAnswered: (c2) => c2.hardwareReplacement === "yes" || extDone(c2, "cabinet_hardware"),
    ask: (c2) => pick2(["Are the hinges and pulls staying, or are you putting in new hardware?", "What about the hardware: reuse the existing hinges and pulls, or replace them?"], seed(c2)),
    clarify: () => "The painter takes the hardware off and puts it back as part of the job. Installing new hinges or pulls is a separate small charge (the hardware itself is extra).",
    example: () => "Say 'keep the hardware' or 'new pulls and hinges'."
  },
  {
    id: "builtin_count",
    priority: 29.7,
    relevant: (c2) => componentKind(c2) === "builtins" && c2.builtInCount == null,
    alreadyAnswered: (c2) => c2.builtInCount != null || extDone(c2, "builtin_count"),
    ask: (c2) => pick2(["How many built-in units or sections are there?", "About how many built-ins or shelving sections are we painting?"], seed(c2)),
    clarify: () => "Each built-in or shelving section is priced on its own, so a rough count is what I need.",
    example: () => "Something like '2 built-in bookcases' or 'one wall of shelves'."
  },
  {
    // The same question for the baseboards/trim and the doors: bare wood needs primer, stained or varnished wood must be deglossed and sealed, painted needs the least.
    id: "trim_door_finish",
    priority: 29.9,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && (c2.interiorTrim === "yes" || c2.interiorDoors !== "none"),
    alreadyAnswered: (c2) => (c2.interiorTrim !== "yes" || c2.trimFinish !== "") && (c2.interiorDoors === "none" || c2.doorFinish !== ""),
    ask: (c2) => {
      const what = c2.interiorTrim === "yes" && c2.interiorDoors !== "none" ? "baseboards, trim and doors" : c2.interiorTrim === "yes" ? "baseboards and trim" : "doors";
      const are = c2.interiorTrim === "yes" && c2.interiorDoors !== "none" ? "are" : "is";
      return pick2(
        [
          `Are the ${what} already painted? If not, ${are === "are" ? "are they" : "is it"} bare wood, stained or varnished wood, or pre-primed?`,
          `Have the ${what} been painted before, or ${are === "are" ? "are they" : "is it"} bare, stained, or already primed?`
        ],
        seed(c2)
      );
    },
    clarify: () => "The current finish changes the prep. Painted trim and doors just need a clean and a light sanding. Bare wood needs primer first, and stained or varnished wood has to be deglossed and sealed with a stain-blocking primer so it doesn't bleed through.",
    example: () => "E.g., 'all painted white', 'bare wood', 'stained oak doors, painted baseboards', or 'pre-primed'."
  },
  // ——————————————————————————————————————————
  // How many, how long, how big: the counts and sizes behind the items the customer named (doors, windows, chairs, closets, shutters,
  // fences, decks, overhangs, railings) and the small trim details (crown moulding, chair rail, wainscoting, baseboards). A guess from the
  // size of the house is the fallback; these make the price match what is actually there. Each is asked once, and only when the item is in.
  // ——————————————————————————————————————————
  {
    id: "door_count",
    priority: 29.91,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.interiorDoors !== "none" && (!!c2.doorsIncluded || (c2.addedSurfaces ?? []).includes("doors")) && c2.doorCount == null,
    alreadyAnswered: (c2) => c2.doorCount != null || extDone(c2, "door_count"),
    ask: (c2) => pick2(["About how many doors are getting painted? A rough count is fine.", "And roughly how many doors is that?", "How many doors are we talking about, approximately?"], seed(c2)),
    clarify: () => "Each door is priced on its own (both sides and the edges), so a rough count of the interior doors that need paint makes the price much closer.",
    example: () => "Something like '12 doors' or 'about 8'."
  },
  {
    id: "window_count",
    priority: 29.92,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.interiorWindows !== "none" && c2.windowCount == null,
    alreadyAnswered: (c2) => c2.windowCount != null || extDone(c2, "window_count"),
    ask: (c2) => pick2(["About how many windows are getting painted?", "How many windows would that be, roughly?"], seed(c2)),
    clarify: () => "I price the window frames, sills and trim one window at a time, so a rough count helps.",
    example: () => "Something like '10 windows' or 'about 15'."
  },
  {
    id: "closet_count",
    priority: 29.605,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.closets !== "none" && c2.closetCount == null,
    alreadyAnswered: (c2) => c2.closetCount != null || extDone(c2, "closet_count"),
    ask: (c2) => c2.closetShelving !== "none" ? "How many closets have shelves that need painting?" : c2.interiorTrim === "yes" ? "How many closets are getting painted, and do they have shelves that need painting too?" : "How many closets are getting painted?",
    clarify: () => "Closets (and the shelves and rods in them) are priced each, so a rough count is what I need.",
    example: () => "Something like '3 closets' or 'just one'."
  },
  {
    // A dining chair, an armchair, a bar stool and a rocker are different amounts of work (arms, spindles, rungs): asked once the chairs are counted.
    id: "chair_kind",
    priority: 29.942,
    relevant: (c2) => c2.furnitureItems.includes("chair") && !c2.chairKind,
    alreadyAnswered: (c2) => !!c2.chairKind || extDone(c2, "chair_kind"),
    ask: (c2) => pick2(["What kind of chairs are they: dining chairs, armchairs (with arms), bar stools, or rockers?", "Are the chairs plain dining chairs, or do they have arms, or are they bar stools or rockers?"], seed(c2)),
    clarify: () => "Arms, lots of spindles and rungs, and a rocker's curves all take more time to paint than a plain dining chair, and a padded seat has to be masked.",
    example: () => "Say 'dining chairs', 'armchairs', 'bar stools', 'rockers', or 'dining chairs with padded seats'."
  },
  {
    id: "chair_count",
    priority: 29.94,
    relevant: (c2) => c2.itemsOnly && c2.furnitureItems.length > 0 && !c2.furnitureCountKnown || c2.furnitureItems.includes("chair") && c2.chairCount == null && !c2.furnitureCountKnown,
    alreadyAnswered: (c2) => c2.chairCount != null || c2.furnitureCountKnown || extDone(c2, "chair_count"),
    ask: (c2) => {
      const kinds = [...new Set(c2.furnitureItems)];
      if (kinds.length > 1) return "How many of each piece are we painting? Something like '4 chairs and a table'.";
      const noun = kinds[0] === "chair" || kinds.length === 0 ? "chairs" : itemsPhrase([kinds[0], kinds[0]]).replace(/^2 /, "");
      return pick2([`About how many ${noun} are getting done?`, `How many ${noun} is that?`], seed(c2));
    },
    clarify: () => "Each piece is priced on its own (chairs take a lot of cutting in around the spindles and legs), so I need a rough count.",
    example: () => "Something like '6 chairs', 'four', or '2 chairs and a table'."
  },
  {
    // "furniture" with no piece named
    id: "furniture_kind",
    priority: 29.9,
    relevant: (c2) => c2.furnitureUnspecified && c2.furnitureItems.length === 0,
    alreadyAnswered: (c2) => c2.furnitureItems.length > 0 || extDone(c2, "furniture_kind"),
    ask: (c2) => pick2(["What kind of furniture is it, and how many pieces?", "Which pieces are we painting? A dresser, table, chairs, something else?"], seed(c2)),
    clarify: () => "I price each piece on its own (a chair, a dining table, a dresser, a bookcase and so on), so I need to know what they are.",
    example: () => "Something like '4 dining chairs and a table' or 'one dresser and two nightstands'."
  },
  {
    // what is being done to the pieces: repaint, refresh the stain, strip and refinish
    id: "furniture_finish",
    priority: 29.96,
    // Asked whenever any furniture is in the job, not just an items-only job: a chair or a table mentioned alongside a room
    // still needs its own description — its condition and finish change what it costs, and the customer's own words go in
    // the notes the painter sees.
    relevant: (c2) => c2.furnitureItems.length > 0 && !c2.furnitureTreatment,
    alreadyAnswered: (c2) => !!c2.furnitureTreatment || extDone(c2, "furniture_finish"),
    ask: (c2) => pick2(
      [
        `What are the ${[...new Set(c2.furnitureItems)].length > 1 ? "pieces" : itemsPhrase([c2.furnitureItems[0], c2.furnitureItems[0]]).replace(/^2 /, "")} like now: painted, stained or bare wood? And do you want them repainted, restained or refinished?`,
        "Is the finish painted or stained right now, and do you want a new coat of paint, a fresh stain, or stripped back and refinished?"
      ],
      seed(c2)
    ),
    clarify: () => "A fresh coat over sound paint is the quickest. Restaining or stripping back to bare wood takes sanding and more coats, so it costs more per piece.",
    example: () => "Something like 'painted white, repaint them black', 'stained oak, refresh the stain', or 'strip them down and refinish'."
  },
  {
    id: "shutter_count",
    priority: 29.95,
    relevant: (c2) => c2.exteriorShutters === "yes" && c2.exteriorShutterCount == null || c2.interiorShutters === "yes" && c2.interiorShutterCount == null,
    alreadyAnswered: (c2) => (c2.exteriorShutters !== "yes" || c2.exteriorShutterCount != null) && (c2.interiorShutters !== "yes" || c2.interiorShutterCount != null) || extDone(c2, "shutter_count"),
    ask: (c2) => c2.exteriorShutters === "yes" ? "About how many shutters are getting painted?" : "About how many interior shutters are getting painted?",
    clarify: () => "Shutters are priced one at a time (two panels make a pair), so a rough count is what I need.",
    example: () => "Something like '8 shutters' or '10'."
  },
  {
    id: "railing_length",
    priority: 34.8,
    relevant: (c2) => (c2.railings === "yes" || c2.stairwayDetails === "railings_only") && c2.stairRailFeet == null,
    alreadyAnswered: (c2) => c2.stairRailFeet != null || extDone(c2, "railing_length"),
    ask: (c2) => c2.stairwayDetails === "railings_only" ? pick2(["About how long is the railing in total? A rough length is fine, or tell me how many flights of stairs (a flight is about 14 feet), and say if there's a balcony or landing rail too.", "Roughly how long is the staircase railing? Feet is fine, or how many flights of stairs, and whether it also runs along an upstairs landing."], seed(c2)) : pick2(["About how many linear feet of railing is it in total?", "Roughly how long is the railing, in feet?"], seed(c2)),
    clarify: () => "Railings are priced by the linear foot, and spindles take longer than a plain rail. A rough length is fine, and you can add the spindles in your answer.",
    example: () => "Something like '30 feet' or '20 feet with spindles'."
  },
  {
    id: "fence_size",
    priority: 34.5,
    relevant: (c2) => c2.fence === "yes" && (c2.fenceLinearFeet == null || c2.fenceHeightFt == null && c2.fenceType !== "chain_link"),
    alreadyAnswered: (c2) => c2.fenceLinearFeet != null && (c2.fenceHeightFt != null || c2.fenceType === "chain_link") || extDone(c2, "fence_size"),
    ask: (c2) => {
      if (c2.fenceLinearFeet != null) return "And how tall is the fence, roughly?";
      if (c2.fenceHeightFt != null) return "About how long is the fence in total, in linear feet?";
      return pick2(
        ["About how long is the fence in linear feet, and how tall is it?", "Roughly how many linear feet of fence is it, and how high does it stand?"],
        seed(c2)
      );
    },
    clarify: () => "Fences are priced by the linear foot, and a taller fence has more surface to cover per foot, so I need the length and the height.",
    example: () => "Something like '150 feet, 6 feet tall' or '80 feet of 4 foot picket'."
  },
  {
    id: "fence_height",
    priority: 34.51,
    relevant: (c2) => c2.fence === "yes" && c2.fenceLinearFeet != null && c2.fenceHeightFt == null && c2.fenceType !== "chain_link",
    alreadyAnswered: (c2) => c2.fenceHeightFt != null || extDone(c2, "fence_height"),
    ask: () => "And how tall is the fence, roughly?",
    clarify: () => "A taller fence has more surface to cover for every foot of length.",
    example: () => "Something like '6 feet' or '4 foot picket'."
  },
  {
    id: "deck_size",
    priority: 34.6,
    relevant: (c2) => c2.deck === "yes" && c2.deckSqft == null && !c2.deckSize,
    alreadyAnswered: (c2) => c2.deckSqft != null || !!c2.deckSize || extDone(c2, "deck_size"),
    ask: (c2) => pick2(["About how many square feet is the deck? Or just its length and width.", "Roughly how big is the deck, in square feet or length by width?"], seed(c2)),
    clarify: () => "Decks are priced by the square foot, so the size matters. Length times width is fine, I'll do the math.",
    example: () => "Something like '400 square feet' or '20 x 20'."
  },
  // ——————————————————————————————————————————
  // A deck is a job of its own, not a line on a house: what a painter quotes depends on how high it is, whether the underside is done,
  // whether it has railings and what shape the wood is in. Asked whenever a deck is in the job, whether it is the whole job or one
  // piece of a house exterior. (ext_ ids so the answers are recorded the same way as the other outside questions.)
  // ——————————————————————————————————————————
  {
    id: "ext_deck_level",
    priority: 34.61,
    relevant: (c2) => c2.deck === "yes" && !c2.deckLevel,
    alreadyAnswered: (c2) => !!c2.deckLevel || extDone(c2, "ext_deck_level"),
    ask: (c2) => pick2(
      ["Is the deck down at ground level, or raised up off the ground, like off a second floor?", "Is it a low deck on the ground, or raised up high enough to walk under?"],
      seed(c2)
    ),
    clarify: () => "A deck on the ground is painted from the top only. A raised deck also has an underside and posts to reach, which means ladders or scaffolding and more time.",
    example: () => "Say 'on the ground', 'a few feet up' or 'off the second floor'."
  },
  {
    id: "ext_deck_underside",
    priority: 34.62,
    relevant: (c2) => c2.deck === "yes" && (c2.deckLevel === "raised" || c2.deckLevel === "second_story") && !c2.deckUnderside,
    alreadyAnswered: (c2) => !!c2.deckUnderside || extDone(c2, "ext_deck_underside"),
    ask: (c2) => pick2(
      ["Since it's raised, should the underside be painted too, or just the top?", "Does the underside of the deck need paint as well, or only the top surface?"],
      seed(c2)
    ),
    clarify: () => "The underside (the joists and the bottom of the boards) is a lot of overhead work, so it's priced separately from the top.",
    example: () => "Say 'yes, the underside too' or 'just the top'."
  },
  {
    id: "ext_deck_railings",
    priority: 34.63,
    relevant: (c2) => c2.deck === "yes" && c2.railings === "none",
    alreadyAnswered: (c2) => c2.railings !== "none" || extDone(c2, "ext_deck_railings"),
    ask: (c2) => pick2(["Does the deck have railings that need painting too?", "Are there railings around the deck to paint as well?"], seed(c2)),
    clarify: () => "Railings, and especially spindles, take a lot of brush time for their length, so they're priced by the foot on top of the deck surface.",
    example: () => "Say 'yes, railings all around' or 'no railings'."
  },
  {
    id: "ext_deck_condition",
    priority: 34.64,
    relevant: (c2) => c2.deck === "yes" && !c2.deckCondition,
    alreadyAnswered: (c2) => !!c2.deckCondition || extDone(c2, "ext_deck_condition"),
    ask: (c2) => pick2(
      ["What shape is the deck in: sound with a worn finish, bare or weathered wood, peeling paint or stain, or any rotted boards?", "How's the deck holding up: fine and just faded, weathered and gray, peeling, or some soft or rotted spots?"],
      seed(c2)
    ),
    clarify: () => "Sound wood with a worn finish just needs a wash and sanding. Peeling or failing coatings have to be scraped and stripped first, and rotted boards need to be replaced before anything goes on.",
    example: () => "Something like 'faded but solid', 'gray and weathered', 'peeling in places' or 'a few rotted boards'."
  },
  {
    id: "overhang_size",
    priority: 34.7,
    relevant: (c2) => c2.overhangs === "yes" && c2.overhangSqft == null,
    alreadyAnswered: (c2) => c2.overhangSqft != null || extDone(c2, "overhang_size"),
    ask: (c2) => pick2(["About how many square feet is the overhang or patio cover? Length times width works too.", "Roughly how big is the overhang or patio cover, in square feet or length by width?"], seed(c2)),
    clarify: () => "Overhangs, porch ceilings and patio covers are priced by the square foot of the underside, so the size matters.",
    example: () => "Something like '200 square feet' or '10 by 20'."
  },
  {
    // Offered on an outside job, since a fence, a deck or a patio cover is often painted along with the house.
    id: "ext_extras",
    priority: 48.95,
    relevant: (c2) => isExteriorJob(c2) && (c2.fence === "none" || c2.deck === "none" || c2.overhangs === "no"),
    alreadyAnswered: (c2) => c2.fence !== "none" && c2.deck !== "none" && c2.overhangs !== "no" || extDone(c2, "ext_extras"),
    ask: (c2) => pick2(
      ["Is there a fence, a deck, or a patio cover or overhang that should get painted too?", "Anything else outside to add, like a fence, a deck or a patio cover?"],
      seed(c2)
    ),
    clarify: () => "Fences, decks and patio covers are priced separately from the house, so I'd rather include them now than have the price come in short.",
    example: () => "Say 'yes, the fence and the deck' or 'no, just the house'."
  },
  {
    id: "ext_extras_which",
    priority: 48.96,
    relevant: (c2) => extDone(c2, "ext_extras_yes") && c2.fence === "none" && c2.deck === "none" && c2.overhangs === "no",
    alreadyAnswered: (c2) => c2.fence !== "none" || c2.deck !== "none" || c2.overhangs !== "no" || extDone(c2, "ext_extras_which"),
    ask: () => "Which one: the fence, the deck, or the patio cover or overhang?",
    clarify: () => "I'd like to know which of those you have so I can ask how big it is.",
    example: () => "Say 'the fence' or 'a deck and a patio cover'."
  },
  {
    // A job that is only crown moulding, chair rail, wainscoting or baseboards ("just the new chair rail"): the number of rooms sizes it.
    id: "detail_rooms",
    priority: 26.1,
    relevant: (c2) => isIsolatedDetailJob(c2) && c2.detailRoomCount == null && c2.selectedRooms.length === 0 && c2.squareFeet == null,
    alreadyAnswered: (c2) => c2.detailRoomCount != null || c2.selectedRooms.length > 0 || c2.squareFeet != null || extDone(c2, "detail_rooms"),
    ask: (c2) => `How many rooms is the ${detailLabel(c2)} in?`,
    clarify: () => "With no walls or ceilings in the job, the number of rooms is how I work out roughly how much trim there is, unless you know the length.",
    example: () => "Something like '3 rooms' or 'just the dining room'."
  },
  {
    id: "detail_feet_chair_rail",
    priority: 26.2,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.chairRail === "yes" && c2.chairRailLinearFeet == null,
    alreadyAnswered: (c2) => c2.chairRailLinearFeet != null || extDone(c2, "detail_feet_chair_rail"),
    ask: (c2) => isIsolatedDetailJob(c2) ? "About how many linear feet of chair rail is that in total? If you're not sure, say so and I'll work it out from the rooms." : "About how many linear feet of chair rail is there?",
    clarify: () => "Chair rail is priced by the linear foot. Measuring along the wall where it runs, or adding up the rooms, gives the number.",
    example: () => "Something like '60 feet' or 'about 100 linear feet'."
  },
  {
    id: "detail_feet_crown",
    priority: 26.3,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.crownMolding === "yes" && c2.crownLinearFeet == null,
    alreadyAnswered: (c2) => c2.crownLinearFeet != null || extDone(c2, "detail_feet_crown"),
    ask: (c2) => isIsolatedDetailJob(c2) ? "About how many linear feet of crown moulding is that in total? If you're not sure, say so and I'll work it out from the rooms." : "About how many linear feet of crown moulding is there?",
    clarify: () => "Crown moulding is priced by the linear foot along the top of the walls.",
    example: () => "Something like '80 feet' or 'about 150 linear feet'."
  },
  {
    id: "detail_feet_trim",
    priority: 26.4,
    relevant: (c2) => isIsolatedDetailJob(c2) && c2.interiorTrim === "yes" && c2.trimLinearFeet == null,
    alreadyAnswered: (c2) => c2.trimLinearFeet != null || extDone(c2, "detail_feet_trim"),
    ask: () => "About how many linear feet of baseboard or trim is that in total? If you're not sure, say so and I'll work it out from the rooms.",
    clarify: () => "Baseboards and trim are priced by the linear foot.",
    example: () => "Something like '200 feet'."
  },
  {
    id: "detail_sqft_wainscot",
    priority: 26.5,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.wainscoting === "yes" && c2.wainscotSqft == null,
    alreadyAnswered: (c2) => c2.wainscotSqft != null || extDone(c2, "detail_sqft_wainscot"),
    ask: () => "About how many square feet of wainscoting or paneling is that? You can also give the length and height, like '30 x 3'.",
    clarify: () => "Wainscoting is priced by the square foot of paneling: its length along the wall times its height.",
    example: () => "Something like '100 square feet' or '30 feet long by 3 feet high'."
  },
  // ——————————————————————————————————————————
  // Trim scope — "trim" alone only prices baseboards; door frames/casings,
  // closet shelving, and built-ins are each separate line items, so ask
  // once trim is in scope rather than silently guessing.
  // ——————————————————————————————————————————
  {
    id: "trim_scope",
    priority: 26,
    relevant: (c2) => (c2.projectType === "interior" || c2.projectType === "both") && c2.interiorTrim === "yes" && (c2.surfacesAddressed || c2.trimLinearFeet != null || c2.crownMolding === "yes"),
    alreadyAnswered: (c2) => c2.trimScopeAddressed || c2.trimLinearFeet != null || c2.doorFrames === "yes" || c2.specialtyServices.includes("built_ins"),
    ask: (c2) => pick2(
      [
        "Quick one on the trim, what does that include?",
        "When you say trim, what all does that cover?",
        "Just to price the trim right, what does it include?"
      ],
      seed(c2)
    ),
    clarify: () => "Baseboards alone is one price. Door frames, casings, closet shelving, and built-ins each add their own labor, so it helps to know which ones apply.",
    example: () => "'Just baseboards', 'baseboards and door frames', or 'everything \u2014 trim, doors, closets, all of it'."
  },
  // ——————————————————————————————————————————
  // Condition — only ask if user hasn't already told us
  // ——————————————————————————————————————————
  {
    id: "condition",
    priority: 30,
    relevant: (c2) => c2.projectType !== "exterior" && c2.projectCondition !== "new_construction" && c2.stairwayDetails !== "railings_only" && c2.cabinets === "none",
    alreadyAnswered: (c2) => {
      const t2 = c2.additionalDetails.toLowerCase();
      return c2.conditionAddressed || c2.prepWork.length > 0 || c2.drywallRepairExtent === "major" || c2.drywallRepairExtent === "moderate" || c2.projectCondition === "repaint" || c2.projectCondition === "renovation" || /\b(good|clean|great|fine|pristine|move[-\s]?in)\b/.test(t2);
    },
    ask: (c2) => pick2(
      [
        "How are the walls looking right now?",
        "What kind of shape is it in?",
        "Any prep concerns I should know about?",
        "Is it in good shape overall?"
      ],
      seed(c2)
    ),
    clarify: () => "Basically: is it a clean paint job, or are there repairs needed first? Little stuff like nail holes is normal \u2014 I mean things like wallpaper to strip, popcorn ceilings to scrape, water damage.",
    example: () => "E.g., 'it's in good shape, just nail holes', 'wallpaper in one room', 'popcorn ceiling in the living room', or 'some water damage in a corner'."
  },
  // ——————————————————————————————————————————
  // Popcorn ceiling removal extent — only asked when removal was mentioned
  // without any indication of how much of the house it covers. If the
  // customer already said "throughout"/"most of the house"/etc., the
  // extractor infers a room count directly and this topic is skipped
  // entirely — this is a follow-up for genuine ambiguity, not a redundant
  // re-ask of something already implied.
  // ——————————————————————————————————————————
  {
    id: "popcorn_extent",
    priority: 31,
    relevant: (c2) => c2.prepWork.includes("popcorn_removal"),
    alreadyAnswered: (c2) => !!c2.popcornCeilingRooms,
    ask: (c2) => pick2(
      [
        "For the popcorn ceiling removal, about how many rooms are we talking?",
        "How many rooms need that popcorn texture scraped off?"
      ],
      seed(c2)
    ),
    clarify: () => "Just a rough count of rooms with popcorn ceiling that need the texture removed before painting \u2014 removal is real labor with its own cost, separate from just painting.",
    example: () => "E.g., '3 rooms', 'just the living room', or 'most of the house, maybe 6 rooms'."
  },
  // ——————————————————————————————————————————
  // Ownership — rentals/multi-unit/commercial price differently than an
  // owner-occupied home. Applies to interior AND exterior jobs alike.
  // ——————————————————————————————————————————
  {
    id: "property_ownership",
    priority: 32,
    relevant: (c2) => !isStandaloneOnlyJob(c2),
    alreadyAnswered: (c2) => !!c2.propertyType,
    ask: (c2) => pick2(
      [
        "Are you living here, or is it a rental or something you're selling?",
        "Is this your home, or a rental?",
        "Quick one, do you live here, or is it a rental?"
      ],
      seed(c2)
    ),
    clarify: () => "Rentals usually don't need the same showroom-perfect finish a place you live in day-to-day does, so that can bring the price down a bit. Multi-unit buildings get a volume discount. Commercial space has different insurance/scheduling overhead, so it runs a bit higher.",
    example: () => "E.g., 'it's our home', 'it's a rental I own', 'it's a 6-unit apartment building', or 'commercial office space'."
  },
  // ——————————————————————————————————————————
  // Commercial scheduling — after-hours/weekend work is a real premium
  // ——————————————————————————————————————————
  {
    id: "commercial_access",
    priority: 33,
    relevant: (c2) => c2.propertyType === "commercial",
    alreadyAnswered: (c2) => !!c2.afterHoursRequired,
    ask: () => "Since it's a business, when can the crew work so it doesn't disrupt operations?",
    clarify: () => "After-hours or weekend work usually means a bit of a premium since it's outside a normal crew schedule \u2014 but it keeps the business running without interruption.",
    example: () => "E.g., 'needs to be nights or weekends, we're open during the day' or 'daytime is fine, we're flexible'."
  },
  // ——————————————————————————————————————————
  // Color change — always worth asking for interior
  // ——————————————————————————————————————————
  {
    id: "color_change",
    priority: 35,
    relevant: (c2) => c2.itemsOnly || componentKind(c2) !== "" || (c2.projectType === "interior" || c2.projectType === "both") && (c2.interiorWalls !== "no" || c2.interiorCeilings === "yes" || c2.interiorTrim === "yes" || c2.cabinets !== "none"),
    alreadyAnswered: (c2) => !!c2.interiorColorChange,
    ask: (c2) => c2.itemsOnly ? pick2(
      [
        c2.furnitureTreatment === "restain" ? "Are we matching the current stain color, or going a different shade?" : "Are we keeping the current color, or changing it?",
        "Same color as it is now, or something new?"
      ],
      seed(c2)
    ) : pick2(
      [
        "Is it the same color going back, or a different one?",
        "Are you sticking with the same color, or changing it up?",
        "Are we matching the existing color, or going with something new?"
      ],
      seed(c2)
    ),
    clarify: () => "Going over the same color is usually one coat. A different color is typically two coats. Dark to light (or vice versa) can be three coats, which bumps the price a bit.",
    example: () => "Like 'same beige going back up', 'changing to a light gray', or 'going from dark navy to white'."
  },
  // ——————————————————————————————————————————
  // Color-change scope clarification — a REACTIVE follow-up only, never a
  // standing question. It only becomes relevant when the customer has
  // already volunteered something ambiguous ("several different colors"
  // with no count, or "one main color with accent walls" with no location)
  // — see extractColorScope() in extractors.ts, which is what sets
  // colorClarificationNeeded in the first place. Most jobs are one color
  // for the whole space and never touch this topic at all.
  // ——————————————————————————————————————————
  {
    id: "color_scope_clarify",
    priority: 36,
    relevant: (c2) => !!c2.colorClarificationNeeded,
    alreadyAnswered: (c2) => !c2.colorClarificationNeeded,
    ask: (c2) => c2.colorClarificationNeeded === "color_count" ? "Roughly how many colors?" : "Can you describe where you want the different color(s) \u2014 which rooms or walls?",
    clarify: (c2) => c2.colorClarificationNeeded === "color_count" ? "Just a rough count \u2014 2, 3, several \u2014 helps me price the extra cutting-in between colors." : "Just roughly which rooms or which walls get the different color \u2014 that's enough for me to scope it.",
    example: (c2) => c2.colorClarificationNeeded === "color_count" ? "E.g. 'three colors' or 'four, one per bedroom'." : "E.g. 'the living room accent wall' or 'the two kids' bedrooms'."
  },
  // ——————————————————————————————————————————
  // Renovation context — only if condition is reno/new
  // ——————————————————————————————————————————
  {
    id: "reno_context",
    priority: 40,
    relevant: (c2) => c2.projectCondition === "renovation" || c2.projectCondition === "new_construction",
    alreadyAnswered: (c2) => c2.renoStageAddressed || c2.additionalDetails.toLowerCase().includes("drywall") || c2.additionalDetails.toLowerCase().includes("contractor"),
    ask: (c2) => pick2(
      [
        "Since it's a renovation, where are the other trades at?",
        "How far along are the other trades?",
        "What stage is the space in?"
      ],
      seed(c2)
    ),
    clarify: () => "I just need to know what stage the space is in. If drywall and trim are still being installed, I'll assume a full prep. If everything's installed and just waiting for paint, it's less work.",
    example: () => "E.g., 'drywall is up and textured, no trim yet', or 'everything installed, just needs paint', or 'honestly not sure'."
  },
  // ——————————————————————————————————————————
  // Exterior scope — settled before either material question, so "the exterior" is defined (siding/walls, and whether
  // trim/fascia/soffits/eaves ride along) before asking what any of it is made of. A house's trim is almost never the
  // same material as its walls (a brick or stucco house still has wood, stucco-pop-out or aluminum trim around the
  // windows, doors and roofline), so the siding and trim material questions are asked separately, right after.
  // ——————————————————————————————————————————
  {
    id: "ext_trim",
    priority: 44,
    relevant: (c2) => isExteriorJob(c2) && c2.exteriorTrim !== "yes" && c2.soffitsEaves !== "yes",
    alreadyAnswered: (c2) => c2.exteriorTrim === "yes" || c2.soffitsEaves === "yes" || extDone(c2, "ext_trim"),
    ask: (c2) => pick2(
      [
        "When you say the exterior, does that include the trim, fascia, eaves and soffits too, or just the walls themselves?",
        "Besides the walls themselves, are we also painting the trim, fascia, eaves and soffits?"
      ],
      seed(c2)
    ),
    clarify: () => "That's the boards around the roofline and around the windows and doors (trim and fascia), plus the underside of the roof overhang (eaves and soffits). They're almost always a different material than the walls, so I ask separately.",
    example: () => "Just say 'yes, all of it' or 'no, just the walls'."
  },
  {
    id: "siding",
    priority: 45,
    relevant: (c2) => (c2.projectType === "exterior" || c2.projectType === "both") && c2.exteriorBody !== "no",
    alreadyAnswered: (c2) => !!c2.sidingType,
    ask: (c2) => pick2(
      [
        "What's the siding \u2014 the wall material itself \u2014 made of?",
        "What kind of siding does it have?",
        "What material are the walls themselves?"
      ],
      seed(c2)
    ),
    clarify: () => "Just the material of the outside walls (not the trim \u2014 that's next). In SoCal most homes are stucco. Older homes often have wood siding. Newer ones use Hardie board (fiber cement).",
    example: () => "Stucco, wood, Hardie, vinyl, brick, stone, or something else \u2014 just the general material."
  },
  {
    id: "ext_trim_material",
    priority: 45.5,
    relevant: (c2) => isExteriorJob(c2) && (c2.exteriorTrim === "yes" || c2.soffitsEaves === "yes"),
    alreadyAnswered: (c2) => !!c2.trimMaterial || extDone(c2, "ext_trim_material"),
    ask: () => "And the trim itself \u2014 what's that made of?",
    clarify: () => "Wood trim usually needs scraping, caulking and priming of any bare spots. Aluminum or vinyl trim is factory-finished and needs much less prep. Stucco trim (pop-outs around the windows) is the same material as the walls.",
    example: () => "'Wood' is the most common answer. Or 'aluminum', 'vinyl', or 'stucco' if that's what it is."
  },
  // ——————————————————————————————————————————
  // Exterior stories
  // ——————————————————————————————————————————
  {
    id: "stories",
    priority: 48,
    relevant: (c2) => (c2.projectType === "exterior" || c2.projectType === "both") && (c2.exteriorBody !== "no" || c2.exteriorTrim === "yes" || c2.gutters === "yes" || c2.soffitsEaves === "yes" || c2.exteriorWindows !== "none"),
    alreadyAnswered: (c2) => !!c2.stories,
    ask: (c2) => {
      if (isCommercialLike(c2)) {
        return pick2(["How many stories is the building?", "How tall is the building?"], seed(c2));
      }
      return pick2(
        ["How many stories is the house?", "How tall is the house?", "How many stories is the place?"],
        seed(c2)
      );
    },
    clarify: () => "Just how tall it is \u2014 1, 2, or 3 stories. Each extra story means more ladder and scaffold time.",
    example: (c2) => isCommercialLike(c2) ? "E.g., 'single story', 'two story', or 'three-story building'." : "E.g., 'single story', 'two story', or 'it's a three-story townhouse'."
  },
  // ——————————————————————————————————————————
  // House style — a Victorian, Tudor or the like has real architectural detail (more trim, more cutting-in, more
  // surface) that a plain ranch or an average two-story doesn't. Not asked for a commercial building or one of the
  // small standalone features (a fence, a shed) — only when the house's own body is actually being painted.
  // ——————————————————————————————————————————
  {
    id: "ext_style",
    priority: 48.05,
    relevant: (c2) => (c2.projectType === "exterior" || c2.projectType === "both") && c2.exteriorBody !== "no" && !isCommercialLike(c2) && !c2.standaloneStructure,
    alreadyAnswered: (c2) => c2.houseStyle !== "" || extDone(c2, "ext_style"),
    ask: (c2) => pick2(["What style is the house \u2014 a typical ranch or two-story, or something with more detail like a Victorian, Tudor or Cape Cod?", "Is the house a standard style (a ranch, a plain two-story), or something more detailed \u2014 Victorian, Tudor, Craftsman, that kind of thing?"], seed(c2)),
    clarify: () => "Homes with a lot of architectural detail \u2014 gingerbread trim, multiple colors, decorative millwork \u2014 take more time to cut in than a plain, modern house, so it's priced a bit differently.",
    example: () => "'Just a regular two-story' is the most common answer. Or name the style if you know it \u2014 'Victorian', 'Cape Cod', 'Tudor'."
  },
  // ——————————————————————————————————————————
  // Location / ZIP — we still need it but it can come late if we have enough
  // ——————————————————————————————————————————
  {
    id: "location",
    priority: 50,
    relevant: () => true,
    alreadyAnswered: (c2) => !!c2.zipCode,
    ask: (c2) => pick2(
      [
        "What ZIP code is the property in?",
        "What's the ZIP code there?",
        "Where's this located, what ZIP code?"
      ],
      seed(c2)
    ),
    clarify: () => "Just the 5-digit ZIP where the painting will happen. I use it because painter rates vary a lot by area.",
    example: () => "Like 92109 for Pacific Beach, or 91941 for La Mesa, or 10001 for NYC \u2014 that kind of thing."
  },
  // ——————————————————————————————————————————
  // Timeline + access — wrap-up
  // ——————————————————————————————————————————
  {
    id: "timeline_and_access",
    priority: 60,
    relevant: () => true,
    // Occupancy/vacancy only matters for interior work (protecting furniture
    // and belongings while the crew is inside) — irrelevant for an
    // exterior-only job, so only timeline needs answering in that case.
    alreadyAnswered: (c2) => c2.projectType === "exterior" || isStandaloneOnlyJob(c2) ? hasTiming(c2) : !!c2.occupancy && hasTiming(c2),
    ask: (c2) => {
      const exteriorOnly = c2.projectType === "exterior" || isStandaloneOnlyJob(c2);
      const commercial = isCommercialLike(c2);
      if (exteriorOnly) {
        return pick2(["Last thing, when would you like this done?", "And what's the timeline on this?"], seed(c2));
      }
      if (c2.occupancy && !hasTiming(c2)) {
        return pick2(["Last thing, when would you like this done?", "And what's the timeline?"], seed(c2));
      }
      if (!c2.occupancy && hasTiming(c2)) {
        if (commercial) {
          return pick2(
            [
              "Last thing, will the space still be open during the work?",
              "Will the business still be running while we work?"
            ],
            seed(c2)
          );
        }
        return pick2(
          [
            "Last thing, will the property be occupied, furnished, or empty when we work?",
            "Will anyone be living there while we work?"
          ],
          seed(c2)
        );
      }
      if (commercial) {
        return pick2(
          [
            "Last thing, when would you like this done, and will the business still be operating during the work?",
            "Two quick ones \u2014 timeline, and will you still be open for business during the work?"
          ],
          seed(c2)
        );
      }
      return pick2(
        [
          "Last thing, when would you like this done, and will anyone be there while we work?",
          "Two quick ones to wrap up, what's your timeline, and will anyone be there while we work?"
        ],
        seed(c2)
      );
    },
    clarify: (c2) => {
      if (c2.projectType === "exterior") return "Timeline helps me flag rush jobs, which run a bit higher since it usually means pulling a crew off another job.";
      return isCommercialLike(c2) ? "Timeline helps me flag rush or after-hours work. Knowing if you're open during the job matters too \u2014 working around customers and staff takes more care." : "Timeline helps me flag rush jobs, which run a bit higher since it usually means pulling a crew off another job. Knowing if it's lived-in matters too because we have to be more careful protecting stuff.";
    },
    example: (c2) => {
      if (c2.projectType === "exterior") return "E.g., 'ASAP', 'sometime next month', or 'whenever, no rush'.";
      return isCommercialLike(c2) ? "E.g., 'ASAP, we'll be closed for it', 'next month, still open for business', or 'whenever, no rush'." : "E.g., 'ASAP, place is vacant', 'next month, we'll still be living there', or 'whenever, nothing urgent'.";
    }
  }
];
TOPICS.push(...itemTopics());
TOPICS.push({
  id: "resolve_conflict",
  priority: 0.5,
  relevant: (c2) => (c2.conflicts?.length ?? 0) > 0,
  alreadyAnswered: (c2) => (c2.conflicts?.length ?? 0) === 0,
  // (once settled there is nothing left to ask: these stay safe to call on the notes that settled it)
  ask: (c2) => c2.conflicts?.[0] ? conflictQuestion(c2.conflicts[0]) : "Anything else I should know?",
  clarify: (c2) => c2.conflicts?.[0] ? `You gave me two different numbers, so I want to be sure which one to use: ${c2.conflicts[0].values.join(" or ")} ${c2.conflicts[0].label}.` : "Got it.",
  example: (c2) => c2.conflicts?.[0] ? `Just say ${c2.conflicts[0].values.join(" or ")}.` : "Just tell me."
});
function forProperty(text, c2) {
  if (c2.propertyType !== "multi_unit") return text;
  const plural = (c2.buildingCount ?? 2) > 1;
  const b = plural ? "the buildings" : "the building";
  return text.replace("What about the front door, is that getting painted?", "What about the front doors (the entry door to each unit, or just the main building entrances)? Are those getting painted?").replace("Is the front door part of the job?", "Are the front doors part of the job: each unit's entry door, or just the main entrances?").replace("What kind of windows does the house have?", `What kind of windows ${plural ? "do the buildings" : "does the building"} have?`).replace("Is the house staying the same color, or going a different color?", `Are ${b} staying the same color, or going a different color?`).replace("How many stories is the house?", plural ? "How many stories are the buildings?" : "How many stories is the building?").replace("How tall is the house?", plural ? "How tall are the buildings?" : "How tall is the building?").replace(/\bthe house\b/g, b);
}
for (const t2 of TOPICS) {
  const original = t2.ask;
  t2.ask = (c2) => forProperty(original(c2), c2);
}

// src/lib/chatEstimator/llmClient.ts
init_define_import_meta_env();

// src/lib/chatEstimator/defaultContext.ts
init_define_import_meta_env();
function makeInitialContext() {
  return {
    zipCode: "",
    state: "",
    yearBuilt: null,
    propertyType: "",
    projectType: "",
    interiorScope: "",
    selectedRooms: [],
    interiorWalls: "yes",
    accentWalls: "no",
    interiorCeilings: "yes",
    ceilingType: "",
    interiorTrim: "yes",
    crownMolding: "no",
    wainscoting: "no",
    baseboards: "yes",
    interiorDoors: "some",
    doorCount: null,
    doorTypes: [],
    doorFrames: "no",
    interiorWindows: "none",
    windowCount: null,
    windowTypes: [],
    cabinets: "none",
    cabinetLocations: [],
    closets: "none",
    closetCount: null,
    stairways: "none",
    stairwayCount: null,
    stairwayDetails: "",
    interiorShutters: "no",
    interiorColorChange: "",
    ceilingColorChange: "",
    colorChangeScope: "",
    colorChangeExcludedRoomCount: null,
    colorCount: null,
    colorClarificationNeeded: "",
    multiPhaseRequested: "",
    trimLinearFeet: null,
    crownLinearFeet: null,
    accentWallCount: null,
    stairRailFeet: null,
    popcornCeilingSqft: null,
    cabinetDoorCount: null,
    deckSqft: null,
    overhangSqft: null,
    pressureWashSqft: null,
    fenceHeightFt: null,
    chairCount: null,
    chairRail: "no",
    chairRailLinearFeet: null,
    wainscotSqft: null,
    interiorShutterCount: null,
    detailRoomCount: null,
    unitCount: null,
    unitsTotal: null,
    buildingCount: null,
    commonAreas: "",
    commonAreaSqft: null,
    exteriorBody: "",
    excludedRooms: [],
    excludedItems: [],
    exteriorScope: "full",
    sidingType: "",
    houseStyle: "",
    trimMaterial: "",
    exteriorTrim: "no",
    soffitsEaves: "no",
    exteriorShutters: "no",
    exteriorShutterCount: null,
    garageDoor: "none",
    entryDoor: "no",
    railings: "none",
    railingType: "",
    balconies: "none",
    balconyCount: null,
    itemAnswers: {},
    deck: "none",
    deckSize: "",
    deckLevel: "",
    deckUnderside: "",
    deckCondition: "",
    fence: "none",
    fenceLinearFeet: null,
    fenceType: "privacy_6ft",
    gutters: "no",
    foundation: "no",
    exteriorWindows: "none",
    exteriorWindowCount: null,
    overhangs: "no",
    accessRestrictions: "none",
    exteriorColorChange: "",
    exteriorCondition: "good",
    prepWork: [],
    caulkingExtent: "minor",
    drywallRepairExtent: "minor",
    conditionAddressed: false,
    renoStageAddressed: false,
    trimScopeAddressed: false,
    surfacesAddressed: false,
    woodRotExtent: "minor",
    wallpaperRooms: null,
    popcornCeilingRooms: null,
    multiTripRequired: "",
    specialEquipment: "none",
    fixtureRemoval: "none",
    hardwareReplacement: "no",
    lowVocRequested: "no",
    squareFeet: null,
    stories: null,
    ceilingHeight: "standard",
    tallCeilingShare: null,
    occupancy: "",
    utilities: "yes",
    hoa: "no",
    timeline: "",
    startDate: "",
    endDate: "",
    datesFlexible: false,
    afterHoursRequired: "",
    preferredPainterId: "",
    preferredPainterName: "",
    zipFromHistory: false,
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    contactNotes: "",
    projectCondition: "",
    hasStainedWood: "no",
    bedroomCount: null,
    bathroomCount: null,
    roomAssumptionAddressed: false,
    includedExtraRooms: [],
    trimCondition: "existing_good",
    wallTexture: "smooth",
    doorMaterial: "wood",
    cabinetScope: "fronts_only",
    cabinetMethod: "",
    cabinetFinish: "",
    trimFinish: "",
    doorFinish: "",
    closetShelving: "none",
    stuccoCondition: "good",
    exteriorRailingMaterial: "wood",
    interiorRailingMaterial: "wood",
    additionalDetails: "",
    specialtyServices: [],
    fireplaceType: "",
    fireplaceCount: null,
    beamLinearFeet: null,
    beamLocation: "standard",
    builtInCount: null,
    epoxyGarageSqft: null,
    epoxyType: "basic",
    furnitureItems: [],
    itemsOnly: false,
    furnitureUnspecified: false,
    furnitureCountKnown: false,
    furnitureTreatment: "",
    furnitureMaterial: "",
    furnitureSanding: false,
    brickSqft: null,
    brickTreatment: "paint",
    answeredQuestions: 0,
    responseStyle: "normal",
    responseLengths: [],
    specialtyReferrals: [],
    isHighCostArea: false,
    stateComplianceNotes: [],
    photoRequests: [],
    photos: []
  };
}

// src/lib/chatEstimator/llmClient.ts
var DEFAULT_CONTEXT = makeInitialContext();

// src/lib/chatEstimator/dismissive.ts
init_define_import_meta_env();

// src/lib/greeting.ts
init_define_import_meta_env();
var GREETING_TEXT = "Hello, citizen. What do you need painted?";

// src/lib/chatEstimator/extras.ts
init_define_import_meta_env();

// src/lib/chatEstimator/faq.ts
init_define_import_meta_env();

// src/lib/chatEstimator/treatments.ts
init_define_import_meta_env();

// src/lib/chatEstimator/jobParts.ts
init_define_import_meta_env();

// src/lib/chatEstimator/transcriptCheck.ts
init_define_import_meta_env();

// src/lib/chatEstimator/deckDetails.ts
init_define_import_meta_env();

// src/lib/chatEstimator/selfCheck.ts
init_define_import_meta_env();

// src/lib/chatEstimator/selfReview.ts
init_define_import_meta_env();

// src/lib/chatEstimator/chatEngine.ts
function makeInitialState() {
  return {
    ctx: makeInitialContext(),
    history: [
      {
        role: "bot",
        text: GREETING_TEXT,
        timestamp: Date.now()
      }
    ],
    transcript: "",
    askedIds: [],
    retriedIds: [],
    lastBotTopic: null,
    wrapupAsked: false,
    finalEstimate: null,
    undoSnapshot: null
  };
}

// scripts/pricingBenchmarks.ts
var base = makeInitialState().ctx;
var mk = (o2) => ({ ...base, surfacesAddressed: true, ...o2 });
var jobs = [
  { name: "Interior 2,000 sq ft, 3bd/2ba, WALLS ONLY", ctx: { projectType: "interior", interiorScope: "whole_house", interiorWalls: "yes", interiorCeilings: "no", interiorTrim: "no", interiorDoors: "none", squareFeet: 2e3, bedroomCount: 3, bathroomCount: 2, stories: 1 }, market: "$4,000-$8,000 (walls ~$2.75/sf floor = $5,500)" },
  { name: "Interior 2,000 sq ft, walls+ceilings+trim+doors", ctx: { projectType: "interior", interiorScope: "whole_house", interiorWalls: "yes", interiorCeilings: "yes", interiorTrim: "yes", interiorDoors: "some", doorsIncluded: true, squareFeet: 2e3, bedroomCount: 3, bathroomCount: 2, stories: 1 }, market: "$6,000-$12,000 (about $4.70/sf with trim and ceilings = $9,400)" },
  { name: "Interior 1,000 sq ft apartment, walls only", ctx: { projectType: "interior", interiorScope: "whole_house", interiorWalls: "yes", interiorCeilings: "no", interiorTrim: "no", interiorDoors: "none", squareFeet: 1e3, bedroomCount: 2, bathroomCount: 1, stories: 1 }, market: "$2,000-$6,000" },
  { name: "One 12x12 bedroom, walls only", ctx: { projectType: "interior", interiorScope: "specific_rooms", selectedRooms: ["bedroom_2"], interiorWalls: "yes", interiorCeilings: "no", interiorTrim: "no", interiorDoors: "none" }, market: "$350-$850 (FreshBooks 10x12: $391)" },
  { name: "One bedroom, walls+ceiling+trim+door", ctx: { projectType: "interior", interiorScope: "specific_rooms", selectedRooms: ["bedroom_2"], interiorWalls: "yes", interiorCeilings: "yes", interiorTrim: "yes", interiorDoors: "some", doorsIncluded: true }, market: "$500-$1,100 (FreshBooks 10x12 full: $815)" },
  { name: "Exterior 2,000 sq ft, 2-story stucco, trim+soffit", ctx: { projectType: "exterior", exteriorBody: "yes", sidingType: "stucco", stories: 2, squareFeet: 2e3, exteriorTrim: "yes", soffitsEaves: "yes" }, market: "$4,000-$10,000 (Angi $3k-$8k; two-story up to +50%)" },
  { name: "Exterior 1,500 sq ft, 1-story stucco, trim", ctx: { projectType: "exterior", exteriorBody: "yes", sidingType: "stucco", stories: 1, squareFeet: 1500, exteriorTrim: "yes", soffitsEaves: "yes" }, market: "$1,800-$4,600 (HomeAdvisor avg $3,178)" },
  { name: "Kitchen cabinets, 25 doors+drawers, painted now", ctx: { projectType: "interior", interiorScope: "specific_rooms", selectedRooms: [], interiorWalls: "no", interiorCeilings: "no", interiorTrim: "no", interiorDoors: "none", cabinets: "kitchen", cabinetDoorCount: 25, cabinetFinish: "painted" }, market: "$1,750-$4,600 ($70-$185/piece); whole kitchen $2,000-$6,500" },
  { name: "Fence 100 ft x 6 ft, both sides, painted", ctx: { projectType: "exterior", exteriorBody: "no", exteriorTrim: "no", soffitsEaves: "no", fence: "yes", fenceLinearFeet: 100, fenceHeightFt: 6 }, market: "$300-$1,400 ($3-$14/lf, one coat); avg $1,700 per HomeAdvisor" },
  { name: "Deck 300 sq ft", ctx: { projectType: "exterior", exteriorBody: "no", exteriorTrim: "no", soffitsEaves: "no", deck: "yes", deckSqft: 300 }, market: "$600-$1,200 ($2-$4/sf; avg $850)" },
  { name: "Front door only", ctx: { projectType: "exterior", exteriorBody: "no", exteriorTrim: "no", soffitsEaves: "no", entryDoor: "yes" }, market: "$100-$220 (avg $156-$190; Homewyse $160-$326)" },
  { name: "Single garage door only", ctx: { projectType: "exterior", exteriorBody: "no", exteriorTrim: "no", soffitsEaves: "no", garageDoor: "single" }, market: "$200-$500 (avg $350)" },
  { name: "One interior door only", ctx: { projectType: "interior", interiorWalls: "no", interiorCeilings: "no", interiorTrim: "no", interiorDoors: "some", doorsIncluded: true, doorCount: 1 }, market: "$50-$200 (frame too: $100-$350)" },
  { name: "Dining chair x4", ctx: { projectType: "", itemsOnly: true, specialtyServices: ["furniture"], furnitureItems: ["chair", "chair", "chair", "chair"], chairKind: "dining" }, market: "$100-$400 each; basic $150-$350" },
  { name: "Dresser", ctx: { projectType: "", itemsOnly: true, specialtyServices: ["furniture"], furnitureItems: ["dresser"] }, market: '$300-$2,000; paint only "rarely over $600"' }
];
for (const zip of ["64101", "92101"]) {
  console.log(`
===== zip ${zip} (regional multiplier ${getRegionalMultiplier(zip).multiplier.toFixed(2)}) =====`);
  for (const j of jobs) {
    const e2 = calculateEstimate(mk({ ...j.ctx, zipCode: zip }));
    console.log(`${j.name.padEnd(52)} $${Math.round(e2.total).toLocaleString().padStart(7)}   (market ${j.market})`);
  }
}
