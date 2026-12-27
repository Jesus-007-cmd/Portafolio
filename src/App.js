import {useEffect,useState} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import './App.css';
import retratoProfesional from './retrato-profesional.webp';
import ProjectArtwork from './PortfolioArtwork';
import {featured,additional,archive} from './portfolio-projects';

const github='https://github.com/Jesus-007-cmd';
const linkedin='https://www.linkedin.com/in/jes%C3%BAs-antonio-guti%C3%A9rrez-aguilar-68a9b36b/';
const cv='/cv-jesus-gutierrez.pdf';
const nav=[['/','Inicio'],['/Portafolio','Proyectos'],['/Acercademi','Sobre mí'],['/Curriculum','Currículum']];
const technologies=['React','Next.js','TypeScript','JavaScript','React Native / Expo','Node.js','Python / Django','SQL','Git / GitHub','Netlify','WebGL / Three.js','Excel / VBA','Java / POO (experiencia previa)'];
function Tag({children}){return <span className="tag">{children}</span>}
function Button({to,href,children,primary=false,download=false}) {
 const className='button'+(primary?' primary':'');
 if(to)return <Link to={to} className={className}>{children}</Link>;
 return <a className={className} href={href} download={download||undefined} {...(href.startsWith('https://')?{target:'_blank',rel:'noopener noreferrer'}:{})}>{children}</a>;
}
function Tags({items}) {return <div className="tags">{items.map(x=><Tag key={x}>{x}</Tag>)}</div>}
function ProjectVariants({p}){return <details className="project-variants">
 <summary><span>Explorar ediciones ({p.variants.length})</span><span className="variant-toggle" aria-hidden="true">+</span></summary>
 <div className="variant-list">{p.variants.map(v=><div className="variant-item" key={v.url}>
 <a href={v.url} target="_blank" rel="noopener noreferrer" className="text-link">{v.name} ↗</a><p>{v.use}</p>
 {v.extras&&<div className="variant-extras">{v.extras.map(e=><a className="text-link" key={e.url} href={e.url} target="_blank" rel="noopener noreferrer">{e.name} ↗</a>)}</div>}
 </div>)}</div>
 </details>}
function ProjectLinks({p}){return <div className="project-links">
 {p.url&&<a className="project-cta" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={(p.cta||'Abrir demo')+' de '+p.name+' en otra pestaña'}>{p.cta||'Abrir demo'} <span aria-hidden="true">↗</span></a>}
 {p.source&&<a className="text-link" href={p.source} target="_blank" rel="noopener noreferrer" aria-label={'Ver código de '+p.name+' en GitHub'}>Ver código ↗</a>}
 {p.alternate&&<a className="text-link" href={p.alternate} target="_blank" rel="noopener noreferrer" aria-label={p.alternateLabel+' de '+p.name}>{p.alternateLabel} ↗</a>}
 {!p.url&&!p.source&&<span className="quiet">Sin demo pública verificada</span>}
 </div>;}
function ProjectCard({p,index}){return <article className={'project-card project-'+p.id}>
 <ProjectArtwork project={p}/>
 <div className="project-body"><div className="project-kicker"><span className="number">0{index+1}</span><span className="badge"><i/>{p.status}</span></div>
 <h3>{p.name}</h3><p className="project-intro">{p.intro}</p>
 <p className="use"><strong>Caso de uso</strong> {p.use}</p>
 <ul className="feature-list">{p.features.map(x=><li key={x}>{x}</li>)}</ul>
 <Tags items={p.stack}/>
 <ProjectLinks p={p}/>{p.variants&&<ProjectVariants p={p}/>} {p.note&&<p className="project-note">{p.note}</p>}
 </div>
 </article>}
function SmallCard({p}){return <article className="small-card">
 <span className="badge"><i/>{p.status}</span><h3>{p.name}</h3><p>{p.intro}</p>
 <Tags items={p.stack}/><ProjectLinks p={p}/>{p.note&&<p className="project-note">{p.note}</p>}
 </article>}
