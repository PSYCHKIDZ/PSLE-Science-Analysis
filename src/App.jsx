import { useState } from "react";

/* ─────────────────────────── BRAND TOKENS ─────────────────────────── */
const BRAND = {
  brown:    "#5C3D2E",
  darkBrown:"#3B2314",
  leaf1:    "#E63946", // red
  leaf2:    "#F4722B", // orange
  leaf3:    "#F7B731", // yellow
  leaf4:    "#A8D08D", // lime
  leaf5:    "#2DC653", // green
  leaf6:    "#00B4D8", // teal/cyan
  leaf7:    "#4361EE", // blue
  leaf8:    "#7209B7", // purple
  leaf9:    "#F72585", // pink/magenta
  bg:       "#FFFEF7",
  surface:  "#FFFFFF",
  text:     "#2D1A0E",
  muted:    "#8A6A5A",
};

/* ─────────────────────────── DATA ─────────────────────────── */
const TOPICS = [
  "Diversity of Living & Non-Living Things",
  "Diversity of Materials",
  "Cycles: Life Cycles",
  "Cycles: Reproduction",
  "Cycles in Matter & Water",
  "Human System: Digestive",
  "Human System: Respiratory & Circulatory",
  "Plant System: Parts & Functions",
  "Plant System: Transport",
  "Electrical System",
  "Forces: Magnets",
  "Forces: Friction / Gravity / Elastic Spring",
  "Food Chains & Food Webs",
  "Adaptation",
  "Man's Impact on Environment",
  "Interactions within Environment",
  "Energy: Light",
  "Energy: Heat",
  "Energy: Photosynthesis",
  "Energy Conversion",
  "Experimental Techniques",
];

const LEVEL_MAP = {
  p34: ["Diversity of Living & Non-Living Things","Diversity of Materials","Cycles: Life Cycles","Forces: Magnets","Plant System: Parts & Functions","Human System: Digestive","Energy: Light","Energy: Heat","Cycles in Matter & Water"],
  p5:  ["Cycles: Reproduction","Human System: Respiratory & Circulatory","Plant System: Transport","Electrical System","Cycles in Matter & Water"],
  p6:  ["Forces: Friction / Gravity / Elastic Spring","Food Chains & Food Webs","Adaptation","Man's Impact on Environment","Interactions within Environment","Energy: Photosynthesis","Energy Conversion"],
  et:  ["Experimental Techniques"],
};

const LEVEL_LABELS = { p34:"P3 & P4", p5:"P5", p6:"P6", et:"Exp. Techniques" };
const LEVEL_COLORS = { p34: BRAND.leaf7, p5: BRAND.leaf5, p6: BRAND.leaf2, et: BRAND.leaf3 };
const LEVEL_TOPICS = {
  p34:"Diversity of Living Things · Diversity of Materials · Life Cycles · Magnets · Plant Parts & Functions · Digestive System · Energy: Light · Energy: Heat · Cycles in Matter & Water (½)",
  p5: "Reproduction · Respiratory & Circulatory · Plant Transport · Electrical System · Cycles in Matter & Water (½)",
  p6: "Forces (Friction/Gravity/Elastic) · Food Chains & Food Webs · Adaptation · Man's Impact · Interactions/Habitat · Photosynthesis · Energy Conversion",
  et: "Hypothesis · Aim · Fair test · Variables · Reliability · Accuracy · Steps of experiment · Control experiment",
};

const INTERACTIONS_SUBS = ["Food Chains & Food Webs","Adaptation","Man's Impact on Environment","Interactions within Environment"];
const SUB_COLORS = {
  "Food Chains & Food Webs":    BRAND.leaf5,
  "Adaptation":                 BRAND.leaf7,
  "Man's Impact on Environment":BRAND.leaf1,
  "Interactions within Environment": BRAND.leaf8,
};
const ET = "Experimental Techniques";

