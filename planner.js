'use strict';

const el = id => document.getElementById(id);
const choice = key => document.querySelector('input[name="'+key+'"]:checked').value;
function render() {
  const style = choice('style');
  const [name, description] = FenceStudy.styles[style];
  el('type').textContent = name;
  el('about').textContent = description;
  // Illustration consists only of code-defined paths and preset labels.
  el('scene').innerHTML = FenceStudy.scene(style);
}
function invalidate() {
  el('result').hidden = true;
  el('notice').textContent = '';
  el('error').hidden = true;
  el('length').removeAttribute('aria-invalid');
}
document.querySelectorAll('input,select').forEach(item=>{
  item.addEventListener('input', invalidate);
  item.addEventListener('change', invalidate);
  if(item.name==='style') item.addEventListener('change', render);
});
el('review').addEventListener('click', ()=>{
  invalidate();
  try {
    el('summary').textContent=FenceStudy.brief({
      style:choice('style'), gate:el('gates').value, length:el('length').value, removal:choice('removal')
    });
    el('result').hidden=false;
    el('result').focus();
  } catch(err) {
    el('error').textContent=err.message;
    el('error').hidden=false;
    el('length').setAttribute('aria-invalid','true');
    el('length').focus();
  }
});
el('copy').addEventListener('click', async ()=>{
  const value=el('summary').textContent;
  try {
    await navigator.clipboard.writeText(value);
    el('notice').textContent='Copied.';
  } catch {
    el('notice').textContent='Select the text above to copy it manually.';
  }
});
render();
