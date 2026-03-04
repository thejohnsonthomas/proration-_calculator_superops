import React, { useState, useCallback, useMemo } from "react";

const _l = document.createElement("link");
_l.rel = "stylesheet";
_l.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap";
document.head.appendChild(_l);

const C = {
  bg:      "#09000F",
  s0:      "#0D0118",
  s1:      "#120120",
  s2:      "#180228",
  s3:      "#1E0430",
  border:  "#220636",
  borderA: "#FF005522",
  pink:    "#FF0055",
  pinkLt:  "#FF3377",
  pinkDk:  "#CC0044",
  pinkBg:  "#FF00550D",
  sage:    "#65CB9A",
  sageBg:  "#65CB9A0F",
  sun:     "#F9D24B",
  sunBg:   "#F9D24B0F",
  aqua:    "#7794EF",
  violet:  "#6F60BF",
  white:   "#FFFFFF",
  w80:     "#F7F7F7",
  w60:     "#C0C5CA",
  w40:     "#9A9FA6",
  w20:     "#5D6369",
  w10:     "#2D1040",
};

const PRICING = {
  monthly: {
    superplus:[{up:150,r:2.5},{up:500,r:2.3},{up:1000,r:2.1},{up:Infinity,r:2.0}],
    primeplus:[{up:150,r:2.5},{up:500,r:2.3},{up:1000,r:2.1},{up:Infinity,r:2.0}],
    prime:   [{up:100,r:1.5},{up:500,r:1.4},{up:1000,r:1.3},{up:Infinity,r:1.2}],
  },
  annual: {
    superplus:[{up:150,r:2.2},{up:500,r:2.1},{up:1000,r:1.9},{up:Infinity,r:1.8}],
    primeplus:[{up:150,r:2.2},{up:500,r:2.1},{up:1000,r:1.9},{up:Infinity,r:1.8}],
    prime:   [{up:100,r:1.3},{up:500,r:1.2},{up:1000,r:1.1},{up:Infinity,r:1.0}],
  },
};
const PLANS = [
  { v:"superplus", label:"Super Plus",  sub:"MDM" },
  { v:"primeplus", label:"Prime Plus",  sub:"Truly Unified IT with MDM" },
  { v:"prime",     label:"Prime",       sub:"Core IT Platform" },
];
const PLAN_LABELS = { superplus:"Super Plus", primeplus:"Prime Plus", prime:"Prime" };
const TIER_COLORS  = [C.pink, C.aqua, C.violet, C.sage];

function calcTiered(devices, slabs) {
  let total=0, prev=0; const rows=[];
  for (const s of slabs) {
    if (devices<=prev) break;
    const cap = s.up===Infinity ? devices : s.up;
    const n = Math.min(devices,cap)-prev;
    rows.push({from:prev+1, to:prev+n, count:n, rate:s.r, amount:n*s.r});
    total += n*s.r; prev=cap;
    if (prev>=devices) break;
  }
  return {total,rows};
}
function daysInMonth(y,m){return new Date(y,m+1,0).getDate();}
function usd(n){return n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});}
const F={fontFamily:"'Inter',-apple-system,sans-serif"};

// ── Atoms ─────────────────────────────────────────────────────────────────

function Step({n, label}) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
      <div style={{width:22,height:22,borderRadius:"50%",flexShrink:0,
        background:C.pinkBg,border:`1px solid ${C.pink}44`,
        display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:9,fontWeight:900,color:C.pink,letterSpacing:"0.04em"}}>
        {n}
      </div>
      <span style={{...F,fontSize:10,fontWeight:800,color:C.w20,textTransform:"uppercase",letterSpacing:"0.12em"}}>{label}</span>
      <div style={{flex:1,height:1,background:`linear-gradient(90deg,${C.border},transparent)`}}/>
    </div>
  );
}

