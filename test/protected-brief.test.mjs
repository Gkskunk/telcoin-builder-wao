import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createBrief, fieldLimits} from "../protected-demo/brief-format.mjs";

const fields = {idea: " Review a source ", audience: "Operators", outcome: "A dated record"};

test("the browser form and generator use the same limits", () => {
  const page = readFileSync(new URL("../protected-demo/index.html", import.meta.url), "utf8");
  for (const [name, limit] of Object.entries(fieldLimits)) {
    assert.match(page, new RegExp('id="' + name + '"[^>]+maxlength="' + limit + '"'));
    assert.ok(createBrief({...fields, [name]: "x".repeat(limit)}));
    assert.throws(() => createBrief({...fields, [name]: "x".repeat(limit+1)}), TypeError);
  }
});

test("drafts retain all three fields and the existing five review steps", () => {
  const brief = createBrief(fields);
  assert.match(brief, /Idea: Review a source\nAudience: Operators\nPrototype outcome: A dated record/);
  assert.equal(brief.split("\n").filter(line => /^[1-5]\. /.test(line)).length, 5);
  for (const input of [null, [], {}, {...fields, audience: " "}, {...fields, outcome: 7}, {...fields, extra: true}]) {
    assert.throws(() => createBrief(input), TypeError);
  }
});
