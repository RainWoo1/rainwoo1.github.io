import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// Reuse rendered articles when only changing the frame; no Markdown dependency needed.
const reuseContent = process.argv.includes('--reuse-content');
const marked = reuseContent ? null : (await import(process.env.MARKED_MODULE || 'marked')).marked;
const root = path.dirname(fileURLToPath(import.meta.url));
const projects = [
 ['autoronto','aUToronto HMI',['Vehicle telemetry','2D + 3D visualization','Tablet rendering']],
 ['memallocator','Dynamic Memory Allocator',['Nine free lists','Splitting + coalescing','Trace benchmarks']],
 ['forklift','Warehouse Inspection Robot',['Camera mast on hardware','Webots navigation','Sensor integration']],
 ['medipath','MediPath',['Graph search','Traffic overlays','Desktop map interface']],
 ['stock','LSTM Portfolio Curation',['Financial sequences','Company embeddings','Model evaluation']],
 ['career-canvas','Career Canvas',['Student interests','Course discovery','Interface design']],
 ['calorie-planner','Daily Calorie Planner',['Speech to text','Food recognition','Nutrition lookup']]
];
const esc = text => String(text).replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function parse(raw){
 const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);if(!match)throw Error('Missing frontmatter');
 const meta={tech:[]};let list;
 for(const line of match[1].split('\n')){
  if(/^\s*- /.test(line)){if(list)meta[list].push(line.replace(/^\s*- /,''));continue;}
  const kv=line.match(/^([\w-]+):\s*(.*)$/);if(!kv)continue;
  if(!kv[2]){list=kv[1];meta[list]=[];}else{meta[kv[1]]=kv[2];list=null;}
 }return {meta,body:match[2]};
}
projects.forEach(([slug,name,facts],index) => {
 const {meta,body}=parse(fs.readFileSync(path.join(root,'projects',slug,'content.md'),'utf8'));
 const sections=body.split(/(?=^## )/m).filter(x=>x.trim());
 const headings=[];
 let html;
 if (reuseContent) {
  const existing = fs.readFileSync(path.join(root,'projects',slug,'index.html'),'utf8');
  html = existing.match(/<article class="project-content"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  if (!html) throw Error('Missing rendered article: ' + slug);
  html = html.replace(/<span class="section-index"[^>]*>[\s\S]*?<\/span>/g, '');
  for (const match of html.matchAll(/<section class="project-section" id="([^"]+)">\s*<h2>([\s\S]*?)<\/h2>/g)) headings.push({id:match[1],title:match[2].replace(/<[^>]*>/g,'')});
 } else html=sections.map((section,i)=>{
  const m=section.match(/^## (.+)\n/);if(!m)return marked.parse(section);
  const title=m[1],id='section-'+(headings.length+1);headings.push({title,id});
  let content=marked.parse(section.slice(m[0].length)).replace(/<table>/g,'<div class="table-scroll"><table>').replace(/<\/table>/g,'</table></div>');
  return `<section class="project-section" id="${id}"><h2>${esc(title)}</h2>${content}</section>`;
 }).join('\n');
 const prev=projects[(index+projects.length-1)%projects.length],next=projects[(index+1)%projects.length];
 const result=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f4f4f4"><title>${esc(meta.title)} — Jimin Woo</title><meta name="description" content="${esc(meta.blurb)}"><script>try{const t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}</script><link rel="stylesheet" href="../../css/notes.css"><link rel="stylesheet" href="../../css/project.css"><script src="../../js/theme.js" defer></script></head>
<body class="project-page"><a class="skip-link" href="#project-content">Skip to project</a><div class="notes-window">
<header class="toolbar">
      <div class="window-controls" aria-hidden="true"><i></i><i></i><i></i></div>
      <a class="window-title" href="../../index.html#overview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>Jimin Woo</a>
      <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch color theme"><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/></svg></button>
    </header>
<aside class="sidebar">
      <p class="sidebar-label">Portfolio</p>
      <nav class="note-nav" aria-label="Portfolio notes">
        <a href="../../index.html#overview" data-note="overview">Overview</a>
        <a href="../../index.html#experience" data-note="experience">Experience</a>
        <a href="../../index.html#projects" data-note="projects" aria-current="page">Projects</a>
        <a href="../../index.html#about" data-note="about">About</a>
      </nav>
      <nav class="external-links" aria-label="Elsewhere"><a href="https://github.com/RainWoo1" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a><a href="https://www.linkedin.com/in/rainjiminwoo/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a><a href="mailto:rain.woo@mail.utoronto.ca">Email <span aria-hidden="true">↗</span></a></nav>
    </aside>
<main class="note-pane"><div class="note-scroll"><div class="note-content">
<p class="filename"><a href="../../index.html#projects">projects</a><span aria-hidden="true"> / </span>${esc(slug)}.md</p>
<header class="project-hero"><p class="project-category">${esc(meta.category)}</p><h1>${esc(meta.title)}</h1><p class="project-deck">${esc(meta.blurb)}</p>${meta.contribution?`<p class="project-contribution">${esc(meta.contribution)}</p>`:''}<p class="project-tech">${meta.tech.map(esc).join(' · ')}</p><p class="project-status">${esc(meta.status)}</p>${meta.code?`<a class="inline-link" href="${esc(meta.code)}" target="_blank" rel="noreferrer">Source code</a>`:''}</header>
${['allocator','forklift'].includes(meta.preview)?fs.readFileSync(path.join(root,'templates',meta.preview+'-preview.html'),'utf8'):meta.image?`<figure class="project-cover"><img src="${esc(meta.image)}" alt="${esc(meta.title)} project preview"><figcaption>${slug==='forklift'?'Simulation preview':'Project preview'} · Select image to enlarge</figcaption></figure>`:''}
<details class="project-toc"><summary>On this page</summary><nav aria-label="Article sections">${headings.map(({title,id})=>`<a href="#${id}">${esc(title)}</a>`).join('')}</nav></details>
<article class="project-content" id="project-content" tabindex="-1">${html}</article>
<nav class="project-end" aria-label="More projects"><a href="../${prev[0]}/"><small>Previous project</small><span>${esc(prev[1])}</span></a><a href="../${next[0]}/"><small>Next project</small><span>${esc(next[1])}</span></a></nav>
<footer class="project-footer"><a href="../../index.html#projects">All projects</a><a href="mailto:rain.woo@mail.utoronto.ca">Get in touch</a></footer>
</div></div></main></div><dialog class="image-dialog" aria-label="Enlarged project image"><button type="button">Close</button><img alt=""></dialog><script src="../../js/project-page.js" defer></script>${meta.preview==='allocator'?'<script src="../../js/allocator-preview.js" defer></script>':''}</body></html>`;
 fs.writeFileSync(path.join(root,'projects',slug,'index.html'),result);
});
console.log('Built all 7 project pages.');
