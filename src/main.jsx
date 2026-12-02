import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Braces, Globe2, Layers3, Menu, Search, X } from 'lucide-react';
import { currencyOptions, fx, priceLabel, pricing, savedCurrency } from './pricing.mjs';
import demos from './demos.json';
import './style.css';

const mail = 'mailto:somil@dyvona.in?subject=New%20Dyvona%20project';
const filters = ['All work', '3D experiences', 'Industry demos', 'Studio products'];
const products = [
  {name:'CodeMeet', sector:'Collaboration software', description:'A browser workspace for remote pair programming. Join a room to talk, share your screen, write code together, and keep the discussion in one place.', url:'https://codemeet.dyvona.in/', image:'/projects/codemeet.jpg'},
  {name:'WanderSite', sector:'Travel discovery', description:'A stay-discovery site for travellers. Filter editorial and host listings, pin useful searches on your device, and share a shortlist-friendly search link.', url:'https://practice-project-p5ge.onrender.com/listings', image:'/projects/wandersite.jpg'},
  {name:'Mahnwa Flow', sector:'Creative software', description:'A production workspace for illustrated stories. Track unfinished pages, edit scenes and layers, preview rendered panels and prepare artwork for animated video.', url:'https://mahnwa-flow.onrender.com/', image:'/projects/manhwa-flow.jpg'}
];
const serviceIcons=[Globe2,Layers3,Braces];

