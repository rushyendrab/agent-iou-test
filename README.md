# Agent IOU

Turns unfinished business in pull requests into tracked issues.

## How it works
1. It finds lines like "tests not run" or "placeholder" in PR descriptions and comments.
2. It lists them as a checklist in a PR comment.
3. Anything still unticked at merge becomes an issue labeled `iou`.

## Install
Copy `.github/workflows/agent-iou.yml` into your repository.

## Limits
English phrases only. PRs from forks are not supported.
fourth test
