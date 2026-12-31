# YGO Skills

Two [Agent Skills](https://agentskills.io/) for Yu-Gi-Oh! players. Use them to check a ruling, plan a play through disruption or review a replay with an AI assistant.

| Ask your assistant | Skill |
| --- | --- |
| “Can I chain this effect? Why didn't I get a prompt?” | [Rules and rulings](skills/ygo-duel-rules/SKILL.md) checks timing, costs, targets, card history and resolution. |
| “Should I negate now? What can I still make if they have a hand trap?” | [Play and deck building](skills/ygo-duel-strategy/SKILL.md) compares lines, resources, interruptions and deck changes. |

Each skill works on its own. Both have **English and Chinese trigger descriptions**. The instructions and reference chapters are in **Simplified Chinese**. You can ask your assistant to answer in your preferred language.

## Install

Choose one method per agent. Run the commands in your project directory, then start a new agent session.

### With npm

Install [ygo-skills](https://www.npmjs.com/package/ygo-skills) as a development dependency and copy both skills into your project's Codex skills directory.

```sh
npm install --save-dev --save-exact ygo-skills
npx skills sync --agent codex --copy
```

For Claude Code, replace `codex` with `claude-code`. The [Skills CLI](https://github.com/vercel-labs/skills) scans `node_modules`, so review any skills it finds in other dependencies. After updating `ygo-skills`, run the sync command again to refresh the copies.

### From GitHub

Choose the skills and agents you want when prompted.

```sh
npx skills add YGO-research/ygo-skills
```

To install just one skill for a specific agent, use its name.

```sh
npx skills add YGO-research/ygo-skills --skill ygo-duel-rules --agent codex --project --copy
npx skills add YGO-research/ygo-skills --skill ygo-duel-strategy --agent claude-code --project --copy
```

### From a release

Download a single skill ZIP from the [latest GitHub Release](https://github.com/YGO-research/ygo-skills/releases/latest). Extract it into your agent's skills folder, keeping `SKILL.md`, `references/` and `LICENSE.txt` together inside the named skill directory.

<details>
<summary>Install from an npm tarball or a plugin archive</summary>

Download the `.tgz` or the `ygo-skills-marketplace` ZIP from [GitHub Releases](https://github.com/YGO-research/ygo-skills/releases). Each release includes `SHA256SUMS` for verifying your downloads.

**npm tarball** — Copy the `.tgz` into your project and substitute its filename below.

```sh
npm install --save-dev --save-exact ./ygo-skills-1.0.0.tgz
npx skills sync --agent codex --copy
```

**Plugin catalog** — Extract `ygo-skills-marketplace-v*.zip`. Run the commands for your host from the parent directory of `ygo-skills-marketplace`. Choose one installation method per agent to avoid duplicate entries.

| Host | Register the local catalog | Install both skills |
| --- | --- | --- |
| Codex CLI | `codex plugin marketplace add ./ygo-skills-marketplace` | `codex plugin add ygo-duel@ygo-skills` |
| Claude Code | `claude plugin marketplace add ./ygo-skills-marketplace` | `claude plugin install ygo-duel@ygo-skills` |

</details>

## Try it

> The text says I can only activate one copy per turn. My first activation was negated. What changes if only the effect was negated?

Give the exact card text and the game format. The rules skill can check [frequency limits](skills/ygo-duel-rules/references/context/rulings/02_frequency_limits.md) and [negation](skills/ygo-duel-rules/references/context/rulings/05_negation_and_resolution.md) against the sequence of events.

> Here is my YDK and opening hand. What can I guarantee through one interruption? Show the first decision that changes the outcome.

The strategy skill checks which choices you have to make [before the opponent responds](skills/ygo-duel-strategy/references/interaction/guarantee.md). For a replay, include what you knew at that point and what was revealed later.

## Using a duel environment

You can supply card text, screenshots, deck lists and replay details in chat. If your agent has access to a simulator, card database or solver, it can use those tools to [reconstruct the position](skills/ygo-duel-rules/references/environment/INDEX.md) and [compare lines](skills/ygo-duel-strategy/references/environment/INDEX.md). The host controls visibility and permission to act. See [control and handoff](skills/ygo-duel-strategy/references/review/control.md).

The rule collection covers two-player OCG and was last checked on August 23, 2026. Its [550 general rules](skills/ygo-duel-rules/references/context/rules/by-number.md) and [154 ruling entries](skills/ygo-duel-rules/references/context/rulings/by-number.md) use internal reference IDs. Check the [official Japanese database](https://www.db.yugioh-card.com/yugiohdb/?request_locale=ja) for current card rulings. TCG and Master Duel may differ.

## Project

An independent fan project by [芝士小蓝](https://space.bilibili.com/8947512). Licensed under [AGPL-3.0-or-later](LICENSE). See [sources and attribution](NOTICE.md).

[Contribute](https://github.com/YGO-research/ygo-skills/blob/main/.github/CONTRIBUTING.md) · [Report an issue](https://github.com/YGO-research/ygo-skills/issues/new/choose) · [Report a security concern](https://github.com/YGO-research/ygo-skills/security/advisories/new)