function ProjectCard({ project:p }) {
  const [failed,setFailed] = useState(false);
  const [sourceFailed,setSourceFailed] = useState(false);
  const label=p.demo?'Open interactive demo':'Open live project';
  const imgSrc = p.image && !failed ? p.image : p.imageBackup && !sourceFailed ? p.imageBackup : null;
  return <article className="project-card">
    <a className="project-shot" href={p.url} target="_blank" rel="noreferrer" aria-label={label + ': ' + p.name}>
      {imgSrc ? <img src={imgSrc} alt={p.name+' interface screenshot'} width="1440" height="900" loading="lazy" decoding="async" onError={()=> imgSrc===p.image?setFailed(true):setSourceFailed(true)}/> : <span className="project-placeholder"><Box size={42} strokeWidth={1.2}/><span>{p.name}</span></span>}
      <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={20}/></span>
    </a>
    <div className="project-copy"><div className="project-meta"><span>{p.sector}</span><span className={p.featureOrder?'project-3d':''}>{p.inline3d?'3D on the opening screen':p.featureOrder?'3D experience':p.demo?'Industry demo':'Studio product'}</span></div>
    <h3>{p.name}</h3><p>{p.description}</p>
    <div className="project-links"><a href={p.url} target="_blank" rel="noreferrer" className="project-link">{label}<ArrowUpRight size={15}/></a>{p.featureUrl&&!p.inline3d&&<a href={p.featureUrl} target="_blank" rel="noreferrer" className="project-link feature-link" aria-label={p.featureLabel+': '+p.name}>{p.featureLabel}<ArrowUpRight size={15}/></a>}</div></div>
  </article>;
}
function App(){
 const [menu,setMenu] = useState(false);
 const menuButton=useRef(null);
 const searchInput=useRef(null);
 const [search,setSearch]=useState('');
 const [filter,setFilter] = useState(filters[0]);
 const [currency,setCurrency] = useState(savedCurrency);
 const selectCurrency = (code) => {setCurrency(code);try{localStorage.setItem('dyvona.pricing.currency',code);}catch{/* optional preference */}};
 const industry = demos.map(x=>({...x,demo:true}));
 const appearFirst = industry.filter(x=>x.featureOrder).sort((a,b)=>a.featureOrder-b.featureOrder);
 const projects = [products[0], ...appearFirst, ...industry.filter(x=>!x.featureOrder), ...products.slice(1)];
 const terms=search.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const visible = projects.filter(x=>{const group=filter==='All work'||filter==='3D experiences'&&Boolean(x.featureOrder)||filter==='Industry demos'&&x.demo||filter==='Studio products'&&!x.demo;const record=(x.name+' '+x.sector+' '+x.description+(x.featureOrder?' 3D interactive':'')).toLowerCase();return group&&terms.every(term=>record.includes(term));});
 const clearSearch=()=>{setSearch('');searchInput.current?.focus();};
 const showcase=[products[0],demos.find(x=>x.sector==='Real estate') ?? products[1]];
 return <>
  <a className="skip" href="#main">Skip to content</a>
  <header className="header" onKeyDown={event=>{if(event.key==='Escape'&&menu){setMenu(false);menuButton.current?.focus();}}}><div className="container header-row">
   <a className="brand" href="#top" aria-label="Dyvona home"><img src="/favicon.svg" width="32" height="32" alt=""/>dyvona<span>.</span></a>
   <button className="menu" ref={menuButton} aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="nav" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
   <nav id="nav" aria-label="Main navigation" className={menu?'open':''}><a onClick={()=>setMenu(false)} href="#work">Work</a><a onClick={()=>setMenu(false)} href="#services">Services</a><a onClick={()=>setMenu(false)} href="#process">Process</a><a onClick={()=>setMenu(false)} className="button small" href="#contact">Start a project <ArrowUpRight size={16}/></a></nav>
  </div></header>
  <main id="main">
   <section id="top" className="hero"><div className="container hero-grid">
    <div className="hero-copy"><span className="kicker"><i/> Independent web & software studio</span>
      <h1>Websites and software <em>you can try.</em></h1>
      <p>Dyvona is an independent studio for websites, web apps and MVPs. See how the work behaves before we talk about your project.</p>
      <div className="actions"><a className="button" href="#work">Explore the demos <ArrowDown size={17}/></a><a className="button outline" href="#contact">Tell us what you need <ArrowUpRight size={17}/></a></div>
    </div>
    <div className="hero-stage" aria-label="Featured public demos">
      <div className="stage-top"><span><i/> Live studio demos</span><span>{projects.length} to explore</span></div>
      <a className="hero-shot" href={showcase[0].url} target="_blank" rel="noreferrer" aria-label={'Open '+showcase[0].name+' demo'}><div className="browser-bar"><span>{showcase[0].name}</span><ArrowUpRight size={15} aria-hidden="true"/></div><img src={showcase[0].image} alt="" width="1440" height="900" fetchPriority="high"/></a>
      <div className="stage-foot"><p>Actual browser screenshot</p><a href={showcase[1].url} target="_blank" rel="noreferrer">{showcase[1].name} <ArrowUpRight size={13} aria-hidden="true"/></a></div>
    </div>
   </div></section>
   <section className="work" id="work"><div className="container">
    <div className="section-head"><div><span className="kicker"><i/> Portfolio</span><h2>Projects you can open</h2></div><p>Open an interactive industry demo or explore a product built by Dyvona. The four 3D demos open with a hands-on preview. These are studio builds, not customer case studies.</p></div>
    <div className="project-finder"><label htmlFor="project-search">Find a project</label><div className="project-search"><Search size={17} aria-hidden="true"/><input ref={searchInput} id="project-search" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by project or industry"/>{search&&<button type="button" onClick={clearSearch} aria-label="Clear project search"><X size={16}/></button>}</div></div>
    <div className="filter-row" aria-label="Filter projects">{filters.map(f=><button type="button" onClick={()=>setFilter(f)} aria-pressed={f===filter} key={f}>{f}</button>)}<span className="count" role="status">{visible.length} {visible.length===1?'project':'projects'}</span></div>
    {visible.length>0?<div className="projects">{visible.map(p=><ProjectCard project={p} key={p.name}/>)}</div>:<div className="project-empty"><strong>No matching projects</strong><p>Try another industry or project name.</p><button type="button" onClick={()=>{setFilter(filters[0]);clearSearch();}}>Reset project filters</button></div>}
   </div></section>
   <section className="services" id="services"><div className="container">
    <div className="section-head"><div><span className="kicker"><i/> Services & pricing</span><h2>Choose a starting point.</h2></div><p>Compare scope and starting prices. We confirm the work and quote before building.</p></div>
    <div className="pricing-toolbar"><p>Starting prices by scope</p><div><label htmlFor="pricing-currency">Display currency</label><select id="pricing-currency" value={currency} onChange={e=>selectCurrency(e.target.value)}>{Object.entries(currencyOptions).map(([code,name])=><option key={code} value={code}>{code} · {name}</option>)}</select></div></div>
    <p className="pricing-status" role="status">{currency==='INR'?'Prices shown in Indian rupees (INR).':`Showing approximate prices in ${currency}.`}</p>
    <div className="service-grid">{pricing.map((s,index)=>{const Icon=serviceIcons[index];return <article className="service" key={s.name}><Icon size={28}/><h3>{s.name}</h3><p>{s.text}</p><dl className="tier-list">{s.levels.map(([label,base,scope])=><div key={label}><dt>{label} <strong className="tier-price">{currency==='INR'?'From':'Approx.'} {priceLabel(base,currency)}</strong></dt><dd>{scope}</dd></div>)}</dl><a href={'mailto:somil@dyvona.in?subject='+encodeURIComponent('Dyvona enquiry: '+s.name)+'&body='+encodeURIComponent('Preferred quote currency: '+currency+'\nProject details: ')}>Ask for a quote <ArrowRight size={17}/></a></article>;})}</div>
    <p className="fineprint">These are starting estimates, not fixed quotes. Final scope, selected currency, any applicable taxes, and third-party costs are confirmed in your proposal. {currency!=='INR'&&<>Rounded from INR using the <a href={fx.source} target="_blank" rel="noreferrer">ECB reference rates</a> for <time dateTime={fx.date}>1 December 2026</time>; not a live exchange rate.</>}</p>
   </div></section>
   <section className="process" id="process"><div className="container process-grid">
    <div><span className="kicker"><i/> The process</span><h2>Know what’s happening at every step.</h2></div>
    <ol>{[['Scope together','We pin down who it’s for, the core workflow, what’s included and what can wait.'],['Review working builds','You can try the important screens and give feedback before launch.'],['Test and hand over','We check the agreed workflows, launch and document what you’ll need to run it.']].map(([title,t])=><li key={title}><h3>{title}</h3><p>{t}</p></li>)}</ol>
   </div></section>
   <section className="contact" id="contact"><div className="container"><div className="contact-panel"><div><span className="kicker"><i/> Work with Dyvona</span><h2>What are you building?</h2><p>Tell us what it needs to do, who it’s for and when you’d like it live.</p></div><a className="button" href={mail}>Email Dyvona <ArrowUpRight size={17}/></a></div></div></section>
  </main>
  <footer className="container footer"><a className="brand" href="#top"><img src="/favicon.svg" width="28" height="28" alt=""/>dyvona<span>.</span></a><span>Independent studio · Mumbai, India</span><div><a href="https://www.linkedin.com/company/dyvona/">LinkedIn</a><a href="https://github.com/somildholakia">GitHub</a><a href="https://portfolio.dyvona.in/">Founder portfolio</a></div></footer>
 </>;
}
createRoot(document.getElementById('root')).render(<App/>);
