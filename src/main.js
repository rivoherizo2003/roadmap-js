import "./style.css";
import {
  letAndVarLisibility,
  letTest,
  varInstruction,
  varTest,
} from "./allAboutVariables.js";
import { int8Array, weirdLength } from "./typedArrays.js";
import { weakMapRun } from "./weakMap.js";
import { inheritsMethod, syntaxProto } from "./inheritanceAndPrototypeChain.js";
import {
  jokes,
  promiseAllInActions,
  promiseAllWithOnePromiseRejected,
  promisesInActions,
  promiseWithAsyncFunc,
} from "./promises.js";
varInstruction();
varTest();
letTest();
letAndVarLisibility();
int8Array();
weirdLength();
weakMapRun();
syntaxProto();
inheritsMethod();
promisesInActions();
jokes();
promiseAllInActions();
promiseAllWithOnePromiseRejected();
promiseWithAsyncFunc();
