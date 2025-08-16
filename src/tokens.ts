import { Tiktoken } from "js-tiktoken/lite";
import o200k_base from "js-tiktoken/ranks/o200k_base";

const enc = new Tiktoken(o200k_base);

const userQuery = "hello";
//@ts-ignore
const tokens = enc.encode(userQuery);
console.log(tokens);

const tokens2 = [24912];

const deco = enc.decode(tokens2);
console.log(deco);
