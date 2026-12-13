import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './App.css';
import retratoProfesional from './retrato-profesional.webp';

const github = 'https://github.com/Jesus-007-cmd';
const linkedin = 'https://www.linkedin.com/in/jesus-antonio-gutierrez-68a9b36b/';
const cv = '/cv-jesus-gutierrez.pdf';

const projects = [
  {code:'01', name:'NeoLearnHub', role:'Educación', kind:'Demo web', color:'blue', stack:['Next.js','TypeScript','React'], description:'Plataforma de estudio con cuestionarios bilingües, explicaciones paso a paso y audio educativo.', url:'https://neolearnhub.netlify.app/'},
  {code:'02', name:'MyChef', role:'Aplicaciones', kind:'Demo web', color:'orange', stack:['React','Vite','Netlify'], description:'Menú interactivo, carrito y selección de mesas. Los pedidos y reservas son simulados.', url:'https://restaurante-react-apl.netlify.app/'},
  {code:'03', name:'ElephanthIA', role:'Educación', kind:'Investigación en curso', color:'pink', stack:['IA aplicada','Diseño de agentes'], description:'Proyecto doctoral de aprendizaje adaptativo: diagnóstico, tutoría, evaluación y retención. El piloto aún no está desplegado.'},
  {code:'04', name:'CRUD Brigadas', role:'Retos', kind:'Ejercicio público', color:'green', stack:['JavaScript','CRUD'], description:'Ejercicio de altas, consultas, modificaciones y bajas de registros.', url:'https://jesus-007-cmd.github.io/8CRUD_BRIGADAS/'},
  {code:'05', name:'Persistencia local', role:'Retos', kind:'Ejercicio público', color:'blue', stack:['JavaScript','localStorage'], description:'Reto de manejo de datos en el navegador con almacenamiento local.', url:'https://jesus-007-cmd.github.io/Eliminacion-de-LocalStorage/'},
  {code:'06', name:'Dashboard de criptomonedas', role:'Retos', kind:'Reto colaborativo', color:'orange', stack:['JavaScript','Visualización'], description:'Práctica colaborativa que presenta precios y gráficas. No es una herramienta de inversión.', url:'https://jesus-007-cmd.github.io/Dashboard-de-Cryptos/'}
];
const nav = [['/','Inicio'],['/Portafolio','Proyectos'],['/Acercademi','Sobre mí'],['/Curriculum','Currículum']];

function Tag({children}) {return <span className="tag">{children}</span>;}
function Button({to, href, children, primary=false, download=false}) {
 const className = 'button' + (primary ? ' primary' : '');
 if (to) return <Link className={className} to={to}>{children}</Link>;
 return <a className={className} href={href} download={download || undefined}
   {...(href.startsWith('https://') ? {target:'_blank', rel:'noreferrer'} : {})}>{children}</a>;
}
function Artwork({project}) {
 return <div className={'art '+project.color} aria-hidden="true">
   <div className="art-grid"/><div className="art-index">{project.code}</div>
   <div className="art-window"><div className="art-lights">•••</div><div className="art-layout">
   <span/><div><b/><b/><b/></div></div></div>
 </div>;
}
function Card({project:p}) {return <article className="project">
 <Artwork project={p}/>
 <div className="project-body"><p className="overline">{p.kind}</p><h3>{p.name}</h3><p>{p.description}</p>
 <div className="tags">{p.stack.map(s=><Tag key={s}>{s}</Tag>)}</div>
 {p.url ? <a className="project-link" href={p.url} target="_blank" rel="noreferrer" aria-label={'Abrir '+p.name+' en otra pestaña'}>Abrir {p.role==='Retos'?'reto':'demo'} <span aria-hidden="true">↗</span></a>
 : <span className="project-link quiet">Sin demo pública</span>}
 </div></article>;}