const YEARS_DATA = {
  2012:{A:{"Diversity of Living & Non-Living Things":4,"Diversity of Materials":0,"Cycles: Life Cycles":0,"Cycles: Reproduction":6,"Cycles in Matter & Water":6,"Human System: Digestive":2,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":4,"Plant System: Transport":0,"Electrical System":8,"Forces: Magnets":4,"Forces: Friction / Gravity / Elastic Spring":4,"Food Chains & Food Webs":2,"Adaptation":4,"Man's Impact on Environment":0,"Interactions within Environment":0,"Energy: Light":0,"Energy: Heat":2,"Energy: Photosynthesis":4,"Energy Conversion":4,"Experimental Techniques":6},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":0,"Cycles: Life Cycles":3,"Cycles: Reproduction":3,"Cycles in Matter & Water":3,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":0,"Forces: Magnets":3,"Forces: Friction / Gravity / Elastic Spring":0,"Food Chains & Food Webs":3,"Adaptation":0,"Man's Impact on Environment":0,"Interactions within Environment":3,"Energy: Light":3,"Energy: Heat":6,"Energy: Photosynthesis":6,"Energy Conversion":3,"Experimental Techniques":9}},
  2013:{A:{"Diversity of Living & Non-Living Things":6,"Diversity of Materials":2,"Cycles: Life Cycles":0,"Cycles: Reproduction":4,"Cycles in Matter & Water":4,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":6,"Forces: Magnets":2,"Forces: Friction / Gravity / Elastic Spring":4,"Food Chains & Food Webs":6,"Adaptation":2,"Man's Impact on Environment":2,"Interactions within Environment":0,"Energy: Light":0,"Energy: Heat":4,"Energy: Photosynthesis":6,"Energy Conversion":4,"Experimental Techniques":4},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":0,"Cycles: Life Cycles":0,"Cycles: Reproduction":3,"Cycles in Matter & Water":2,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":4,"Plant System: Transport":0,"Electrical System":0,"Forces: Magnets":0,"Forces: Friction / Gravity / Elastic Spring":0,"Food Chains & Food Webs":3,"Adaptation":3,"Man's Impact on Environment":0,"Interactions within Environment":4,"Energy: Light":0,"Energy: Heat":4,"Energy: Photosynthesis":7,"Energy Conversion":3,"Experimental Techniques":11}},
  2014:{A:{"Diversity of Living & Non-Living Things":6,"Diversity of Materials":2,"Cycles: Life Cycles":0,"Cycles: Reproduction":8,"Cycles in Matter & Water":4,"Human System: Digestive":2,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":0,"Plant System: Transport":4,"Electrical System":2,"Forces: Magnets":6,"Forces: Friction / Gravity / Elastic Spring":2,"Food Chains & Food Webs":2,"Adaptation":0,"Man's Impact on Environment":2,"Interactions within Environment":0,"Energy: Light":0,"Energy: Heat":4,"Energy: Photosynthesis":4,"Energy Conversion":6,"Experimental Techniques":2},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":3,"Cycles: Life Cycles":3,"Cycles: Reproduction":0,"Cycles in Matter & Water":5,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":5,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":0,"Forces: Magnets":3,"Forces: Friction / Gravity / Elastic Spring":0,"Food Chains & Food Webs":0,"Adaptation":2,"Man's Impact on Environment":3,"Interactions within Environment":2,"Energy: Light":0,"Energy: Heat":3,"Energy: Photosynthesis":0,"Energy Conversion":4,"Experimental Techniques":11}},
  2015:{A:{"Diversity of Living & Non-Living Things":2,"Diversity of Materials":2,"Cycles: Life Cycles":2,"Cycles: Reproduction":8,"Cycles in Matter & Water":6,"Human System: Digestive":2,"Human System: Respiratory & Circulatory":2,"Plant System: Parts & Functions":2,"Plant System: Transport":0,"Electrical System":6,"Forces: Magnets":4,"Forces: Friction / Gravity / Elastic Spring":6,"Food Chains & Food Webs":4,"Adaptation":0,"Man's Impact on Environment":2,"Interactions within Environment":0,"Energy: Light":0,"Energy: Heat":0,"Energy: Photosynthesis":4,"Energy Conversion":2,"Experimental Techniques":2},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":3,"Cycles: Life Cycles":0,"Cycles: Reproduction":3,"Cycles in Matter & Water":3,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":3,"Plant System: Parts & Functions":0,"Plant System: Transport":4,"Electrical System":0,"Forces: Magnets":2,"Forces: Friction / Gravity / Elastic Spring":2,"Food Chains & Food Webs":0,"Adaptation":3,"Man's Impact on Environment":0,"Interactions within Environment":0,"Energy: Light":2,"Energy: Heat":5,"Energy: Photosynthesis":0,"Energy Conversion":0,"Experimental Techniques":14}},
  2016:{A:{"Diversity of Living & Non-Living Things":6,"Diversity of Materials":2,"Cycles: Life Cycles":0,"Cycles: Reproduction":8,"Cycles in Matter & Water":8,"Human System: Digestive":2,"Human System: Respiratory & Circulatory":2,"Plant System: Parts & Functions":0,"Plant System: Transport":2,"Electrical System":4,"Forces: Magnets":0,"Forces: Friction / Gravity / Elastic Spring":6,"Food Chains & Food Webs":4,"Adaptation":0,"Man's Impact on Environment":2,"Interactions within Environment":0,"Energy: Light":0,"Energy: Heat":2,"Energy: Photosynthesis":2,"Energy Conversion":2,"Experimental Techniques":4},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":3,"Cycles: Life Cycles":3,"Cycles: Reproduction":5,"Cycles in Matter & Water":0,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":0,"Forces: Magnets":3,"Forces: Friction / Gravity / Elastic Spring":3,"Food Chains & Food Webs":0,"Adaptation":5,"Man's Impact on Environment":0,"Interactions within Environment":0,"Energy: Light":2,"Energy: Heat":5,"Energy: Photosynthesis":7,"Energy Conversion":2,"Experimental Techniques":6}},
  2017:{A:{"Diversity of Living & Non-Living Things":8,"Diversity of Materials":2,"Cycles: Life Cycles":2,"Cycles: Reproduction":6,"Cycles in Matter & Water":6,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":2,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":2,"Forces: Magnets":4,"Forces: Friction / Gravity / Elastic Spring":4,"Food Chains & Food Webs":4,"Adaptation":0,"Man's Impact on Environment":2,"Interactions within Environment":2,"Energy: Light":2,"Energy: Heat":4,"Energy: Photosynthesis":0,"Energy Conversion":4,"Experimental Techniques":2},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":0,"Cycles: Life Cycles":3,"Cycles: Reproduction":5,"Cycles in Matter & Water":3,"Human System: Digestive":3,"Human System: Respiratory & Circulatory":4,"Plant System: Parts & Functions":0,"Plant System: Transport":3,"Electrical System":0,"Forces: Magnets":5,"Forces: Friction / Gravity / Elastic Spring":5,"Food Chains & Food Webs":0,"Adaptation":0,"Man's Impact on Environment":0,"Interactions within Environment":3,"Energy: Light":0,"Energy: Heat":3,"Energy: Photosynthesis":2,"Energy Conversion":0,"Experimental Techniques":5}},
  2018:{A:{"Diversity of Living & Non-Living Things":6,"Diversity of Materials":4,"Cycles: Life Cycles":0,"Cycles: Reproduction":6,"Cycles in Matter & Water":4,"Human System: Digestive":2,"Human System: Respiratory & Circulatory":2,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":2,"Forces: Magnets":4,"Forces: Friction / Gravity / Elastic Spring":4,"Food Chains & Food Webs":4,"Adaptation":0,"Man's Impact on Environment":4,"Interactions within Environment":0,"Energy: Light":2,"Energy: Heat":2,"Energy: Photosynthesis":2,"Energy Conversion":2,"Experimental Techniques":6},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":3,"Cycles: Life Cycles":3,"Cycles: Reproduction":3,"Cycles in Matter & Water":0,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":0,"Plant System: Transport":3,"Electrical System":0,"Forces: Magnets":0,"Forces: Friction / Gravity / Elastic Spring":3,"Food Chains & Food Webs":0,"Adaptation":0,"Man's Impact on Environment":0,"Interactions within Environment":6,"Energy: Light":0,"Energy: Heat":0,"Energy: Photosynthesis":4,"Energy Conversion":3,"Experimental Techniques":16}},
  2019:{A:{"Diversity of Living & Non-Living Things":6,"Diversity of Materials":2,"Cycles: Life Cycles":0,"Cycles: Reproduction":4,"Cycles in Matter & Water":4,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":2,"Plant System: Parts & Functions":0,"Plant System: Transport":4,"Electrical System":4,"Forces: Magnets":4,"Forces: Friction / Gravity / Elastic Spring":6,"Food Chains & Food Webs":2,"Adaptation":0,"Man's Impact on Environment":4,"Interactions within Environment":2,"Energy: Light":2,"Energy: Heat":2,"Energy: Photosynthesis":2,"Energy Conversion":4,"Experimental Techniques":2},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":0,"Cycles: Life Cycles":3,"Cycles: Reproduction":3,"Cycles in Matter & Water":4,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":0,"Plant System: Transport":3,"Electrical System":3,"Forces: Magnets":3,"Forces: Friction / Gravity / Elastic Spring":2,"Food Chains & Food Webs":0,"Adaptation":3,"Man's Impact on Environment":2,"Interactions within Environment":0,"Energy: Light":0,"Energy: Heat":0,"Energy: Photosynthesis":0,"Energy Conversion":3,"Experimental Techniques":15}},
  2020:{A:{"Diversity of Living & Non-Living Things":8,"Diversity of Materials":4,"Cycles: Life Cycles":2,"Cycles: Reproduction":2,"Cycles in Matter & Water":10,"Human System: Digestive":4,"Human System: Respiratory & Circulatory":4,"Plant System: Parts & Functions":2,"Plant System: Transport":2,"Electrical System":4,"Forces: Magnets":4,"Forces: Friction / Gravity / Elastic Spring":4,"Food Chains & Food Webs":0,"Adaptation":0,"Man's Impact on Environment":0,"Interactions within Environment":0,"Energy: Light":2,"Energy: Heat":2,"Energy: Photosynthesis":2,"Energy Conversion":0,"Experimental Techniques":0},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":0,"Cycles: Life Cycles":0,"Cycles: Reproduction":5,"Cycles in Matter & Water":3,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":5,"Plant System: Parts & Functions":0,"Plant System: Transport":3,"Electrical System":3,"Forces: Magnets":5,"Forces: Friction / Gravity / Elastic Spring":3,"Food Chains & Food Webs":0,"Adaptation":0,"Man's Impact on Environment":0,"Interactions within Environment":3,"Energy: Light":0,"Energy: Heat":0,"Energy: Photosynthesis":3,"Energy Conversion":0,"Experimental Techniques":11}},
  2021:{A:{"Diversity of Living & Non-Living Things":6,"Diversity of Materials":2,"Cycles: Life Cycles":2,"Cycles: Reproduction":6,"Cycles in Matter & Water":4,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":2,"Plant System: Parts & Functions":0,"Plant System: Transport":4,"Electrical System":4,"Forces: Magnets":2,"Forces: Friction / Gravity / Elastic Spring":4,"Food Chains & Food Webs":0,"Adaptation":0,"Man's Impact on Environment":0,"Interactions within Environment":0,"Energy: Light":4,"Energy: Heat":4,"Energy: Photosynthesis":2,"Energy Conversion":2,"Experimental Techniques":8},B:{"Diversity of Living & Non-Living Things":3,"Diversity of Materials":0,"Cycles: Life Cycles":4,"Cycles: Reproduction":3,"Cycles in Matter & Water":3,"Human System: Digestive":3,"Human System: Respiratory & Circulatory":5,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":3,"Forces: Magnets":2,"Forces: Friction / Gravity / Elastic Spring":3,"Food Chains & Food Webs":0,"Adaptation":0,"Man's Impact on Environment":0,"Interactions within Environment":0,"Energy: Light":0,"Energy: Heat":3,"Energy: Photosynthesis":3,"Energy Conversion":2,"Experimental Techniques":7}},
  2022:{A:{"Diversity of Living & Non-Living Things":8,"Diversity of Materials":2,"Cycles: Life Cycles":4,"Cycles: Reproduction":4,"Cycles in Matter & Water":8,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":2,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":4,"Forces: Magnets":4,"Forces: Friction / Gravity / Elastic Spring":4,"Food Chains & Food Webs":2,"Adaptation":0,"Man's Impact on Environment":0,"Interactions within Environment":2,"Energy: Light":0,"Energy: Heat":2,"Energy: Photosynthesis":2,"Energy Conversion":0,"Experimental Techniques":8},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":0,"Cycles: Life Cycles":3,"Cycles: Reproduction":0,"Cycles in Matter & Water":3,"Human System: Digestive":5,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":2,"Plant System: Transport":3,"Electrical System":3,"Forces: Magnets":5,"Forces: Friction / Gravity / Elastic Spring":3,"Food Chains & Food Webs":0,"Adaptation":0,"Man's Impact on Environment":3,"Interactions within Environment":0,"Energy: Light":2,"Energy: Heat":3,"Energy: Photosynthesis":3,"Energy Conversion":3,"Experimental Techniques":3}},
  2023:{A:{"Diversity of Living & Non-Living Things":4,"Diversity of Materials":4,"Cycles: Life Cycles":2,"Cycles: Reproduction":4,"Cycles in Matter & Water":2,"Human System: Digestive":2,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":2,"Plant System: Transport":2,"Electrical System":4,"Forces: Magnets":4,"Forces: Friction / Gravity / Elastic Spring":6,"Food Chains & Food Webs":0,"Adaptation":0,"Man's Impact on Environment":2,"Interactions within Environment":2,"Energy: Light":2,"Energy: Heat":4,"Energy: Photosynthesis":2,"Energy Conversion":0,"Experimental Techniques":8},B:{"Diversity of Living & Non-Living Things":2,"Diversity of Materials":0,"Cycles: Life Cycles":2,"Cycles: Reproduction":4,"Cycles in Matter & Water":6,"Human System: Digestive":2,"Human System: Respiratory & Circulatory":4,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":5,"Forces: Magnets":3,"Forces: Friction / Gravity / Elastic Spring":2,"Food Chains & Food Webs":2,"Adaptation":2,"Man's Impact on Environment":0,"Interactions within Environment":0,"Energy: Light":2,"Energy: Heat":3,"Energy: Photosynthesis":2,"Energy Conversion":3,"Experimental Techniques":0}},
  2024:{A:{"Diversity of Living & Non-Living Things":8,"Diversity of Materials":2,"Cycles: Life Cycles":2,"Cycles: Reproduction":2,"Cycles in Matter & Water":4,"Human System: Digestive":2,"Human System: Respiratory & Circulatory":2,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":6,"Forces: Magnets":2,"Forces: Friction / Gravity / Elastic Spring":4,"Food Chains & Food Webs":0,"Adaptation":0,"Man's Impact on Environment":0,"Interactions within Environment":2,"Energy: Light":4,"Energy: Heat":4,"Energy: Photosynthesis":2,"Energy Conversion":4,"Experimental Techniques":6},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":2,"Cycles: Life Cycles":0,"Cycles: Reproduction":5,"Cycles in Matter & Water":7,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":0,"Plant System: Parts & Functions":6,"Plant System: Transport":0,"Electrical System":3,"Forces: Magnets":2,"Forces: Friction / Gravity / Elastic Spring":4,"Food Chains & Food Webs":4,"Adaptation":2,"Man's Impact on Environment":2,"Interactions within Environment":0,"Energy: Light":0,"Energy: Heat":0,"Energy: Photosynthesis":0,"Energy Conversion":0,"Experimental Techniques":7}},
  2025:{A:{"Diversity of Living & Non-Living Things":6,"Diversity of Materials":2,"Cycles: Life Cycles":0,"Cycles: Reproduction":6,"Cycles in Matter & Water":8,"Human System: Digestive":0,"Human System: Respiratory & Circulatory":4,"Plant System: Parts & Functions":0,"Plant System: Transport":2,"Electrical System":2,"Forces: Magnets":2,"Forces: Friction / Gravity / Elastic Spring":6,"Food Chains & Food Webs":0,"Adaptation":2,"Man's Impact on Environment":2,"Interactions within Environment":0,"Energy: Light":2,"Energy: Heat":2,"Energy: Photosynthesis":2,"Energy Conversion":4,"Experimental Techniques":4},B:{"Diversity of Living & Non-Living Things":0,"Diversity of Materials":3,"Cycles: Life Cycles":3,"Cycles: Reproduction":3,"Cycles in Matter & Water":5,"Human System: Digestive":3,"Human System: Respiratory & Circulatory":3,"Plant System: Parts & Functions":0,"Plant System: Transport":0,"Electrical System":3,"Forces: Magnets":2,"Forces: Friction / Gravity / Elastic Spring":5,"Food Chains & Food Webs":3,"Adaptation":0,"Man's Impact on Environment":0,"Interactions within Environment":0,"Energy: Light":0,"Energy: Heat":3,"Energy: Photosynthesis":5,"Energy Conversion":3,"Experimental Techniques":0}},
};

const YEARS = Object.keys(YEARS_DATA).map(Number).sort();
const YEAR_COLORS = {
  2012: BRAND.leaf7, 2013: BRAND.leaf6, 2014: BRAND.leaf5, 2015: BRAND.leaf4,
  2016: BRAND.leaf8, 2017: BRAND.leaf9, 2018: BRAND.leaf2, 2019: BRAND.leaf1,
  2020: BRAND.leaf7, 2021: BRAND.leaf8, 2022: BRAND.leaf9, 2023: BRAND.leaf2,
  2024: BRAND.leaf5, 2025: BRAND.leaf1,
};

/* ─────────────────────────── HELPERS ─────────────────────────── */
function getTotal(year, topic) { return (YEARS_DATA[year]?.A?.[topic]||0)+(YEARS_DATA[year]?.B?.[topic]||0); }
function getAvg(topic) { return YEARS.reduce((s,y)=>s+getTotal(y,topic),0)/YEARS.length; }
function getPriority(val, isAvg) {
  const hi=isAvg?9:12, mid=isAvg?5:6;
  if(val>=hi) return {label:"HIGH", color:BRAND.leaf1, bg:"#FFF0F0"};
  if(val>=mid) return {label:"MED",  color:BRAND.leaf2, bg:"#FFF5EC"};
  return {label:"low", color:BRAND.muted, bg:"#F5F0EC"};
}
function topicColor(t) {
  if(INTERACTIONS_SUBS.includes(t)) return SUB_COLORS[t];
  if(t===ET) return BRAND.leaf2;
  return null;
}
function calcLevelAvg(levelKey, bk="both") {
  let total=0;
  for(const topic of LEVEL_MAP[levelKey]) {
    const avg=YEARS.reduce((s,y)=>{
      const a=bk==="both"||bk==="A"?(YEARS_DATA[y].A[topic]||0):0;
      const b=bk==="both"||bk==="B"?(YEARS_DATA[y].B[topic]||0):0;
      return s+a+b;
    },0)/YEARS.length;
    total+=topic==="Cycles in Matter & Water"?avg*0.5:avg;
  }
  return Math.round(total*10)/10;
}

/* ─────────────────────────── STYLE HELPERS ─────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #FFFEF7; }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: #F5EDDF; }
  ::-webkit-scrollbar-thumb { background: #C9A87C; border-radius: 3px; }

  .tab-btn {
    padding: 8px 18px; border-radius: 20px 20px 0 0; border: none; cursor: pointer;
    font-family: 'Nunito', sans-serif; font-size: 13px; font-weight: 800;
    transition: all 0.2s; letter-spacing: 0.3px;
  }
  .tab-btn.active {
    background: #FFFEF7; color: #3B2314;
    box-shadow: 0 -3px 0 0 #F7B731 inset;
  }
  .tab-btn.inactive { background: transparent; color: rgba(255,255,255,0.65); }
  .tab-btn.inactive:hover { color: #fff; background: rgba(255,255,255,0.1); }

  .chip-btn {
    padding: 4px 10px; border-radius: 20px; border: 2px solid; cursor: pointer;
    font-family: 'Nunito', sans-serif; font-size: 11px; font-weight: 700;
    transition: all 0.15s;
  }
  .sort-btn {
    padding: 4px 10px; border-radius: 8px; border: 2px solid; cursor: pointer;
    font-family: 'Nunito', sans-serif; font-size: 11px; font-weight: 700;
    transition: all 0.15s;
  }
  .sort-btn.active { background: #5C3D2E; border-color: #5C3D2E; color: #fff; }
  .sort-btn.inactive { background: #fff; border-color: #D4B896; color: #5C3D2E; }
  .sort-btn.inactive:hover { border-color: #5C3D2E; }

  .row-hover:hover { background: #FFF8EE !important; }

  .leaf-dot {
    display: inline-block; width: 10px; height: 10px;
    border-radius: 50% 0; transform: rotate(-45deg);
    flex-shrink: 0;
  }

  .confetti-bg {
    background:
      radial-gradient(circle at 10% 20%, #F72585 0, transparent 60px),
      radial-gradient(circle at 90% 10%, #4361EE 0, transparent 80px),
      radial-gradient(circle at 80% 90%, #2DC653 0, transparent 70px),
      radial-gradient(circle at 20% 80%, #F4722B 0, transparent 60px),
      radial-gradient(circle at 50% 50%, #F7B731 0, transparent 100px),
      #5C3D2E;
  }

  @keyframes float {
    0%,100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }
  .logo-float { animation: float 3s ease-in-out infinite; }

  @keyframes fadeSlideIn {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fade-in { animation: fadeSlideIn 0.35s ease forwards; }

  .priority-badge {
    display: inline-block; padding: 2px 8px; border-radius: 12px;
    font-size: 9px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase;
  }
`;

/* ─────────────────────────── COMPONENTS ─────────────────────────── */
function PieChart({ data, size=190 }) {
  const cx=size/2, cy=size/2, r=size/2-10;
  const total=data.reduce((s,d)=>s+d.value,0);
  let start=-Math.PI/2;
  const slices=data.map(d=>{
    const angle=(d.value/total)*2*Math.PI;
    const x1=cx+r*Math.cos(start), y1=cy+r*Math.sin(start);
    const x2=cx+r*Math.cos(start+angle), y2=cy+r*Math.sin(start+angle);
    const mid=start+angle/2;
    const lx=cx+(r*0.65)*Math.cos(mid), ly=cy+(r*0.65)*Math.sin(mid);
    const large=angle>Math.PI?1:0;
    const path=`M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`;
    const slice={path,lx,ly,pct:Math.round(d.value/total*100),color:d.color,label:d.label,value:d.value};
    start+=angle;
    return slice;
  });
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {slices.map((s,i)=>(
        <g key={i}>
          <path d={s.path} fill={s.color} stroke="#FFFEF7" strokeWidth="3"/>
          {s.pct>=9&&(
            <text x={s.lx} y={s.ly} textAnchor="middle" dominantBaseline="middle"
              style={{fontSize:"11px",fontWeight:"700",fill:"#fff",fontFamily:"Nunito,sans-serif"}}>
              {s.pct}%
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function MiniBar({ values, color }) {
  const max=Math.max(...values,1);
  const W=260, H=44, n=values.length, bw=Math.floor(W/n)-2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{display:"block"}}>
      {values.map((v,i)=>{
        const h=Math.max(Math.round((v/max)*(H-4)),v>0?2:0);
        return <rect key={i} x={i*(bw+2)} y={H-h} width={bw} height={h} fill={color} opacity={0.8} rx="3"/>;
      })}
    </svg>
  );
}

function Header({ tab, setTab }) {
  return (
    <header style={{
      background: `linear-gradient(135deg, ${BRAND.brown} 0%, ${BRAND.darkBrown} 100%)`,
      paddingBottom: 0,
      position: "sticky", top: 0, zIndex: 100,
      boxShadow: "0 4px 20px rgba(59,35,20,0.3)",
    }}>
      {/* Colorful top stripe */}
      <div style={{height:5, background:`linear-gradient(90deg, ${BRAND.leaf1},${BRAND.leaf2},${BRAND.leaf3},${BRAND.leaf5},${BRAND.leaf6},${BRAND.leaf7},${BRAND.leaf8},${BRAND.leaf9})`}}/>

      <div style={{padding:"12px 20px 0", display:"flex", alignItems:"center", gap:14}}>
        {/* Logo */}
        <img
          src="/logo.png"
          alt="Psychkidz Academy"
          className="logo-float"
          style={{height:64, width:64, objectFit:"contain", flexShrink:0, filter:"drop-shadow(0 4px 8px rgba(0,0,0,0.4))"}}
        />
        {/* Title block */}
        <div style={{flex:1}}>
          <div style={{
            fontFamily:"'Fredoka One', cursive",
            fontSize:22, color:"#fff", lineHeight:1.1, letterSpacing:0.5,
            textShadow:"0 2px 8px rgba(0,0,0,0.3)",
          }}>
            Psychkidz Academy
          </div>
          <div style={{
            fontSize:10, color: BRAND.leaf3, fontWeight:700, letterSpacing:2,
            textTransform:"uppercase", marginTop:2, fontFamily:"Nunito,sans-serif",
          }}>
            Where Curiosity Never Graduates
          </div>
          <div style={{
            fontSize:10, color:"rgba(255,255,255,0.5)", marginTop:3,
            fontFamily:"Nunito,sans-serif", fontWeight:600,
          }}>
            PSLE Science · Topic Marks Analysis · 2012–2025 · MOE Syllabus-Aligned
          </div>
        </div>
        {/* Year badge */}
        <div style={{
          background: BRAND.leaf3, color: BRAND.darkBrown,
          borderRadius:10, padding:"4px 10px", textAlign:"center", flexShrink:0,
          fontFamily:"Nunito,sans-serif",
        }}>
          <div style={{fontSize:16, fontWeight:900}}>14</div>
          <div style={{fontSize:9, fontWeight:700, letterSpacing:1}}>YEARS</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex", gap:4, padding:"10px 20px 0", marginTop:4}}>
        {[["marks","📊 Marks by Topic"],["levels","🎓 By School Level"]].map(([v,l])=>(
          <button key={v} onClick={()=>setTab(v)}
            className={`tab-btn ${tab===v?"active":"inactive"}`}>
            {l}
          </button>
        ))}
      </div>
    </header>
  );
}

/* ─── MARKS VIEW ─── */
function MarksView() {
  const [selectedYear,setSelectedYear]=useState("ALL");
  const [sortBy,setSortBy]=useState("avg");
  const [view,setView]=useState("table");
  const isAll=selectedYear==="ALL";
  const y=isAll?null:parseInt(selectedYear);
  const row1=YEARS.slice(0,7), row2=YEARS.slice(7);

  const topicData=TOPICS.map(topic=>{
    const totals={};
    YEARS.forEach(yr=>{totals[yr]=getTotal(yr,topic);});
    const avg=getAvg(topic);
    const aMarks=isAll?YEARS.reduce((s,yr)=>s+(YEARS_DATA[yr]?.A?.[topic]||0),0)/YEARS.length:(YEARS_DATA[y]?.A?.[topic]||0);
    const bMarks=isAll?YEARS.reduce((s,yr)=>s+(YEARS_DATA[yr]?.B?.[topic]||0),0)/YEARS.length:(YEARS_DATA[y]?.B?.[topic]||0);
    const displayVal=isAll?avg:getTotal(y,topic);
    return {topic,totals,avg,aMarks,bMarks,displayVal};
  });

  const sorted=[...topicData].sort((a,b)=>
    sortBy==="az"?a.topic.localeCompare(b.topic):
    sortBy==="asc"?a.displayVal-b.displayVal:
    b.displayVal-a.displayVal
  );
  const maxVal=Math.max(...sorted.map(d=>d.displayVal));

  function chipStyle(val) {
    const active=selectedYear===val;
    const color=val==="ALL"?BRAND.brown:(YEAR_COLORS[parseInt(val)]||BRAND.brown);
    return {
      padding:"4px 9px", borderRadius:"16px", border:`2px solid`,
      borderColor: active?color:"#D4B896",
      background: active?color:"transparent",
      color: active?"#fff":"#8A6A5A",
      fontSize:"11px", fontWeight:"700", cursor:"pointer",
      fontFamily:"Nunito,sans-serif", transition:"all 0.15s",
    };
  }

  return (
    <div className="fade-in">
      {/* Year selector */}
      <div style={{background:"#FFF8EE", borderBottom:`2px solid #EAD7B8`, padding:"10px 20px"}}>
        {[row1,row2].map((row,ri)=>(
          <div key={ri} style={{display:"flex",gap:"4px",flexWrap:"wrap",paddingBottom:ri===0?"5px":"0"}}>
            {ri===0&&<button onClick={()=>setSelectedYear("ALL")} style={chipStyle("ALL")}>ALL</button>}
            {row.map(yr=><button key={yr} onClick={()=>setSelectedYear(String(yr))} style={chipStyle(String(yr))}>{yr}</button>)}
          </div>
        ))}
        {/* Sort & View controls */}
        <div style={{display:"flex",gap:"8px",alignItems:"center",marginTop:"8px",flexWrap:"wrap"}}>
          <span style={{fontSize:"10px",color:BRAND.muted,fontWeight:"800",fontFamily:"Nunito,sans-serif",letterSpacing:1}}>SORT:</span>
          {[["avg","↓ Marks"],["az","A–Z"],["asc","↑ Marks"]].map(([v,l])=>(
            <button key={v} onClick={()=>setSortBy(v)} className={`sort-btn ${sortBy===v?"active":"inactive"}`}>{l}</button>
          ))}
          <div style={{marginLeft:"auto",display:"flex",gap:"5px"}}>
            <button onClick={()=>setView("table")} className={`sort-btn ${view==="table"?"active":"inactive"}`}>Table</button>
            <button onClick={()=>setView("chart")} className={`sort-btn ${view==="chart"?"active":"inactive"}`}>Chart</button>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div style={{background:"#FFF3E8",borderBottom:`1px solid #EAD7B8`,padding:"6px 20px",display:"flex",gap:"10px",flexWrap:"wrap",alignItems:"center"}}>
        <span style={{fontSize:"10px",color:BRAND.muted,fontWeight:"800",fontFamily:"Nunito,sans-serif",letterSpacing:1}}>KEY:</span>
        {Object.entries(SUB_COLORS).map(([t,c])=>(
          <span key={t} style={{fontSize:"10px",color:c,fontWeight:"700",fontFamily:"Nunito,sans-serif",display:"flex",alignItems:"center",gap:4}}>
            <span className="leaf-dot" style={{background:c}}/> {t}
          </span>
        ))}
        <span style={{fontSize:"10px",color:BRAND.leaf2,fontWeight:"700",fontFamily:"Nunito,sans-serif",display:"flex",alignItems:"center",gap:4}}>
          <span style={{fontSize:13}}>⭐</span> Experimental Techniques
        </span>
      </div>

      {/* Table header */}
      {view==="table"&&(
        <div style={{
          padding:"6px 20px",
          display:"grid",
          gridTemplateColumns: isAll?"1fr repeat(14,34px) 48px 80px":"1fr 68px 68px 80px 90px",
          gap:"2px",
          fontSize:"9px", fontWeight:"800", letterSpacing:"1px", textTransform:"uppercase",
          color:BRAND.muted, background:"#FFF8EE",
          borderBottom:`2px solid #EAD7B8`,
          fontFamily:"Nunito,sans-serif",
        }}>
          <div>Topic</div>
          {isAll
            ? YEARS.map(yr=><div key={yr} style={{textAlign:"center",color:YEAR_COLORS[yr],fontSize:"8px"}}>{yr}</div>)
            : <><div style={{textAlign:"center"}}>Bk A</div><div style={{textAlign:"center"}}>Bk B</div></>
          }
          <div style={{textAlign:"center"}}>{isAll?"Avg":"Total"}</div>
          <div style={{textAlign:"center"}}>Priority</div>
        </div>
      )}

      {/* Rows */}
      {view==="table"&&sorted.map((row,i)=>{
        const isSub=INTERACTIONS_SUBS.includes(row.topic);
        const isET=row.topic===ET;
        const tc=topicColor(row.topic);
        const pri=getPriority(row.displayVal,isAll);
        const barPct=maxVal>0?(row.displayVal/maxVal)*100:0;
        const rowBg=isET?"#FFFAE8":isSub?`${tc}0D`:i%2===0?"#fff":"#FDFAF5";
        return (
          <div key={row.topic} className="row-hover" style={{
            padding:"7px 20px",
            display:"grid",
            gridTemplateColumns: isAll?"1fr repeat(14,34px) 48px 80px":"1fr 68px 68px 80px 90px",
            gap:"2px", alignItems:"center",
            background:rowBg,
            borderBottom: isET?`2px solid ${BRAND.leaf3}20`:isSub?`1px solid ${tc}25`:"1px solid #EEE8DC",
            borderLeft: (isET||isSub)?`4px solid ${tc||BRAND.leaf2}`:"4px solid transparent",
            transition:"background 0.15s",
          }}>
            <div>
              <div style={{
                fontSize:"12px", fontWeight:(isET||isSub)?"800":"600",
                color: tc||BRAND.text,
                marginBottom:"2px", paddingLeft:isSub?"10px":"0",
                fontFamily:"Nunito,sans-serif",
                display:"flex", alignItems:"center", gap:4,
              }}>
                {isET&&<span style={{fontSize:14}}>⭐</span>}
                {isSub&&<span className="leaf-dot" style={{background:tc,width:8,height:8}}/>}
                {row.topic}
              </div>
              {!isAll&&(
                <div style={{
                  height:"4px", width:`${barPct}%`,
                  background: tc ? `linear-gradient(90deg,${tc}88,${tc})` : `linear-gradient(90deg,${BRAND.leaf7},${BRAND.leaf9})`,
                  borderRadius:"2px", minWidth:row.displayVal>0?"4px":"0",
                  marginLeft: isSub?"10px":"0",
                }}/>
              )}
            </div>

            {isAll
              ? YEARS.map(yr=>{const val=row.totals[yr];return(
                  <div key={yr} style={{textAlign:"center",fontSize:"11px",fontWeight:val>=12?"800":"400",color:val>=12?YEAR_COLORS[yr]:val>=7?BRAND.brown:BRAND.muted,fontFamily:"Nunito,sans-serif"}}>
                    {val||"–"}
                  </div>
                );})
              : <>
                  <div style={{textAlign:"center",fontSize:"13px",color:tc||BRAND.leaf7,fontWeight:"700",fontFamily:"Nunito,sans-serif"}}>{row.aMarks||"–"}</div>
                  <div style={{textAlign:"center",fontSize:"13px",color:tc||BRAND.leaf8,fontWeight:"700",fontFamily:"Nunito,sans-serif"}}>{row.bMarks||"–"}</div>
                </>
            }

            <div style={{textAlign:"center",fontSize:"15px",fontWeight:"900",color:tc||pri.color,fontFamily:"Nunito,sans-serif"}}>
              {isAll?row.avg.toFixed(1):row.displayVal||"0"}
            </div>
            <div style={{textAlign:"center"}}>
              <span className="priority-badge" style={{
                background: isET?`${BRAND.leaf3}25`:isSub?`${tc}18`:pri.bg,
                color: tc||pri.color,
                border:`1.5px solid ${(tc||pri.color)}40`,
                fontFamily:"Nunito,sans-serif",
              }}>
                {isET?"⭐ KEY":isSub?"sub":pri.label}
              </span>
            </div>
          </div>
        );
      })}

      {/* Chart view */}
      {view==="chart"&&(
        <div style={{padding:"16px 20px"}} className="fade-in">
          {sorted.map(row=>{
            const isSub=INTERACTIONS_SUBS.includes(row.topic);
            const isET=row.topic===ET;
            const tc=topicColor(row.topic);
            const pri=getPriority(row.displayVal,isAll);
            const pct=maxVal>0?(row.displayVal/maxVal)*100:0;
            return (
              <div key={row.topic} style={{marginBottom:"10px",paddingLeft:isSub?"14px":"0",borderLeft:isSub?`3px solid ${tc}`:"3px solid transparent"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:"3px",alignItems:"center"}}>
                  <span style={{fontSize:"12px",fontWeight:(isET||isSub)?"800":"600",color:tc||BRAND.text,fontFamily:"Nunito,sans-serif",display:"flex",alignItems:"center",gap:5}}>
                    {isET&&"⭐"}{isSub&&<span className="leaf-dot" style={{background:tc,width:8,height:8}}/>}{row.topic}
                  </span>
                  <span style={{fontSize:"13px",fontWeight:"900",color:tc||pri.color,fontFamily:"Nunito,sans-serif",marginLeft:8}}>
                    {isAll?row.avg.toFixed(1):row.displayVal}
                  </span>
                </div>
                <div style={{background:"#EEE8DC",borderRadius:"6px",height:"10px",overflow:"hidden"}}>
                  <div style={{
                    width:`${pct}%`, height:"100%", borderRadius:"6px",
                    background: tc ? `linear-gradient(90deg,${tc}99,${tc})` : `linear-gradient(90deg,${BRAND.leaf7},${BRAND.leaf9})`,
                    transition:"width 0.5s ease",
                  }}/>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <div style={{
        padding:"10px 20px", borderTop:`2px solid #EAD7B8`,
        display:"flex", gap:"12px", flexWrap:"wrap",
        fontSize:"10px", color:BRAND.muted, background:"#FFF8EE",
        fontFamily:"Nunito,sans-serif", fontWeight:600,
      }}>
        <div><span style={{color:BRAND.leaf7,fontWeight:"800"}}>■ Bk A</span> = MCQ (56m)</div>
        <div><span style={{color:BRAND.leaf8,fontWeight:"800"}}>■ Bk B</span> = Open-ended (44m)</div>
        <div style={{marginLeft:"auto",fontStyle:"italic",color:BRAND.muted}}>
          {isAll?"14-year average 2012–2025":`${selectedYear} · Bk A + Bk B`}
        </div>
      </div>

      {/* Insights panel */}
      <div style={{padding:"0 20px 28px", background:BRAND.bg}}>
        <div style={{
          background:`linear-gradient(135deg,${BRAND.darkBrown},${BRAND.brown})`,
          borderRadius:"16px", padding:"16px 20px", marginTop:"16px",
          boxShadow:"0 4px 16px rgba(59,35,20,0.2)",
        }}>
          <div style={{
            fontSize:"10px", letterSpacing:"3px", color: BRAND.leaf3,
            textTransform:"uppercase", marginBottom:"12px",
            fontFamily:"Nunito,sans-serif", fontWeight:800,
            display:"flex", alignItems:"center", gap:8,
          }}>
            <span>🌟</span> Key Insights · 14-Year Trends
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"}}>
            {[
              {icon:"⭐",c:BRAND.leaf3,t:"Experimental Techniques = #1 topic",b:"Averaging 13–15 marks every year. Hypothesis, aim, fair test, variables, reliability, accuracy. In every single paper."},
              {icon:"🎓",c:BRAND.leaf6,t:"P3 & P4 content = 38% of marks",b:"Don't underestimate early topics — Diversity, Life Cycles, Magnets, Light, Heat and Digestive System make up the biggest share."},
              {icon:"🦎",c:BRAND.leaf5,t:"Adaptation — structural & behavioural",b:"Always tested together. Structural = body features (webbed feet, swollen stems). Behavioural = actions (sway like leaf, shed feathers in summer)."},
              {icon:"🏭",c:BRAND.leaf9,t:"Man's Impact — deforestation dominates",b:"Appears in 9 of 14 years. Global warming/greenhouse effect nearly every year. Always link: human activity → effect → impact on organisms."},
            ].map(item=>(
              <div key={item.t} style={{
                background:"rgba(255,255,255,0.08)",
                borderRadius:"10px", padding:"10px 12px",
                borderLeft:`3px solid ${item.c}`,
                backdropFilter:"blur(4px)",
              }}>
                <div style={{fontSize:"12px",fontWeight:"800",color:item.c,marginBottom:"4px",fontFamily:"Nunito,sans-serif"}}>
                  {item.icon} {item.t}
                </div>
                <div style={{fontSize:"10px",color:"rgba(255,255,255,0.65)",lineHeight:1.6,fontFamily:"Nunito,sans-serif"}}>
                  {item.b}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── LEVEL VIEW ─── */
function LevelView() {
  const [bk,setBk]=useState("both");
  const levels=["p34","p5","p6","et"];
  const vals=levels.map(k=>calcLevelAvg(k,bk));
  const total=vals.reduce((a,b)=>a+b,0);
  const pieData=levels.map((k,i)=>({label:LEVEL_LABELS[k],value:vals[i],color:LEVEL_COLORS[k]}));
  const levelYearly=levels.map(k=>
    YEARS.map(y=>{
      let t=0;
      for(const topic of LEVEL_MAP[k]){
        const a=bk==="both"||bk==="A"?(YEARS_DATA[y].A[topic]||0):0;
        const b=bk==="both"||bk==="B"?(YEARS_DATA[y].B[topic]||0):0;
        const v=a+b;
        t+=topic==="Cycles in Matter & Water"?v*0.5:v;
      }
      return Math.round(t*10)/10;
    })
  );

  return (
    <div style={{padding:"20px 20px 28px"}} className="fade-in">
      {/* Booklet toggle */}
      <div style={{display:"flex",gap:"6px",marginBottom:"20px",alignItems:"center"}}>
        <span style={{fontSize:"10px",color:BRAND.muted,fontWeight:"800",fontFamily:"Nunito,sans-serif",letterSpacing:1}}>SHOW:</span>
        {[["both","All marks"],["A","Bk A only"],["B","Bk B only"]].map(([v,l])=>(
          <button key={v} onClick={()=>setBk(v)} className={`sort-btn ${bk===v?"active":"inactive"}`}>{l}</button>
        ))}
      </div>

      {/* Summary cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"10px",marginBottom:"24px"}}>
        {levels.map((k,i)=>(
          <div key={k} style={{
            background:"#fff",
            border:`2px solid ${LEVEL_COLORS[k]}`,
            borderRadius:"14px", padding:"14px 12px", textAlign:"center",
            boxShadow:`0 4px 12px ${LEVEL_COLORS[k]}20`,
          }}>
            <div style={{
              width:32,height:32,borderRadius:"50%",
              background:`${LEVEL_COLORS[k]}18`,
              display:"flex",alignItems:"center",justifyContent:"center",
              margin:"0 auto 6px",fontSize:16,
            }}>
              {["🌱","🌿","🌳","🔬"][i]}
            </div>
            <div style={{fontSize:"11px",color:LEVEL_COLORS[k],fontWeight:"800",letterSpacing:"1px",textTransform:"uppercase",marginBottom:"4px",fontFamily:"Nunito,sans-serif"}}>{LEVEL_LABELS[k]}</div>
            <div style={{fontSize:"28px",fontWeight:"900",color:LEVEL_COLORS[k],fontFamily:"Fredoka One,cursive"}}>{vals[i]}</div>
            <div style={{fontSize:"10px",color:BRAND.muted,fontFamily:"Nunito,sans-serif"}}>avg marks/yr</div>
            <div style={{fontSize:"15px",fontWeight:"800",color:BRAND.text,marginTop:"4px",fontFamily:"Nunito,sans-serif"}}>{Math.round(vals[i]/total*100)}%</div>
          </div>
        ))}
      </div>

      {/* Pie + breakdown */}
      <div style={{display:"grid",gridTemplateColumns:"200px 1fr",gap:"24px",alignItems:"start",marginBottom:"24px"}}>
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"12px"}}>
          <PieChart data={pieData} size={190}/>
          <div style={{display:"flex",flexDirection:"column",gap:"6px",width:"100%"}}>
            {levels.map((k,i)=>(
              <div key={k} style={{display:"flex",alignItems:"center",gap:"8px",fontSize:"11px",fontFamily:"Nunito,sans-serif"}}>
                <span style={{width:"12px",height:"12px",borderRadius:"3px",background:LEVEL_COLORS[k],flexShrink:0}}/>
                <span style={{color:BRAND.text,flex:1,fontWeight:600}}>{LEVEL_LABELS[k]}</span>
                <span style={{fontWeight:"800",color:LEVEL_COLORS[k]}}>{Math.round(vals[i]/total*100)}%</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          {levels.map((k,i)=>(
            <div key={k} style={{
              background:"#fff", borderRadius:"12px", padding:"14px 16px",
              borderLeft:`4px solid ${LEVEL_COLORS[k]}`,
              boxShadow:"0 2px 8px rgba(92,61,46,0.08)",
            }}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"4px"}}>
                <span style={{fontSize:"13px",fontWeight:"800",color:LEVEL_COLORS[k],fontFamily:"Nunito,sans-serif"}}>{LEVEL_LABELS[k]}</span>
                <span style={{fontSize:"11px",color:BRAND.muted,fontFamily:"Nunito,sans-serif"}}>avg {vals[i]}m · {Math.round(vals[i]/total*100)}% of paper</span>
              </div>
              <div style={{fontSize:"11px",color:BRAND.muted,marginBottom:"8px",lineHeight:1.5,fontFamily:"Nunito,sans-serif"}}>{LEVEL_TOPICS[k]}</div>
              <MiniBar values={levelYearly[i]} color={LEVEL_COLORS[k]}/>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:"9px",color:BRAND.muted,marginTop:"2px",fontFamily:"Nunito,sans-serif"}}>
                <span>2012</span><span>2025</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booklet A vs B pies */}
      <div style={{
        background:"#fff", borderRadius:"14px",
        border:`1px solid #EAD7B8`, padding:"18px",
        marginBottom:"16px", boxShadow:"0 2px 8px rgba(92,61,46,0.08)",
      }}>
        <div style={{
          fontSize:"12px", fontWeight:"800", color:BRAND.text,
          marginBottom:"16px", textAlign:"center", letterSpacing:"1px", textTransform:"uppercase",
          fontFamily:"Nunito,sans-serif",
        }}>
          📚 Booklet A vs Booklet B Comparison
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px"}}>
          {[["A","Booklet A (MCQ, 56m)"],["B","Booklet B (Open-ended, 44m)"]].map(([bkKey,label])=>{
            const bkVals=levels.map(k=>calcLevelAvg(k,bkKey));
            const bkTotal=bkVals.reduce((a,b)=>a+b,0);
            const bkPie=levels.map((k,i)=>({label:LEVEL_LABELS[k],value:bkVals[i],color:LEVEL_COLORS[k]}));
            return (
              <div key={bkKey} style={{textAlign:"center"}}>
                <div style={{fontSize:"12px",color:BRAND.muted,marginBottom:"8px",fontWeight:"700",fontFamily:"Nunito,sans-serif"}}>{label}</div>
                <div style={{display:"flex",justifyContent:"center"}}>
                  <PieChart data={bkPie} size={160}/>
                </div>
                <div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"8px",marginTop:"8px"}}>
                  {levels.map((k,i)=>(
                    <span key={k} style={{fontSize:"10px",color:LEVEL_COLORS[k],fontWeight:"800",fontFamily:"Nunito,sans-serif"}}>
                      {LEVEL_LABELS[k]}: {Math.round(bkVals[i]/bkTotal*100)}%
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{
        background:"#FFF8EE", borderRadius:"10px", padding:"12px 16px",
        fontSize:"11px", color:BRAND.muted, lineHeight:1.6,
        border:`1px solid #EAD7B8`, fontFamily:"Nunito,sans-serif",
      }}>
        <strong style={{color:BRAND.brown}}>📌 Note:</strong> "Cycles in Matter & Water" is a P4+P5 topic — its marks are split 50% to each level. "Experimental Techniques" spans all levels and is shown separately. Sparklines show yearly trend from 2012 to 2025.
      </div>
    </div>
  );
}

/* ─────────────────────────── APP SHELL ─────────────────────────── */
export default function App() {
  const [tab,setTab]=useState("marks");
  return (
    <>
      <style>{styles}</style>
      <div style={{fontFamily:"'Nunito',sans-serif",background:BRAND.bg,minHeight:"100vh",color:BRAND.text}}>
        <Header tab={tab} setTab={setTab}/>
        {tab==="marks"&&<MarksView/>}
        {tab==="levels"&&<LevelView/>}

        {/* Footer */}
        <footer style={{
          background:`linear-gradient(135deg,${BRAND.darkBrown},${BRAND.brown})`,
          padding:"16px 20px", textAlign:"center",
        }}>
          <div style={{height:3,background:`linear-gradient(90deg,${BRAND.leaf1},${BRAND.leaf2},${BRAND.leaf3},${BRAND.leaf5},${BRAND.leaf6},${BRAND.leaf7},${BRAND.leaf8},${BRAND.leaf9})`,marginBottom:12,borderRadius:2}}/>
          <div style={{
            fontFamily:"Fredoka One,cursive",
            fontSize:16,color:"#fff",marginBottom:4,
            textShadow:"0 2px 4px rgba(0,0,0,0.3)",
          }}>
            Psychkidz Academy
          </div>
          <div style={{fontSize:10,color:BRAND.leaf3,fontWeight:700,letterSpacing:2,textTransform:"uppercase",fontFamily:"Nunito,sans-serif"}}>
            Where Curiosity Never Graduates
          </div>
          <div style={{fontSize:9,color:"rgba(255,255,255,0.4)",marginTop:6,fontFamily:"Nunito,sans-serif"}}>
            Singapore PSLE Science · MOE 2023 Syllabus-Aligned · 14 Years · 21 Topics
          </div>
        </footer>
      </div>
    </>
  );
}
