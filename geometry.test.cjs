const test = require('node:test');
const assert = require('node:assert/strict');
const {brief, scene, styles} = require('./geometry.js');
const base={style:'privacy', length:'', gate:'', removal:'maybe'};
test('unmeasured yards and undecided gate counts stay explicit',()=>{
  assert.equal(brief(base), 'Privacy fence\nLength to measure\nGate count to confirm\nExisting fence to confirm');
});
test('decimal comma, singular gate and removal',()=>{
  assert.equal(brief({...base,style:'rail',length:' 62,5 ',gate:'1',removal:'remove'}),
  'Post & rail fence\nApprox. 62.5 ft\n1 gate\nRemove existing fence');
});
test('invalid input fails closed',()=>{
  for(const length of ['0','-6','1000000','1e4','8.111','12ft','<img>','.','1,1,2'])
    assert.throws(()=>brief({...base,length}),RangeError);
  for(const key of ['style','removal','gate']) assert.throws(()=>brief({...base,[key]:'__proto__'}),TypeError);
  assert.throws(()=>scene('fake'), TypeError);
});
test('all 45 preset combinations create 4-line briefs',()=>{
  for(const style of Object.keys(styles)) for(const gate of ['','0','1','2','3+']) for(const removal of ['maybe','none','remove']){
    const text=brief({style, gate, removal, length:'100'});
    assert.equal(text.split('\n').length,4);
    assert.doesNotMatch(text,/undefined|NaN/);
  }
});
test('the three profiles are distinct, self-contained drawings',()=>{
  const art=Object.keys(styles).map(scene);
  assert.equal(new Set(art).size,3);
  for(const svg of art){
    assert.match(svg,/^<svg[^>]+role="img"/);
    assert.doesNotMatch(svg,/NaN|undefined|href=|<script/);
  }
});