function Projects({compact=false}) {
 const [category,setCategory]=useState('Todo');
 const shown=compact?projects.slice(0,3):projects.filter(p=>category==='Todo'||p.role===category);
 return <section className={compact?'section':'section page'} aria-labelledby="project-title">
   <p className="overline">Proyectos y prácticas</p><h2 id="project-title">{compact?'Trabajo seleccionado':'Portafolio'}</h2>
   <p className="intro">Aplicaciones, investigación y retos. Aquí solo aparecen las piezas que puedo compartir.</p>
   {!compact&&<div className="filters" aria-label="Filtrar proyectos">{['Todo','Aplicaciones','Educación','Retos'].map(f=><button key={f} type="button" aria-pressed={f===category} onClick={()=>setCategory(f)}>{f}</button>)}</div>}
   <div className="projects">{shown.map(p=><Card key={p.code} project={p}/>)}</div>
   {compact&&<div className="actions"><Button to="/Portafolio">Ver todos los proyectos →</Button></div>}
 </section>;
}
function Home(){return <>
 <section className="hero" aria-labelledby="hero-title">
 <div><p className="overline">Ingeniero en Sistemas · Delicias, Chihuahua</p>
 <h1 id="hero-title">Jesús Antonio<br/><span>Gutiérrez Aguilar</span></h1>
 <p className="lead">Desarrollo aplicaciones web y automatizo tareas que le quitan tiempo a los equipos.</p>
 <div className="actions"><Button to="/Portafolio" primary>Ver proyectos →</Button><Button href={cv} download>Descargar CV ↓</Button></div></div>
 <div className="hero-panel"><p className="overline">Mi perfil</p><div className="hero-initials" aria-hidden="true">JG<span>.</span></div>
 <div className="panel-bottom"><span>Desarrollo full stack</span><span>Automatización</span><span>IA aplicada</span></div></div>
 </section>
 <section className="stats" aria-label="Resumen de trayectoria"><div><strong>15 años</strong><span>de trayectoria en Telcel</span></div><div><strong>Desde 2023</strong><span>desarrollo web y móvil independiente</span></div><div><strong>9.89/10</strong><span>promedio de maestría en UNIR</span></div></section>
 <Projects compact/>
 </>;}
const career=[
 ['Servicio técnico · Telcel','Desde 2011','Diagnóstico, documentación y mejora de procesos en telecomunicaciones. Automatización de reportes y controles en Excel y VBA.'],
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
function Timeline({data}) {return <div className="timeline">{data.map(([title,period,summary])=><article key={title}><p className="overline">{period}</p><h3>{title}</h3><p>{summary}</p></article>)}</div>;}
function About(){return <section className="page section">
 <p className="overline">Sobre mí</p><h1>Del diagnóstico al desarrollo.</h1>
 <p className="lead">Trabajo en servicio técnico en Telcel y hago desarrollo web y móvil de manera independiente. La docencia me enseñó a explicar lo complejo en pasos que se pueden poner a prueba.</p>
 <figure className="portrait-card">
   <img src={retratoProfesional} width="600" height="800" alt="Retrato profesional de Jesús Antonio Gutiérrez Aguilar" />
   <figcaption><p className="overline">Ingeniero en Sistemas</p><strong>Jesús Antonio Gutiérrez Aguilar</strong><p>Delicias, Chihuahua</p></figcaption>
 </figure>
 <Timeline data={career}/>
 <div className="about-note"><h2>Fuera de la pantalla</h2><p>Practico artes marciales. Me gusta lo que enseñan sobre constancia: repetir, ajustar y volver a intentar.</p></div>
 </section>;}
function Resume(){return <section className="page section">
 <p className="overline">Trayectoria y formación</p><h1>Currículum</h1>
 <p className="lead">Desarrollo full stack, automatización e IA aplicada.</p>
 <div className="actions"><Button href={cv} download primary>Descargar CV en PDF ↓</Button><Button href={linkedin}>Perfil de LinkedIn ↗</Button></div>
 <h2>Experiencia</h2><Timeline data={career}/><h2>Formación y certificaciones</h2><Timeline data={education}/>
 <h2>Tecnologías</h2><div className="tags">{['React','Next.js','TypeScript','React Native','Node.js','Python / Django','SQL','GitHub','Netlify','Excel / VBA'].map(s=><Tag key={s}>{s}</Tag>)}</div>
 </section>;}
export default function App(){
 const {pathname}=useLocation();
 const path=pathname.replace(/\/$/,'').toLowerCase();
 useEffect(()=>{window.scrollTo(0,0);const names={'/portafolio':'Proyectos','/acercademi':'Sobre mí','/curriculum':'Currículum'};document.title=(names[path]?names[path]+' | ':'')+'Jesús Antonio Gutiérrez Aguilar';},[path]);
 const body = path==='/portafolio'?<Projects key={path}/>:path==='/acercademi'?<About/>:path==='/curriculum'?<Resume/>:<Home/>;
 return <><a className="skip" href="#contenido">Saltar al contenido</a>
 <header className="header"><div className="header-inner"><Link className="brand" to="/" aria-label="Jesús Gutiérrez, inicio">JG<span>.</span></Link>
 <nav aria-label="Navegación principal">{nav.map(([to,name])=><NavLink key={to} to={to} end={to==='/'}>{name}</NavLink>)}</nav></div></header>
 <main className="wrap" id="contenido">{body}</main>
 <footer className="footer"><div className="wrap footer-inner"><div><strong>Jesús Antonio Gutiérrez Aguilar</strong><p>Delicias, Chihuahua · México</p></div><div className="actions"><Button href={github}>GitHub ↗</Button><Button href={linkedin}>LinkedIn ↗</Button></div></div></footer></>;
}
