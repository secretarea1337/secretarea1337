import fs from 'node:fs';
import {createHash} from 'node:crypto';
const here=new URL('./',import.meta.url);
const read=f=>JSON.parse(fs.readFileSync(new URL(f,here),'utf8'));
const C=read('config.json'),icons=read('icons.json'),avatar=read('avatar.json');
const real=fs.existsSync(new URL('data/github.json',here));
const D=real?read('data/github.json'):sample();
function sample(){const days=[];for(let i=370;i>=0;i--){const d=new Date(Date.now()-i*864e5).toISOString().slice(0,10);const h=createHash('md5').update('s'+i).digest()[0];days.push([d,i>40&&i<53?3+h%5:h%3?0:h%7])}
 return{days,total:days.reduce((a,d)=>a+d[1],0),stats:{Commits:240,PRs:18,Issues:7,Stars:12,Repos:9},langs:{JavaScript:45,TypeScript:25,HTML:18,CSS:12}}}
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const A=C.accent;
const themes={
 dark:{bg:mix('#0d0b12',A,.04),br:mix('#0d0b12',A,.25),tx:'#f7f3ff',sub:'#a79bbd',s:[mix('#0d0b12',A,.13),mix('#0d0b12',A,.38),mix('#0d0b12',A,.65),A,mix(A,'#ffffff',.3)]},
 light:{bg:mix('#ffffff',A,.04),br:mix('#ffffff',A,.22),tx:'#1c0f2e',sub:'#6b5b85',s:[mix('#ffffff',A,.12),mix('#ffffff',A,.35),mix('#ffffff',A,.65),A,mix(A,'#000000',.35)]}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const text=(x,y,s,size,fill,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(s)}</text>`;
const rect=(x,y,w,h,fill,extra='')=>`<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" rx="${+Math.min(w*.18,10).toFixed(1)}" fill="${fill}" ${extra}/>`;
const pop=(d,inner)=>`<g class="p" style="animation-delay:${d.toFixed(2)}s">${inner}</g>`;
const icon=(n,x,y,s,fill)=>icons[n]?`<path transform="translate(${x} ${y}) scale(${s/24})" d="${icons[n]}" fill="${fill}"/>`
 :text(x+s/2,y+s*.78,n.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,2),s*.72,fill,'text-anchor="middle" font-weight="800"');
