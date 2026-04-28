// ─── DATA ─────────────────────────────────────────────────────────────────
const UNITS=[{id:'consulta',name:'CONSULTA',color:'#C9A84C',chip:'chip-consulta'},{id:'invermatch',name:'INVERMATCH',color:'#3B82F6',chip:'chip-invermatch'},{id:'forta',name:'FORTA',color:'#8B5CF6',chip:'chip-forta'},{id:'conterra',name:'CONTERRA',color:'#F97316',chip:'chip-conterra'},{id:'development',name:'DEVELOPMENT',color:'#22C55E',chip:'chip-development'},{id:'academy',name:'ACADEMY',color:'#EF4444',chip:'chip-academy'}];
const PROJECTS_DATA=[{name:'Torre Cima GDL',sub:'Residencial Premium',unit:'consulta',resp:'Pepe Limón',prog:78,color:'b',status:'active',tir:'22.1%',city:'GDL'},{name:'Parque Logístico Norte',sub:'Industrial / Nearsh.',unit:'development',resp:'David Lobatos',prog:45,color:'g',status:'active',tir:'18.4%',city:'CDMX'},{name:'Plaza Montejo',sub:'Comercial',unit:'forta',resp:'Pepe Limón',prog:15,color:'',status:'new-proj',tir:'15.0%',city:'MID'},{name:'Distrito Valle Norte',sub:'Uso Mixto',unit:'consulta',resp:'Óscar G.',prog:8,color:'b',status:'new-proj',tir:'19.5%',city:'MTY'},{name:'Bosque Residencial',sub:'Residencial',unit:'development',resp:'David Lobatos',prog:62,color:'g',status:'active',tir:'17.2%',city:'ZAP'},{name:'Centro Empresarial Baj.',sub:'Corporativo',unit:'forta',resp:'Lisi M.',prog:30,color:'',status:'review',tir:'16.8%',city:'LEÓ'},{name:'Invermatch Fund I',sub:'Fondo de inversión',unit:'invermatch',resp:'Óscar G.',prog:55,color:'b',status:'active',tir:'21.0%',city:'GRP'},{name:'Tierra Tlajomulco',sub:'Captación predio',unit:'conterra',resp:'Gustavo P.',prog:20,color:'',status:'review',tir:'—',city:'GDL'},{name:'Curso ModelFin Q2',sub:'Formación online',unit:'academy',resp:'Lisi M.',prog:90,color:'g',status:'active',tir:'—',city:'Online'}];
const KANBAN_DATA={backlog:[{title:'Estudio vocación predio Zapopan Norte',unit:'conterra',tag:'Análisis',assignee:'GP',due:'12 May',dueClass:'ok'},{title:'Actualizar plantilla modelo financiero',unit:'consulta',tag:'Docs',assignee:'AL',due:'15 May',dueClass:'ok'},{title:'Onboarding agente RE/MAX Monterrey',unit:'academy',tag:'Formación',assignee:'LM',due:'8 May',dueClass:'soon'}],sprint:[{title:'Cierre fideicomiso Torre Cima',unit:'consulta',tag:'Legal',assignee:'FO',due:'30 Abr',dueClass:'soon'},{title:'Due diligence Distrito Valle Norte',unit:'invermatch',tag:'Análisis',assignee:'OG',due:'2 May',dueClass:'soon'},{title:'Módulo modelación financiera Q2',unit:'academy',tag:'Contenido',assignee:'LM',due:'28 Abr',dueClass:'overdue'}],review:[{title:'Prospecto inversión Parque Norte',unit:'development',tag:'Doc',assignee:'PL',due:'29 Abr',dueClass:'soon'},{title:'RACI formalizado todas las unidades',unit:'consulta',tag:'Estructura',assignee:'FO',due:'1 May',dueClass:'soon'}],testing:[{title:'Dashboard Looker Studio v2',unit:'consulta',tag:'Tech',assignee:'IR',due:'27 Abr',dueClass:'overdue'},{title:'Integración Monday.com — Conterra',unit:'conterra',tag:'Tech',assignee:'IR',due:'5 May',dueClass:'ok'}],done:[{title:'Organigrama matricial publicado',unit:'consulta',tag:'Estructura',assignee:'FO',due:'20 Abr',dueClass:'ok'},{title:'Knowledge Core — primeras 10 metodol.',unit:'consulta',tag:'Docs',assignee:'AL',due:'18 Abr',dueClass:'ok'},{title:'Automatización reporte quincenal',unit:'consulta',tag:'Tech',assignee:'IR',due:'15 Abr',dueClass:'ok'}]};
const TEAM_DATA=[{initials:'FO',name:'Fernanda Orozco',role:'CEO',unit:'consulta',color:'#C9A84C',projects:8},{initials:'PL',name:'Pepe Limón',role:'Managing Partner / PMO',unit:'consulta',color:'#C9A84C',projects:12},{initials:'DL',name:'David Lobatos',role:'Dir. Consulta & Dev.',unit:'development',color:'#22C55E',projects:6},{initials:'OG',name:'Óscar González',role:'Dir. Invermatch',unit:'invermatch',color:'#3B82F6',projects:5},{initials:'GP',name:'Gustavo Peña',role:'Dir. Conterra',unit:'conterra',color:'#F97316',projects:4},{initials:'LM',name:'Lisi Morales',role:'Dir. Academy / RE/MAX',unit:'academy',color:'#EF4444',projects:3},{initials:'AL',name:'Aldo Luna',role:'Analista Financiero',unit:'consulta',color:'#8B5CF6',projects:7},{initials:'IR',name:'Irving Ramos',role:'Coordinador Tech',unit:'consulta',color:'#2471A3',projects:5},{initials:'SR',name:'Sara Rodríguez',role:'Analista de Mercado',unit:'consulta',color:'#C9A84C',projects:4},{initials:'MG',name:'Marco García',role:'Coord. Proyectos',unit:'development',color:'#22C55E',projects:3},{initials:'VH',name:'Valeria Herrera',role:'Gerente Ventas FORTA',unit:'forta',color:'#8B5CF6',projects:2},{initials:'JM',name:'Jorge Méndez',role:'Agente RE/MAX Senior',unit:'academy',color:'#EF4444',projects:2}];
const OKR_DATA=[{num:'O1',pct:85,fillClass:'g',title:'Escalar la capacidad de gestión de proyectos sin incrementar la dependencia directiva',owner:'Pepe Limón · Managing Partner',krs:[{text:'100% de proyectos activos con Responsable PMO asignado y autoridad documentada',pct:100},{text:'Reducir tiempo de aprobación de gastos operativos de 48h a menos de 4h',pct:80},{text:'Implementar Kanban en Monday.com en 5 de 6 unidades antes del 30 de abril',pct:83}]},{num:'O2',pct:72,fillClass:'',title:'Convertir el conocimiento tácito de socios en activos documentados del grupo',owner:'David Lobatos · Dir. Consulta',krs:[{text:'Documentar 10 metodologías críticas en Knowledge Core (vocación, modelo financiero, due diligence)',pct:100},{text:'Cada proyecto activo genera su ficha de lecciones aprendidas al cierre',pct:45},{text:'Consulta Academy formaliza 3 programas internos para mandos medios',pct:67}]},{num:'O3',pct:40,fillClass:'r',title:'Cerrar la brecha de recompensas entre la percepción directiva y la operativa',owner:'Fernanda Orozco · CEO',krs:[{text:'Diseñar y publicar el esquema de incentivos por proyecto antes del 15 de mayo',pct:60},{text:'Elevar índice de satisfacción de recompensas de 2.0 a 3.5 antes del cierre de Q2',pct:10},{text:'100% de colaboradores con plan de carrera visible en el sistema',pct:25}]},{num:'O4',pct:90,fillClass:'g',title:'Lograr adopción efectiva de Monday.com como sistema operativo del grupo',owner:'Irving Ramos · Coord. Tech',krs:[{text:'Integrar Conterra a Monday.com (actualmente en Excel) antes del 10 de mayo',pct:70},{text:'Reducir tiempo de reporte quincenal de 90 min a menos de 15 min por gerente',pct:100},{text:'Dashboard ejecutivo Looker Studio operando con datos en tiempo real',pct:95}]}];
const KNOWLEDGE_DATA=[{icon:'📊',title:'Metodología de Modelación Financiera',desc:'Estructura del modelo financiero tipo Consulta: supuestos, TIR, VPN, flujos y sensibilidad.',badge:'Core',badgeColor:'rgba(201,168,76,0.15)',badgeText:'#C9A84C',author:'AL',authorBg:'#8B5CF6',date:'Abr 2026',borderColor:'#C9A84C'},{icon:'🗺️',title:'Análisis de Vocación — Metodología Consulta',desc:'Proceso de 5 etapas para determinar el uso óptimo de un predio: análisis físico, mercado, legal.',badge:'Core',badgeColor:'rgba(201,168,76,0.15)',badgeText:'#C9A84C',author:'DL',authorBg:'#22C55E',date:'Mar 2026',borderColor:'#C9A84C'},{icon:'⚖️',title:'Estructuración de Fideicomisos',desc:'Guía para la constitución de fideicomisos en proyectos de desarrollo inmobiliario en México.',badge:'Legal',badgeColor:'rgba(59,130,246,0.15)',badgeText:'#3B82F6',author:'PL',authorBg:'#C9A84C',date:'Feb 2026',borderColor:'#3B82F6'},{icon:'📋',title:'Protocolo de Due Diligence para Inversores',desc:'Checklist y proceso de validación para proyectos presentados a Invermatch.',badge:'Invermatch',badgeColor:'rgba(59,130,246,0.15)',badgeText:'#3B82F6',author:'OG',authorBg:'#3B82F6',date:'Abr 2026',borderColor:'#3B82F6'},{icon:'🏗️',title:'Supervisión de Obra — Puntos de Control',desc:'Hitos obligatorios de revisión en proyectos de desarrollo: cimentación, estructura, acabados.',badge:'Técnico',badgeColor:'rgba(34,197,94,0.15)',badgeText:'#22C55E',author:'MG',authorBg:'#22C55E',date:'Mar 2026',borderColor:'#22C55E'},{icon:'🤝',title:'Estrategia de Master Brokerage Premium',desc:'Segmentación, canales y protocolo de atención para clientes institucionales y NSE A/B.',badge:'FORTA',badgeColor:'rgba(139,92,246,0.15)',badgeText:'#8B5CF6',author:'VH',authorBg:'#8B5CF6',date:'Abr 2026',borderColor:'#8B5CF6'},{icon:'🌐',title:'Perfil del Comprador Premium 2026',desc:'Análisis de segmentos NSE A/B: comportamiento, decisión de compra y canales digitales.',badge:'Mercado',badgeColor:'rgba(249,115,22,0.15)',badgeText:'#F97316',author:'SR',authorBg:'#C9A84C',date:'Abr 2026',borderColor:'#F97316'},{icon:'🎓',title:'Programa de Inducción Matricial',desc:'Manual para nuevos colaboradores: cómo funciona la doble línea de reporte y la PMO.',badge:'Academy',badgeColor:'rgba(239,68,68,0.15)',badgeText:'#EF4444',author:'LM',authorBg:'#EF4444',date:'Abr 2026',borderColor:'#EF4444'},{icon:'📈',title:'Indicadores Clave — Dashboard Ejecutivo',desc:'Definición y fórmula de los 24 KPIs del grupo: portafolio, avance, OKRs, satisfacción.',badge:'Gestión',badgeColor:'rgba(201,168,76,0.15)',badgeText:'#C9A84C',author:'IR',authorBg:'#2471A3',date:'Abr 2026',borderColor:'#C9A84C'}];
const METHOD_STEPS=[{num:'01',icon:'🔍',title:'Captación del Proyecto',desc:'Identificación del predio o proyecto. Primer contacto con desarrollador o propietario.',tools:['Monday.com','Conterra DB','CRM']},{num:'02',icon:'🗺️',title:'Análisis de Vocación',desc:'Estudio de uso óptimo del suelo: análisis físico, normativo, de mercado y financiero.',tools:['Metodología Core','Excel Modelo','GIS']},{num:'03',icon:'📊',title:'Modelo Financiero',desc:'Construcción del modelo: supuestos, flujos, TIR, VPN, sensibilidades y punto de equilibrio.',tools:['Plantilla CF','Aldo Luna','Excel']},{num:'04',icon:'💼',title:'Estructuración Legal',desc:'Fideicomiso, permisos, regularización y certeza jurídica. Coordinación con notarios.',tools:['Guía Fideicomisos','Abogados externos']},{num:'05',icon:'🚀',title:'Lanzamiento Comercial',desc:'Estrategia de precio, segmentación, canales y materiales. Master Brokerage o RE/MAX.',tools:['FORTA','RE/MAX Family','CRM']},{num:'06',icon:'🏗️',title:'Ejecución y Supervisión',desc:'Seguimiento de obra, puntos de control, reportes de avance y gestión de riesgos.',tools:['Monday.com','Kanban PMO','Looker Studio']},{num:'07',icon:'📋',title:'Cierre y Lecciones',desc:'Entrega al cliente, liquidación financiera y documentación en Knowledge Core.',tools:['Knowledge Core','Ficha cierre','Academy']}];
const ACTIVITY_DATA=[{initials:'PL',color:'#C9A84C',text:'<strong>Pepe Limón</strong> aprobó gasto de obra Torre Cima — $180,000 MXN',time:'hace 22 min'},{initials:'AL',color:'#8B5CF6',text:'<strong>Aldo Luna</strong> publicó modelo financiero Distrito Valle Norte en Knowledge Core',time:'hace 1h'},{initials:'OG',color:'#3B82F6',text:'<strong>Óscar G.</strong> cerró due diligence Invermatch Fund I',time:'hace 2h'},{initials:'IR',color:'#2471A3',text:'<strong>Irving Ramos</strong> conectó Looker Studio con Monday.com — dashboard live',time:'hace 3h'},{initials:'SR',color:'#C9A84C',text:'<strong>Sara R.</strong> subió análisis de mercado Q2 GDL al Knowledge Core',time:'ayer 5pm'}];
const MILESTONES=[{date:'28 Abr',text:'<strong>Torre Cima</strong> — Entrega parcial estructura nivel 12'},{date:'30 Abr',text:'<strong>OKR Q2</strong> — Revisión mensual con directores de unidad'},{date:'5 May',text:'<strong>Conterra</strong> — Deadline integración Monday.com'},{date:'15 May',text:'<strong>Incentivos</strong> — Publicación esquema formal para todas las unidades'},{date:'30 Jun',text:'<strong>OKR Q2</strong> — Cierre y evaluación trimestral'}];
const BAR_DATA={mes:[{u:'Consulta',v:42,c:'#C9A84C'},{u:'Invermatch',v:28,c:'#3B82F6'},{u:'FORTA',v:18,c:'#8B5CF6'},{u:'Conterra',v:9,c:'#F97316'},{u:'Dev.',v:24,c:'#22C55E'},{u:'Academy',v:7,c:'#EF4444'}],trim:[{u:'Consulta',v:130,c:'#C9A84C'},{u:'Invermatch',v:82,c:'#3B82F6'},{u:'FORTA',v:55,c:'#8B5CF6'},{u:'Conterra',v:27,c:'#F97316'},{u:'Dev.',v:70,c:'#22C55E'},{u:'Academy',v:21,c:'#EF4444'}],anio:[{u:'Consulta',v:320,c:'#C9A84C'},{u:'Invermatch',v:190,c:'#3B82F6'},{u:'FORTA',v:140,c:'#8B5CF6'},{u:'Conterra',v:68,c:'#F97316'},{u:'Dev.',v:180,c:'#22C55E'},{u:'Academy',v:54,c:'#EF4444'}]};
const RACI_DATA={processes:['Evaluación de proyectos','Aprobación modelo financiero','Asignación de recursos PMO','Contratar personal','Aprobar gastos <$50K','Cierre de proyecto','Publicar en Knowledge Core'],roles:['CEO','Mg. Partner','Dir. Unidad','Resp. PMO','Analista'],matrix:[['A','C','C','R','I'],['A','C','C','R','C'],['I','A','C','R','I'],['A','C','R','I','I'],['I','A','C','R','I'],['C','A','C','R','C'],['I','C','C','R','R']]};
const KPI_CONFIG=[{icon:'🗂',val:'23',label:'Proyectos activos',delta:'↑ 3 este mes',deltaUp:true,bg:'rgba(201,168,76,0.15)',color:'#C9A84C'},{icon:'💰',val:'$847M',label:'Portafolio gestionado',delta:'↑ 12% vs Q1',deltaUp:true,bg:'rgba(34,197,94,0.15)',color:'#22C55E'},{icon:'👥',val:'34',label:'Colaboradores activos',delta:'↑ 4 ingresos',deltaUp:true,bg:'rgba(59,130,246,0.15)',color:'#3B82F6'},{icon:'🎯',val:'72%',label:'OKRs Q2 completados',delta:'↑ 18pts vs Q1',deltaUp:true,bg:'rgba(139,92,246,0.15)',color:'#8B5CF6'},{icon:'⚡',val:'14 min',label:'Tiempo de reporte',delta:'antes: 90 min',deltaUp:false,bg:'rgba(249,115,22,0.15)',color:'#F97316'},{icon:'📚',val:'47',label:'Docs Knowledge Core',delta:'↑ 12 nuevos',deltaUp:true,bg:'rgba(201,168,76,0.15)',color:'#C9A84C'}];
const MATRIX_PEOPLE={consulta:[{i:'FO',c:'#C9A84C',role:'ceo',name:'Fernanda O.'},{i:'PL',c:'#C9A84C',role:'pmo',name:'Pepe Limón'},{i:'DL',c:'#22C55E',role:'director',name:'David L.'},{i:'AL',c:'#8B5CF6',role:'gerente',name:'Aldo L.'},{i:'SR',c:'#C9A84C',role:'gerente',name:'Sara R.'}],invermatch:[{i:'OG',c:'#3B82F6',role:'director',name:'Óscar G.'}],forta:[{i:'VH',c:'#8B5CF6',role:'gerente',name:'Valeria H.'},{i:'PL',c:'#C9A84C',role:'pmo',name:'Pepe Limón'}],conterra:[{i:'GP',c:'#F97316',role:'director',name:'Gustavo P.'}],development:[{i:'DL',c:'#22C55E',role:'director',name:'David L.'},{i:'MG',c:'#22C55E',role:'gerente',name:'Marco G.'}],academy:[{i:'LM',c:'#EF4444',role:'director',name:'Lisi M.'},{i:'JM',c:'#EF4444',role:'gerente',name:'Jorge M.'}]};
const PMO_PROJECTS=['Torre Cima','Parque Norte','Plaza Montejo','Inv. Fund I','Bosque Res.'];

