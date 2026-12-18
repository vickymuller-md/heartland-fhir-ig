import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const coverage = JSON.parse(read("site/public/site-coverage-example.json"));
const questionnaire = JSON.parse(read("fsh-generated/resources/Questionnaire-heartland-facility-tier-questionnaire.json"));

test("facility IDs are contextual references without new FHIR codes", () => {
  assert.equal(coverage.ig_version, questionnaire.version);
  assert.equal(coverage.questionnaire, questionnaire.id);
  assert.equal(coverage.toolkit, "v3.5.0-rc.1");
  assert.ok(!("resourceType" in coverage));
  const items = coverage.functions.map(row => row.questionnaire_item).filter(Boolean);
  assert.equal(items.length, 5);
  assert.deepEqual(items.sort(), questionnaire.item.map(item => item.linkId).sort());
  assert.equal(new Set(coverage.functions.map(row => row.domain)).size, 8);
  assert.deepEqual(coverage.functions.map(row => row.coverage_state), [..."LPLLUGUL"]);
  for (const row of coverage.functions) {
    for (const field of ["scope", "evidence", "primary_role", "backup_role", "review_owner", "next_check"]) {
      assert.ok(row[field]?.trim(), field);
    }
    assert.equal(row.accepted_at, row.coverage_state === "P" ? "09:40" : "");
    assert.ok(!("answer" in row || "tier" in row || "resourceType" in row));
  }
  assert.equal(coverage.functions[1].scope, "Advise on one access issue");
});

test("landing keeps the review example outside IG downloads", () => {
  const home = read("site/app/page.tsx");
  const component = read("site/app/coverage.tsx");
  assert.ok(home.includes("<Coverage />") && home.includes('href="#coverage"'));
  for (const term of ['id="coverage"', 'href="/site-coverage-example.json" download', 'Synthetic handoff exercise',
    "implementation#resources", "guide#implementation-readiness", "v3.4.1", "Do not submit"]) {
    assert.ok(component.includes(term), term);
  }
  assert.ok(!home.includes("V3.4 release candidate"));
  assert.ok(!component.includes("/ig/site-coverage"));
});
