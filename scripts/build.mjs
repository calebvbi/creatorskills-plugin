// Generates skills/ and every app's manifest from src/. Edit src/, never the output.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");
const meta = JSON.parse(read("src/plugin.json"));
const houseRules = read("src/house-rules.md").trim();

const write = (path, content) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  const body = typeof content === "string" ? content : `${JSON.stringify(content, null, 2)}\n`;
  writeFileSync(join(root, path), body);
};

rmSync(join(root, "skills"), { recursive: true, force: true });
for (const file of readdirSync(join(root, "src/workflows")).filter((name) => name.endsWith(".md"))) {
  const skill = read(`src/workflows/${file}`).replace("{{house-rules}}", () => houseRules);
  write(`skills/${file.slice(0, -3)}/SKILL.md`, skill);
}

const { name, version, description, author, homepage, repository, license, keywords } = meta;
const common = { name, version, description, author, homepage, repository, license, keywords };
const { listing } = meta;
const openai = {
  displayName: listing.displayName,
  shortDescription: listing.shortDescription,
  longDescription: listing.longDescription,
  developerName: listing.developerName,
  category: listing.category,
  capabilities: listing.capabilities,
  defaultPrompt: listing.starterPrompts,
  websiteURL: homepage,
  privacyPolicyURL: listing.privacyUrl,
  termsOfServiceURL: listing.termsUrl,
  composerIcon: "./assets/logo.png",
  logo: "./assets/logo.png",
};

// Agent Plugins 1.0: Grok Bot, ChatGPT, Codex and other compatible clients
write("plugin.json", {
  $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
  ...common,
  extensions: { "com.openai": { interface: openai } },
});
write(".claude-plugin/plugin.json", {
  ...common,
  displayName: listing.displayName,
  icon: "./assets/logo.png",
  documentationUrl: homepage,
  privacyPolicyUrl: listing.privacyUrl,
  termsOfServiceUrl: listing.termsUrl,
  supportUrl: listing.supportUrl,
});
write(".claude-plugin/marketplace.json", {
  name: "creatorskills",
  description: "CreatorSkills workflows for content creators",
  owner: author,
  plugins: [{ name, source: "./", description }],
});
write(".codex-plugin/plugin.json", { ...common, skills: "./skills/", interface: openai });
write(".agents/plugins/marketplace.json", {
  name: "creatorskills",
  interface: { displayName: listing.displayName },
  plugins: [
    {
      name,
      source: { source: "local", path: "./" },
      policy: { installation: "AVAILABLE", authentication: "ON_INSTALL" },
      category: listing.category,
    },
  ],
});
write(".cursor-plugin/plugin.json", { ...common, displayName: listing.displayName, logo: "assets/logo.png" });
write("gemini-extension.json", { name, version, description });
