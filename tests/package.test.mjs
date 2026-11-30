import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import test from "node:test";

const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const skills = readdirSync("skills");
const MANIFESTS = [
  "plugin.json",
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  "gemini-extension.json",
];

test("ships exactly the six workflows, one per source file", () => {
  const sources = readdirSync("src/workflows").map((file) => file.replace(/\.md$/, ""));
  assert.deepEqual(skills.toSorted(), sources.toSorted());
  assert.equal(skills.length, 6);
});

for (const skill of skills) {
  test(`${skill} follows the Agent Skills spec and stands alone`, () => {
    assert.deepEqual(readdirSync(`skills/${skill}`), ["SKILL.md"]);
    const text = readFileSync(`skills/${skill}/SKILL.md`, "utf8");
    const [, frontmatter, body] = text.match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/);
    const fields = Object.fromEntries(
      frontmatter.split("\n").map((line) => line.match(/^([\w-]+): (.+)$/).slice(1)),
    );
    assert.deepEqual(Object.keys(fields), ["name", "description", "license"]);
    assert.equal(fields.name, skill);
    assert.ok(`creatorskills:${skill}`.length <= 64);
    assert.ok(fields.description.length <= 1024 && !fields.description.includes(": \""));
    assert.ok(body.split("\n").length < 500);
    assert.ok(!body.includes("{{"));
    assert.ok(!/\]\(|https?:\/\//.test(body), "no links or files outside the skill");
    for (const heading of [
      "## How to run this",
      "## Facts and voice",
      "## What the creator gets",
      "## Checklist before you show it",
    ]) {
      assert.ok(body.includes(heading), heading);
    }
  });
}

test("every manifest agrees on name, version and description", () => {
  const source = json("src/plugin.json");
  for (const path of MANIFESTS) {
    const { name, version, description } = json(path);
    assert.deepEqual(
      { name, version, description },
      { name: source.name, version: source.version, description: source.description },
      path,
    );
  }
});

test("ChatGPT listing stays within OpenAI's limits", () => {
  const { description, keywords } = json("plugin.json");
  const listing = json("plugin.json").extensions["com.openai"].interface;
  assert.deepEqual(json(".codex-plugin/plugin.json").interface, listing);
  assert.ok(description.length <= 1024 && keywords.length <= 25);
  assert.ok(listing.displayName.length <= 30);
  assert.ok(listing.shortDescription.length <= 30);
  assert.ok(listing.longDescription.length <= 4000);
  assert.ok(listing.defaultPrompt.length <= 3 && listing.defaultPrompt.every((p) => p.length <= 128));
  assert.ok(existsSync(listing.logo) && statSync(listing.logo).size < 256 * 1024);
});
