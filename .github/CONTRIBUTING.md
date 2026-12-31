# Contributing to YGO Skills

Issues and pull requests are welcome in English or Chinese. Include the smallest example that would change a player's decision. Use [private reporting](SECURITY.md) for security concerns.

## Editing a skill

- Put legality and resolution in [rules](../skills/ygo-duel-rules/SKILL.md). Put play decisions and deck changes in [strategy](../skills/ygo-duel-strategy/SKILL.md). Keep each skill usable by itself.
- Write repository documentation and configuration in English. Keep both trigger descriptions bilingual and skill content in Simplified Chinese.
- Link each topic from `SKILL.md` and each chapter from its topic's `INDEX.md`. Use unique link titles and relative paths within the skill.
- Preserve the historical rule collection. For corrections, add a dated note to a maintained reference with the product, relevant wording and applicable official source.
- Keep credentials, private replays, hidden hands, card databases and artwork out of submissions.

## Packaging

Use Node.js 24 and npm 11. Build locally with `npm ci --ignore-scripts` followed by `npm run build`. The `dist/` directory contains a tarball, one ZIP per skill, a local plugin catalog, a manifest and checksums.

The npm version in `package.json` also identifies the combined plugin. Each `SKILL.md` tracks its own edition in `metadata.version`. Update only the editions affected by a change.

## Publishing

Only a maintainer should submit a package to npm. Confirm ownership of the package name and inspect the tarball first. [Staging a new name](https://docs.npmjs.com/staged-publishing/) can create a publicly visible placeholder before approval.

For the first submission, sign in to the intended npm account and use `npm stage publish ./dist/ygo-skills-1.0.0.tgz --access public --ignore-scripts` with the actual filename. Compare the pending archive with the local checksum before approving it on npm.

For later submissions, configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) for `YGO-research/ygo-skills`, workflow `npm.yml`, environment `npm`, with staging permission. Dispatch [Package skills](workflows/npm.yml) on `main` and enter the exact version. Leaving the input blank only builds the files. Final approval stays on npm.