const card=(t,w,h,body,label,isSample)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}" font-family="'JetBrains Mono',ui-monospace,Consolas,Menlo,monospace">
<style>.p{animation:p 12s ease-out infinite backwards;transform-box:fill-box;transform-origin:center}@keyframes p{0%{opacity:0;transform:scale(.3)}5%{opacity:1;transform:none}91%{opacity:1}96%,100%{opacity:0}}@media(prefers-reduced-motion:reduce){.p{animation:none}}</style>
<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="18" fill="${t.bg}" stroke="${t.br}" stroke-width="2"/>${body}${isSample&&!real?text(w-20,h-14,'Sample data',13,t.sub,'text-anchor="end"'):''}</svg>`;
const title=(t,n,cmd)=>rect(32,30,14,14,A)+text(56,44,n,22,t.tx,'font-weight="700"')+text(70+n.length*14,44,cmd,16,t.sub);
const font={S:'01111 10000 10000 01110 00001 00001 11110',E:'11111 10000 10000 11110 10000 10000 11111',C:'01111 10000 10000 10000 10000 10000 01111',R:'11110 10001 10001 11110 10100 10010 10001',T:'11111 00100 00100 00100 00100 00100 00100',A:'01110 10001 10001 11111 10001 10001 10001'};

const cards={
 header(t){let b='';avatar.forEach((r,y)=>r.forEach((c,x)=>{b+=c?pop((x+y)*.018,rect(40+x*6,30+y*6,5.2,5.2,t===themes.dark?mix(c,"#ffffff",.16):c)):rect(40+x*6,30+y*6,5.2,5.2,t.s[0],'opacity=".5"')}));
  const cols=35,cell=21,gx=470,gy=36,on=new Set();
  C.name.forEach((word,l)=>[...word].forEach((ch,i)=>(font[ch]||'11111 '.repeat(7).trim()).split(' ').forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')on.add(`${i*6+x},${y+l*8}`)}))));
  for(let y=0;y<15;y++)for(let x=0;x<cols;x++){const k=rect(gx+x*cell,gy+y*cell,17,17,t.s[0]);b+=k;if(on.has(`${x},${y}`))b+=pop(.4+x*.06+y*.01,rect(gx+x*cell,gy+y*cell,17,17,A))}
  b+=text(470,378,C.role,20,t.tx,'font-weight="700"')+text(470,404,`${C.focus}  |  ${C.location}`,15,t.sub);
  return card(t,1280,420,b,`${C.name.join('')}: ${C.role}`)},
 about(t){const h=100+C.about.length*42;let b=title(t,'about','git log --graph')+rect(47,88,4,(C.about.length-1)*42,A);
  C.about.forEach(([when,msg],i)=>{const y=88+i*42,hash=createHash('sha1').update(msg).digest('hex').slice(0,7),head=i?'':'(HEAD -> main) ';
   b+=pop(.2+i*.35,rect(41,y-8,16,16,A)+`<text x="82" y="${y+6}" font-size="18" fill="${t.tx}" xml:space="preserve"><tspan fill="${t.sub}">${hash} </tspan><tspan fill="${A}" font-weight="700">${esc(head)}</tspan>${esc(msg)}</text>`+text(1248,y+6,when,15,t.sub,'text-anchor="end"'))});
  return card(t,1280,h,b,'About: '+C.about.map(a=>a[1]).join('; '))},
 stack(t){let b=title(t,'stack','ls ~/stack');C.stack.forEach((n,i)=>{const x=32+(i%8)*153,y=70+Math.floor(i/8)*128;
   b+=pop(.15+i*.09,rect(x,y,145,116,t.s[0])+icon(n,x+52,y+20,42,t===themes.dark?A:t.tx)+text(x+72,y+98,n,14,t.tx,'text-anchor="middle"'))});
  return card(t,1280,70+Math.ceil(C.stack.length/8)*128+16,b,'Stack: '+C.stack.join(', '))},
 stats(t){let b=title(t,'stats','github');const e=Object.entries(D.stats),max=Math.log1p(Math.max(1,...e.map(x=>x[1])));
  e.forEach(([n,v],i)=>{const x=50+i*112,k=v?Math.max(1,Math.round(Math.log1p(v)/max*10)):0;
   for(let j=0;j<10;j++)b+=j<k?pop(.2+i*.15+j*.1,rect(x,300-j*20,82,16,t.s[1+Math.min(3,Math.floor(j/2.5))])):'';
   b+=text(x+41,306-k*20,v,22,t.tx,'text-anchor="middle" font-weight="800"')+text(x+41,342,n,15,t.sub,'text-anchor="middle"')});
  return card(t,630,380,b,'GitHub stats',true)},
 languages(t){let b=title(t,'languages','by size');const all=Object.entries(D.langs).sort((a,b)=>b[1]-a[1]).slice(0,5),sum=all.reduce((a,x)=>a+x[1],0);
  if(!sum)return card(t,630,380,b+text(315,200,'No public code yet',20,t.sub,'text-anchor="middle"'),'Languages');
  const col=[A,t.tx,mix(A,'#ec4899',.8),t.sub,t.s[1]],cells=[];let acc=0,done=0;
  all.forEach(([,v],i)=>{acc+=v;const end=Math.round(acc/sum*100);while(done<end){cells.push(i);done++}});
  cells.forEach((l,i)=>b+=pop(.2+i*.025,rect(34+(i%10)*28,76+Math.floor(i/10)*28,23,23,col[l])));
  all.forEach(([n,v],i)=>b+=rect(350,96+i*44,18,18,col[i])+text(380,111+i*44,n,18,t.tx)+text(600,111+i*44,Math.round(v/sum*100)+'%',16,t.sub,'text-anchor="end"'));
  return card(t,630,380,b,'Most used languages',true)},
 streak(t){let b=title(t,'streak','last 12 months');let best=[0,0],run=0,cur=0;
  D.days.forEach(([,n],i)=>{run=n?run+1:0;if(run>best[0])best=[run,i]});
  for(let i=D.days.length-1;i>=0;i--){if(D.days[i][1])cur++;else if(i<D.days.length-1)break}
  const start=best[1]-best[0]+1,off=new Date(D.days[0][0]).getUTCDay();
  D.days.forEach(([,n],i)=>{const p=i+off,x=32+Math.floor(p/7)*17,y=76+(p%7)*17,lv=n?Math.min(4,Math.ceil(n/3)):0;
   b+=rect(x,y,14,14,t.s[lv]);if(best[0]&&i>=start&&i<=best[1])b+=pop(.5+(i-start)*Math.min(.3,5/best[0]),rect(x,y,14,14,A,`stroke="${t.tx}" stroke-width="1.5"`))});
  const range=best[0]?`${D.days[start][0]} to ${D.days[best[1]][0]}`:'';
  [[D.total,'contributions'],[cur,'current streak (days)'],[best[0],'longest streak (days)']].forEach(([v,n],i)=>b+=text(970,92+i*56,v,28,A,'font-weight="800"')+text(1050,90+i*56,n,15,t.sub));
  b+=text(32,232,range&&'Longest streak: '+range,14,t.sub);
  return card(t,1280,260,b,'Contribution streak',true)},
 footer(t){let b=text(40,48,'$ git push origin main',20,t.tx);for(let i=0;i<50;i++){b+=rect(40+i*24,68,20,20,t.s[0])+pop(.3+i*.08,rect(40+i*24,68,20,20,A))}
  b+=pop(4.6,text(40,122,'Everything up-to-date',18,t.sub));return card(t,1280,144,b,'git push: Everything up-to-date')}
};
C.projects.forEach((p,i)=>cards['project-'+i]=t=>{let b=rect(32,34,18,18,A)+text(64,51,p.name,27,t.tx,'font-weight="800"');
 p.text.forEach((l,j)=>b+=text(32,96+j*28,l,17,t.tx));b+=text(32,178,p.tags,13.5,t.sub);
 for(let k=0;k<6;k++)b+=pop(.2+k*.12,rect(596-k*20,34,16,16,t.s[4-Math.floor(k/2)]));
 return card(t,630,204,b,`${p.name}: ${p.text.join(' ')}`)});
C.links.forEach(([n],i)=>cards['link-'+i]=t=>card(t,300,84,pop(.2+i*.2,icon(n,n==='vCard'?58:54,27,30,A))+text(102,50,n,23,t.tx,'font-weight="700"'),n));

fs.mkdirSync(new URL('cards/',here),{recursive:true});
for(const[n,f]of Object.entries(cards))for(const[m,t]of Object.entries(themes))fs.writeFileSync(new URL(`cards/${n}-${m}.svg`,here),f(t));
const pic=(n,w,alt)=>`<picture><source media="(prefers-color-scheme: dark)" srcset="profile/cards/${n}-dark.svg"><img src="profile/cards/${n}-light.svg" width="${w}" alt="${esc(alt)}"></picture>`;
const link=(u,h)=>`<a href="${esc(u)}">${h}</a>`;
fs.writeFileSync(new URL('../README.md',here),`<p align="center">
${pic('header','100%',C.name.join(''))}
${pic('about','100%','About me')}
${pic('stack','100%','My stack')}
${pic('stats','49%','GitHub stats')} ${pic('languages','49%','Languages')}
${pic('streak','100%','Contribution streak')}
${C.projects.map((p,i)=>link(p.url,pic('project-'+i,'49%',p.name))).join('\n')}
${C.links.map(([n,u],i)=>link(u,pic('link-'+i,'23%',n))).join('\n')}
${pic('footer','100%','git push origin main')}
</p>
`);
console.log('Rendered',Object.keys(cards).length*2,'cards',real?'(real data)':'(sample data)');
