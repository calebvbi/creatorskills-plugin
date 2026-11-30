# CreatorSkills

Six guided workflows for people who make videos, podcasts, newsletters and posts. Bring a rough idea, a transcript, some numbers or an offer, and get back finished pieces you can use.

Each workflow asks only for what it needs, confirms direction when the choice matters, writes everything in full, checks its own work, and marks gaps instead of inventing facts.

| Say something like | You get |
| --- | --- |
| "Script a six minute video from this idea" | Full spoken script, three title and thumbnail pairs, shot list |
| "Turn this transcript into posts" | Short video script, LinkedIn post, X thread, newsletter section, source map |
| "Write this in my voice" | The draft, plus a one-page voice guide you can reuse anywhere |
| "Pitch this brand" or "Reply to this offer" | Rate card with the arithmetic, pitch and follow-up, proposal or counter-offer |
| "What do these numbers say?" | Checked findings, what the data cannot show, three tests with a pass line |
| "Package this episode" | Titles, show notes, chapters, clip picks, guest emails |

The workflows are plain instructions. There is no server, account, API key, tracking or purchase.

## Install

**Claude Code**

```
/plugin install creatorskills --marketplace calebvbi/creatorskills-plugin
```

**Codex and ChatGPT desktop**

```
codex plugin marketplace add calebvbi/creatorskills-plugin
codex plugin add creatorskills@creatorskills
```

**Grok**

```
grok plugin install https://github.com/calebvbi/creatorskills-plugin
```

**Gemini CLI**

```
gemini extensions install https://github.com/calebvbi/creatorskills-plugin
```

**Cursor**: copy this folder to `~/.cursor/plugins/local/creatorskills` and reload the window.

**Anything else**: each folder under `skills/` is a standalone [Agent Skill](https://agentskills.io/specification). Copy the ones you want, or paste a `SKILL.md` into your assistant's instructions.

## What it will not do

It does not post, send, render video or images, or open links by itself. Your assistant does those only if it has the tools and you ask. Review claims, prices and contract terms before you use them.

## Develop

Edit `src/`, then run `npm run build` and `npm test`. `skills/` and every manifest are generated.

Support: support@creatorskills.co. MIT licensed. See [privacy](PRIVACY.md), [terms](TERMS.md) and [release notes](NOTICE.md).
