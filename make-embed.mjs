// Derive a one-paste, script-enabled HTML component from the standalone example.
import {readFileSync, writeFileSync} from 'node:fs';
const local = name=>new URL(name,import.meta.url);
const read = name=>readFileSync(local(name),'utf8').replaceAll('\r','');
const body=read('index.html').split('<main>')[1].split('</main>')[0]
  .replaceAll('<h1>','<h2 class="title">').replaceAll('</h1>','</h2>')
  .replace('Everything stays in this tab.','No contact details needed.');
const css=read('style.css').replace(':root', ':host')
  .replaceAll('body {','.frame {')
  .replace('h2 { font-size: 32px }','h2:not(.title) { font-size: 32px }')
  .replaceAll('@media(max-width:', '@container (max-width:')
  .replaceAll('vw,','cqi,').replaceAll('1rem','16px');
const script=read('geometry.js').split("if (typeof module")[0] + '\n' +
    read('planner.js').replaceAll('document.', 'scope.');
const snippet=`<div data-field-notes>
<template>
<style>
:host{display:block;min-width:0;container-type:inline-size;text-align:left;text-transform:none;letter-spacing:normal}
${css}
.frame{padding:26px clamp(12px,3cqi,38px);width:min(100%,1180px);border-radius:16px}
.intro{margin-top:0}
.number input{background:white}
[hidden]{display:none!important}
@container (max-width:360px){.styles span{font-size:12px}.caption{gap:10px}.caption h2{font-size:22px}#review{padding:10px}}
</style>
<section lang="en-CA" class="frame" aria-label="Fence project planner">${body}</section>
</template>
<script>
(() => {
'use strict';
const hook=document.currentScript?.parentElement;
if(!hook?.hasAttribute('data-field-notes') || hook.shadowRoot) return;
const scope=hook.attachShadow({mode:'open'});
scope.append(hook.querySelector('template').content.cloneNode(true));
${script}
})();
</script>
</div>\n`;
if(snippet.length>50000 || /<\/?(body|html|head|iframe|form)\b/i.test(snippet))throw Error('Invalid embed');
writeFileSync(local('component.txt'),snippet);
console.log('Embed characters',snippet.length);
