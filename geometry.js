'use strict';

// Presentation values come from fixed choices. Only a validated length enters a brief.
const FenceStudy = (() => {
  const styles = Object.freeze({
    privacy: ['Privacy', 'A solid screen for a more secluded yard.'],
    picket: ['Picket', 'Spaced boards keep the garden in view.'],
    rail: ['Post & rail', 'Open rails define an edge with a clear view.']
  });
  const removals = {remove:'Remove existing fence', none:'No existing fence', maybe:'Existing fence to confirm'};
  const gates = {'':'Gate count to confirm', '0':'No gates', '1':'1 gate', '2':'2 gates', '3+':'3 or more gates'};
  function brief({style, length, gate, removal}) {
    if (!Object.hasOwn(styles,style) || !Object.hasOwn(removals,removal) || !Object.hasOwn(gates,gate))
      throw new TypeError('Choose one of the listed options.');
    const value = length.trim().replace(',', '.');
    if (value && (!/^\d{1,6}(?:\.\d{1,2})?$/.test(value) || Number(value)<=0))
      throw new RangeError('Enter a positive number in feet, up to 6 digits and 2 decimals, or leave blank.');
    const distance = value ? 'Approx. ' + Number(value) + ' ft' : 'Length to measure';
    return [styles[style][0]+' fence', distance, gates[gate], removals[removal]].join('\n');
  }
  function scene(type) {
    if (!Object.hasOwn(styles,type)) throw new TypeError('Unknown profile');
    const solid=type==='privacy', rail=type==='rail', top=solid?138:rail?206:192;
    const repeat=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('');
    const tree=(x,y,scale,shade)=>`<g transform="translate(${x} ${y}) scale(${scale})">
      <path d="M0 -138L-27 -74L-17 -78L-41 -36L-28 -42L-50 0Q0 -8 50 0L29 -41L39 -35L16 -80L27 -74Z" fill="${shade}"/>
      <path fill="#234b40" opacity=".35" d="M0 -130L0 -4L45 0L22 -47L35 -39L10 -87L22 -79Z"/>
    </g>`;
    const bay=(x)=>`<g transform="translate(${x} 0)">
      ${solid?'<rect width="210" y="149" height="157" fill="#d4d6c9"/>'+repeat(15,i=>`<rect x="${i*14}" y="149" width="13.3" height="157" fill="${i%2?'#fdfbf1':'#f8f5ea'}"/>`):''}
      ${[top+5, ...(rail?[251]:[]), 283].map(y=>`<rect y="${y}" width="210" height="19" fill="#b9bfb1"/><rect y="${y}" width="210" height="15" fill="#fffdf2"/>`).join('')}
      ${!solid&&!rail?repeat(10,i=>`<path transform="translate(${i*21+5} 0)" d="M0 306V183L6 176L12 183V306Z" fill="#fffdf4" stroke="#d1d3c7" stroke-width="1"/>`):''}
      <path fill="#c1c5b9" opacity=".45" d="M0 ${top+5}L24 ${top+5}L0 302Z"/>
    </g>`;
    const post=x=>`<g transform="translate(${x} ${top-18})">
      <rect x="-12" y="4" width="24" height="${336-top}" fill="#fffdf4"/>
      <path d="M6 5H12V${340-top}H6Z" fill="#d6d8ce"/>
      <path d="M-15 4L0 -6L15 4V10H-15Z" fill="#fffdf4"/><path d="M-15 7H15V11H-15Z" fill="#d6d8ce"/>
    </g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 388" role="img" aria-label="${styles[type][0].replace('&','&amp;')} fence illustration">
      <defs><linearGradient x2="0" y2="1" id="sky"><stop stop-color="#bdd7d7"/><stop stop-color="#f7e5ba" offset="1"/></linearGradient></defs>
      <rect width="600" height="388" fill="url(#sky)"/>
      <circle cx="451" cy="81" r="46" fill="#fff3cb"/>
      <path d="M0 133Q78 70 192 128T382 127T600 114V234H0Z" fill="#97b8a5"/>
      <path d="M0 195Q74 179 135 158Q248 107 342 150T600 127V258H0Z" fill="#749d89"/>
      ${repeat(15,i=>tree(i*44,215,(i%5)*.08+.35,'#628c79'))}
      ${tree(54,241,1.5,'#356654')+tree(112,246,1.12,'#537965')+tree(545,239,1.32,'#4d785c')+tree(608,221,1.53,'#396451')}
      <path d="M244 206V121L296 82L346 121V206Z" fill="#f4e4c6"/>
      <path d="M344 120H442V206H344Z" fill="#d7b98f"/>
      <path d="M232 124L296 74H395L451 124H340L296 87L245 124Z" fill="#b56746"/>
      <path d="M296 74H395L451 124H353Z" fill="#93573f"/>
      <path d="M376 82V64H388V82Z" fill="#80553b"/>
      <path fill="#37574b" d="M287 108h17v17h-17zM261 141h19v29h-19zM309 141h19v29h-19zM373 139h22v31h-22z"/>
      <path d="M0 215Q202 192 382 209T600 195V388H0Z" fill="#a6b870"/>
      <path d="M0 238Q170 274 356 221T600 233V324H0Z" fill="#8ba55c"/>
      <path d="M0 297H600V321L493 338H0Z" fill="#7a974f"/>
      ${[-135,75,285,495].map(bay).join('')}
      ${[75,285,495].map(post).join('')}
      ${[75,285,495].map(x=>`<path fill="#6e8849" d="M${x-12} 320h24l-73 26h-31z"/>`).join('')}
      <path fill="#c0c97c" d="M0 370Q185 342 348 367T600 345V388H0Z"/>
      <path fill="#46724f" d="M0 287Q14 263 54 290Q84 305 75 331Q133 298 151 356Q215 327 229 388H0Z"/>
      <path fill="#305c47" d="M0 335Q33 313 76 355Q118 331 160 388H0ZM600 282Q560 265 537 321Q491 316 475 351Q413 326 396 388H600Z"/>
      ${repeat(37,i=>{const x=i%2?600-(i*47%168):i*47%168;const y=384-(i*17%49)+Math.min(x,600-x)*.1;return `<path d="M${x} ${y}q-14 -24 -23 -21q4 18 23 21q5 -20 16 -18q-4 15 -16 18" fill="${i%3?'#6d945b':'#95ad66'}"/>`})}
      ${repeat(24,i=>`<circle cx="${i%2?595-i*37%127:10+i*47%148}" cy="${305+i*31%77+(i%3)*10}" r="${3+i%4}" fill="${i%3?'#eca852':'#fae0a1'}"/>`)}
    </svg>`;
  }
  return {styles, brief, scene};
})();
if (typeof module !== 'undefined') module.exports=FenceStudy;