function Projects({compact=false}){
 const [category,setCategory]=useState('Todo');
 const filter=p=>category==='Todo'||p.category===category||(category==='Netlify'&&Boolean(p.url&&p.url.includes('netlify.app')));
 const shown=compact?featured.slice(0,3):featured.filter(filter);
 const other=additional.filter(filter), early=archive.filter(filter);
 return <section className={'section '+(compact?'':'page')} aria-labelledby="project-title">
 <p className="eyebrow"><span className="dot"/> Proyectos seleccionados</p>
 {compact?<h2 id="project-title">De la idea a la experiencia.</h2>:<h1 id="project-title">Proyectos que puedes explorar.</h1>}
 <p className="section-intro">Aplicaciones reales y prototipos interactivos. Cada caso explica qué problema aborda, qué puede probarse y en qué etapa se encuentra.</p>
 {!compact&&<div className="filters" aria-label="Filtrar proyectos">{['Todo','Juegos','Educación','Aplicaciones','Sitios','Retos','Netlify'].map(f=><button key={f} type="button" aria-pressed={f===category} onClick={()=>setCategory(f)}>{f}</button>)}</div>}
 <div className="featured-grid" aria-live={compact?undefined:'polite'}>{shown.map(p=><ProjectCard key={p.id} p={p} index={featured.indexOf(p)}/>)}</div>
 {compact?<div className="actions"><Button to="/Portafolio">Ver portafolio completo →</Button></div>:<>
 {other.length>0&&<section className="other-section" aria-labelledby="other-title"><div className="section-label"><h2 id="other-title">Otros proyectos</h2><span>Web, comercio y sistemas de gestión</span></div><div className="small-grid">{other.map(p=><SmallCard p={p} key={p.id}/>)}</div></section>}
 <details className="archive" key={category} open={category==='Retos'?true:undefined}>
 <summary><span><span className="eyebrow">Mi recorrido</span><strong>Evolución · primeros proyectos ({early.length})</strong><span className="archive-subtitle">Ejercicios y prototipos que forman parte de mi aprendizaje. Los conservo para mostrar cómo evolucioné.</span></span><span className="archive-toggle" aria-hidden="true">+</span></summary>
 <div className="small-grid archive-grid">{early.map(p=><SmallCard p={p} key={p.id}/>)}{!early.length&&<p className="quiet">No hay proyectos previos para este filtro.</p>}</div></details>
 </>}
 </section>;
}
function Workflow(){return <section className="workflow" aria-labelledby="workflow-title"><div><p className="eyebrow"><span className="dot"/> Cómo trabajo</p><h2 id="workflow-title">IA al servicio de la ingeniería.</h2><p>Uso herramientas de inteligencia artificial para acelerar el prototipado, la revisión de código y las pruebas, con criterio técnico sobre la arquitectura y los resultados.</p></div><div className="workflow-steps">
 <article><span>01</span><h3>Entender</h3><p>Definir el caso de uso, los usuarios y qué necesitamos comprobar.</p></article>
 <article><span>02</span><h3>Construir</h3><p>Interfaces responsivas, integración de APIs y componentes reutilizables.</p></article>
 <article><span>03</span><h3>Verificar</h3><p>Probar flujos, dispositivos y versiones antes de desplegar.</p></article>
 </div></section>}
function Home(){return <>
 <section className="hero" aria-labelledby="hero-title"><div className="hero-copy"><p className="eyebrow"><span className="dot"/> Ingeniería de software · México</p>
 <h1 id="hero-title">Jesús Antonio<br/><span>Gutiérrez Aguilar.</span></h1>
 <p className="hero-role">Desarrollo Full Stack <span>·</span> Automatización <span>·</span> IA aplicada</p>
 <p className="lead">Desarrollo aplicaciones y experiencias interactivas. Transformo ideas en prototipos funcionales, iterando con herramientas de IA, pruebas y un enfoque centrado en las personas.</p>
 <div className="actions"><Button to="/Portafolio" primary>Explorar proyectos →</Button><Button href={cv} download>CV en PDF ↓</Button></div>
 <p className="hero-location">Delicias, Chihuahua, México</p></div>
 <aside className="profile-card"><div className="profile-photo"><img src={retratoProfesional} alt="Retrato profesional de Jesús Antonio Gutiérrez Aguilar" width="600" height="800"/><div className="photo-label">Perfil profesional</div></div><div className="profile-info"><p className="eyebrow">Mi enfoque</p><strong>Resolver. Construir. Mejorar.</strong><div className="profile-tags"><Tag>Interfaces</Tag><Tag>APIs REST</Tag><Tag>Automatización</Tag><Tag>IA generativa</Tag></div></div></aside></section>
 <section className="stats" aria-label="Resumen de trayectoria"><div><strong>15 años</strong><span>en telecomunicaciones y servicio técnico</span></div><div><strong>Desde 2023</strong><span>desarrollo web y móvil independiente</span></div><div><strong>9.89/10</strong><span>promedio de maestría en UNIR</span></div></section>
 <Projects compact/><Workflow/>
 </>}
