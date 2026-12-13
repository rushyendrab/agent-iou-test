# Agent IOU

Your coding agent said "tests not run". Did anyone notice?

Agent IOU lists unfinished business from a pull request as a checklist, and turns whatever is still unticked at merge into issues.

## Install

Create `.github/workflows/iou.yml` in your repository:

```yaml
name: IOU
on:
  pull_request:
    types: [opened, edited, synchronize, reopened, closed]
permissions:
  contents: read
  pull-requests: write
  issues: write
jobs:
  iou:
    uses: rushyendrab/agent-iou-test/.github/workflows/agent-iou.yml@v1
```

## What gets picked up

| Source | Example |
|---|---|
| Phrases | `tests not run`, `placeholder`, `follow-up`, `TODO`, `skipped` |
| Command | `/iou add retry logic` |

It reads the PR description, plus comments from owners, members, collaborators and known agent bots. Code blocks are ignored.

The checklist updates when the PR is opened, edited or pushed to. A new comment appears on the next update or at merge.

## Dismiss a wrong item

Edit the bot comment and wrap the item in `~~`, like `- [ ] ~~not a real task~~`.

## Example

A PR says `Tests not run`. Tick it if you ran them. Leave it unticked and merging creates the issue `IOU from #12: Tests not run`.

## Limits

- English phrases only, so expect some misses and false matches.
- PRs from forks are not supported.

## Releases

| Stage | How | Use as |
|---|---|---|
| Test | every PR runs `node test/test.js` | branch name |
| Preprod | tag `v1.1.0-rc.1` | `@v1.1.0-rc.1` |
| Prod | tag `v1.1.0`, approve in Actions | `@v1` |