function FocusInput({iconEl, style={}, ...props}) {
  const [fo,setFo]=useState(false);
  return (
    <div style={{position:"relative"}}>
      {iconEl && (
        <div style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)",
          pointerEvents:"none",color:fo?C.pink:C.w20,transition:"color 0.15s",lineHeight:0}}>
          {iconEl}
        </div>
      )}
      <input {...props}
        onFocus={e=>{setFo(true);props.onFocus&&props.onFocus(e);}}
        onBlur={e=>{setFo(false);props.onBlur&&props.onBlur(e);}}
        style={{...F,width:"100%",boxSizing:"border-box",
          padding:iconEl?"11px 14px 11px 40px":"11px 14px",
          fontSize:14,fontWeight:500,color:C.white,
          background:C.s3,border:`1px solid ${fo?C.pink:C.border}`,
          borderRadius:10,outline:"none",colorScheme:"dark",
          boxShadow:fo?`0 0 0 3px ${C.pink}14`:"none",
          transition:"all 0.15s",...style}}
      />
    </div>
  );
}

function PlanCards({value, onChange}) {
  return (
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
      {PLANS.map(p => {
        const on = value===p.v;
        return (
          <button key={p.v} onClick={()=>onChange(p.v)} style={{
            ...F,cursor:"pointer",textAlign:"left",padding:"14px 13px 12px",
            borderRadius:13,transition:"all 0.18s",
            background:on?`linear-gradient(160deg,${C.pinkBg},${C.s3})`:"transparent",
            border:`1px solid ${on?C.pink:C.border}`,
            boxShadow:on?`0 0 0 1px ${C.pink}20,0 6px 24px ${C.pink}18`:"none",
          }}>
            <div style={{marginBottom:10}}>
              {on
                ? <div style={{width:16,height:16,borderRadius:"50%",background:C.pink,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    boxShadow:`0 0 12px ${C.pink}80`}}>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1.5 4l2 2L6.5 2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                : <div style={{width:16,height:16,borderRadius:"50%",border:`1.5px solid ${C.w10}`}}/>
              }
            </div>
            <p style={{...F,margin:"0 0 3px",fontSize:12,fontWeight:800,
              color:on?C.white:C.w20,letterSpacing:"-0.01em"}}>{p.label}</p>
            <p style={{...F,margin:0,fontSize:10,fontWeight:400,
              color:on?C.pinkLt+"70":C.w10}}>{p.sub}</p>
          </button>
        );
      })}
    </div>
  );
}

function TenureToggle({value, onChange}) {
  return (
    <div style={{display:"flex",marginTop:10,background:C.s3,
      border:`1px solid ${C.border}`,borderRadius:11,padding:3,gap:3}}>
      {[{v:"monthly",label:"Monthly"},{v:"annual",label:"Annual"}].map(o=>{
        const on=value===o.v;
        return (
          <button key={o.v} onClick={()=>onChange(o.v)} style={{
            ...F,flex:1,padding:"9px 0",fontSize:12,fontWeight:700,border:"none",
            borderRadius:8,cursor:"pointer",transition:"all 0.18s",
            background:on?`linear-gradient(90deg,${C.pinkDk},${C.pink})`:"transparent",
            color:on?C.white:C.w20,
            boxShadow:on?`0 2px 14px ${C.pink}55`:"none",
          }}>{o.label}</button>
        );
      })}
    </div>
  );
}

function TierHint({devices, plan, tenure}) {
  const hint = useMemo(()=>{
    const d=parseInt(devices);
    if(!d||d<1) return null;
    const slabs=PRICING[tenure][plan];
    let prev=0,idx=0;
    for(const s of slabs){
      const cap=s.up===Infinity?Infinity:s.up;
      if(d<=cap){
        const rem=s.up===Infinity?null:s.up-d;
        return {tier:idx+1,rate:s.r,remaining:rem,nextRate:slabs[idx+1]?.r||null};
      }
      prev=cap; idx++;
    }
    return null;
  },[devices,plan,tenure]);
  if(!hint) return null;
  const col=TIER_COLORS[(hint.tier-1)%TIER_COLORS.length];
  return (
    <div style={{display:"flex",alignItems:"center",gap:8,marginTop:8,flexWrap:"wrap"}}>
      <span style={{...F,fontSize:11,fontWeight:700,color:col,
        background:col+"14",border:`1px solid ${col}30`,
        borderRadius:999,padding:"3px 10px",letterSpacing:"0.05em"}}>
        Tier {hint.tier} — ${hint.rate.toFixed(2)}/device
      </span>
      {hint.remaining&&hint.nextRate&&(
        <span style={{...F,fontSize:11,color:C.w20}}>
          {hint.remaining} more → ${hint.nextRate.toFixed(2)}/device
        </span>
      )}
    </div>
  );
}