const career=[
 ['Ingeniería de servicio · Telecomunicaciones','Desde 2011','Diagnóstico, documentación y mejora de procesos técnicos. Automatización de reportes y controles en Excel y VBA.'],
 ['Desarrollo web y móvil · Independiente','Desde 2023','Diseño de interfaces responsivas, integración de APIs y publicación de aplicaciones web.'],
 ['Docencia universitaria','2005–2017','Clases en cinco instituciones, con experiencia en programación, redes y sistemas operativos.']
];
const education=[
 ['Doctorado en Inteligencia Artificial','EducaNexo · En curso','Proyecto de investigación en aprendizaje adaptativo.'],
 ['Maestría en Diseño y Desarrollo de la Interfaz de Usuario Web','UNIR México · Estudios concluidos en 2026','Promedio 9.89/10. Titulación pendiente.'],
 ['Maestría en Ingeniería en Sistemas Computacionales','UACH · 2007–2010','Formación de posgrado en sistemas computacionales.'],
 ['Ingeniería en Sistemas Computacionales','Instituto Tecnológico de Ciudad Delicias · 2000–2005','Formación profesional en ingeniería y desarrollo de sistemas.'],
 ['Critical Career Skills – Generative AI Foundations','Certiport (Pearson VUE) · Certificación','Fundamentos de inteligencia artificial generativa.']
];
function Timeline({data}){return <div className="timeline">{data.map(([title,period,summary])=><article key={title}><p className="eyebrow">{period}</p><h3>{title}</h3><p>{summary}</p></article>)}</div>}
function About(){return <section className="section page"><p className="eyebrow"><span className="dot"/> Sobre mí</p><h1>Del diagnóstico al desarrollo.</h1><p className="lead">Soy ingeniero en sistemas computacionales. Mi trayectoria en telecomunicaciones me enseñó a diagnosticar, documentar y mejorar procesos; la docencia, a explicar lo complejo. En mis proyectos independientes aplico esas habilidades al desarrollo web y móvil.</p><figure className="portrait-card"><img src={retratoProfesional} width="600" height="800" alt="Retrato profesional de Jesús Antonio Gutiérrez Aguilar"/><figcaption><p className="eyebrow">Ingeniero en Sistemas</p><strong>Jesús Antonio Gutiérrez Aguilar</strong><p>Delicias, Chihuahua · México</p></figcaption></figure><h2>Experiencia</h2><Timeline data={career}/><div className="about-note"><h2>Fuera de la pantalla</h2><p>Practico artes marciales. Me gusta lo que enseñan sobre constancia: repetir, ajustar y volver a intentar.</p></div><Workflow/></section>}
function Resume(){return <section className="section page"><p className="eyebrow"><span className="dot"/> Trayectoria y formación</p><h1>Currículum</h1><p className="lead">Desarrollo full stack, automatización e IA aplicada.</p><div className="actions"><Button href={cv} download primary>Descargar CV en PDF ↓</Button><Button href={linkedin}>Perfil de LinkedIn ↗</Button></div><h2>Experiencia</h2><Timeline data={career}/><h2>Formación y certificaciones</h2><Timeline data={education}/><h2>Tecnologías</h2><Tags items={technologies}/><p className="quiet language-note">Español nativo. Inglés de lectura técnica; conversación en desarrollo.</p><Button to="/Portafolio">Ver proyectos y demostraciones →</Button></section>}
export default function App(){
 const {pathname}=useLocation();const path=pathname.replace(/\/$/,'').toLowerCase();
 useEffect(()=>{window.scrollTo(0,0);const names={'/portafolio':'Proyectos','/acercademi':'Sobre mí','/curriculum':'Currículum'};document.title=(names[path]?names[path]+' | ':'')+'Jesús Antonio Gutiérrez Aguilar';},[path]);
 const body=path==='/portafolio'?<Projects key={path}/>:path==='/acercademi'?<About/>:path==='/curriculum'?<Resume/>:<Home/>;
 return <><a className="skip" href="#contenido">Saltar al contenido</a><header className="header"><div className="header-inner"><Link className="brand" to="/" aria-label="Jesús Gutiérrez, inicio"><span className="brand-mark">JG<span>.</span></span><span className="brand-name">PORTAFOLIO</span></Link><nav aria-label="Navegación principal">{nav.map(([to,name])=><NavLink key={to} to={to} end={to==='/'}>{name}</NavLink>)}</nav></div></header>
 <main className="wrap" id="contenido">{body}</main><footer className="footer"><div className="wrap footer-inner"><div><strong>Jesús Antonio Gutiérrez Aguilar</strong><p>Delicias, Chihuahua · México</p></div><div className="actions"><Button href={github}>GitHub ↗</Button><Button href={linkedin}>LinkedIn ↗</Button></div></div></footer></>
}
