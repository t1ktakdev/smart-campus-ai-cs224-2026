const test = require('node:test');
const assert = require('node:assert/strict');
const model = require('../assets/model.js');
test('known display roles only, no unrelated fields', () => {
  assert.deepEqual(model.demoRole({role:'Engineer', username:' Demo ',note:1}),
    {role:'Engineer',username:'Demo'});
  for (const item of [null, [], {}, {role:'Unknown',username:'Test'}, {role:'Operator',username:' '}])
    assert.equal(model.demoRole(item),null);
});
test('partial data and empty room list fall back', () => {
  for (const x of [null, {}, {rooms:[],devices:[]}, {rooms:[null],devices:[]}])
    assert.equal(model.isSnapshot(x),false);
});
test('combine level and room with trimmed search', () => {
  const rows=[{title:'Сигнал',level:'warning',room:'A-101'}, {title:'Сигнал',level:'critical',room:'B-201'}];
  assert.deepEqual(model.filterNotices(rows,'critical','  b-201  '),[rows[1]]);
  assert.equal(model.filterNotices(rows,'warning','b-201').length,0);
  assert.equal(model.filterNotices(rows,'all','СИГНАЛ').length,2);
});