// ─── INIT ─────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded',()=>{
  renderKPIs();renderBarChart('mes');renderActivityList();renderMilestones();
  renderProjects('todos');renderProjFilters();renderKanban();
  renderMatrix();renderRaci();renderKnowledge();renderMethodology();
  renderOKRs();renderTeam();renderIncentives();
});

// ─── NAV ─────────────────────────────────────────────────────────────────
const BREADCRUMBS={dashboard:'Dashboard',projects:'Proyectos',kanban:'Kanban PMO',matrix:'Estructura Matricial',knowledge:'Knowledge Core',methodology:'Metodologías',okrs:'OKRs Q2',team:'Equipo',incentives:'Incentivos'};
function showView(id,el){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('view-'+id)?.classList.add('active');
  if(el)el.classList.add('active');
  document.getElementById('breadcrumb').textContent=BREADCRUMBS[id]||id;
  closeDetail();
}
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('open');}
function toggleNotif(){document.getElementById('notif-panel').classList.toggle('hidden');}
document.addEventListener('click',e=>{
  const p=document.getElementById('notif-panel');
  if(!p.classList.contains('hidden')&&!e.target.closest('.notif-btn')&&!e.target.closest('.notif-panel'))p.classList.add('hidden');
});

// ─── KPIs ─────────────────────────────────────────────────────────────────
function renderKPIs(){
  document.getElementById('kpi-grid').innerHTML=KPI_CONFIG.map(k=>`<div class="kpi-card"><div class="kpi-icon" style="background:${k.bg};color:${k.color}">${k.icon}</div><div class="kpi-body"><div class="kpi-val">${k.val}</div><div class="kpi-label">${k.label}</div><div class="kpi-delta${k.deltaUp?' up':''}">${k.delta}</div></div></div>`).join('');
}