function DaysBar({startDate}) {
  const info = useMemo(()=>{
    if(!startDate) return null;
    const dt=new Date(startDate+"T00:00:00");
    const y=dt.getFullYear(),m=dt.getMonth(),day=dt.getDate();
    const total=daysInMonth(y,m),rem=total-day+1;
    return {rem,total,pct:Math.round((rem/total)*100),
      month:dt.toLocaleString("default",{month:"long"})};
  },[startDate]);
  if(!info) return null;
  return (
    <div style={{marginTop:10}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
        <span style={{...F,fontSize:11,color:C.w20}}>Days billable in {info.month}</span>
        <span style={{...F,fontSize:11,fontWeight:700,color:C.aqua}}>{info.rem} / {info.total} days</span>
      </div>
      <div style={{height:3,background:C.s3,borderRadius:99,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${info.pct}%`,borderRadius:99,
          background:`linear-gradient(90deg,${C.aqua},${C.violet})`,transition:"width 0.4s ease"}}/>
      </div>
    </div>
  );
}

function DiscountCards({value, onChange}) {
  const opts=[
    {v:"percent",sym:"%",label:"Percentage",hint:"e.g. 10% off"},
    {v:"flat",   sym:"$",label:"Fixed Amount",hint:"e.g. $200 off"},
  ];
  return (
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
      {opts.map(o=>{
        const on=value===o.v;
        return (
          <button key={o.v} onClick={()=>onChange(o.v)} style={{
            ...F,cursor:"pointer",textAlign:"left",padding:"14px 15px",borderRadius:12,
            transition:"all 0.18s",
            background:on?`linear-gradient(155deg,${C.pinkBg},${C.s3})`:"transparent",
            border:`1px solid ${on?C.pink:C.border}`,
            boxShadow:on?`0 0 0 1px ${C.pink}18,0 4px 18px ${C.pink}15`:"none",
          }}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <div style={{width:34,height:34,borderRadius:10,
                background:on?`linear-gradient(135deg,${C.pinkDk},${C.pink})`:`${C.border}`,
                display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:16,fontWeight:900,color:on?C.white:C.w20,
                boxShadow:on?`0 4px 12px ${C.pink}50`:"none",
                transition:"all 0.2s"}}>
                {o.sym}
              </div>
              <div style={{width:18,height:18,borderRadius:"50%",
                border:`1.5px solid ${on?C.pink:C.border}`,
                background:on?C.pink:"transparent",
                display:"flex",alignItems:"center",justifyContent:"center",
                boxShadow:on?`0 0 10px ${C.pink}60`:"none",
                transition:"all 0.2s"}}>
                {on&&<svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1.5 4l2 2L6.5 2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>}
              </div>
            </div>
            <p style={{...F,margin:"0 0 2px",fontSize:12,fontWeight:700,color:on?C.white:C.w20}}>{o.label}</p>
            <p style={{...F,margin:0,fontSize:10,color:on?C.pinkLt+"70":C.w10}}>{o.hint}</p>
          </button>
        );
      })}
    </div>
  );
}

function DiscountValueInput({discType, value, onChange}) {
  const [fo,setFo]=useState(false);
  const sym=discType==="percent"?"%":"$";
  return (
    <div style={{position:"relative",marginTop:10}}>
      <div style={{position:"absolute",left:0,top:0,bottom:0,width:46,zIndex:2,
        display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none",
        background:fo?C.pinkBg:C.s3,
        borderRight:`1px solid ${fo?C.pink:C.border}`,
        borderRadius:"10px 0 0 10px",transition:"all 0.15s"}}>
        <span style={{fontSize:16,fontWeight:800,color:fo?C.pink:C.w20,transition:"color 0.15s"}}>{sym}</span>
      </div>
      <input type="number" min="0" max={discType==="percent"?100:undefined}
        placeholder={discType==="percent"?"Enter percentage discount":"Enter fixed discount amount"}
        value={value} onChange={onChange}
        onFocus={()=>setFo(true)} onBlur={()=>setFo(false)}
        style={{...F,width:"100%",boxSizing:"border-box",
          paddingLeft:58,paddingRight:14,paddingTop:11,paddingBottom:11,
          fontSize:14,fontWeight:600,color:C.white,
          background:C.s3,border:`1px solid ${fo?C.pink:C.border}`,
          borderRadius:10,outline:"none",
          boxShadow:fo?`0 0 0 3px ${C.pink}14`:"none",
          transition:"all 0.15s"}}
      />
    </div>
  );
}

function TierVisualBar({rows}) {
  return (
    <div style={{marginBottom:18}}>
      <div style={{display:"flex",height:6,borderRadius:99,overflow:"hidden",gap:1.5,marginBottom:10}}>
        {rows.map((r,i)=>(
          <div key={i} style={{flex:r.count,minWidth:4,
            background:TIER_COLORS[i%TIER_COLORS.length],opacity:0.8,
            borderRadius:i===0?"99px 0 0 99px":i===rows.length-1?"0 99px 99px 0":0}}/>
        ))}
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:"6px 16px"}}>
        {rows.map((r,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:5}}>
            <div style={{width:7,height:7,borderRadius:"50%",flexShrink:0,background:TIER_COLORS[i%TIER_COLORS.length]}}/>
            <span style={{...F,fontSize:10,color:C.w20,fontWeight:500}}>
              Tier {i+1}: {r.count.toLocaleString()} devices @ ${r.rate.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────
export default function App() {
  const today=new Date();
  const pad=n=>String(n).padStart(2,"0");
  const defDate=`${today.getFullYear()}-${pad(today.getMonth()+1)}-${pad(today.getDate())}`;

  const [f,setF]=useState({plan:"superplus",tenure:"monthly",devices:"",startDate:defDate,discType:"percent",discValue:""});
  const [result,setResult]=useState(null);
  const [applied,setApplied]=useState(null);
  const [dirty,setDirty]=useState(false);
  const [err,setErr]=useState("");

  const set=(k,v)=>{setF(p=>({...p,[k]:v}));setDirty(true);};

  const calculate=useCallback(()=>{
    const d=parseInt(f.devices);
    if(!d||d<1){setErr("Enter a valid number of devices.");return;}
    if(!f.startDate){setErr("Pick a start date.");return;}
    setErr("");
    const dt=new Date(f.startDate+"T00:00:00");
    const y=dt.getFullYear(),m=dt.getMonth(),day=dt.getDate();
    const total=daysInMonth(y,m),rem=total-day+1;
    const {total:gross,rows}=calcTiered(d,PRICING[f.tenure][f.plan]);
    const dv=parseFloat(f.discValue)||0;
    const discAmt=f.discType==="percent"?gross*(dv/100):Math.min(dv,gross);
    const net=gross-discAmt;
    const prorated=(net/total)*rem,proratedGross=(gross/total)*rem;
    const nm=m===11?0:m+1,ny=m===11?y+1:y;
    const nextDate=new Date(ny,nm,1).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
    setResult({gross,net,discAmt,prorated,proratedGross,rows,rem,total,nextDate,
      isAnnual:f.tenure==="annual",month:dt.toLocaleString("default",{month:"long"}),year:y});
    setApplied({...f,d});
    setDirty(false);
  },[f]);

  const hasDisc=result&&result.discAmt>0;

  return (
    <div style={{...F,background:C.bg,minHeight:"100vh"}}>

      {/* ── Nav ── */}
      <nav style={{background:`${C.s0}f2`,backdropFilter:"blur(20px)",
        borderBottom:`1px solid ${C.border}`,height:58,
        display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"0 28px",position:"sticky",top:0,zIndex:100}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,borderRadius:8,flexShrink:0,
            background:`linear-gradient(135deg,${C.pinkDk},${C.pink})`,
            display:"flex",alignItems:"center",justifyContent:"center",
            boxShadow:`0 2px 14px ${C.pink}60`,fontSize:14,fontWeight:900,color:C.white}}>S</div>
          <span style={{fontSize:14,fontWeight:800,color:C.white,letterSpacing:"-0.02em"}}>SuperOps</span>
          <span style={{color:C.border,fontSize:18,margin:"0 2px",fontWeight:200}}>|</span>
          <span style={{fontSize:12,color:C.w20,fontWeight:500}}>Proration Calculator</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6,
          background:C.pinkBg,border:`1px solid ${C.pink}35`,
          borderRadius:999,padding:"4px 12px"}}>
          <div style={{width:5,height:5,borderRadius:"50%",background:C.pink,boxShadow:`0 0 7px ${C.pink}`}}/>
          <span style={{...F,fontSize:9,fontWeight:800,color:C.pink,letterSpacing:"0.1em",textTransform:"uppercase"}}>Internal Tool</span>
        </div>
      </nav>

      <div style={{maxWidth:660,margin:"0 auto",padding:"36px 20px 80px"}}>

        {/* Hero text */}
        <div style={{marginBottom:30}}>
          <p style={{...F,margin:"0 0 8px",fontSize:10,fontWeight:700,color:C.pinkDk,letterSpacing:"0.16em",textTransform:"uppercase"}}>
            Calendar Billing · Mid-Month
          </p>
          <h1 style={{...F,margin:"0 0 10px",fontSize:30,fontWeight:900,color:C.white,letterSpacing:"-0.03em",lineHeight:1.1}}>
            Proration Calculator
          </h1>
          <p style={{...F,margin:0,fontSize:13,color:C.w20,lineHeight:1.7,maxWidth:420}}>
            Close a deal today — know exactly what to invoice this month before full billing starts on the 1st.
          </p>
        </div>

        {/* ── Form ── */}
        <div style={{background:C.s1,border:`1px solid ${C.border}`,
          borderRadius:18,padding:26,boxShadow:"0 12px 48px rgba(0,0,0,0.6)",marginBottom:14}}>

          {/* 01 Plan */}
          <Step n="01" label="Plan & Tenure"/>
          <div style={{marginBottom:26}}>
            <PlanCards value={f.plan} onChange={v=>set("plan",v)}/>
            <TenureToggle value={f.tenure} onChange={v=>set("tenure",v)}/>
          </div>

          {/* 02 Devices */}
          <Step n="02" label="Endpoints"/>
          <div style={{marginBottom:26}}>
            <FocusInput type="number" min="1" placeholder="Number of devices — e.g. 250"
              value={f.devices} onChange={e=>set("devices",e.target.value)}
              iconEl={<svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <rect x="1" y="3" width="8" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M9 5.5h3.5a1 1 0 011 1V10a1 1 0 01-1 1H9" stroke="currentColor" strokeWidth="1.3"/>
                <circle cx="4" cy="11.5" r="1" fill="currentColor"/>
                <circle cx="11.5" cy="11.5" r="1" fill="currentColor"/>
              </svg>}
            />
            <TierHint devices={f.devices} plan={f.plan} tenure={f.tenure}/>
          </div>

          {/* 03 Date */}
          <Step n="03" label="Deal Date"/>
          <div style={{marginBottom:26}}>
            <FocusInput type="date" value={f.startDate}
              onChange={e=>set("startDate",e.target.value)}
              style={{colorScheme:"dark"}}
              iconEl={<svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="2.5" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M1 6h12M4.5 1v3M9.5 1v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>}
            />
            <DaysBar startDate={f.startDate}/>
          </div>

          {/* 04 Discount */}
          <Step n="04" label="Discount — Optional"/>
          <div style={{marginBottom:20}}>
            <DiscountCards value={f.discType}
              onChange={v=>{set("discType",v);set("discValue","");}}/>
            <DiscountValueInput discType={f.discType} value={f.discValue}
              onChange={e=>set("discValue",e.target.value)}/>
          </div>

          {err&&(
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:14,
              background:"#FF00550C",border:`1px solid ${C.pink}35`,
              borderRadius:10,padding:"10px 14px",fontSize:12,color:"#FF6680"}}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" stroke="#FF6680" strokeWidth="1.3"/>
                <path d="M7 4v3M7 9.5h.01" stroke="#FF6680" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              {err}
            </div>
          )}

          <button onClick={calculate} style={{
            ...F,width:"100%",padding:"13px 0",borderRadius:12,
            border:dirty?"none":`1px solid ${C.border}`,
            cursor:"pointer",fontSize:14,fontWeight:700,letterSpacing:"0.02em",transition:"all 0.2s",
            background:dirty?`linear-gradient(90deg,${C.pinkDk},${C.pink},${C.pinkLt})`:C.s3,
            color:dirty?C.white:C.w20,
            boxShadow:dirty?`0 4px 28px ${C.pink}60`:"none",
          }}>
            {dirty?"⚡  Calculate Proration":"✓  Up to date"}
          </button>
        </div>

        {/* ── Empty state ── */}
        {!result&&(
          <div style={{border:`1px dashed ${C.border}`,borderRadius:18,
            padding:"40px 24px",textAlign:"center"}}>
            <div style={{width:48,height:48,borderRadius:14,margin:"0 auto 14px",
              background:C.pinkBg,border:`1px solid ${C.pink}25`,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>⚡</div>
            <p style={{...F,margin:"0 0 4px",fontSize:14,fontWeight:700,color:C.w40}}>No calculation yet</p>
            <p style={{...F,margin:0,fontSize:12,color:C.w20}}>Fill in the steps above and hit Calculate</p>
          </div>
        )}

        {/* ── Results ── */}
        {result&&applied&&(
          <>
            {/* Hero card */}
            <div style={{position:"relative",overflow:"hidden",
              background:`linear-gradient(145deg,${C.s1} 0%,#1E0535 50%,${C.s1} 100%)`,
              border:`1px solid ${C.borderA}`,borderRadius:18,padding:28,marginBottom:12,
              boxShadow:`0 16px 56px ${C.pink}25`}}>
              {/* dot grid */}
              <div style={{position:"absolute",inset:0,pointerEvents:"none",opacity:0.5,
                backgroundImage:`radial-gradient(circle,${C.pink}18 1px,transparent 1px)`,
                backgroundSize:"22px 22px"}}/>
              {/* glow orb */}
              <div style={{position:"absolute",top:-80,right:-80,width:240,height:240,
                borderRadius:"50%",background:C.pink,opacity:0.05,filter:"blur(48px)",pointerEvents:"none"}}/>

              <div style={{position:"relative"}}>
                <div style={{display:"flex",justifyContent:"space-between",
                  alignItems:"flex-start",marginBottom:24,flexWrap:"wrap",gap:14}}>
                  <div>
                    <p style={{...F,margin:"0 0 10px",fontSize:9,fontWeight:800,
                      color:C.pink+"88",letterSpacing:"0.16em",textTransform:"uppercase"}}>
                      Prorated Amount · Due Now
                    </p>
                    <p style={{...F,margin:0,fontSize:52,fontWeight:900,color:C.white,
                      letterSpacing:"-0.04em",lineHeight:1,
                      textShadow:`0 0 40px ${C.pink}55`}}>
                      ${usd(result.prorated)}
                    </p>
                    <p style={{...F,margin:"8px 0 0",fontSize:12,color:C.w20}}>
                      {result.rem} of {result.total} days in {result.month} {result.year}
                    </p>
                  </div>
                  <div style={{background:C.s2,border:`1px solid ${C.border}`,
                    borderRadius:12,padding:"12px 16px",textAlign:"right",minWidth:140}}>
                    <p style={{...F,margin:"0 0 4px",fontSize:9,fontWeight:700,
                      color:C.w20,letterSpacing:"0.12em",textTransform:"uppercase"}}>Next Billing</p>
                    <p style={{...F,margin:0,fontSize:14,fontWeight:800,color:C.white}}>{result.nextDate}</p>
                    <p style={{...F,margin:"3px 0 0",fontSize:10,color:C.w20}}>
                      {PLAN_LABELS[applied.plan]} · {applied.tenure==="monthly"?"Monthly":"Annual"}
                    </p>
                  </div>
                </div>

                <div style={{borderTop:`1px solid ${C.borderA}`,paddingTop:20,
                  display:"grid",gridTemplateColumns:result.isAnnual?"1fr 1fr":"1fr",gap:20}}>
                  <div>
                    <p style={{...F,margin:"0 0 5px",fontSize:9,fontWeight:700,
                      color:C.w20,textTransform:"uppercase",letterSpacing:"0.12em"}}>
                      Full Monthly{hasDisc?" (after discount)":""}
                    </p>
                    <p style={{...F,margin:0,fontSize:26,fontWeight:900,color:C.white}}>
                      ${usd(result.net)}
                    </p>
                    {hasDisc&&<p style={{...F,margin:"2px 0 0",fontSize:11,
                      color:C.w20,textDecoration:"line-through"}}>${usd(result.gross)}</p>}
                  </div>
                  {result.isAnnual&&(
                    <div>
                      <p style={{...F,margin:"0 0 5px",fontSize:9,fontWeight:700,
                        color:C.w20,textTransform:"uppercase",letterSpacing:"0.12em"}}>Annual Total (from 1st)</p>
                      <p style={{...F,margin:0,fontSize:26,fontWeight:900,color:C.white}}>
                        ${usd(result.net*12)}
                      </p>
                      {hasDisc&&<p style={{...F,margin:"2px 0 0",fontSize:11,
                        color:C.w20,textDecoration:"line-through"}}>${usd(result.gross*12)}</p>}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Strips */}
            {hasDisc&&(
              <div style={{display:"flex",alignItems:"center",gap:10,
                background:C.sageBg,border:`1px solid ${C.sage}30`,
                borderRadius:12,padding:"11px 16px",marginBottom:10}}>
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                  <path d="M2 7.5l4.5 4.5L13 3" stroke={C.sage} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span style={{...F,fontSize:12,color:C.sage}}>
                  <strong>{applied.discType==="percent"?`${applied.discValue}% off`:`$${usd(result.discAmt)} off`}</strong>
                  {" — saves "}<strong>${usd(result.discAmt)}/month</strong>
                  {" · prorated saving: "}<strong>${usd(result.proratedGross-result.prorated)}</strong>
                </span>
              </div>
            )}

            <div style={{display:"flex",alignItems:"center",gap:10,
              background:C.sunBg,border:`1px solid ${C.sun}30`,
              borderRadius:12,padding:"11px 16px",marginBottom:14}}>
              <span style={{color:C.sun,fontSize:14,flexShrink:0}}>◈</span>
              <span style={{...F,fontSize:12,color:C.sun}}>
                <strong>Formula: </strong>
                (${usd(result.net)} ÷ {result.total} days) × {result.rem} remaining
                {" = "}<strong>${usd(result.prorated)}</strong>
              </span>
            </div>

            {/* Tier breakdown */}
            <div style={{background:C.s1,border:`1px solid ${C.border}`,
              borderRadius:18,padding:24,boxShadow:"0 6px 28px rgba(0,0,0,0.4)"}}>
              <div style={{display:"flex",justifyContent:"space-between",
                alignItems:"flex-start",marginBottom:18}}>
                <div>
                  <h3 style={{...F,margin:"0 0 3px",fontSize:15,fontWeight:800,
                    color:C.white,letterSpacing:"-0.01em"}}>Tier Breakdown</h3>
                  <p style={{...F,margin:0,fontSize:11,color:C.w20}}>
                    {PLAN_LABELS[applied.plan]} · {applied.d.toLocaleString()} devices
                  </p>
                </div>
                <span style={{...F,fontSize:10,fontWeight:700,color:C.pink,
                  background:C.pinkBg,border:`1px solid ${C.pink}30`,
                  padding:"4px 12px",borderRadius:999,letterSpacing:"0.07em",textTransform:"uppercase"}}>
                  {applied.tenure==="monthly"?"Monthly":"Annual"}
                </span>
              </div>

              <TierVisualBar rows={result.rows}/>

              <table style={{width:"100%",borderCollapse:"collapse"}}>
                <thead>
                  <tr style={{borderBottom:`1px solid ${C.border}`}}>
                    {["Range","Devices","Rate","Subtotal"].map((h,i)=>(
                      <th key={h} style={{...F,padding:"8px 10px",fontSize:10,fontWeight:700,
                        color:C.w20,textTransform:"uppercase",letterSpacing:"0.1em",
                        textAlign:i===0?"left":i===3?"right":"center"}}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row,i)=>{
                    const col=TIER_COLORS[i%TIER_COLORS.length];
                    return (
                      <tr key={i} style={{borderBottom:`1px solid ${C.border}55`}}>
                        <td style={{...F,padding:"12px 10px",fontSize:12,color:C.w40}}>
                          <div style={{display:"flex",alignItems:"center",gap:7}}>
                            <div style={{width:6,height:6,borderRadius:"50%",flexShrink:0,background:col}}/>
                            {row.from.toLocaleString()} – {row.to.toLocaleString()}
                          </div>
                        </td>
                        <td style={{...F,padding:"12px 10px",textAlign:"center",
                          fontSize:12,fontWeight:600,color:C.white}}>
                          {row.count.toLocaleString()}
                        </td>
                        <td style={{padding:"12px 10px",textAlign:"center"}}>
                          <span style={{...F,background:col+"15",border:`1px solid ${col}35`,
                            color:col,fontSize:11,fontWeight:700,
                            padding:"3px 10px",borderRadius:999}}>
                            ${row.rate.toFixed(2)}
                          </span>
                        </td>
                        <td style={{...F,padding:"12px 10px",textAlign:"right",
                          fontSize:13,fontWeight:700,color:C.white}}>
                          ${usd(row.amount)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr style={{borderTop:`1px solid ${C.borderA}`}}>
                    <td colSpan={3} style={{...F,padding:"13px 10px 0",fontSize:10,fontWeight:700,
                      color:C.w20,textTransform:"uppercase",letterSpacing:"0.1em"}}>Gross Monthly</td>
                    <td style={{...F,padding:"13px 10px 0",textAlign:"right",
                      fontSize:20,fontWeight:900,color:C.white}}>${usd(result.gross)}</td>
                  </tr>
                  {hasDisc&&(
                    <tr>
                      <td colSpan={3} style={{...F,padding:"6px 10px 0",fontSize:10,fontWeight:700,
                        color:C.sage,textTransform:"uppercase",letterSpacing:"0.1em"}}>After Discount</td>
                      <td style={{...F,padding:"6px 10px 0",textAlign:"right",
                        fontSize:20,fontWeight:900,color:C.sage}}>${usd(result.net)}</td>
                    </tr>
                  )}
                </tfoot>
              </table>
            </div>
          </>
        )}

        {/* Watermark */}
        <div style={{marginTop:40,display:"flex",flexDirection:"column",alignItems:"center",gap:8}}>
          <div style={{height:1,width:80,background:`linear-gradient(90deg,transparent,${C.border},transparent)`}}/>
          <p style={{...F,margin:0,fontSize:11,color:C.w10,letterSpacing:"0.04em"}}>
            SuperOps · Calendar Billing · Deal date inclusive
          </p>
          <div style={{display:"inline-flex",alignItems:"center",gap:7,
            padding:"5px 14px",borderRadius:999,
            background:C.pinkBg,border:`1px solid ${C.pink}28`}}>
            <span style={{color:C.pink,fontSize:11}}>✦</span>
            <a href="https://www.linkedin.com/in/thejohnsonthomas" target="_blank" rel="noopener noreferrer"
              style={{...F,fontSize:11,fontWeight:600,textDecoration:"none",
                background:`linear-gradient(90deg,${C.pink},${C.pinkLt})`,
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
              Built by thejohnsonthomas
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}