const assert = require('assert');
const yml = require('fs').readFileSync('.github/workflows/agent-iou.yml', 'utf8').replace(/\r/g, '');
const src = yml.split('script: |\n')[1].split('\n').map(l => l.slice(12)).join('\n');
const run = Object.getPrototypeOf(async () => {}).constructor;

const comments = [
  { body: '/iou add retry logic', author_association: 'OWNER', user: { login: 'me' } },
  { body: 'TODO spam', author_association: 'NONE', user: { login: 'stranger' } },
];
const issues = [];
const github = {
  rest: {
    issues: {
      listComments: 'c', listForRepo: 'i',
      createComment: async a => comments.push({ id: 1, body: a.body, user: { login: 'github-actions[bot]' } }),
      create: async a => issues.push(a),
    },
    pulls: { listReviewComments: 'r' },
  },
  paginate: async k => (k === 'c' ? [...comments] : []),
};
const body = 'Tests not run\nDocs skipped\nTODO wrong match\n\n```\nTODO inside code\n```';
const pr = action => run('github', 'context', src)(github,
  { repo: {}, payload: { action, pull_request: { number: 1, merged: true, body } } });

(async () => {
  await pr('opened');
  const list = comments[comments.length - 1];
  list.body = list.body.replace('- [ ] Docs skipped', '- [x] Docs skipped')
    .replace('TODO wrong match', '~~TODO wrong match~~');
  await pr('closed');
  assert.deepStrictEqual(issues.map(i => i.title),
    ['IOU from #1: Tests not run', 'IOU from #1: add retry logic']);
  console.log('All tests passed');
})().catch(e => { console.error(e); process.exit(1); });