// ─── BAR CHART ────────────────────────────────────────────────────────────
function renderBarChart(period){
  const data=BAR_DATA[period];const max=Math.max(...data.map(d=>d.v));
  document.getElementById('bar-chart').innerHTML=data.map(d=>`<div class="bar-group"><div class="bar" style="height:0%;background:${d.c}" data-val="${d.v}M"></div></div>`).join('');
  document.getElementById('bar-labels').innerHTML=data.map(d=>`<div class="bar-lbl">${d.u}</div>`).join('');
  setTimeout(()=>{document.querySelectorAll('.bar').forEach((b,i)=>{setTimeout(()=>{b.style.height=Math.round((data[i].v/max)*100)+'%';},i*70);});},50);
}
function switchTab(el,period){
  document.querySelectorAll('.ctab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');renderBarChart(period);
}

// ─── ACTIVITY + MILESTONES ─────────────────────────────────────────────────
function renderActivityList(){
  document.getElementById('activity-list').innerHTML=ACTIVITY_DATA.map(a=>`<div class="activity-item"><div class="act-avatar" style="background:${a.color}">${a.initials}</div><div><div class="act-text">${a.text}</div><div class="act-time">${a.time}</div></div></div>`).join('');
}
function renderMilestones(){
  document.getElementById('milestone-list').innerHTML=MILESTONES.map(m=>`<div class="milestone-item"><div class="ms-date">${m.date}</div><div class="ms-text">${m.text}</div></div>`).join('');
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────
function renderProjFilters(){
  const filters=[{id:'todos',label:'Todos'},...UNITS.map(u=>({id:u.id,label:u.name}))];
  document.getElementById('proj-filters').innerHTML=filters.map((f,i)=>`<button class="filter-btn${i===0?' active':''}" onclick="filterP('${f.id}',this)">${f.label}</button>`).join('');
}
function renderProjects(filter){
  const data=filter==='todos'?PROJECTS_DATA:PROJECTS_DATA.filter(p=>p.unit===filter);
  document.getElementById('proj-rows').innerHTML=data.map(p=>{
    const u=UNITS.find(u=>u.id===p.unit);
    const sc=p.status==='active'?'active':p.status==='review'?'review':'new-proj';
    const sl=p.status==='active'?'En desarrollo':p.status==='review'?'En revisión':'Pre-venta';
    return `<div class="pt-row" onclick="openProjectDetail(this)" data-proj='${JSON.stringify(p)}'><div><div class="pt-name">${p.name}</div><div class="pt-sub">${p.sub} · ${p.city}</div></div><div><span class="unit-chip ${u.chip}">${u.name}</span></div><div class="pt-resp">${p.resp}</div><div class="pt-prog"><div class="prog-bar"><div class="prog-fill ${p.color}" style="width:${p.prog}%"></div></div><div class="prog-num">${p.prog}%</div></div><div><span class="status-chip ${sc}">${sl}</span></div><div class="tir-val">${p.tir}</div><div class="pt-action">›</div></div>`;
  }).join('');
}
function filterP(type,btn){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');renderProjects(type);
}
function openProjectDetail(row){
  const p=JSON.parse(row.dataset.proj);const u=UNITS.find(u=>u.id===p.unit);
  document.getElementById('detail-title').textContent=p.name;
  document.getElementById('detail-body').innerHTML=`<div class="detail-section"><div class="detail-section-title">Información general</div><div class="detail-row"><span class="dr-label">Tipo</span><span class="dr-val">${p.sub}</span></div><div class="detail-row"><span class="dr-label">Ciudad</span><span class="dr-val">${p.city}</span></div><div class="detail-row"><span class="dr-label">Unidad</span><span class="dr-val"><span class="unit-chip ${u.chip}">${u.name}</span></span></div><div class="detail-row"><span class="dr-label">Responsable PMO</span><span class="dr-val">${p.resp}</span></div></div><div class="detail-section"><div class="detail-section-title">Financiero</div><div class="detail-row"><span class="dr-label">Avance</span><span class="dr-val">${p.prog}%</span></div><div class="detail-row"><span class="dr-label">TIR proyectada</span><span class="dr-val" style="color:#22C55E">${p.tir}</span></div><div class="detail-row"><span class="dr-label">Estado</span><span class="dr-val">${p.status}</span></div></div><div class="detail-section"><div class="detail-section-title">Progreso</div><div style="height:8px;background:rgba(15,25,60,0.08);border-radius:4px;overflow:hidden;margin-top:8px"><div style="height:100%;width:${p.prog}%;background:${u.color};border-radius:4px"></div></div></div><div style="margin-top:24px"><button class="btn-primary" style="width:100%" onclick="showView('kanban',document.querySelector('[data-view=kanban]'));closeDetail()">Ver en Kanban →</button></div>`;
  openDetail();
}

// ─── KANBAN ───────────────────────────────────────────────────────────────
const COL_META={backlog:{label:'Backlog',accent:'#6B7A99'},sprint:{label:'En Sprint',accent:'#3B82F6'},review:{label:'En Revisión',accent:'#EAB308'},testing:{label:'Testing',accent:'#8B5CF6'},done:{label:'Completado',accent:'#22C55E'}};
function hexRgb(hex){return `${parseInt(hex.slice(1,3),16)},${parseInt(hex.slice(3,5),16)},${parseInt(hex.slice(5,7),16)}`;}
function cardHTML(c,colId,idx){
  const u=UNITS.find(u=>u.id===c.unit)||{color:'#6B7A99',chip:'chip-consulta',name:'—'};
  return `<div class="kanban-card" draggable="true" id="card-${colId}-${idx}" ondragstart="dragStart(event,'${colId}',${idx})" ondragend="dragEnd(event)" style="border-left-color:${u.color}" onclick="openKanbanDetail(this)"><div class="kc-tag" style="background:rgba(${hexRgb(u.color)},0.15);color:${u.color}">${c.tag}</div><div class="kc-title">${c.title}</div><div class="kc-meta"><span class="kc-unit">${u.name}</span><div style="display:flex;align-items:center;gap:6px"><span class="kc-due ${c.dueClass}">📅 ${c.due}</span><div class="kc-assignee">${c.assignee}</div></div></div></div>`;
}
function renderKanban(){
  document.getElementById('kanban-board').innerHTML=Object.keys(COL_META).map(colId=>{
    const meta=COL_META[colId];const cards=KANBAN_DATA[colId]||[];
    return `<div class="kanban-col" id="col-${colId}" ondragover="dragOver(event,this)" ondrop="drop(event,'${colId}')" ondragleave="dragLeave(this)"><div class="kanban-col-header" style="border-top:3px solid ${meta.accent}"><span class="kcol-title">${meta.label}</span><span class="kcol-count">${cards.length}</span></div><div class="kanban-cards" id="cards-${colId}">${cards.map((c,i)=>cardHTML(c,colId,i)).join('')}</div></div>`;
  }).join('');
}
let dragSrc=null;
function dragStart(e,colId,idx){dragSrc={colId,idx};e.target.classList.add('dragging');e.dataTransfer.effectAllowed='move';}
function dragEnd(e){e.target.classList.remove('dragging');}
function dragOver(e,col){e.preventDefault();col.classList.add('drag-over');}
function dragLeave(col){col.classList.remove('drag-over');}
function drop(e,targetCol){
  e.preventDefault();
  document.querySelectorAll('.kanban-col').forEach(c=>c.classList.remove('drag-over'));
  if(!dragSrc||dragSrc.colId===targetCol)return;
  const card=KANBAN_DATA[dragSrc.colId].splice(dragSrc.idx,1)[0];
  KANBAN_DATA[targetCol].push(card);renderKanban();dragSrc=null;
}
function addTask(){
  const title=prompt('Nombre de la nueva tarea:');if(!title)return;
  KANBAN_DATA.backlog.push({title,unit:'consulta',tag:'Nueva',assignee:'—',due:'—',dueClass:'ok'});renderKanban();
}
function openKanbanDetail(el){
  document.getElementById('detail-title').textContent=el.querySelector('.kc-title').textContent;
  document.getElementById('detail-body').innerHTML=`<div class="detail-section"><div class="detail-section-title">Tarea</div><div class="detail-row"><span class="dr-label">Título</span><span class="dr-val">${el.querySelector('.kc-title').textContent}</span></div><div class="detail-row"><span class="dr-label">Etiqueta</span><span class="dr-val">${el.querySelector('.kc-tag').textContent}</span></div><div class="detail-row"><span class="dr-label">Asignado a</span><span class="dr-val">${el.querySelector('.kc-assignee').textContent}</span></div><div class="detail-row"><span class="dr-label">Fecha límite</span><span class="dr-val">${el.querySelector('.kc-due').textContent}</span></div></div><div style="margin-top:16px;padding:14px;background:var(--surface2);border:1px solid var(--border);border-radius:8px;font-size:12px;color:var(--text-mid);line-height:1.6">💡 Arrastra esta tarjeta entre columnas para cambiar su estado.</div>`;
  openDetail();
}

// ─── MATRIX ───────────────────────────────────────────────────────────────
function renderMatrix(){
  let html=`<div class="matrix-grid" style="grid-template-columns:160px repeat(${UNITS.length},1fr) 160px">`;
  html+=`<div class="matrix-cell header-row header-col">Persona / Rol</div>`;
  UNITS.forEach(u=>{html+=`<div class="matrix-cell header-row" style="border-top:3px solid ${u.color}">${u.name}</div>`;});
  html+=`<div class="matrix-cell header-row" style="border-top:3px solid #8B5CF6">PMO</div>`;
  TEAM_DATA.slice(0,8).forEach((person,pi)=>{
    const roleClass=person.role.includes('CEO')?'ceo':person.role.includes('Partner')||person.role.includes('PMO')?'pmo':person.role.includes('Dir.')?'director':'gerente';
    html+=`<div class="matrix-cell header-col"><div class="mc-dot ${roleClass}"></div><div><div style="font-size:12px;font-weight:600;color:var(--text)">${person.name}</div><div class="mc-name">${person.role.split('·')[0].trim()}</div></div></div>`;
    UNITS.forEach(u=>{
      const match=(MATRIX_PEOPLE[u.id]||[]).find(p=>p.i===person.initials);
      if(match){html+=`<div class="matrix-cell intersect"><div class="mc-dot ${match.role}" style="background:${match.c}"></div><span class="mc-name">${match.role==='pmo'?'PMO':match.role==='director'?'Director':'Colaborador'}</span></div>`;}
      else{html+=`<div class="matrix-cell" style="color:var(--border2)">—</div>`;}
    });
    const projs=PMO_PROJECTS.filter((_,i)=>i%3===pi%3).slice(0,2);
    html+=`<div class="matrix-cell intersect" style="font-size:10px;color:var(--text-dim)">${projs.join(', ')||'—'}</div>`;
  });
  html+='</div>';
  document.getElementById('matrix-container').innerHTML=html;
}
function renderRaci(){
  const {processes,roles,matrix}=RACI_DATA;
  let html=`<div class="raci-grid" style="grid-template-columns:200px repeat(${roles.length},1fr)">`;
  html+=`<div class="raci-cell header">Proceso</div>`;roles.forEach(r=>{html+=`<div class="raci-cell header">${r}</div>`;});
  processes.forEach((proc,pi)=>{
    html+=`<div class="raci-cell process">${proc}</div>`;
    matrix[pi].forEach(val=>{
      const cls=val==='R'?'raci-r':val==='A'?'raci-a':val==='C'?'raci-c':'raci-i';
      html+=`<div class="raci-cell"><span class="${cls}">${val}</span></div>`;
    });
  });
  html+=`</div><div style="margin-top:16px;display:flex;gap:20px;flex-wrap:wrap;font-size:12px;color:var(--text-dim)"><span><strong style="color:#C9A84C">R</strong> = Responsable</span><span><strong style="color:#EF4444">A</strong> = Aprobador</span><span><strong style="color:#3B82F6">C</strong> = Consultado</span><span><strong style="color:var(--text-dim)">I</strong> = Informado</span></div>`;
  document.getElementById('raci-table').innerHTML=html;
}

// ─── KNOWLEDGE ────────────────────────────────────────────────────────────
function renderKnowledge(){
  document.getElementById('knowledge-grid').innerHTML=KNOWLEDGE_DATA.map((k,i)=>`<div class="know-card" style="border-top-color:${k.borderColor}" onclick="openKnowledgeDetail(${i})"><div class="kw-header"><span class="kw-icon">${k.icon}</span><span class="kw-badge" style="background:${k.badgeColor};color:${k.badgeText}">${k.badge}</span></div><div class="kw-title">${k.title}</div><div class="kw-desc">${k.desc}</div><div class="kw-footer"><div class="kw-author"><div class="kw-av" style="background:${k.authorBg}">${k.author}</div>${k.author}</div><span>${k.date}</span></div></div>`).join('');
}
function openKnowledgeDetail(i){
  const k=KNOWLEDGE_DATA[i];
  document.getElementById('detail-title').textContent=k.title;
  document.getElementById('detail-body').innerHTML=`<div style="font-size:40px;margin-bottom:16px">${k.icon}</div><div class="detail-section"><div class="detail-section-title">Descripción</div><p style="font-size:13px;color:var(--text-mid);line-height:1.7">${k.desc}</p></div><div class="detail-section"><div class="detail-section-title">Metadatos</div><div class="detail-row"><span class="dr-label">Categoría</span><span class="dr-val">${k.badge}</span></div><div class="detail-row"><span class="dr-label">Autor</span><span class="dr-val">${k.author}</span></div><div class="detail-row"><span class="dr-label">Publicado</span><span class="dr-val">${k.date}</span></div></div><div style="margin-top:16px"><button class="btn-primary" style="width:100%">Abrir documento →</button></div>`;
  openDetail();
}

// ─── METHODOLOGY ──────────────────────────────────────────────────────────
function renderMethodology(){
  document.getElementById('method-flow').innerHTML=METHOD_STEPS.map((s,i)=>`<div class="mf-step" onclick="openMethodDetail(${i})"><div class="mf-num">${s.num}</div><div class="mf-icon">${s.icon}</div><div class="mf-title">${s.title}</div><div class="mf-desc">${s.desc}</div><div class="mf-tools">${s.tools.map(t=>`<span class="mf-tool">${t}</span>`).join('')}</div></div>`).join('');
}
function openMethodDetail(i){
  const s=METHOD_STEPS[i];
  document.getElementById('detail-title').textContent=s.title;
  document.getElementById('detail-body').innerHTML=`<div style="font-size:48px;margin-bottom:16px">${s.icon}</div><div class="detail-section"><div class="detail-section-title">Descripción</div><p style="font-size:13px;color:var(--text-mid);line-height:1.7">${s.desc}</p></div><div class="detail-section"><div class="detail-section-title">Herramientas</div><div style="display:flex;flex-wrap:wrap;gap:8px">${s.tools.map(t=>`<span class="mf-tool" style="font-size:12px;padding:5px 12px">${t}</span>`).join('')}</div></div><div class="detail-section"><div class="detail-section-title">Paso</div><div class="detail-row"><span class="dr-label">Número</span><span class="dr-val">${s.num} de 07</span></div></div>`;
  openDetail();
}

// ─── OKRs ────────────────────────────────────────────────────────────────
function renderOKRs(){
  document.getElementById('okr-list').innerHTML=OKR_DATA.map(o=>`<div class="okr-card"><div class="okr-header" onclick="this.parentElement.querySelector('.okr-krs').classList.toggle('hidden')"><div class="okr-num">${o.num}</div><div class="okr-content"><div class="okr-title">${o.title}</div><div class="okr-owner">${o.owner}</div></div><div class="okr-progress-wrap"><div class="okr-bar"><div class="okr-fill ${o.fillClass}" style="width:${o.pct}%"></div></div><div class="okr-pct" style="color:${o.fillClass==='g'?'#22C55E':o.fillClass==='r'?'#EF4444':'#C9A84C'}">${o.pct}%</div></div></div><div class="okr-krs">${o.krs.map(kr=>`<div class="kr-item"><div class="kr-dot"></div><div class="kr-text">${kr.text}</div><div class="kr-prog"><div class="kr-bar"><div class="kr-fill" style="width:${kr.pct}%"></div></div><div class="kr-pct">${kr.pct}%</div></div></div>`).join('')}</div></div>`).join('');
}

// ─── TEAM ─────────────────────────────────────────────────────────────────
function renderTeam(){
  document.getElementById('team-grid').innerHTML=TEAM_DATA.map((t,i)=>{
    const u=UNITS.find(u=>u.id===t.unit);
    return `<div class="team-card" onclick="openTeamDetail(${i})"><div class="team-av" style="background:${t.color}">${t.initials}</div><div class="team-name">${t.name}</div><div class="team-role">${t.role}</div><div class="team-unit-chip ${u.chip}">${u.name}</div><div class="team-projects">📋 ${t.projects} proyectos activos</div></div>`;
  }).join('');
}
function openTeamDetail(i){
  const person=TEAM_DATA[i];const u=UNITS.find(u=>u.id===person.unit);
  document.getElementById('detail-title').textContent=person.name;
  document.getElementById('detail-body').innerHTML=`<div style="display:flex;align-items:center;gap:16px;margin-bottom:24px"><div style="width:60px;height:60px;border-radius:50%;background:${person.color};display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;color:#fff">${person.initials}</div><div><div style="font-size:18px;font-weight:700;color:var(--text)">${person.name}</div><div style="font-size:13px;color:var(--text-dim);margin-top:4px">${person.role}</div></div></div><div class="detail-section"><div class="detail-section-title">Información</div><div class="detail-row"><span class="dr-label">Unidad</span><span class="dr-val"><span class="unit-chip ${u.chip}">${u.name}</span></span></div><div class="detail-row"><span class="dr-label">Proyectos activos</span><span class="dr-val">${person.projects}</span></div></div><div class="detail-section"><div class="detail-section-title">Capacidad</div><div style="height:8px;background:rgba(15,25,60,0.08);border-radius:4px;overflow:hidden;margin-bottom:8px"><div style="height:100%;width:${Math.min(person.projects*10,100)}%;background:${person.color};border-radius:4px"></div></div><div style="font-size:11px;color:var(--text-dim)">${person.projects} de 12 proyectos · ${Math.round(person.projects/12*100)}% de capacidad</div></div>`;
  openDetail();
}

// ─── INCENTIVES ──────────────────────────────────────────────────────────
function renderIncentives(){
  document.getElementById('incentives-layout').innerHTML=`<div class="inc-grid"><div class="inc-card"><div class="inc-title">💼 Componentes del esquema</div><div class="inc-schema"><div class="inc-row"><span class="inc-label">Salario base</span><span class="inc-val">60%</span></div><div class="inc-row"><span class="inc-label">Bono por proyecto (TIR alcanzada)</span><span class="inc-val">25%</span></div><div class="inc-row"><span class="inc-label">Bono por OKR individual trimestral</span><span class="inc-val">10%</span></div><div class="inc-row"><span class="inc-label">Bono por satisfacción del cliente</span><span class="inc-val">5%</span></div></div></div><div class="inc-card"><div class="inc-title">🎯 Índice de satisfacción actual</div><div class="inc-gauge-wrap">${[{label:'Dirección General',val:5.0,pct:100,color:'#22C55E'},{label:'Mandos Medios',val:3.0,pct:60,color:'#EAB308'},{label:'Colaboradores',val:2.0,pct:40,color:'#EF4444'}].map(g=>`<div class="inc-gauge"><div class="inc-gauge-label"><span class="inc-gauge-name">${g.label}</span><span class="inc-gauge-val">${g.val}/5</span></div><div class="gauge-track"><div class="gauge-fill" style="width:${g.pct}%;background:${g.color}"></div></div></div>`).join('')}<div style="margin-top:8px;padding:12px;background:var(--red-dim);border:1px solid rgba(239,68,68,0.3);border-radius:8px;font-size:12px;color:#EF4444;line-height:1.6">⚠️ Brecha crítica: 3.0 pts entre DG y Colaboradores. Meta Q2: elevar índice operativo a 3.5.</div></div></div></div><div class="inc-card" style="margin-top:20px"><div class="inc-title">📅 Hoja de ruta del esquema de incentivos</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:8px">${[{fase:'Fase 1 · Diseño',fecha:'Abr — May 2026',items:['Auditoría de compensaciones y benchmark','Diseño del esquema con input de MM','Validación con CEO y socios'],color:'#C9A84C'},{fase:'Fase 2 · Piloto',fecha:'Jun — Ago 2026',items:['Implementación en 2 proyectos piloto','Medición mensual del índice de satisfacción','Ajustes con retroalimentación del equipo'],color:'#3B82F6'},{fase:'Fase 3 · Escala',fecha:'Sep — Dic 2026',items:['Rollout a todas las unidades','Integración a evaluaciones de desempeño','OKR vinculado a bono trimestral'],color:'#22C55E'}].map(f=>`<div style="background:var(--surface2);border:1px solid var(--border);border-top:3px solid ${f.color};border-radius:10px;padding:18px"><div style="font-size:12px;font-weight:700;color:${f.color};margin-bottom:4px">${f.fase}</div><div style="font-size:10px;font-family:'JetBrains Mono',monospace;color:var(--text-dim);margin-bottom:12px">${f.fecha}</div>${f.items.map(item=>`<div style="font-size:12px;color:var(--text-mid);padding:6px 0;border-bottom:1px solid var(--border);line-height:1.5">· ${item}</div>`).join('')}</div>`).join('')}</div></div>`;
}

// ─── DETAIL PANEL ─────────────────────────────────────────────────────────
function openDetail(){document.getElementById('detail-overlay').classList.remove('hidden');document.getElementById('detail-panel').classList.remove('hidden');}
function closeDetail(){document.getElementById('detail-overlay').classList.add('hidden');document.getElementById('detail-panel').classList.add('hidden');}
