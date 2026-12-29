const test = require('node:test');
const assert = require('node:assert/strict');
const { parse, search } = require('../src/search');

const rows = [
  ...parse('[00:13] Priya: Product A is ready.\r\nUnlabelled comment', 'Monday'),
  ...parse('[01:02:03] Arun: Check sample A.\nArun: Product B shipped.', 'Friday')
];

test('keeps original source coordinates and speaker', () => {
  assert.deepEqual(rows[0], { meeting: 'Monday', index: 0, time: '00:13',
    speaker: 'Priya', text: 'Product A is ready.' });
  assert.equal(rows[2].time, '01:02:03');
});

test('never borrows the previous speaker or timestamp', () => {
  assert.equal(rows[1].speaker, 'Unknown');
  assert.equal(rows[1].time, null);
});

test('ranks literal terms above aliases and excludes product B', () => {
  assert.deepEqual(search(rows, 'SAMPLE A').map(r => [r.passage.meeting, r.exact]),
    [['Friday', true], ['Monday', false]]);
});

test('combines speaker and topic and retains original wording', () => {
  assert.deepEqual(search(rows, 'priya sample').map(r => r.passage.text),
    ['Product A is ready.']);
});

test('handles empty meetings and blank searches', () => {
  assert.deepEqual(parse('  ', 'Empty'), []);
  assert.equal(search(rows, '').length, 4);
});
