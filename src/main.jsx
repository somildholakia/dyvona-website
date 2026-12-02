import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Braces, Check, Globe2, Layers3, Menu, X } from 'lucide-react';
import demos from './demos.json';
import './style.css';

const mail = 'mailto:somil@dyvona.in?subject=New%20Dyvona%20project';
const filters = ['All work', 'Industry demos', 'Studio products'];
const products = [
  {name:'CodeMeet', sector:'Collaboration software', description:'A workspace for video meetings, screen sharing, live coding and chat.', url:'https://codemeet.dyvona.in/', image:'/projects/codemeet.jpg'},
  {name:'WanderSite', sector:'Travel discovery', description:'Browse stays, save places and plan shared travel itineraries.', url:'https://practice-project-p5ge.onrender.com/listings', image:'/projects/wandersite.jpg'},
  {name:'Mahnwa Flow', sector:'Creative software', description:'A browser-based studio for illustrated stories, scene timelines and animated video.', url:'https://mahnwa-flow.onrender.com/', image:'/projects/manhwa-flow.jpg'}
];
const services = [
  { name:'Launch website', icon:Globe2, price:'₹9,999', text:'A focused landing page for a new business, product or idea.', features:['Responsive design','Clear enquiry path','Basic technical SEO'] },
  { name:'Business website', icon:Layers3, price:'₹19,999', text:'A multi-page website that makes your services easier to find and enquire about.', features:['Custom page layouts','Service and content pages','Enquiry workflow'] },
  { name:'Web app or MVP', icon:Braces, price:'₹39,999', text:'Working software for a product idea or a workflow your team needs to improve.', features:['Dashboards and workflows','Scope-based integrations','Testing and handover'] }
];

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
    <div className="project-copy"><div className="project-meta"><span>{p.sector}</span><span>{p.demo?'Industry demo':'Studio product'}</span></div>
    <h3>{p.name}</h3><p>{p.description}</p>
    <a href={p.url} target="_blank" rel="noreferrer" className="project-link">{label}<ArrowUpRight size={15}/></a></div>
  </article>;
}
function App(){
 const [menu,setMenu] = useState(false);
 const [filter,setFilter] = useState(filters[0]);
 const projects = [...demos.map(x=>({...x,demo:true})), ...products];
 const visible = projects.filter(x=>filter===filters[0] || (filter===filters[1] ? x.demo : !x.demo));
 const heroProjects = [demos.find(x=>x.image),demos.slice(1).find(x=>x.image)].filter(Boolean);
 const showcase=heroProjects.length===2?heroProjects:[products[0],products[1]];
 return <>
  <a className="skip" href="#main">Skip to content</a>
  <header className="header"><div className="container header-row">
   <a className="brand" href="#top" aria-label="Dyvona home"><img src="/favicon.svg" width="32" height="32" alt=""/>dyvona<span>.</span></a>
   <button className="menu" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="nav" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
   <nav id="nav" aria-label="Main navigation" className={menu?'open':''}><a onClick={()=>setMenu(false)} href="#work">Work</a><a onClick={()=>setMenu(false)} href="#services">Services</a><a onClick={()=>setMenu(false)} href="#process">Process</a><a onClick={()=>setMenu(false)} className="button small" href="#contact">Start a project <ArrowUpRight size={16}/></a></nav>
  </div></header>
  <main id="main">
   <section id="top" className="hero"><div className="container hero-grid">
    <div className="hero-copy"><span className="kicker"><i/> Independent web & software studio</span>
      <h1>Software built <em>around your business.</em></h1>
      <p>From the first page customers see to the tools your team uses every day. Dyvona designs and builds websites, web apps and MVPs.</p>
      <div className="actions"><a className="button" href="#work">Explore the demos <ArrowDown size={17}/></a><a className="button outline" href="#contact">Tell us what you need <ArrowUpRight size={17}/></a></div>
    </div>
    <div className="hero-stage" aria-hidden="true">
      <svg className="rings" viewBox="0 0 530 440" fill="none"><circle cx="280" cy="210" r="150"/><circle cx="280" cy="210" r="188"/><circle cx="280" cy="210" r="224"/><path d="M0 211h530M280 0v440"/></svg>
      <span className="stage-tag">DYVONA&nbsp; / &nbsp;DEMO LAB</span>
      {showcase.map((p,i)=> <div key={p.name} className={'hero-shot shot-'+i}><div className="browser-bar"><i/><i/><i/><span>{p.name}</span></div><img src={p.image} alt="" width="1440" height="900" fetchPriority={i===0?'high':'auto'}/></div>)}
      <span className="stage-note">BUILT TO BE TRIED <span>✦</span></span>
    </div>
   </div></section>
   <section className="work" id="work"><div className="container">
    <div className="section-head"><div><span className="kicker"><i/> Portfolio</span><h2>Try the work.</h2></div><p>Open an interactive industry demo or explore a product built by Dyvona. These are studio builds, not customer case studies.</p></div>
    <div className="filter-row" aria-label="Filter projects">{filters.map(f=><button type="button" onClick={()=>setFilter(f)} aria-pressed={f===filter} key={f}>{f}</button>)}<span className="count" role="status">{visible.length} {visible.length===1?'project':'projects'}</span></div>
    <div className="projects">{visible.map(p=><ProjectCard project={p} key={p.name}/>)}</div>
   </div></section>
   <section className="services" id="services"><div className="container">
    <div className="section-head"><div><span className="kicker"><i/> Services</span><h2>Choose a starting point.</h2></div><p>We agree on what to build, what it costs, and how you’ll know it’s ready before development starts.</p></div>
    <div className="service-grid">{services.map(s=><article className="service" key={s.name}><s.icon size={28}/><h3>{s.name}</h3><p>{s.text}</p><div className="price"><span>From</span> {s.price}</div><ul>{s.features.map(f=><li key={f}><Check size={15}/>{f}</li>)}</ul><a href="#contact">Discuss this project <ArrowRight size={17}/></a></article>)}</div>
    <p className="fineprint">Prices are indicative, not fixed quotes. Domain, hosting, third-party fees and ongoing support are quoted separately when applicable.</p>
   </div></section>
   <section className="process" id="process"><div className="container process-grid">
    <div><span className="kicker"><i/> The process</span><h2>Know what’s happening at every step.</h2></div>
    <ol>{[['Scope together','We pin down who it’s for, the core workflow, what’s included and what can wait.'],['Review working builds','You can try the important screens and give feedback before launch.'],['Test and hand over','We check the agreed workflows, launch and document what you’ll need to run it.']].map(([title,t])=><li key={title}><h3>{title}</h3><p>{t}</p></li>)}</ol>
   </div></section>
   <section className="contact" id="contact"><div className="container"><div className="contact-panel"><div><span className="kicker"><i/> Work with Dyvona</span><h2>What are you building?</h2><p>Tell us what it needs to do, who it’s for and when you’d like it live.</p></div><a className="button" href={mail}>Email Dyvona <ArrowUpRight size={17}/></a></div></div></section>
  </main>
  <footer className="container footer"><a className="brand" href="#top"><img src="/favicon.svg" width="28" height="28" alt=""/>dyvona<span>.</span></a><span>Independent studio · Mumbai, India</span><div><a href="https://www.linkedin.com/company/dyvona/">LinkedIn</a><a href="https://github.com/somildholakia">GitHub</a></div></footer>
 </>;
}
createRoot(document.getElementById('root')).render(<App/>);
