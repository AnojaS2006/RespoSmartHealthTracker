import { useState } from "react";
import { AreaChart, Area, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const PATIENTS = [
  { id:1, name:"Aisha Patel",   age:34, gender:"Female", blood:"A+",  phone:"9876543210", email:"aisha@email.com",  condition:"Hypertension",   doctor:"Dr. Rajan",  lastVisit:"2026-02-18", status:"Active",    bmi:24.5 },
  { id:2, name:"Carlos Mendez", age:52, gender:"Male",   blood:"O-",  phone:"8765432109", email:"carlos@email.com", condition:"Diabetes Type 2",doctor:"Dr. Priya",  lastVisit:"2026-02-22", status:"Active",    bmi:28.3 },
  { id:3, name:"Emily Chen",    age:28, gender:"Female", blood:"B+",  phone:"7654321098", email:"emily@email.com",  condition:"Asthma",         doctor:"Dr. Rajan",  lastVisit:"2026-01-30", status:"Follow-up", bmi:21.1 },
  { id:4, name:"James Wilson",  age:61, gender:"Male",   blood:"AB+", phone:"6543210987", email:"james@email.com",  condition:"Cardiac",        doctor:"Dr. Sharma", lastVisit:"2026-02-28", status:"Critical",  bmi:31.7 },
  { id:5, name:"Priya Kumar",   age:45, gender:"Female", blood:"A-",  phone:"5432109876", email:"priya@email.com",  condition:"Thyroid",        doctor:"Dr. Priya",  lastVisit:"2026-02-10", status:"Active",    bmi:22.8 },
  { id:6, name:"Ravi Sharma",   age:38, gender:"Male",   blood:"O+",  phone:"4321098765", email:"ravi@email.com",   condition:"Migraine",       doctor:"Dr. Sharma", lastVisit:"2026-02-25", status:"Active",    bmi:23.4 },
];
const APPTS_INIT = [
  { id:1, patient:"Aisha Patel",   doctor:"Dr. Rajan",  date:"2026-03-04", time:"10:00 AM", type:"Follow-up",    status:"Confirmed" },
  { id:2, patient:"Carlos Mendez", doctor:"Dr. Priya",  date:"2026-03-04", time:"11:30 AM", type:"Consultation", status:"Confirmed" },
  { id:3, patient:"Emily Chen",    doctor:"Dr. Rajan",  date:"2026-03-05", time:"09:00 AM", type:"Check-up",     status:"Pending"   },
  { id:4, patient:"James Wilson",  doctor:"Dr. Sharma", date:"2026-03-05", time:"02:00 PM", type:"Emergency",    status:"Confirmed" },
  { id:5, patient:"Priya Kumar",   doctor:"Dr. Priya",  date:"2026-03-06", time:"03:30 PM", type:"Routine",      status:"Pending"   },
  { id:6, patient:"Ravi Sharma",   doctor:"Dr. Sharma", date:"2026-03-07", time:"10:30 AM", type:"Follow-up",    status:"Cancelled" },
];
const TRENDS = [
  { month:"Sep", patients:120, appointments:98,  revenue:48000 },
  { month:"Oct", patients:145, appointments:120, revenue:56000 },
  { month:"Nov", patients:132, appointments:108, revenue:52000 },
  { month:"Dec", patients:160, appointments:134, revenue:63000 },
  { month:"Jan", patients:175, appointments:148, revenue:71000 },
  { month:"Feb", patients:168, appointments:142, revenue:68000 },
];
const CONDITIONS = [
  { name:"Diabetes",     value:28, color:"#6366f1" },
  { name:"Hypertension", value:22, color:"#22d3ee" },
  { name:"Cardiac",      value:15, color:"#f43f5e" },
  { name:"Asthma",       value:18, color:"#10b981" },
  { name:"Others",       value:17, color:"#f59e0b" },
];
const VITALS = [
  { t:"8AM",  bp:120, pulse:72, spo2:98, glucose:95  },
  { t:"10AM", bp:125, pulse:80, spo2:97, glucose:110 },
  { t:"12PM", bp:118, pulse:75, spo2:99, glucose:130 },
  { t:"2PM",  bp:130, pulse:82, spo2:97, glucose:105 },
  { t:"4PM",  bp:122, pulse:78, spo2:98, glucose:98  },
  { t:"6PM",  bp:128, pulse:76, spo2:98, glucose:115 },
];
const AGE_DATA = [
  { g:"0–18", n:120 },{ g:"19–35", n:280 },{ g:"36–50", n:420 },{ g:"51–65", n:340 },{ g:"65+", n:124 },
];
const MEDS_INIT = [
  { id:1, name:"Metformin 500mg",     time:"8:00 AM",   taken:true  },
  { id:2, name:"Amlodipine 5mg",      time:"9:00 AM",   taken:false },
  { id:3, name:"Levothyroxine 50mcg", time:"7:00 AM",   taken:true  },
  { id:4, name:"Atorvastatin 20mg",   time:"10:00 PM",  taken:false },
  { id:5, name:"Salbutamol Inhaler",  time:"As needed", taken:false },
];
const SYMPTOMS = {
  "fever":               { conditions:["Flu","COVID-19","Malaria","Typhoid"],                    sev:"Moderate", advice:"Rest, hydrate, monitor temperature. Seek care if >103°F."           },
  "headache":            { conditions:["Migraine","Tension Headache","Sinusitis","Hypertension"],sev:"Low",      advice:"Rest in dark room, stay hydrated, OTC pain relief if needed."       },
  "chest pain":          { conditions:["Cardiac Event","GERD","Pleuritis","Anxiety"],            sev:"High",     advice:"⚠️ URGENT: Seek immediate medical attention."                        },
  "cough":               { conditions:["Common Cold","Bronchitis","Asthma","COVID-19"],          sev:"Low",      advice:"Stay hydrated, honey & lemon. Seek care if persistent >2 weeks."   },
  "shortness of breath": { conditions:["Asthma","Cardiac Issue","Anxiety","Anemia"],             sev:"High",     advice:"⚠️ Seek immediate evaluation. Avoid exertion."                       },
  "fatigue":             { conditions:["Anemia","Hypothyroidism","Diabetes","Depression"],       sev:"Low",      advice:"Ensure adequate sleep & balanced diet. Consult if persists >2wks." },
  "stomach pain":        { conditions:["Gastritis","Appendicitis","IBS","Food Poisoning"],       sev:"Moderate", advice:"Light meals, avoid spicy food. Urgent care if severe/sudden."       },
  "dizziness":           { conditions:["Vertigo","Low BP","Anemia","Ear Infection"],             sev:"Moderate", advice:"Sit/lie down immediately, stay hydrated, avoid sudden movements."   },
};
const NOTIFS_INIT = [
  { id:1, text:"Appointment tomorrow at 10 AM",        time:"5m ago", read:false },
  { id:2, text:"Reminder: Take Metformin 500mg",       time:"1h ago", read:false },
  { id:3, text:"Lab results available",                time:"2h ago", read:true  },
  { id:4, text:"Dr. Priya confirmed your appointment", time:"3h ago", read:true  },
];
const WEEKLY = [82,91,74,88,95,60,55];
const DAYS   = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

// ─── TOKENS ───────────────────────────────────────────────────────────────────
const K = { indigo:"#6366f1", cyan:"#22d3ee", green:"#10b981", red:"#f43f5e", amber:"#f59e0b", text:"#e2e8f0", muted:"#64748b", bg:"#0b0d14", surface:"rgba(20,23,38,0.97)", border:"rgba(99,102,241,0.14)" };
const TT = { contentStyle:{ background:"#1a1d30", border:"1px solid rgba(99,102,241,0.25)", borderRadius:10, color:K.text, fontSize:12 } };

// ─── PRIMITIVES ───────────────────────────────────────────────────────────────
const card  = (x={}) => ({ background:K.surface, border:`1px solid ${K.border}`, borderRadius:16, padding:24, ...x });
const kpi   = (c,x={}) => ({ background:`${c}16`, border:`1px solid ${c}28`, borderRadius:16, padding:20, ...x });
const Btn   = ({ v="pri", children, ...p }) => (
  <button {...p} style={{ padding:"9px 18px", borderRadius:10, border:"none", cursor:"pointer", fontSize:13, fontWeight:600, display:"inline-flex", alignItems:"center", gap:6,
    background: v==="pri"?"linear-gradient(135deg,#6366f1,#4f46e5)":v==="ok"?"linear-gradient(135deg,#10b981,#059669)":v==="del"?"linear-gradient(135deg,#f43f5e,#e11d48)":"rgba(99,102,241,0.12)",
    color: v==="ghost"?"#a5b4fc":"#fff", ...(p.style||{}) }}>
    {children}
  </button>
);
const Inp   = (p) => <input {...p} style={{ background:"rgba(255,255,255,0.04)", border:`1px solid ${K.border}`, borderRadius:10, padding:"10px 14px", color:K.text, fontSize:14, outline:"none", width:"100%", boxSizing:"border-box", ...(p.style||{}) }}/>;
const Sel   = ({ children, ...p }) => <select {...p} style={{ background:"rgba(255,255,255,0.04)", border:`1px solid ${K.border}`, borderRadius:10, padding:"10px 14px", color:K.text, fontSize:14, outline:"none", width:"100%", boxSizing:"border-box" }}>{children}</select>;
const Lbl   = ({ children }) => <label style={{ fontSize:12, color:K.muted, marginBottom:6, display:"block", fontWeight:500 }}>{children}</label>;
const Badge = ({ c, children }) => <span style={{ display:"inline-block", padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:600, background:c==="green"?"rgba(16,185,129,.2)":c==="red"?"rgba(244,63,94,.2)":c==="amber"?"rgba(245,158,11,.2)":"rgba(99,102,241,.2)", color:c==="green"?"#34d399":c==="red"?"#fb7185":c==="amber"?"#fbbf24":"#a5b4fc" }}>{children}</span>;
const TH    = ({ children }) => <th style={{ textAlign:"left", padding:"12px 16px", fontSize:11, fontWeight:700, color:K.muted, borderBottom:"1px solid rgba(255,255,255,0.06)", textTransform:"uppercase", letterSpacing:"0.05em" }}>{children}</th>;
const TD    = ({ children, bold }) => <td style={{ padding:"13px 16px", fontSize:13, color:bold?K.text:"#cbd5e1", fontWeight:bold?700:400, borderBottom:"1px solid rgba(255,255,255,0.04)" }}>{children}</td>;
const Av    = ({ name, sz=36 }) => <div style={{ width:sz, height:sz, borderRadius:"50%", background:`linear-gradient(135deg,${K.indigo},${K.cyan})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:sz*.38, fontWeight:800, color:"#fff", flexShrink:0 }}>{name[0]}</div>;
const Row   = ({ children, between, center, gap=12 }) => <div style={{ display:"flex", justifyContent:between?"space-between":"flex-start", alignItems:center?"center":"flex-start", gap }}>{children}</div>;
const Grid  = ({ cols=2, gap=20, children }) => <div style={{ display:"grid", gridTemplateColumns:`repeat(${cols},1fr)`, gap }}>{children}</div>;
const SHead = ({ title, sub }) => <div style={{ marginBottom:24 }}><h2 style={{ fontSize:20, fontWeight:800, color:K.text, margin:0 }}>{title}</h2>{sub&&<p style={{ fontSize:13, color:K.muted, marginTop:4, margin:0 }}>{sub}</p>}</div>;
const Pop   = ({ onClose, children }) => (
  <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.65)", backdropFilter:"blur(6px)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:999 }}>
    <div onClick={e=>e.stopPropagation()} style={{ background:"#14172a", border:`1px solid ${K.border}`, borderRadius:20, padding:30, width:500, maxWidth:"90vw", maxHeight:"85vh", overflowY:"auto" }}>{children}</div>
  </div>
);

// ─── 1. DASHBOARD ─────────────────────────────────────────────────────────────
function Dashboard() {
  return (
    <div>
      <SHead title="Doctor Dashboard" sub="Real-time clinic overview"/>
      <Grid cols={4} gap={18} style={{ marginBottom:22 }}>
        {[["👥","Total Patients","1,284","↑ 12% this month",K.indigo],["📅","Today's Appointments","18","6 pending",K.cyan],["🚨","Critical Cases","4","Needs attention",K.red],["💚","Recovery Rate","94.2%","↑ 2.1% vs last month",K.green]].map(([e,l,v,s,c])=>(
          <div key={l} style={kpi(c)}>
            <Row between>
              <div>
                <p style={{ fontSize:11, color:K.muted, fontWeight:600, marginBottom:8 }}>{l}</p>
                <p style={{ fontSize:28, fontWeight:900, color:K.text, margin:0 }}>{v}</p>
                <p style={{ fontSize:11, color:K.muted, marginTop:4 }}>{s}</p>
              </div>
              <span style={{ fontSize:26, background:`${c}20`, padding:10, borderRadius:12 }}>{e}</span>
            </Row>
          </div>
        ))}
      </Grid>

      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20, marginBottom:20 }}>
        <div style={card()}>
          <p style={{ fontSize:15, fontWeight:700, color:K.text, marginBottom:16 }}>Patient & Appointment Trends</p>
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={TRENDS}>
              <defs>
                <linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={K.indigo} stopOpacity={.3}/><stop offset="95%" stopColor={K.indigo} stopOpacity={0}/></linearGradient>
                <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={K.cyan}   stopOpacity={.3}/><stop offset="95%" stopColor={K.cyan}   stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
              <XAxis dataKey="month" stroke={K.muted} fontSize={12}/><YAxis stroke={K.muted} fontSize={12}/>
              <Tooltip {...TT}/><Legend/>
              <Area type="monotone" dataKey="patients"     stroke={K.indigo} fill="url(#gp)" strokeWidth={2}/>
              <Area type="monotone" dataKey="appointments" stroke={K.cyan}   fill="url(#ga)" strokeWidth={2}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={card()}>
          <p style={{ fontSize:15, fontWeight:700, color:K.text, marginBottom:16 }}>Conditions Split</p>
          <ResponsiveContainer width="100%" height={190}>
            <PieChart><Pie data={CONDITIONS} cx="50%" cy="50%" innerRadius={50} outerRadius={78} paddingAngle={3} dataKey="value">
              {CONDITIONS.map((c,i)=><Cell key={i} fill={c.color}/>)}
            </Pie><Tooltip {...TT}/></PieChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:10 }}>
            {CONDITIONS.map(d=><span key={d.name} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:K.muted }}><span style={{ width:8, height:8, borderRadius:"50%", background:d.color, display:"inline-block" }}/>{d.name}({d.value}%)</span>)}
          </div>
        </div>
      </div>

      <div style={card()}>
        <p style={{ fontSize:15, fontWeight:700, color:K.text, marginBottom:16 }}>Live Vitals — Carlos Mendez</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={VITALS}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
            <XAxis dataKey="t" stroke={K.muted} fontSize={12}/><YAxis stroke={K.muted} fontSize={12}/>
            <Tooltip {...TT}/><Legend/>
            <Line type="monotone" dataKey="bp"      stroke={K.red}   strokeWidth={2} dot={false} name="BP"/>
            <Line type="monotone" dataKey="pulse"   stroke={K.green} strokeWidth={2} dot={false} name="Pulse"/>
            <Line type="monotone" dataKey="spo2"    stroke={K.cyan}  strokeWidth={2} dot={false} name="SpO2"/>
            <Line type="monotone" dataKey="glucose" stroke={K.amber} strokeWidth={2} dot={false} name="Glucose"/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── 2. PATIENTS ──────────────────────────────────────────────────────────────
function Patients() {
  const [q,setQ]=useState(""); const [sel,setSel]=useState(null);
  const list=PATIENTS.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())||p.condition.toLowerCase().includes(q.toLowerCase()));
  const sc=s=>s==="Active"?"green":s==="Critical"?"red":"amber";
  return (
    <div>
      <Row between center style={{ marginBottom:24 }}>
        <SHead title="Patient Reports" sub="Search, view and manage records"/>
        <Btn>+ Add Patient</Btn>
      </Row>
      <div style={{ ...card({ padding:14 }), marginBottom:18 }}>
        <Inp style={{ maxWidth:360 }} placeholder="🔍  Search by name or condition…" value={q} onChange={e=>setQ(e.target.value)}/>
      </div>
      <div style={card({ padding:0 })}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead><tr>{["Patient","Age/Sex","Blood","Condition","Doctor","Last Visit","BMI","Status",""].map(h=><TH key={h}>{h}</TH>)}</tr></thead>
          <tbody>
            {list.map(p=>(
              <tr key={p.id} onMouseEnter={e=>e.currentTarget.style.background="rgba(99,102,241,0.04)"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <TD><Row center gap={10}><Av name={p.name}/><div><p style={{ fontWeight:700, color:K.text, fontSize:13, margin:0 }}>{p.name}</p><p style={{ fontSize:11, color:K.muted }}>{p.email}</p></div></Row></TD>
                <TD>{p.age}/{p.gender[0]}</TD>
                <TD><span style={{ background:"rgba(34,211,238,.1)", color:K.cyan, padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:600 }}>{p.blood}</span></TD>
                <TD>{p.condition}</TD><TD>{p.doctor}</TD><TD>{p.lastVisit}</TD>
                <TD><span style={{ color:p.bmi>30?K.red:p.bmi>25?K.amber:K.green, fontWeight:700 }}>{p.bmi}</span></TD>
                <TD><Badge c={sc(p.status)}>{p.status}</Badge></TD>
                <TD><Btn v="ghost" onClick={()=>setSel(p)}>View</Btn></TD>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sel&&<Pop onClose={()=>setSel(null)}>
        <Row between center style={{ marginBottom:22 }}>
          <Row center gap={14}><Av name={sel.name} sz={52}/><div><h3 style={{ fontSize:18, fontWeight:800, color:K.text, margin:0 }}>{sel.name}</h3><p style={{ color:K.muted, fontSize:13 }}>{sel.condition}</p></div></Row>
          <button onClick={()=>setSel(null)} style={{ background:"none", border:"none", cursor:"pointer", color:K.muted, fontSize:22 }}>✕</button>
        </Row>
        <Grid cols={2} gap={10} style={{ marginBottom:20 }}>
          {[["Age",sel.age],["Gender",sel.gender],["Blood",sel.blood],["Phone",sel.phone],["Email",sel.email],["Doctor",sel.doctor],["Last Visit",sel.lastVisit],["BMI",sel.bmi]].map(([k,v])=>(
            <div key={k} style={{ background:"rgba(255,255,255,.04)", borderRadius:10, padding:"11px 14px" }}>
              <p style={{ fontSize:10, color:K.muted, fontWeight:600, margin:0 }}>{k}</p>
              <p style={{ fontSize:14, color:K.text, fontWeight:700, marginTop:3 }}>{v}</p>
            </div>
          ))}
        </Grid>
        <Row gap={10}><Btn v="ok">📅 Book Appointment</Btn><Btn>📄 Download Report</Btn></Row>
      </Pop>}
    </div>
  );
}

// ─── 3. APPOINTMENTS ──────────────────────────────────────────────────────────
function Appointments() {
  const [list,setList]=useState(APPTS_INIT);
  const [show,setShow]=useState(false);
  const [f,setF]=useState({ patient:"", doctor:"Dr. Rajan", date:"", time:"", type:"Consultation" });
  const confirm=id=>setList(l=>l.map(x=>x.id===id?{...x,status:"Confirmed"}:x));
  const remove =id=>setList(l=>l.filter(x=>x.id!==id));
  const add=()=>{ if(!f.patient||!f.date||!f.time) return; setList(l=>[...l,{id:Date.now(),...f,status:"Pending"}]); setShow(false); setF({patient:"",doctor:"Dr. Rajan",date:"",time:"",type:"Consultation"}); };
  const sc=s=>s==="Confirmed"?"green":s==="Pending"?"amber":"red";
  return (
    <div>
      <Row between center style={{ marginBottom:24 }}><SHead title="Appointment Management" sub="Schedule and track appointments"/><Btn onClick={()=>setShow(true)}>+ New Appointment</Btn></Row>
      <Grid cols={3} gap={18} style={{ marginBottom:22 }}>
        {[["Today",list.filter(a=>a.date==="2026-03-04").length,K.indigo],["Pending",list.filter(a=>a.status==="Pending").length,K.amber],["Confirmed",list.filter(a=>a.status==="Confirmed").length,K.green]].map(([l,v,c])=>(
          <div key={l} style={{ ...card(), display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ width:48, height:48, borderRadius:12, background:`${c}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>📅</div>
            <div><p style={{ fontSize:11, color:K.muted, fontWeight:600, margin:0 }}>{l}</p><p style={{ fontSize:26, fontWeight:900, color:c, margin:0 }}>{v}</p></div>
          </div>
        ))}
      </Grid>
      <div style={card({ padding:0 })}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead><tr>{["Patient","Doctor","Date","Time","Type","Status","Actions"].map(h=><TH key={h}>{h}</TH>)}</tr></thead>
          <tbody>
            {list.map(a=>(
              <tr key={a.id}>
                <TD bold>{a.patient}</TD><TD>{a.doctor}</TD><TD>{a.date}</TD><TD>{a.time}</TD>
                <TD><Badge c="blue">{a.type}</Badge></TD>
                <TD><Badge c={sc(a.status)}>{a.status}</Badge></TD>
                <TD>
                  <Row gap={8}>
                    {a.status==="Pending"&&<Btn v="ok" style={{ padding:"5px 10px", fontSize:12 }} onClick={()=>confirm(a.id)}>✓</Btn>}
                    <Btn v="del" style={{ padding:"5px 10px", fontSize:12 }} onClick={()=>remove(a.id)}>✕</Btn>
                  </Row>
                </TD>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {show&&<Pop onClose={()=>setShow(false)}>
        <Row between center style={{ marginBottom:20 }}><h3 style={{ fontSize:18, fontWeight:800, color:K.text, margin:0 }}>Book Appointment</h3><button onClick={()=>setShow(false)} style={{ background:"none", border:"none", cursor:"pointer", color:K.muted, fontSize:22 }}>✕</button></Row>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {[["Patient Name","patient","text","e.g. John Doe"],["Date","date","date",""],["Time","time","time",""]].map(([lb,k,t,ph])=>(
            <div key={k}><Lbl>{lb}</Lbl><Inp type={t} placeholder={ph} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/></div>
          ))}
          <div><Lbl>Doctor</Lbl><Sel value={f.doctor} onChange={e=>setF({...f,doctor:e.target.value})}>{["Dr. Rajan","Dr. Priya","Dr. Sharma"].map(d=><option key={d}>{d}</option>)}</Sel></div>
          <div><Lbl>Type</Lbl><Sel value={f.type} onChange={e=>setF({...f,type:e.target.value})}>{["Consultation","Follow-up","Check-up","Emergency","Routine"].map(t=><option key={t}>{t}</option>)}</Sel></div>
          <Btn onClick={add} style={{ justifyContent:"center", marginTop:6 }}>Book Appointment</Btn>
        </div>
      </Pop>}
    </div>
  );
}

// ─── 4. ANALYTICS ─────────────────────────────────────────────────────────────
function Analytics() {
  return (
    <div>
      <SHead title="Data Analytics" sub="Clinic performance and patient insights"/>
      <Grid cols={4} gap={18} style={{ marginBottom:22 }}>
        {[["₹3.58L","Feb Revenue",K.indigo],["168","Feb Patients",K.cyan],["142","Feb Appointments",K.green],["94.2%","Satisfaction",K.amber]].map(([v,l,c])=>(
          <div key={l} style={kpi(c)}><p style={{ fontSize:11, color:K.muted, fontWeight:600, margin:0 }}>{l}</p><p style={{ fontSize:26, fontWeight:900, color:c, marginTop:8 }}>{v}</p></div>
        ))}
      </Grid>
      <Grid cols={2} gap={20} style={{ marginBottom:20 }}>
        <div style={card()}>
          <p style={{ fontSize:14, fontWeight:700, color:K.text, marginBottom:14 }}>Monthly Revenue (₹)</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={TRENDS}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
              <XAxis dataKey="month" stroke={K.muted} fontSize={12}/><YAxis stroke={K.muted} fontSize={12} tickFormatter={v=>`₹${v/1000}k`}/>
              <Tooltip formatter={v=>[`₹${v.toLocaleString()}`,"Revenue"]} {...TT}/>
              <Bar dataKey="revenue" fill={K.indigo} radius={[6,6,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={card()}>
          <p style={{ fontSize:14, fontWeight:700, color:K.text, marginBottom:14 }}>Age Group Distribution</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={AGE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
              <XAxis dataKey="g" stroke={K.muted} fontSize={12}/><YAxis stroke={K.muted} fontSize={12}/>
              <Tooltip {...TT}/>
              <Bar dataKey="n" radius={[6,6,0,0]}>{[K.indigo,K.cyan,K.green,K.amber,K.red].map((c,i)=><Cell key={i} fill={c}/>)}</Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Grid>
      <div style={card()}>
        <p style={{ fontSize:14, fontWeight:700, color:K.text, marginBottom:16 }}>Weekly Patient Volume</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:10 }}>
          {DAYS.map((d,i)=>{
            const v=WEEKLY[i], c=v>90?K.red:v>75?K.amber:v>60?K.green:K.indigo;
            return <div key={d} style={{ textAlign:"center", background:`${c}18`, border:`1px solid ${c}38`, borderRadius:12, padding:"14px 0" }}>
              <p style={{ fontSize:11, color:K.muted, fontWeight:700, margin:0 }}>{d}</p>
              <p style={{ fontSize:22, fontWeight:900, color:c, margin:"8px 0" }}>{v}</p>
              <p style={{ fontSize:10, color:K.muted, margin:0 }}>pts</p>
            </div>;
          })}
        </div>
      </div>
    </div>
  );
}

// ─── 5. MOBILE PREVIEW ────────────────────────────────────────────────────────
function Mobile() {
  const [scr,setScr]=useState("home");
  const [meds,setMeds]=useState(MEDS_INIT);
  const [ntfs,setNtfs]=useState(NOTIFS_INIT);
  const [sym,setSym]=useState(""); const [res,setRes]=useState(null);
  const toggleMed=id=>setMeds(m=>m.map(x=>x.id===id?{...x,taken:!x.taken}:x));
  const markRead=id=>setNtfs(n=>n.map(x=>x.id===id?{...x,read:true}:x));
  const checkSym=()=>{ const k=Object.keys(SYMPTOMS).find(k=>sym.toLowerCase().includes(k)); setRes(k?{k,...SYMPTOMS[k]}:{k:sym,conditions:["Consult a doctor"],sev:"Unknown",advice:"Seek professional evaluation."}); };

  const PH=({t})=><div style={{ background:"rgba(20,23,38,.98)", padding:"14px 18px", borderBottom:`1px solid ${K.border}` }}><p style={{ fontSize:15, fontWeight:800, color:K.text, margin:0 }}>{t}</p></div>;
  const NB=({s,e,l})=><button onClick={()=>setScr(s)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, cursor:"pointer", background:"none", border:"none", color:scr===s?K.indigo:K.muted, fontSize:9, fontWeight:700, padding:"4px 0" }}><span style={{ fontSize:18 }}>{e}</span>{l}</button>;

  return (
    <div>
      <SHead title="📱 Mobile App Preview" sub="Interactive React Native simulation"/>
      <Row gap={30} style={{ alignItems:"flex-start" }}>
        {/* Phone */}
        <div style={{ width:370, background:K.bg, borderRadius:36, overflow:"hidden", border:"2.5px solid rgba(99,102,241,.35)", boxShadow:"0 28px 70px rgba(0,0,0,.7)", flexShrink:0 }}>
          <div style={{ position:"relative", minHeight:640, paddingBottom:76 }}>

            {scr==="home"&&<div>
              <div style={{ background:`linear-gradient(135deg,${K.indigo},#4338ca)`, padding:"18px 18px 20px" }}>
                <Row between center><div><p style={{ fontSize:12, color:"rgba(255,255,255,.7)", margin:0 }}>Good Morning,</p><p style={{ fontSize:17, fontWeight:800, color:"#fff", marginTop:2 }}>Carlos Mendez 👋</p></div><Av name="C" sz={38}/></Row>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, marginTop:16 }}>
                  {[["💉","98 SpO2"],["❤️","76 BPM"],["🩸","120/80"],["🌡️","98.6°F"]].map(([e,v])=>(
                    <div key={v} style={{ background:"rgba(255,255,255,.15)", borderRadius:10, padding:"9px 4px", textAlign:"center" }}><p style={{ fontSize:15, margin:0 }}>{e}</p><p style={{ fontSize:10, color:"rgba(255,255,255,.9)", fontWeight:700, marginTop:3 }}>{v}</p></div>
                  ))}
                </div>
              </div>
              <div style={{ padding:"14px 16px 0" }}>
                <p style={{ fontSize:13, fontWeight:700, color:K.text, marginBottom:10 }}>Next Appointment</p>
                <div style={{ background:"rgba(99,102,241,.12)", border:`1px solid rgba(99,102,241,.25)`, borderRadius:12, padding:14, marginBottom:14 }}>
                  <Row between center><div><p style={{ fontSize:13, fontWeight:800, color:K.text, margin:0 }}>Dr. Priya</p><p style={{ fontSize:11, color:K.muted }}>Endocrinologist</p></div><Badge c="green">Confirmed</Badge></Row>
                  <Row gap={14} style={{ marginTop:10 }}><p style={{ fontSize:12, color:"#a5b4fc", margin:0 }}>📅 Mar 04, 2026</p><p style={{ fontSize:12, color:"#a5b4fc", margin:0 }}>🕐 11:30 AM</p></Row>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
                  {[["📋","Records","records"],["💊","Medicines","meds"],["🤖","AI Check","ai"],["🔔","Alerts","notifs"]].map(([e,l,s])=>(
                    <button key={s} onClick={()=>setScr(s)} style={{ background:"rgba(255,255,255,.04)", border:`1px solid rgba(255,255,255,.07)`, borderRadius:12, padding:"13px 8px", cursor:"pointer", textAlign:"center" }}>
                      <p style={{ fontSize:22, margin:"0 0 4px" }}>{e}</p><p style={{ fontSize:11, color:K.muted, fontWeight:700, margin:0 }}>{l}</p>
                    </button>
                  ))}
                </div>
                <p style={{ fontSize:13, fontWeight:700, color:K.text, marginBottom:10 }}>Today's Meds</p>
                {meds.slice(0,3).map(m=>(
                  <div key={m.id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", background:"rgba(255,255,255,.03)", borderRadius:10, padding:"10px 12px", marginBottom:8 }}>
                    <Row center gap={10}><span style={{ fontSize:18 }}>💊</span><div><p style={{ fontSize:12, color:K.text, fontWeight:700, margin:0 }}>{m.name}</p><p style={{ fontSize:10, color:K.muted }}>{m.time}</p></div></Row>
                    <Badge c={m.taken?"green":"amber"}>{m.taken?"Taken":"Pending"}</Badge>
                  </div>
                ))}
              </div>
            </div>}

            {scr==="records"&&<div>
              <PH t="📋 Health Records"/>
              <div style={{ padding:14 }}>
                {[["🩸","Blood Pressure","120/80 mmHg","Normal",K.green],["💉","Blood Sugar","130 mg/dL","High",K.amber],["🧪","HbA1c","7.2%","Monitor",K.red],["❤️","Cholesterol","185 mg/dL","Normal",K.green]].map(([e,l,v,t,c])=>(
                  <div key={l} style={{ background:"rgba(255,255,255,.04)", border:`1px solid rgba(255,255,255,.07)`, borderRadius:12, padding:14, marginBottom:10 }}>
                    <Row between center>
                      <Row center gap={10}><span style={{ fontSize:20 }}>{e}</span><div><p style={{ fontSize:13, fontWeight:700, color:K.text, margin:0 }}>{l}</p><p style={{ fontSize:17, fontWeight:900, color:c, marginTop:3 }}>{v}</p></div></Row>
                      <Badge c={c===K.green?"green":c===K.red?"red":"amber"}>{t}</Badge>
                    </Row>
                  </div>
                ))}
              </div>
            </div>}

            {scr==="meds"&&<div>
              <PH t="💊 Medicine Reminders"/>
              <div style={{ padding:14 }}>
                {meds.map(m=>(
                  <div key={m.id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", background:m.taken?"rgba(16,185,129,.08)":"rgba(255,255,255,.03)", border:`1px solid ${m.taken?"rgba(16,185,129,.25)":"rgba(255,255,255,.07)"}`, borderRadius:12, padding:14, marginBottom:10 }}>
                    <Row center gap={12}><span style={{ fontSize:22 }}>💊</span><div><p style={{ fontSize:13, fontWeight:700, color:K.text, margin:0 }}>{m.name}</p><p style={{ fontSize:11, color:K.muted }}>⏰ {m.time}</p></div></Row>
                    <button onClick={()=>toggleMed(m.id)} style={{ background:m.taken?"rgba(16,185,129,.2)":"rgba(99,102,241,.2)", border:"none", borderRadius:8, padding:"6px 11px", cursor:"pointer", color:m.taken?K.green:K.indigo, fontSize:11, fontWeight:700 }}>{m.taken?"✓ Taken":"Mark"}</button>
                  </div>
                ))}
              </div>
            </div>}

            {scr==="ai"&&<div>
              <PH t="🤖 AI Symptom Checker"/>
              <div style={{ padding:14 }}>
                <Inp placeholder="e.g. fever, headache…" value={sym} onChange={e=>setSym(e.target.value)} style={{ marginBottom:10 }}/>
                <Btn onClick={checkSym} style={{ width:"100%", justifyContent:"center", marginBottom:14 }}>Analyze</Btn>
                {res&&<div style={{ background:res.sev==="High"?"rgba(244,63,94,.1)":res.sev==="Moderate"?"rgba(245,158,11,.1)":"rgba(16,185,129,.1)", border:`1px solid rgba(255,255,255,.12)`, borderRadius:12, padding:14 }}>
                  <Row between center style={{ marginBottom:8 }}><p style={{ fontSize:13, fontWeight:700, color:K.text, margin:0 }}>{res.k}</p><Badge c={res.sev==="High"?"red":res.sev==="Moderate"?"amber":"green"}>{res.sev}</Badge></Row>
                  {res.conditions.map(c=><p key={c} style={{ fontSize:12, color:K.muted, margin:"3px 0" }}>• {c}</p>)}
                  <p style={{ fontSize:11, color:K.muted, marginTop:8, fontStyle:"italic" }}>{res.advice}</p>
                </div>}
              </div>
            </div>}

            {scr==="notifs"&&<div>
              <PH t="🔔 Notifications"/>
              <div style={{ padding:14 }}>
                {ntfs.map(n=>(
                  <div key={n.id} onClick={()=>markRead(n.id)} style={{ display:"flex", gap:12, background:n.read?"rgba(255,255,255,.02)":"rgba(99,102,241,.1)", border:`1px solid ${n.read?"rgba(255,255,255,.04)":"rgba(99,102,241,.25)"}`, borderRadius:12, padding:14, marginBottom:8, cursor:"pointer" }}>
                    <div style={{ width:8, height:8, borderRadius:"50%", background:n.read?"transparent":K.indigo, marginTop:5, flexShrink:0 }}/>
                    <div><p style={{ fontSize:13, color:n.read?K.muted:K.text, fontWeight:n.read?400:700, margin:0 }}>{n.text}</p><p style={{ fontSize:11, color:"#475569", marginTop:3 }}>{n.time}</p></div>
                  </div>
                ))}
              </div>
            </div>}

            <div style={{ position:"absolute", bottom:0, left:0, right:0, background:"#0f1020", borderTop:`1px solid ${K.border}`, display:"flex", padding:"8px 0" }}>
              <NB s="home"   e="🏠" l="Home"/>
              <NB s="records" e="📋" l="Records"/>
              <NB s="meds"   e="💊" l="Meds"/>
              <NB s="ai"     e="🤖" l="AI"/>
              <NB s="notifs" e="🔔" l="Alerts"/>
            </div>
          </div>
        </div>

        {/* Side info */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", gap:16 }}>
          <div style={card()}>
            <p style={{ fontSize:14, fontWeight:800, color:K.text, marginBottom:12 }}>📱 Mobile Features</p>
            {[["✅","Book & manage appointments"],["✅","View health records & vitals"],["✅","Medicine reminders (tap to toggle)"],["✅","Push notification simulation"],["✅","AI symptom checker (live)"],["✅","Real-time health metrics"]].map(([e,t])=>(
              <Row gap={10} center key={t} style={{ padding:"8px 0", borderBottom:`1px solid rgba(255,255,255,.04)` }}><span>{e}</span><span style={{ fontSize:13, color:K.muted }}>{t}</span></Row>
            ))}
          </div>
          <div style={card()}>
            <p style={{ fontSize:13, fontWeight:800, color:K.text, marginBottom:10 }}>React Native Stack</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {["React Native","Expo","Redux Toolkit","React Navigation 6","Firebase FCM","AsyncStorage","Axios","Victory Native"].map(t=>(
                <span key={t} style={{ background:"rgba(99,102,241,.15)", border:"1px solid rgba(99,102,241,.25)", borderRadius:20, padding:"4px 12px", fontSize:12, color:"#a5b4fc" }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </Row>
    </div>
  );
}

// ─── 6. BMI CALCULATOR ────────────────────────────────────────────────────────
function BMICalc() {
  const [f,setF]=useState({ h:"", w:"", age:"", sex:"Male" });
  const [r,setR]=useState(null);
  const go=()=>{
    const h=+f.h/100, w=+f.w, a=+f.age;
    if(!h||!w||!a) return;
    const bmi=+(w/h/h).toFixed(1);
    const [cat,col]=bmi<18.5?["Underweight",K.cyan]:bmi<25?["Normal",K.green]:bmi<30?["Overweight",K.amber]:["Obese",K.red];
    const bmr=f.sex==="Male"?+(88.36+13.4*w+4.8*f.h-5.68*a).toFixed(0):+(447.6+9.25*w+3.1*f.h-4.33*a).toFixed(0);
    setR({ bmi, cat, col, bmr, lo:+(18.5*h*h).toFixed(1), hi:+(24.9*h*h).toFixed(1) });
  };
  const pct=r?Math.min((r.bmi-10)/30*100,100):0;
  const C=2*Math.PI*72;
  return (
    <div>
      <SHead title="BMI Calculator" sub="Body Mass Index & Metabolic Analysis"/>
      <Grid cols={2} gap={24}>
        <div style={card()}>
          <p style={{ fontSize:15, fontWeight:700, color:K.text, marginBottom:20 }}>Enter Details</p>
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <Grid cols={2} gap={12}>
              <div><Lbl>Height (cm)</Lbl><Inp type="number" placeholder="170" value={f.h} onChange={e=>setF({...f,h:e.target.value})}/></div>
              <div><Lbl>Weight (kg)</Lbl><Inp type="number" placeholder="70"  value={f.w} onChange={e=>setF({...f,w:e.target.value})}/></div>
            </Grid>
            <Grid cols={2} gap={12}>
              <div><Lbl>Age</Lbl><Inp type="number" placeholder="30" value={f.age} onChange={e=>setF({...f,age:e.target.value})}/></div>
              <div><Lbl>Gender</Lbl><Sel value={f.sex} onChange={e=>setF({...f,sex:e.target.value})}><option>Male</option><option>Female</option></Sel></div>
            </Grid>
            <Btn onClick={go} style={{ justifyContent:"center", padding:"13px 0", fontSize:15, width:"100%" }}>Calculate BMI ⚖️</Btn>
          </div>
          <div style={{ marginTop:22 }}>
            <p style={{ fontSize:13, fontWeight:700, color:K.text, marginBottom:10 }}>Reference Scale</p>
            {[["< 18.5","Underweight",K.cyan],["18.5–24.9","Normal",K.green],["25–29.9","Overweight",K.amber],["≥ 30","Obese",K.red]].map(([range,lbl,c])=>(
              <div key={lbl} style={{ display:"flex", justifyContent:"space-between", padding:"8px 12px", borderRadius:8, marginBottom:6, background:`${c}12`, border:`1px solid ${c}28` }}>
                <span style={{ fontSize:13, color:K.muted }}>{range}</span>
                <span style={{ fontSize:12, fontWeight:700, color:c }}>{lbl}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          {r?<div style={{ display:"flex", flexDirection:"column", gap:18 }}>
            <div style={{ ...card(), textAlign:"center" }}>
              <p style={{ fontSize:12, color:K.muted, fontWeight:600, marginBottom:14 }}>Your BMI</p>
              <div style={{ position:"relative", display:"inline-block", marginBottom:14 }}>
                <svg width={180} height={180}>
                  <circle cx={90} cy={90} r={72} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth={14}/>
                  <circle cx={90} cy={90} r={72} fill="none" stroke={r.col} strokeWidth={14} strokeDasharray={`${pct/100*C} ${C}`} strokeDashoffset={C*.25} strokeLinecap="round" style={{ transition:"stroke-dasharray .8s ease" }}/>
                </svg>
                <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
                  <p style={{ fontSize:38, fontWeight:900, color:r.col, margin:0 }}>{r.bmi}</p>
                  <p style={{ fontSize:12, color:K.muted }}>BMI</p>
                </div>
              </div>
              <Badge c={r.col===K.green?"green":r.col===K.red?"red":"amber"} style={{ fontSize:14, padding:"6px 20px" }}>{r.cat}</Badge>
            </div>
            <Grid cols={2} gap={14}>
              <div style={kpi(K.indigo)}><p style={{ fontSize:11, color:K.muted, fontWeight:600, margin:0 }}>⚡ BMR</p><p style={{ fontSize:17, fontWeight:900, color:K.indigo, marginTop:6 }}>{r.bmr} kcal/day</p></div>
              <div style={kpi(K.cyan)}><p style={{ fontSize:11, color:K.muted, fontWeight:600, margin:0 }}>⚖️ Ideal Weight</p><p style={{ fontSize:17, fontWeight:900, color:K.cyan, marginTop:6 }}>{r.lo}–{r.hi} kg</p></div>
            </Grid>
            <div style={card()}>
              <p style={{ fontSize:13, fontWeight:700, color:K.text, marginBottom:10 }}>💡 Tips</p>
              {(r.cat==="Underweight"?["Increase caloric intake with nutrient-dense foods","Add strength training","Consult a nutritionist"]:r.cat==="Normal"?["Maintain your healthy lifestyle","150 min/week exercise","Regular check-ups"]:["Create 300–500 kcal/day deficit","30 min cardio 5×/week","Reduce processed foods","See a registered dietitian"]).map(t=>(
                <div key={t} style={{ display:"flex", gap:8, padding:"8px 0", borderBottom:`1px solid rgba(255,255,255,.04)` }}><span style={{ color:r.col }}>•</span><span style={{ fontSize:13, color:K.muted }}>{t}</span></div>
              ))}
            </div>
          </div>:<div style={{ ...card(), display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:420, textAlign:"center" }}>
            <p style={{ fontSize:60 }}>⚖️</p>
            <p style={{ fontSize:17, fontWeight:700, color:K.text }}>Enter your details</p>
            <p style={{ fontSize:13, color:K.muted }}>Fill in height, weight, age and gender to calculate your BMI, ideal weight and personalized tips.</p>
          </div>}
        </div>
      </Grid>
    </div>
  );
}

// ─── 7. AI SYMPTOM CHECKER ────────────────────────────────────────────────────
function AIChecker() {
  const [inp,setInp]=useState("");
  const [chat,setChat]=useState([{ r:"ai", t:"Hello! I'm your AI Health Assistant 🤖\n\nDescribe your symptoms and I'll analyze them. Tap a chip below to try a quick example.\n\n⚠️ This is not a substitute for professional medical advice." }]);
  const [busy,setBusy]=useState(false);

  const run=(override)=>{
    const msg=override??inp; if(!msg.trim()||busy) return;
    setInp(""); setChat(c=>[...c,{r:"user",t:msg}]); setBusy(true);
    setTimeout(()=>{
      const k=Object.keys(SYMPTOMS).find(k=>msg.toLowerCase().includes(k));
      const d=k?SYMPTOMS[k]:null;
      const reply=d
        ?`🔍 Analysis: ${k.toUpperCase()}\n\nSeverity: ${d.sev}\n\nPossible Conditions:\n${d.conditions.map(c=>`  • ${c}`).join("\n")}\n\n💊 Advice:\n${d.advice}\n\n━━━━━━━━━━\n⚠️ Always consult a qualified doctor for accurate diagnosis.`
        :`Received: "${msg}"\n\nNo exact match found.\n\n💡 General:\n  • Monitor symptoms\n  • Stay hydrated & rest\n  • Seek care if worsening\n\nTry: fever · headache · cough · chest pain · fatigue · dizziness`;
      setChat(c=>[...c,{r:"ai",t:reply}]); setBusy(false);
    },1100);
  };

  return (
    <div>
      <SHead title="🤖 AI Symptom Checker" sub="AI-powered health analysis — not a medical replacement"/>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20 }}>
        <div style={{ ...card(), display:"flex", flexDirection:"column" }}>
          <div style={{ flex:1, overflowY:"auto", maxHeight:440, display:"flex", flexDirection:"column", gap:14, marginBottom:18, paddingRight:4 }}>
            {chat.map((m,i)=>(
              <div key={i} style={{ display:"flex", justifyContent:m.r==="user"?"flex-end":"flex-start", gap:10 }}>
                {m.r==="ai"&&<div style={{ width:34, height:34, borderRadius:"50%", background:`linear-gradient(135deg,${K.indigo},#4f46e5)`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>🤖</div>}
                <div style={{ maxWidth:"74%", background:m.r==="user"?`linear-gradient(135deg,${K.indigo},#4338ca)`:"rgba(255,255,255,.05)", border:m.r==="ai"?"1px solid rgba(255,255,255,.07)":"none", borderRadius:m.r==="user"?"16px 4px 16px 16px":"4px 16px 16px 16px", padding:"12px 16px" }}>
                  <p style={{ fontSize:13, color:K.text, lineHeight:1.7, whiteSpace:"pre-line", margin:0 }}>{m.t}</p>
                </div>
              </div>
            ))}
            {busy&&<div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <div style={{ width:34, height:34, borderRadius:"50%", background:`linear-gradient(135deg,${K.indigo},#4f46e5)`, display:"flex", alignItems:"center", justifyContent:"center" }}>🤖</div>
              <div style={{ background:"rgba(255,255,255,.05)", borderRadius:"4px 16px 16px 16px", padding:"12px 16px", display:"flex", gap:5 }}>
                {[0,1,2].map(i=><span key={i} style={{ width:7, height:7, borderRadius:"50%", background:K.indigo, display:"block", animation:`pulse 1s ${i*.22}s infinite` }}/>)}
              </div>
            </div>}
          </div>
          <Row gap={10}>
            <Inp placeholder="Describe your symptoms…" value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&run()}/>
            <Btn onClick={()=>run()} style={{ flexShrink:0, padding:"10px 20px" }}>Analyze</Btn>
          </Row>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:12 }}>
            <p style={{ fontSize:11, color:K.muted, width:"100%", margin:"0 0 4px" }}>Quick:</p>
            {["fever","headache","cough","chest pain","fatigue","dizziness","stomach pain"].map(s=>(
              <button key={s} onClick={()=>run(s)} style={{ background:"rgba(99,102,241,.12)", border:"1px solid rgba(99,102,241,.25)", borderRadius:20, padding:"5px 13px", cursor:"pointer", color:"#a5b4fc", fontSize:12, fontWeight:600 }}>{s}</button>
            ))}
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div style={card()}>
            <p style={{ fontSize:14, fontWeight:800, color:K.text, marginBottom:14 }}>⚡ Capabilities</p>
            {[["🔍","Symptom Recognition","50+ conditions"],["📊","Severity Rating","Low/Moderate/High"],["💊","Treatment Advice","General guidance"],["🏥","Doctor Referral","Booking integration"],["📈","Pattern Tracking","History log"]].map(([e,t,s])=>(
              <div key={t} style={{ display:"flex", gap:12, padding:"10px 0", borderBottom:`1px solid rgba(255,255,255,.04)` }}>
                <span style={{ fontSize:18 }}>{e}</span>
                <div><p style={{ fontSize:13, fontWeight:700, color:K.text, margin:0 }}>{t}</p><p style={{ fontSize:11, color:K.muted, marginTop:2 }}>{s}</p></div>
              </div>
            ))}
          </div>
          <div style={{ background:"rgba(244,63,94,.08)", border:"1px solid rgba(244,63,94,.25)", borderRadius:14, padding:16 }}>
            <p style={{ fontSize:13, fontWeight:800, color:"#fb7185", marginBottom:10 }}>⚠️ Emergency Signs</p>
            {["Chest pain / tightness","Difficulty breathing","Sudden severe headache","Stroke (F.A.S.T.)","Loss of consciousness"].map(s=><p key={s} style={{ fontSize:12, color:K.muted, margin:"4px 0" }}>• {s}</p>)}
            <p style={{ fontSize:13, color:"#fb7185", marginTop:10, fontWeight:700 }}>📞 Call 112 immediately!</p>
          </div>
        </div>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:.25}50%{opacity:1}}`}</style>
    </div>
  );
}

// ─── 8. PDF REPORTS ───────────────────────────────────────────────────────────
function PDFReports() {
  const [sel,setSel]=useState(null); const [done,setDone]=useState(false);
  const p=sel?PATIENTS.find(x=>x.id===+sel):null;
  const gen=()=>{ setDone(true); setTimeout(()=>setDone(false),2500); };
  return (
    <div>
      <SHead title="📄 PDF Report Generator" sub="Generate comprehensive patient health reports"/>
      <Grid cols={2} gap={24}>
        <div style={card()}>
          <p style={{ fontSize:15, fontWeight:700, color:K.text, marginBottom:16 }}>Select Patient</p>
          {PATIENTS.map(pt=>(
            <div key={pt.id} onClick={()=>setSel(String(pt.id))} style={{ display:"flex", alignItems:"center", gap:14, padding:"13px 15px", borderRadius:12, cursor:"pointer", marginBottom:10, background:sel===String(pt.id)?"rgba(99,102,241,.15)":"rgba(255,255,255,.03)", border:`1px solid ${sel===String(pt.id)?"rgba(99,102,241,.4)":"rgba(255,255,255,.07)"}`, transition:"all .2s" }}>
              <Av name={pt.name} sz={42}/>
              <div style={{ flex:1 }}><p style={{ fontSize:14, fontWeight:700, color:K.text, margin:0 }}>{pt.name}</p><p style={{ fontSize:12, color:K.muted, marginTop:2 }}>{pt.condition} · {pt.doctor}</p></div>
              {sel===String(pt.id)&&<span style={{ color:K.indigo, fontWeight:800, fontSize:16 }}>✓</span>}
            </div>
          ))}
        </div>
        <div>
          {p?<div style={card()}>
            <div style={{ background:"rgba(99,102,241,.1)", border:"1px solid rgba(99,102,241,.2)", borderRadius:12, padding:20, marginBottom:20 }}>
              <Row center gap={14} style={{ marginBottom:16 }}><Av name={p.name} sz={52}/><div><h3 style={{ fontSize:17, fontWeight:800, color:K.text, margin:0 }}>{p.name}</h3><p style={{ fontSize:12, color:K.indigo, marginTop:3 }}>ID: #PT-{String(p.id).padStart(4,"0")}</p></div></Row>
              <Grid cols={2} gap={10}>
                {[["Age",p.age],["Blood",p.blood],["Condition",p.condition],["Doctor",p.doctor],["Last Visit",p.lastVisit],["BMI",p.bmi]].map(([k,v])=>(
                  <div key={k} style={{ background:"rgba(255,255,255,.04)", borderRadius:8, padding:"9px 12px" }}><p style={{ fontSize:10, color:K.muted, fontWeight:600, margin:0 }}>{k}</p><p style={{ fontSize:14, color:K.text, fontWeight:700, marginTop:3 }}>{v}</p></div>
                ))}
              </Grid>
            </div>
            <p style={{ fontSize:13, fontWeight:700, color:K.text, marginBottom:10 }}>Include Sections:</p>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:20 }}>
              {["Patient Demographics","Vital Signs History","Current Medications","Lab Results","Treatment Plan","Doctor's Notes","Next Appointment","Emergency Contacts"].map(s=>(
                <label key={s} style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}>
                  <input type="checkbox" defaultChecked style={{ accentColor:K.indigo, width:14, height:14 }}/>
                  <span style={{ fontSize:13, color:K.muted }}>{s}</span>
                </label>
              ))}
            </div>
            <Btn v={done?"ok":"pri"} onClick={gen} style={{ width:"100%", justifyContent:"center", padding:"14px 0", fontSize:15 }}>{done?"✓  Generated!":"📄  Generate PDF Report"}</Btn>
            {done&&<div style={{ marginTop:12, padding:14, background:"rgba(16,185,129,.1)", border:"1px solid rgba(16,185,129,.25)", borderRadius:10, textAlign:"center" }}>
              <p style={{ fontSize:13, color:K.green, fontWeight:700, margin:0 }}>✅ In production this triggers jsPDF download with charts & clinic branding.</p>
            </div>}
          </div>:<div style={{ ...card(), display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:420, textAlign:"center" }}>
            <p style={{ fontSize:60 }}>📋</p>
            <p style={{ fontSize:17, fontWeight:700, color:K.text }}>Select a Patient</p>
            <p style={{ fontSize:13, color:K.muted }}>Choose from the list to preview and generate a report.</p>
          </div>}
        </div>
      </Grid>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────
const NAV=[
  {id:"dashboard",    label:"Dashboard",          emoji:"🏥"},
  {id:"patients",     label:"Patients",            emoji:"👥"},
  {id:"appointments", label:"Appointments",        emoji:"📅"},
  {id:"analytics",    label:"Analytics",           emoji:"📊"},
  {id:"mobile",       label:"Mobile App Preview",  emoji:"📱"},
  {id:"bmi",          label:"BMI Calculator",      emoji:"⚖️"},
  {id:"ai",           label:"AI Symptom Checker",  emoji:"🤖"},
  {id:"pdf",          label:"PDF Reports",         emoji:"📄"},
];
const TABS={dashboard:Dashboard,patients:Patients,appointments:Appointments,analytics:Analytics,mobile:Mobile,bmi:BMICalc,ai:AIChecker,pdf:PDFReports};

export default function App() {
  const [active,setActive]=useState("dashboard");
  const Tab=TABS[active];
  const cur=NAV.find(n=>n.id===active);
  return (
    <div style={{ fontFamily:"'Inter',-apple-system,sans-serif", background:K.bg, minHeight:"100vh", color:K.text, display:"flex" }}>

      {/* ── Sidebar ── */}
      <div style={{ width:236, background:"linear-gradient(180deg,#13162a,#0d0f1c)", borderRight:`1px solid ${K.border}`, padding:"22px 0", display:"flex", flexDirection:"column", position:"fixed", top:0, left:0, bottom:0, zIndex:100 }}>
        <div style={{ padding:"0 20px 24px", borderBottom:`1px solid rgba(255,255,255,.06)`, marginBottom:8 }}>
          <Row center gap={10}>
            <div style={{ width:38, height:38, borderRadius:11, background:`linear-gradient(135deg,${K.indigo},${K.cyan})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>🏥</div>
            <div>
              <p style={{ fontSize:16, fontWeight:800, background:`linear-gradient(135deg,${K.indigo},${K.cyan})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", margin:0 }}>HealthOS</p>
              <p style={{ fontSize:10, color:K.muted, marginTop:1 }}>Smart Health Tracker</p>
            </div>
          </Row>
        </div>
        <div style={{ flex:1, padding:"4px 10px", overflowY:"auto" }}>
          {NAV.map(n=>(
            <div key={n.id} onClick={()=>setActive(n.id)} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 12px", borderRadius:10, cursor:"pointer", marginBottom:3, transition:"all .18s", background:active===n.id?"rgba(99,102,241,.18)":"transparent", border:active===n.id?`1px solid rgba(99,102,241,.3)`:"1px solid transparent", color:active===n.id?"#a5b4fc":K.muted }}>
              <span style={{ fontSize:16 }}>{n.emoji}</span>
              <span style={{ fontSize:13, fontWeight:600 }}>{n.label}</span>
            </div>
          ))}
        </div>
        <div style={{ padding:"0 10px 8px" }}>
          <div style={{ padding:"12px 14px", borderRadius:12, background:"rgba(255,255,255,.03)", border:`1px solid rgba(255,255,255,.06)` }}>
            <Row center gap={10}><Av name="D" sz={34}/><div><p style={{ fontSize:13, fontWeight:700, color:K.text, margin:0 }}>Dr. Rajan</p><p style={{ fontSize:11, color:K.muted, marginTop:1 }}>Cardiologist</p></div></Row>
            <Badge c="green" style={{ marginTop:10, display:"inline-block" }}>● Online</Badge>
          </div>
        </div>
      </div>

      {/* ── Main ── */}
      <div style={{ flex:1, marginLeft:236, display:"flex", flexDirection:"column", minHeight:"100vh" }}>
        <div style={{ background:"rgba(16,19,36,.88)", backdropFilter:"blur(14px)", borderBottom:`1px solid ${K.border}`, padding:"14px 28px", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50 }}>
          <div>
            <h1 style={{ fontSize:17, fontWeight:800, color:K.text, margin:0 }}>{cur?.emoji} {cur?.label}</h1>
            <p style={{ fontSize:11, color:K.muted, marginTop:2 }}>Mon, March 02, 2026</p>
          </div>
          <Row center gap={12}>
            <div style={{ position:"relative" }}>
              <button style={{ background:"rgba(255,255,255,.05)", border:`1px solid rgba(255,255,255,.08)`, borderRadius:10, padding:"8px 12px", cursor:"pointer", color:K.muted, fontSize:18 }}>🔔</button>
              <span style={{ position:"absolute", top:-5, right:-5, width:18, height:18, borderRadius:"50%", background:K.red, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:900, color:"#fff" }}>3</span>
            </div>
            <div style={{ width:1, height:28, background:"rgba(255,255,255,.08)" }}/>
            <Row center gap={10}><Av name="D" sz={36}/><div><p style={{ fontSize:13, fontWeight:700, color:K.text, margin:0 }}>Dr. Rajan</p><p style={{ fontSize:11, color:K.muted, marginTop:1 }}>Cardiologist</p></div></Row>
          </Row>
        </div>
        <div style={{ padding:28, flex:1 }}><Tab/></div>
      </div>
    </div>
  );
}