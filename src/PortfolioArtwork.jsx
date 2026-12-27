import React from 'react';

// These are conceptual illustrations, not fabricated screenshots.
function Diagram({type}) {
 const car=<><path d="M39 108 L75 78 L150 67 L201 80 L240 108 L267 117 L267 135 L244 142 L42 142 L25 129 L25 116 Z" fill="currentColor" opacity=".27" stroke="currentColor" strokeWidth="2"/><path d="M79 79 L100 72 L152 71 L188 82 L199 99 L66 99 Z" fill="#172337" stroke="currentColor" strokeWidth="2"/><circle cx="72" cy="139" r="19" fill="#132032" stroke="currentColor" strokeWidth="3"/><circle cx="224" cy="139" r="19" fill="#132032" stroke="currentColor" strokeWidth="3"/><circle cx="72" cy="139" r="8" fill="currentColor" opacity=".6"/><circle cx="224" cy="139" r="8" fill="currentColor" opacity=".6"/><path d="M44 114 L67 114 M232 113 L252 117" stroke="#f6de93" strokeWidth="4" strokeLinecap="round"/></>;
 const base=<><defs><pattern id={'grid-'+type} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0 H0 V24" fill="none" stroke="currentColor" opacity=".08"/></pattern></defs><rect width="320" height="190" fill={'url(#grid-'+type+')'}/></>;
 if(type==='race') return <svg viewBox="0 0 320 190" aria-hidden="true">{base}<path d="M40 25 H215 L281 89 V168 H115 L39 106Z" fill="none" stroke="currentColor" strokeWidth="28" strokeLinejoin="round" opacity=".1"/><path d="M40 25 H215 L281 89 V168 H115 L39 106Z" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="7 9" strokeLinejoin="round" opacity=".7"/>{[ [40,25],[215,25],[281,89],[281,168],[115,168] ].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="8" fill="#0f182a" stroke="currentColor" strokeWidth="2"/>)}<g transform="translate(53 28) scale(.7)">{car}</g><circle cx="188" cy="36" r="3" fill="#d8f6f2"/></svg>;
 if(type==='render')return <svg viewBox="0 0 320 190" aria-hidden="true">{base}<ellipse cx="160" cy="141" rx="140" ry="35" fill="currentColor" opacity=".08" stroke="currentColor" strokeDasharray="5 5"/><g transform="translate(13 4)">{car}</g><path d="M18 24 H70 M18 24 V49 M302 24 H250 M302 24 V49 M18 166 H70 M18 166 V143 M302 166 H250 M302 166 V143" stroke="currentColor" opacity=".55" strokeWidth="2"/><path d="M160 24 v18 m-9 -9 h18" stroke="currentColor" opacity=".5"/></svg>;
 if(type==='agents')return <svg viewBox="0 0 320 190" aria-hidden="true">{base}{[[60,48],[260,48],[60,140],[260,140]].map(([x,y],i)=><g key={i}><path d={'M160 95 L'+x+' '+y} stroke="currentColor" opacity=".4" strokeWidth="2" strokeDasharray="5 4"/><rect x={x-23} y={y-23} width="46" height="46" rx="12" fill="#172337" stroke="currentColor" strokeWidth="2"/><circle cx={x} cy={y} r="9" fill="currentColor" opacity=".5"/><circle cx={x} cy={y} r="3" fill="currentColor"/></g>)}<circle cx="160" cy="95" r="36" fill="#142736" stroke="currentColor" strokeWidth="2"/><circle cx="160" cy="95" r="25" fill="currentColor" opacity=".22"/><path d="M147 95 l8 8 18 -18" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>;
 if(type==='learning')return <svg viewBox="0 0 320 190" aria-hidden="true">{base}<rect x="41" y="30" width="238" height="130" rx="15" fill="#152339" stroke="currentColor" strokeWidth="2"/><rect x="51" y="40" width="47" height="110" rx="8" fill="currentColor" opacity=".15"/>{[0,1,2].map(i=><g key={i}><rect x="115" y={48+i*35} width="140" height="27" rx="7" fill="currentColor" opacity=".12"/><path d={'M129 '+(61+i*35)+'H211'} stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".75"/><circle cx="239" cy={61+i*35} r="5" fill="currentColor"/></g>)}</svg>;
 return <svg viewBox="0 0 320 190" aria-hidden="true">{base}<rect x="47" y="33" width="226" height="124" rx="12" fill="#172337" stroke="currentColor" strokeWidth="2"/>{[0,1,2].map(i=><g key={i}><rect x={60+i*68} y="49" width="57" height="50" rx="8" fill="currentColor" opacity=".12"/><circle cx={89+i*68} cy="74" r="17" stroke="currentColor" strokeWidth="3" fill="none" opacity=".7"/><path d={'M'+(65+i*68)+' 115 h46 M'+(65+i*68)+' 128 h31'} stroke="currentColor" opacity=".7" strokeLinecap="round" strokeWidth="3"/></g>)}</svg>;
}

export default function ProjectArtwork({project}) {
 if(project.art==='guaguau') return <figure className="project-art screenshot-art" aria-label="Capturas reales de la versión web de prueba de Guaguau">
   <div className="device-grid">
    <img src="/guaguau-carrera-lateral.webp" alt="Guaguau salta una manzana en una pista con paisaje y árboles 3D" width="390" height="844" loading="lazy"/>
    <img src="/guaguau-carrera-frontal.webp" alt="Carrera de frente con tres caminos, una fresa y controles táctiles" width="390" height="844" loading="lazy"/>
   </div>
   <figcaption>Capturas reales · versión de prueba</figcaption>
 </figure>;
 return <figure className={'project-art diagram-art '+project.color}>
  <Diagram type={project.art}/><figcaption>Ilustración conceptual</figcaption>
 </figure>;
}
