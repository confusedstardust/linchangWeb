import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const api = {};
const source = ts.transpileModule(readFileSync("src/lib/plaza-guard.ts","utf8"), {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020}
}).outputText;
const config = {mode:"observe", signingSecret:"x".repeat(64), siteKey:"s".repeat(20), secretKey:"t".repeat(30)};
let result;
new Function("exports","require","fetch",source)(api,
  id => id === "node:fs/promises" ? {readFile: async () => JSON.stringify(config)} : require(id),
  async () => Response.json(result));

test("anonymous risk thresholds preserve simple filters", () => {
  assert.equal(api.complex({subject:["a","b"]}), false);
  assert.equal(api.complex({subject:["a","b"],grade:"1"}), true);
  assert.equal(api.complex({page:"6"}), true);
  assert.equal(api.complex({page:"5"}), false);
});
test("signed visitor is scoped by signing key and expires", () => {
  const now = Date.now();
  const token = api.issue(config.signingSecret, now);
  assert.ok(api.visitor(token,config.signingSecret));
  assert.equal(api.visitor(token,"wrong"),undefined);
  assert.equal(api.visitor(token,config.signingSecret,now+1800000),undefined);
  assert.equal(api.visitor(token+"a",config.signingSecret),undefined);
});
test("monitoring, enforcement and visitor budget",async () => {
  assert.equal(await api.guard(),undefined);
  config.mode = "enforce";
  assert.equal((await api.guard()).status,403);
  const token = api.issue(config.signingSecret);
  for(let i=0;i<30;i++) assert.equal(await api.guard(token),undefined);
  assert.equal((await api.guard(token)).status,429);
  assert.ok(api.allow("test",1,1000));
  assert.ok(!api.allow("test",1,60999));
  assert.ok(api.allow("test",1,61000));
});
test("Siteverify requires matching host, action and success",async () => {
  const host = "www.narrativeos.cn";
  result = {success:true,hostname:host,action:"teacher_plaza"};
  const check = () => api.validate("test","test",host);
  assert.equal(await check(),true);
  for(const bad of [{success:false},{action:"login"},{hostname:"example.org"}]) {
    result = {success:true,hostname:host,action:"teacher_plaza",...bad};
    assert.equal(await check(),false);
  }
});
