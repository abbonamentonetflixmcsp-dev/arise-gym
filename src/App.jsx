import { useState, useEffect, useRef } from "react";
const EXERCISE_DB = [
 { name: "Panca Piana", muscle: "Petto", sets: 4, reps: "8-10", equipment: "Bilanciere" }, { name: "Panca Inclinata Manubri", muscle: "Petto Alto", sets: 3, reps: "10-12", equipment: "Manubri" }, { name: "Panca Declinata", muscle: "Petto Basso", sets: 3, reps: "10-12", equipment: "Bilanciere" }, { name: "Croci ai Cavi", muscle: "Petto", sets: 3, reps: "12-15", equipment: "Cavi" }, { name: "Dips alle Parallele", muscle: "Petto/Tricipiti", sets: 3, reps: "8-12", equipment: "Corpo libero" }, { name: "Trazioni", muscle: "Dorsali", sets: 4, reps: "6-10", equipment: "Sbarra" }, { name: "Lat Machine", muscle: "Dorsali", sets: 3, reps: "10-12", equipment: "Macchina" }, { name: "Rematore Bilanciere", muscle: "Dorsali", sets: 4, reps: "8-10", equipment: "Bilanciere" }, { name: "Rematore Manubrio", muscle: "Dorsali", sets: 3, reps: "10-12", equipment: "Manubri" }, { name: "Pulley Basso", muscle: "Dorsali", sets: 3, reps: "10-12", equipment: "Cavi" }, { name: "Stacco da Terra", muscle: "Dorsali/Lombari", sets: 4, reps: "5-6", equipment: "Bilanciere" }, { name: "Shoulder Press Bilanciere", muscle: "Spalle", sets: 4, reps: "8-10", equipment: "Bilanciere" }, { name: "Shoulder Press Manubri", muscle: "Spalle", sets: 3, reps: "10-12", equipment: "Manubri" }, { name: "Alzate Laterali", muscle: "Spalle", sets: 3, reps: "12-15", equipment: "Manubri" }, { name: "Alzate Frontali", muscle: "Spalle", sets: 3, reps: "12-15", equipment: "Manubri" }, { name: "Face Pull", muscle: "Spalle", sets: 3, reps: "15-20", equipment: "Cavi" }, { name: "Arnold Press", muscle: "Spalle", sets: 3, reps: "10-12", equipment: "Manubri" }, { name: "Curl Bilanciere", muscle: "Bicipiti", sets: 3, reps: "10-12", equipment: "Bilanciere" }, { name: "Curl Manubri", muscle: "Bicipiti", sets: 3, reps: "12-15", equipment: "Manubri" }, { name: "Curl Hammer", muscle: "Bicipiti", sets: 3, reps: "12-15", equipment: "Manubri" }, { name: "Curl ai Cavi", muscle: "Bicipiti", sets: 3, reps: "12-15", equipment: "Cavi" }, { name: "Tricep Pushdown", muscle: "Tricipiti", sets: 3, reps: "12-15", equipment: "Cavi" }, { name: "French Press", muscle: "Tricipiti", sets: 3, reps: "10-12", equipment: "Bilanciere" }, { name: "Overhead Tricep Ext.", muscle: "Tricipiti", sets: 3, reps: "12-15", equipment: "Manubri" }, { name: "Squat", muscle: "Quadricipiti", sets: 4, reps: "8-10", equipment: "Bilanciere" }, { name: "Leg Press", muscle: "Quadricipiti", sets: 4, reps: "10-12", equipment: "Macchina" }, { name: "Leg Extension", muscle: "Quadricipiti", sets: 3, reps: "12-15", equipment: "Macchina" }, { name: "Romanian Deadlift", muscle: "Femorali", sets: 3, reps: "10-12", equipment: "Bilanciere" }, { name: "Leg Curl", muscle: "Femorali", sets: 3, reps: "12-15", equipment: "Macchina" }, { name: "Affondi", muscle: "Quadricipiti/Glutei", sets: 3, reps: "12-15", equipment: "Manubri" }, { name: "Hip Thrust", muscle: "Glutei", sets: 4, reps: "10-12", equipment: "Bilanciere" }, { name: "Calf Raises", muscle: "Polpacci", sets: 4, reps: "15-20", equipment: "Macchina" }, { name: "Crunch", muscle: "Addominali", sets: 3, reps: "20-25", equipment: "Corpo libero" }, { name: "Plank", muscle: "Core", sets: 3, reps: "60s", equipment: "Corpo libero" }, { name: "Leg Raise", muscle: "Addominali", sets: 3, reps: "15-20", equipment: "Corpo libero" }, { name: "Ab Wheel", muscle: "Core", sets: 3, reps: "10-15", equipment: "Ruota" },
];

const MUSCLE_TABS = ["Tutti","Petto","Dorsali","Spalle","Bicipiti","Tricipiti","Quadricipiti","Femorali","Glutei","Polpacci","Core","Addominali"];

const INITIAL_PROGRAMS = [];

const RANKS=["E","D","C","B","A","S","SS","SSS"];
const RC={E:"#9ca3af",D:"#6b7280",C:"#10b981",B:"#3b82f6",A:"#8b5cf6",S:"#f59e0b",SS:"#ef4444",SSS:"#ec4899"};
const R="'Rajdhani', sans-serif";

const P = "#9d4edd"; // main purple
const C = "#06b6d4"; // cyan accent
const G = "#7c3aed44"; // glow
const svg = (content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200">
 <rect width="360" height="200" fill="#05050f"/>
 <defs>
 <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <radialGradient id="floor" cx="50%" cy="100%" r="50%"><stop offset="0%" stop-color="#7c3aed" stop-opacity="0.15"/><stop offset="100%" stop-color="#05050f" stop-opacity="0"/></radialGradient>
 </defs>
 <rect width="360" height="200" fill="url(#floor)"/>
 ${content}
 </svg>`;
const H = (cx,cy,r=12) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${P}" stroke-width="2.5" filter="url(#glow)"/>`;
const L = (x1,y1,x2,y2,w=2.5,col=P) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" filter="url(#glow)"/>`;
const BAR = (x1,y1,x2,y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#c4b5fd" stroke-width="5" stroke-linecap="round" filter="url(#glow)"/>`;
const GLOW_CIRCLE = (cx,cy,r,col=P) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" opacity="0.12"/>`;
const PARTICLES = (cx,cy) => [
  `<circle cx="${cx-30}" cy="${cy-20}" r="2" fill="${P}" opacity="0.7"/>`, `<circle cx="${cx+35}" cy="${cy-35}" r="1.5" fill="#06b6d4" opacity="0.8"/>`, `<circle cx="${cx-15}" cy="${cy+15}" r="1" fill="${P}" opacity="0.5"/>`, `<circle cx="${cx+20}" cy="${cy-50}" r="2" fill="#e879f9" opacity="0.6"/>`, `<line x1="${cx+40}" y1="${cy-10}" x2="${cx+55}" y2="${cy-25}" stroke="#06b6d4" stroke-width="1" opacity="0.5"/>`, `<line x1="${cx-45}" y1="${cy-30}" x2="${cx-55}" y2="${cy-15}" stroke="${P}" stroke-width="1" opacity="0.5"/>`,
].join("");

const BENCH = (x,y,w=140) => `
 <rect x="${x}" y="${y}" width="${w}" height="14" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 <rect x="${x+10}" y="${y+14}" width="14" height="30" rx="3" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 <rect x="${x+w-24}" y="${y+14}" width="14" height="30" rx="3" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>`;

const WEIGHT = (x,y,r=10) => `
 <circle cx="${x}" cy="${y}" r="${r}" fill="#1e1b4b" stroke="#7c3aed" stroke-width="2"/>
 <circle cx="${x}" cy="${y}" r="${r-4}" fill="#2d1b69" stroke="#9d4edd" stroke-width="1"/>`;
const EX_SVG = {
"Panca Piana": svg(`
 ${BENCH(110,105)}
 ${WEIGHT(95,105)} ${WEIGHT(265,105)}
 ${BAR(95,92,265,92)}
 ${H(180,60)}
 ${L(180,72,180,102)}
 ${L(180,102,155,125)} ${L(180,102,205,125)}
 ${L(180,72,148,88)} ${L(148,88,95,92)}
 ${L(180,72,212,88)} ${L(212,88,265,92)}

`), "Panca Inclinata Manubri": svg(`
 <rect x="105" y="118" width="150" height="12" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5" transform="rotate(-20,180,118)"/>
 <rect x="170" y="130" width="14" height="35" rx="3" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 ${H(165,58)}
 ${L(165,70,175,105)}
 ${L(175,105,152,122)} ${L(175,105,198,122)}
 ${L(165,70,135,82)} ${L(135,82,120,72)}
 ${L(165,70,195,82)} ${L(195,82,210,72)}
 ${WEIGHT(112,68)} ${WEIGHT(218,68)}

`), "Trazioni": svg(`
 <rect x="80" y="28" width="200" height="8" rx="3" fill="#1e1b4b" stroke="#7c3aed" stroke-width="2"/>
 ${H(180,55)}
 ${L(180,67,180,105)}
 ${L(180,105,155,128)} ${L(180,105,205,128)}
 ${L(180,105,150,90)} ${L(180,105,210,90)}
 ${L(180,67,155,36)} ${L(180,67,205,36)}

`), "Lat Machine": svg(`
 <rect x="100" y="20" width="160" height="8" rx="3" fill="#1e1b4b" stroke="#7c3aed" stroke-width="2"/>
 <line x1="180" y1="28" x2="180" y2="70" stroke="#c4b5fd" stroke-width="3" stroke-dasharray="4,3"/>
 <rect x="148" y="68" width="64" height="8" rx="3" fill="#1e1b4b" stroke="#7c3aed" stroke-width="2"/>
 ${H(180,90)}
 ${L(180,102,180,138)}
 ${L(180,138,158,160)} ${L(180,138,202,160)}
 ${L(180,102,152,76)} ${L(180,102,208,76)}
 <rect x="150" y="138" width="60" height="12" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>

`), "Rematore Bilanciere": svg(`
 ${H(230,80)}
 ${L(230,92,210,125)} ${L(210,125,195,155)} ${L(210,125,225,150)}
 ${L(230,92,245,108)} ${L(245,108,235,138)}
 ${L(230,92,205,100)} ${L(205,100,165,110)} ${L(165,110,130,108)}
 ${WEIGHT(122,104)} ${WEIGHT(258,108)}
 ${BAR(122,108,258,108)}

`), "Rematore Manubrio": svg(`
 <rect x="100" y="130" width="80" height="12" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 <rect x="100" y="118" width="14" height="30" rx="3" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 ${H(200,78)}
 ${L(200,90,185,128)} ${L(185,128,165,150)} ${L(185,128,195,152)}
 ${L(200,90,175,105)} ${L(175,105,150,130)}
 ${L(200,90,220,105)} ${L(220,105,240,95)} ${L(240,95,255,80)}
 ${WEIGHT(256,72)}

`), "Pulley Basso": svg(`
 <rect x="280" y="40" width="20" height="140" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 <line x1="278" y1="155" x2="215" y2="125" stroke="#c4b5fd" stroke-width="2.5" stroke-dasharray="5,3"/>
 <rect x="100" y="148" width="110" height="12" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 ${H(160,82)}
 ${L(160,94,165,140)} ${L(165,140,148,160)} ${L(165,140,182,160)}
 ${L(160,94,140,112)} ${L(140,112,125,125)}
 ${L(160,94,178,110)} ${L(178,110,215,125)}

`), "Stacco da Terra": svg(`
 ${WEIGHT(105,148)} ${WEIGHT(250,148)}
 ${BAR(105,152,255,152)}
 ${H(190,75)}
 ${L(190,87,185,128)} ${L(185,128,165,160)} ${L(185,128,205,160)}
 ${L(190,87,168,102)} ${L(168,102,145,152)}
 ${L(190,87,210,102)} ${L(210,102,230,152)}

`), "Shoulder Press Bilanciere": svg(`
 ${WEIGHT(90,82)} ${WEIGHT(265,82)}
 ${BAR(90,86,265,86)}
 ${H(180,55)}
 ${L(180,67,180,115)}
 ${L(180,115,158,138)} ${L(180,115,202,138)}
 ${L(180,67,148,86)} ${L(148,86,90,86)}
 ${L(180,67,212,86)} ${L(212,86,265,86)}

`), "Shoulder Press Manubri": svg(`
 ${H(180,55)}
 ${L(180,67,180,115)}
 ${L(180,115,158,138)} ${L(180,115,202,138)}
 ${L(180,67,148,82)} ${L(148,82,125,72)}
 ${L(180,67,212,82)} ${L(212,82,235,72)}
 ${WEIGHT(117,65)} ${WEIGHT(235,65)}

`), "Alzate Laterali": svg(`
 ${H(180,75)}
 ${L(180,87,180,130)}
 ${L(180,130,160,152)} ${L(180,130,200,152)}
 ${L(180,87,140,105)} ${L(140,105,108,98)}
 ${L(180,87,220,105)} ${L(220,105,252,98)}
 ${WEIGHT(100,93)} ${WEIGHT(252,93)}

`), "Alzate Frontali": svg(`
 ${H(180,72)}
 ${L(180,84,180,130)}
 ${L(180,130,160,152)} ${L(180,130,200,152)}
 ${L(180,84,158,100)} ${L(158,100,148,130)}
 ${L(180,84,205,95)} ${L(205,95,210,72)}
 ${WEIGHT(208,63)}

`), "Face Pull": svg(`
 <rect x="280" y="80" width="20" height="100" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 <line x1="278" y1="100" x2="220" y2="95" stroke="#c4b5fd" stroke-width="2.5" stroke-dasharray="5,3"/>
 ${H(168,80)}
 ${L(168,92,170,135)}
 ${L(170,135,150,158)} ${L(170,135,188,158)}
 ${L(168,92,145,100)} ${L(145,100,130,92)} ${L(130,92,115,83)}
 ${L(168,92,195,98)} ${L(195,98,220,95)}

`), "Curl Bilanciere": svg(`
 ${WEIGHT(110,148)} ${WEIGHT(248,148)}
 ${BAR(110,152,248,152)}
 ${H(180,70)}
 ${L(180,82,180,128)}
 ${L(180,128,158,150)} ${L(180,128,202,150)}
 ${L(180,82,155,100)} ${L(155,100,140,130)} ${L(140,130,145,152)}
 ${L(180,82,205,100)} ${L(205,100,220,130)} ${L(220,130,215,152)}

`), "Curl Manubri": svg(`
 ${H(180,70)}
 ${L(180,82,180,128)}
 ${L(180,128,160,150)} ${L(180,128,200,150)}
 ${L(180,82,155,95)} ${L(155,95,140,120)} ${L(140,120,138,148)}
 ${WEIGHT(130,144)}
 ${L(180,82,205,92)} ${L(205,92,218,118)}
 ${WEIGHT(215,122)}

`), "Tricep Pushdown": svg(`
 <rect x="280" y="30" width="20" height="110" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 <line x1="278" y1="60" x2="210" y2="75" stroke="#c4b5fd" stroke-width="2.5" stroke-dasharray="5,3"/>
 <rect x="188" y="150" width="50" height="8" rx="3" fill="#1e1b4b" stroke="#7c3aed" stroke-width="2"/>
 ${H(170,70)}
 ${L(170,82,172,130)}
 ${L(172,130,152,152)} ${L(172,130,188,155)}
 ${L(170,82,150,95)} ${L(150,95,148,130)} ${L(148,130,188,155)}
 ${L(170,82,195,90)} ${L(195,90,210,75)}

`), "French Press": svg(`
 ${BENCH(115,118)}
 ${WEIGHT(102,92)} ${WEIGHT(258,92)}
 ${BAR(102,96,258,96)}
 ${H(180,62)}
 ${L(180,74,180,110)}
 ${L(180,110,158,132)} ${L(180,110,202,132)}
 ${L(180,74,155,90)} ${L(155,90,148,96)}
 ${L(180,74,205,90)} ${L(205,90,212,96)}

`), "Squat": svg(`
 ${WEIGHT(92,82)} ${WEIGHT(262,82)}
 ${BAR(92,88,262,88)}
 ${H(180,58)}
 ${L(180,70,175,108)}
 ${L(175,108,145,138)} ${L(175,108,205,138)}
 ${L(145,138,135,170)} ${L(205,138,215,170)}
 ${L(180,70,148,88)} ${L(180,70,212,88)}

`), "Leg Press": svg(`
 <rect x="60" y="100" width="200" height="80" rx="8" fill="#0d0d1a" stroke="#4c1d95" stroke-width="2"/>
 <rect x="200" y="40" width="100" height="140" rx="6" fill="#0d0d1a" stroke="#4c1d95" stroke-width="1.5" transform="rotate(-35,250,110)"/>
 ${H(120,90)}
 ${L(120,102,125,135)}
 ${L(125,135,115,155)} ${L(125,135,140,155)}
 ${L(120,102,100,115)} ${L(100,115,100,155)}
 ${L(120,102,148,100)} ${L(148,100,178,68)}
 ${L(148,100,170,118)} ${L(170,118,200,88)}
 ${WEIGHT(205,55)} ${WEIGHT(230,40)}

`), "Romanian Deadlift": svg(`
 ${WEIGHT(105,155)} ${WEIGHT(250,155)}
 ${BAR(105,158,250,158)}
 ${H(220,70)}
 ${L(220,82,195,125)}
 ${L(195,125,175,155)} ${L(195,125,215,155)}
 ${L(220,82,205,95)} ${L(205,95,190,158)}
 ${L(220,82,245,92)} ${L(245,92,248,158)}

`), "Leg Curl": svg(`
 <rect x="90" y="105" width="185" height="55" rx="8" fill="#0d0d1a" stroke="#4c1d95" stroke-width="2"/>
 <rect x="240" y="58" width="30" height="55" rx="6" fill="#0d0d1a" stroke="#4c1d95" stroke-width="1.5"/>
 ${H(148,82)}
 ${L(148,94,155,120)}
 ${L(155,120,138,140)} ${L(155,120,172,140)}
 ${L(148,94,130,108)} ${L(130,108,122,140)}
 ${L(148,94,172,108)} ${L(172,108,200,138)} ${L(200,138,240,112)}

`), "Hip Thrust": svg(`
 <rect x="85" y="128" width="30" height="55" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 ${WEIGHT(135,108)} ${WEIGHT(255,108)}
 ${BAR(135,115,255,115)}
 ${H(185,68)}
 ${L(185,80,183,112)}
 ${L(183,112,158,130)} ${L(183,112,208,130)}
 ${L(158,130,142,162)} ${L(208,130,222,162)}
 ${L(185,80,168,90)} ${L(168,90,115,125)}

`), "Calf Raises": svg(`
 <rect x="120" y="162" width="120" height="12" rx="3" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 ${H(180,60)}
 ${L(180,72,180,118)}
 ${L(180,118,158,140)} ${L(180,118,202,140)}
 ${L(158,140,152,170)} ${L(202,140,208,170)}
 ${L(152,170,148,175)} ${L(208,170,212,175)}
 ${L(180,72,155,85)} ${L(180,72,205,85)}

`), "Crunch": svg(`
 ${H(215,95)}
 ${L(215,107,195,132)}
 ${L(195,132,175,155)} ${L(195,132,215,155)}
 ${L(175,155,162,175)} ${L(215,155,228,175)}
 ${L(215,107,240,118)} ${L(240,118,255,115)}
 ${L(215,107,185,112)} ${L(185,112,165,125)}

`), "Plank": svg(`
 ${H(255,100)}
 ${L(255,112,240,138)}
 ${L(240,138,220,155)} ${L(240,138,255,155)}
 ${L(240,138,120,138)}
 ${L(120,138,108,158)} ${L(120,138,135,158)}
 ${L(255,112,240,122)} ${L(240,122,120,122)}
 <line x1="90" y1="160" x2="280" y2="160" stroke="#4c1d95" stroke-width="2" stroke-dasharray="8,4"/>

`), "Leg Raise": svg(`
 <line x1="90" y1="162" x2="280" y2="162" stroke="#4c1d95" stroke-width="2"/>
 ${H(155,138)}
 ${L(155,150,175,162)} ${L(155,150,140,162)}
 ${L(155,150,170,128)} ${L(170,128,200,118)}
 ${L(200,118,215,105)} ${L(215,105,215,85)}
 ${L(200,118,215,120)}

`), "Affondi": svg(`
 ${H(195,62)}
 ${L(195,74,190,115)}
 ${L(190,115,162,148)} ${L(190,115,218,135)}
 ${L(162,148,155,175)} ${L(218,135,238,175)}
 ${L(195,74,175,88)} ${L(175,88,168,110)}
 ${L(195,74,215,88)} ${L(215,88,225,110)}
 ${WEIGHT(162,82)} ${WEIGHT(228,82)}

`), "Ab Wheel": svg(`
 <circle cx="220" cy="170" r="14" fill="none" stroke="#7c3aed" stroke-width="3"/>
 <line x1="200" y1="158" x2="240" y2="158" stroke="#c4b5fd" stroke-width="3"/>
 ${H(170,82)}
 ${L(170,94,180,128)}
 ${L(180,128,162,155)} ${L(180,128,195,155)}
 ${L(162,155,155,172)} ${L(195,155,205,172)}
 ${L(170,94,148,108)} ${L(148,108,135,130)} ${L(135,130,160,160)}
 ${L(170,94,198,108)} ${L(198,108,218,128)} ${L(218,128,222,158)}

`), "Curl Hammer": svg(`
 ${H(180,70)}
 ${L(180,82,180,128)}
 ${L(180,128,160,150)} ${L(180,128,200,150)}
 ${L(180,82,155,95)} ${L(155,95,145,125)} ${L(145,125,148,150)}
 <rect x="135" y="146" width="24" height="10" rx="3" fill="#1e1b4b" stroke="#7c3aed" stroke-width="1.5"/>
 ${L(180,82,208,95)} ${L(208,95,215,118)}
 <rect x="205" y="116" width="24" height="10" rx="3" fill="#1e1b4b" stroke="#7c3aed" stroke-width="1.5"/>

`), "Curl ai Cavi": svg(`
 <rect x="280" y="120" width="20" height="60" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 <line x1="278" y1="155" x2="220" y2="128" stroke="#c4b5fd" stroke-width="2.5" stroke-dasharray="5,3"/>
 ${H(168,72)}
 ${L(168,84,170,128)}
 ${L(170,128,150,152)} ${L(170,128,188,152)}
 ${L(168,84,148,98)} ${L(148,98,142,128)} ${L(142,128,155,152)}
 ${L(168,84,195,95)} ${L(195,95,218,128)}

`), "Overhead Tricep Ext.": svg(`
 ${H(180,55)}
 ${L(180,67,180,120)}
 ${L(180,120,160,142)} ${L(180,120,200,142)}
 ${L(180,67,158,78)} ${L(158,78,148,60)}
 ${L(180,67,202,78)} ${L(202,78,212,60)}
 ${WEIGHT(165,48)}
 <line x1="165" y1="50" x2="195" y2="50" stroke="#c4b5fd" stroke-width="3" stroke-linecap="round"/>

`), "Leg Extension": svg(`
 <rect x="90" y="108" width="180" height="55" rx="8" fill="#0d0d1a" stroke="#4c1d95" stroke-width="2"/>
 <rect x="238" y="62" width="28" height="55" rx="5" fill="#0d0d1a" stroke="#4c1d95" stroke-width="1.5"/>
 ${H(145,80)}
 ${L(145,92,148,120)}
 ${L(148,120,132,142)} ${L(148,120,162,142)}
 ${L(145,92,125,108)} ${L(125,108,118,142)}
 ${L(145,92,170,105)} ${L(170,105,210,125)} ${L(210,125,238,112)}

`), "Panca Declinata": svg(`
 <rect x="108" y="118" width="145" height="14" rx="4" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5" transform="rotate(15,180,118)"/>
 <rect x="235" y="115" width="14" height="35" rx="3" fill="#1e1b4b" stroke="#4c1d95" stroke-width="1.5"/>
 ${WEIGHT(90,95)} ${WEIGHT(265,85)}
 ${BAR(90,100,265,90)}
 ${H(172,68)}
 ${L(172,80,178,115)}
 ${L(178,115,155,128)} ${L(178,115,200,122)}
 ${L(172,80,145,90)} ${L(145,90,90,100)}
 ${L(172,80,200,88)} ${L(200,88,265,90)}

`), "Dips alle Parallele": svg(`
 <rect x="110" y="65" width="12" height="110" rx="4" fill="#1e1b4b" stroke="#7c3aed" stroke-width="2"/>
 <rect x="238" y="65" width="12" height="110" rx="4" fill="#1e1b4b" stroke="#7c3aed" stroke-width="2"/>
 <rect x="110" y="65" width="140" height="8" rx="3" fill="#1e1b4b" stroke="#9d4edd" stroke-width="2"/>
 <rect x="110" y="122" width="140" height="8" rx="3" fill="#1e1b4b" stroke="#9d4edd" stroke-width="2"/>
 ${H(180,82)}
 ${L(180,94,180,125)}
 ${L(180,125,162,148)} ${L(180,125,198,148)}
 ${L(180,94,148,118)} ${L(148,118,118,126)}
 ${L(180,94,212,118)} ${L(212,118,242,126)}

`), "Arnold Press": svg(`
 ${H(180,58)}
 ${L(180,70,180,118)}
 ${L(180,118,160,140)} ${L(180,118,200,140)}
 ${L(180,70,152,84)} ${L(152,84,140,70)}
 ${L(180,70,208,84)} ${L(208,84,220,70)}
 ${WEIGHT(132,62)} ${WEIGHT(218,62)}
 <path d="M148,84 Q165,72 180,70 Q195,72 212,84" fill="none" stroke="#06b6d4" stroke-width="1.5" stroke-dasharray="4,3"/>

`), };
const MUSCLE_SVG = {
  "Petto": EX_SVG["Panca Piana"], "Dorsali": EX_SVG["Trazioni"], "Spalle": EX_SVG["Shoulder Press Manubri"], "Bicipiti": EX_SVG["Curl Bilanciere"], "Tricipiti": EX_SVG["Tricep Pushdown"], "Quadricipiti": EX_SVG["Squat"], "Femorali": EX_SVG["Romanian Deadlift"], "Glutei": EX_SVG["Hip Thrust"], "Polpacci": EX_SVG["Calf Raises"], "Addominali": EX_SVG["Crunch"], "Core": EX_SVG["Plank"],
};

function getExSvg(name, muscle) {
 if (EX_SVG[name]) return EX_SVG[name];
 const m = muscle?.split("/")?.[0]?.trim();
 return MUSCLE_SVG[m] || EX_SVG["Panca Piana"];
}

function ExImg({ ex }) {
 if (!ex) return null;
 const svgContent = getExSvg(ex.name, ex.muscle);
 return (
 <div style={{ width:"100%", borderRadius:12, overflow:"hidden", border:"1px solid #7c3aed55", position:"relative", background:"#05050f", marginBottom:12, boxShadow:"0 0 24px #7c3aed33" }}>
 <div dangerouslySetInnerHTML={{ __html: svgContent }} style={{ width:"100%", display:"block", lineHeight:0 }} />
 <div style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,transparent 60%,#05050fcc 100%)", pointerEvents:"none" }} />
 <div style={{ position:"absolute", bottom:7, left:10, right:10, display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
 <span style={{ color:"#e2e8f0", fontFamily:R, fontWeight:800, fontSize:13, letterSpacing:1, textShadow:"0 0 12px #7c3aed" }}>{ex.name}</span>
 <span style={{ color:"#7c3aed", fontFamily:R, fontSize:7, letterSpacing:2, border:"1px solid #7c3aed44", borderRadius:3, padding:"1px 5px", background:"#05050faa" }}>SOLO LEVELING</span>
 </div>
 </div>
 );
}
function load(k,fb){try{const v=localStorage.getItem(k);return v?JSON.parse(v):fb;}catch{return fb;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch{}}
const DAILY_VOL_CAP_KG=20000;
const WEEKLY_SESSION_CAP=7;
const MIN_DAYS_PER_RANK=[0,3,7,14,21,35,60,90];

function computeStats(logs){
 const entries=[],dates=new Set();
 Object.entries(logs).forEach(([key,exLogs])=>{
 const date=key.split("_").pop();dates.add(date);
 Object.entries(exLogs).forEach(([,sets])=>sets.forEach(s=>{if(s?.weight)entries.push({date,weight:parseFloat(s.weight)||0,reps:parseInt(s.reps)||0});}));
 });
 const byDay={};
 entries.forEach(e=>{(byDay[e.date]=byDay[e.date]||[]).push(e);});
 let cappedKg=0;
 Object.values(byDay).forEach(d=>{cappedKg+=Math.min(d.reduce((a,e)=>a+e.weight*e.reps,0),DAILY_VOL_CAP_KG);});
 const totalVol=cappedKg/1000;
 const cut=new Date(Date.now()-28*86400000).toISOString().split("T")[0];
 const recentDates=[...dates].filter(d=>d>=cut).sort();
 const byWeek={};
 recentDates.forEach(d=>{const wk=Math.floor(new Date(d).getTime()/(7*86400000));(byWeek[wk]=byWeek[wk]||[]).push(d);});
 let cappedSess=0;
 Object.values(byWeek).forEach(w=>{cappedSess+=Math.min(w.length,WEEKLY_SESSION_CAP);});
 const consist=Math.min(cappedSess/12,1)*100;
 const totalDays=dates.size;
 const volScore=Math.min(Math.log10(Math.max(totalVol,0.01)+1)/Math.log10(401)*100,100);
 const rawFinal=volScore*0.4+consist*0.3;
 const thr=[8,18,30,44,58,74,88,100];
 let ri=0;
 thr.forEach((t,i)=>{const minD=MIN_DAYS_PER_RANK[i+1]||0;if(rawFinal>=t&&totalDays>=minD)ri=i+1;});
 ri=Math.min(ri,RANKS.length-1);
 const cur=ri>0?thr[ri-1]:0,nxt=ri<thr.length?thr[ri]:100;
 const nextMinDays=MIN_DAYS_PER_RANK[ri+1]||0;
 return{totalWorkouts:dates.size,totalSets:entries.length,totalVol,consistScore:consist,avgProg:0,volScore,finalScore:rawFinal,rank:RANKS[ri],rankIdx:ri,progress:nxt>cur?Math.min((rawFinal-cur)/(nxt-cur)*100,100):100,recent:cappedSess,blockedByDays:totalDays<nextMinDays,nextMinDays,totalDays};
}

function Bar({val,max,color="#7c3aed"}){
 return <div style={{background:"#0f0f1a",borderRadius:4,height:6,overflow:"hidden",border:"1px solid #1e1e3a"}}>
 <div style={{width:Math.min(val/max*100,100)+"%",height:"100%",background:`linear-gradient(90deg,${color},${color}cc)`,boxShadow:`0 0 8px ${color}`,transition:"width .8s"}}/>
 </div>;
}

function Modal({open,onClose,children}){
 if(!open)return null;
 return <div style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(0,0,0,.88)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16}}onClick={onClose}>
 <div onClick={e=>e.stopPropagation()} style={{background:"linear-gradient(135deg,#0a0a18,#0f0f2a)",border:"1px solid #7c3aed55",borderRadius:16,padding:20,width:"100%",maxWidth:480,boxShadow:"0 0 40px #7c3aed33",maxHeight:"88vh",overflowY:"auto"}}>
 {children}
 </div>
 </div>;
}

function ExPicker({open,onClose,onSelect}){
 const[q,setQ]=useState("");
 const[tab,setTab]=useState("Tutti");
 const[preview,setPreview]=useState(null);
 if(!open)return null;
 const filtered=EXERCISE_DB.filter(e=>(tab==="Tutti"||e.muscle.includes(tab))&&(e.name.toLowerCase().includes(q.toLowerCase())||e.muscle.toLowerCase().includes(q.toLowerCase())));
 return <div style={{position:"fixed",inset:0,zIndex:2000,background:"rgba(0,0,0,.96)",display:"flex",flexDirection:"column"}}>
 <div style={{padding:"48px 16px 10px",background:"linear-gradient(180deg,#0a0010,transparent)",borderBottom:"1px solid #7c3aed33",flexShrink:0}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
 <div>
 <div style={{color:"#7c3aed",fontFamily:R,fontSize:10,letterSpacing:4}}>SISTEMA</div>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:20,margin:0,letterSpacing:3}}>⚔️ SCEGLI ABILITÀ</h2>
 </div>
 <button onClick={onClose} style={{background:"#1a1a2e",border:"1px solid #7c3aed44",borderRadius:10,color:"#7c3aed",fontSize:16,cursor:"pointer",padding:"7px 13px",fontFamily:R}}>✕</button>
 </div>
 <div style={{position:"relative",marginBottom:8}}>
 <span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"#4b5563"}}>🔍</span>
 <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Cerca esercizio..." style={{width:"100%",background:"#0f0f1a",border:"1px solid #2d2d4a",borderRadius:10,color:"#e2e8f0",fontSize:14,fontFamily:R,padding:"9px 12px 9px 32px",outline:"none",boxSizing:"border-box"}}/>
 </div>
 <div style={{display:"flex",gap:5,overflowX:"auto",paddingBottom:4}}>
 {MUSCLE_TABS.map(m=>(
 <button key={m} onClick={()=>setTab(m)} style={{flexShrink:0,background:tab===m?"#7c3aed":"#0f0f1a",border:`1px solid ${tab===m?"#7c3aed":"#2d2d4a"}`,borderRadius:20,color:tab===m?"#fff":"#6b7280",fontFamily:R,fontWeight:700,fontSize:9,letterSpacing:1,padding:"4px 10px",cursor:"pointer"}}>{m.toUpperCase()}</button>
 ))}
 </div>
 </div>
 {preview&&<div style={{flexShrink:0,padding:"10px 16px",background:"#0a0a18",borderBottom:"1px solid #1e1e3a"}}>
 <ExImg ex={preview}/>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
 <div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:800,fontSize:15}}>{preview.name}</div>
 <div style={{color:"#4b5563",fontFamily:R,fontSize:10,marginTop:2}}>{preview.muscle} · {preview.equipment} · {preview.sets}×{preview.reps}</div>
 </div>
 <button onClick={()=>{onSelect(preview);onClose();setPreview(null);}} style={{background:"linear-gradient(135deg,#7c3aed,#2563eb)",border:"none",borderRadius:10,color:"#fff",fontFamily:R,fontWeight:900,fontSize:12,letterSpacing:2,padding:"9px 15px",cursor:"pointer",boxShadow:"0 0 16px #7c3aed44"}}>+ AGGIUNGI</button>
 </div>
 </div>}
 <div style={{flex:1,overflowY:"auto",padding:"8px 16px 24px"}}>
 {filtered.map(ex=>(
 <button key={ex.name} onClick={()=>setPreview(preview?.name===ex.name?null:ex)} style={{width:"100%",background:preview?.name===ex.name?"#7c3aed22":"#0a0a18",border:`1px solid ${preview?.name===ex.name?"#7c3aed":"#1e1e3a"}`,borderRadius:12,padding:"11px 14px",marginBottom:7,cursor:"pointer",textAlign:"left",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
 <div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:700,fontSize:14}}>{ex.name}</div>
 <div style={{color:"#4b5563",fontFamily:R,fontSize:10,marginTop:2}}>{ex.muscle} · {ex.equipment} · {ex.sets}×{ex.reps}</div>
 </div>
 <span style={{color:preview?.name===ex.name?"#7c3aed":"#4b5563",fontSize:15}}>{preview?.name===ex.name?"▲":"›"}</span>
 </button>
 ))}
 <button onClick={()=>{onSelect(null);onClose();}} style={{width:"100%",background:"none",border:"1px dashed #7c3aed44",borderRadius:12,color:"#7c3aed",fontFamily:R,fontWeight:700,fontSize:12,letterSpacing:2,padding:"13px",cursor:"pointer",marginTop:4}}>
 ✏️ + ESERCIZIO PERSONALIZZATO
 </button>
 </div>
 </div>;
}

function HomeScreen({programs,onSelect,onAdd,stats}){
 const{rank,rankIdx,progress,finalScore,totalWorkouts,totalVol,consistScore,volScore,recent}=stats;
 const rc=RC[rank]||"#9ca3af";
 const nextR=RANKS[Math.min(rankIdx+1,RANKS.length-1)];
 return <div style={{padding:"0 0 100px"}}>
 <div style={{padding:"40px 20px 22px",background:"linear-gradient(180deg,#0a0010,transparent)",borderBottom:"1px solid #7c3aed33",position:"relative",overflow:"hidden"}}>
 <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 0%,${rc}18,transparent 70%)`}}/>
 <div style={{position:"relative"}}>
 <p style={{color:"#7c3aed",fontFamily:R,letterSpacing:6,fontSize:11,margin:"0 0 5px",fontWeight:600}}>SYSTEM NOTIFICATION</p>
 <h1 style={{margin:"0 0 3px",fontSize:28,fontWeight:900,fontFamily:R,letterSpacing:3,color:"#e2e8f0"}}>ARISE</h1>
 <p style={{color:"#4b5563",fontSize:11,margin:"0 0 14px",fontFamily:R,letterSpacing:2}}>HUNTER TRAINING SYSTEM v2.0</p>
 <div style={{background:`linear-gradient(135deg,${rc}11,${rc}22)`,border:`1px solid ${rc}44`,borderRadius:14,padding:"14px 16px",display:"flex",alignItems:"center",gap:14,marginBottom:12}}>
 <div style={{textAlign:"center",minWidth:54}}>
 <div style={{color:rc,fontFamily:R,fontWeight:900,fontSize:44,lineHeight:1,textShadow:`0 0 20px ${rc}`}}>{rank}</div>
 <div style={{color:"#4b5563",fontSize:8,letterSpacing:3,fontFamily:R}}>RANK</div>
 </div>
 <div style={{flex:1}}>
 <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
 <span style={{color:"#e2e8f0",fontSize:11,fontFamily:R,letterSpacing:2}}>HUNTER SCORE</span>
 <span style={{color:rc,fontSize:11,fontFamily:R,fontWeight:900}}>{finalScore.toFixed(1)}/100</span>
 </div>
 <Bar val={finalScore} max={100} color={rc}/>
 <div style={{display:"flex",justifyContent:"space-between",marginTop:7,marginBottom:3}}>
 <span style={{color:"#4b5563",fontSize:9,fontFamily:R,letterSpacing:2}}>→ RANK {nextR}</span>
 <span style={{color:rc,fontSize:9,fontFamily:R}}>{progress.toFixed(0)}%</span>
 </div>
 <Bar val={progress} max={100} color={rc}/>
 {stats.blockedByDays&&<div style={{marginTop:6,padding:"5px 9px",background:"#f59e0b11",border:"1px solid #f59e0b33",borderRadius:6,display:"flex",alignItems:"center",gap:5}}>
 <span style={{fontSize:10}}>🔒</span>
 <span style={{color:"#f59e0b",fontFamily:R,fontSize:8,letterSpacing:1}}>RANK BLOCCATO · Serv. {stats.nextMinDays} giorni di allenamento · Hai {stats.totalDays}</span>
 </div>}
 </div>
 </div>
 <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
 {[{l:"VOLUME",v:volScore,s:`${(totalVol*1000).toFixed(0)}kg`,c:"#06b6d4",i:"💪"},{l:"COSTANZA",v:consistScore,s:`${recent}/12`,c:"#10b981",i:"📅"},{l:"SESSIONI",v:Math.min(totalWorkouts*5,100),s:`${totalWorkouts}`,c:"#f59e0b",i:"⚔️"}].map((x,i)=>(
 <div key={i} style={{background:"#0f0f1a",border:`1px solid ${x.c}33`,borderRadius:10,padding:"9px 7px",textAlign:"center"}}>
 <div style={{fontSize:13,marginBottom:2}}>{x.i}</div>
 <div style={{color:x.c,fontFamily:R,fontWeight:900,fontSize:17}}>{x.v.toFixed(0)}</div>
 <div style={{color:"#4b5563",fontSize:7,fontFamily:R,letterSpacing:1,margin:"2px 0"}}>{x.l}</div>
 <div style={{color:"#6b7280",fontSize:7,fontFamily:R}}>{x.s}</div>
 <div style={{marginTop:3}}><Bar val={x.v} max={100} color={x.c}/></div>
 </div>
 ))}
 </div>
 </div>
 </div>
 <div style={{padding:"16px"}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:13}}>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:700,fontSize:14,letterSpacing:3,margin:0}}>◈ SCHEDE ATTIVE</h2>
 <button onClick={onAdd} style={{background:"linear-gradient(135deg,#7c3aed,#2563eb)",border:"none",borderRadius:8,color:"#fff",fontFamily:R,fontWeight:700,fontSize:11,letterSpacing:2,padding:"7px 12px",cursor:"pointer",boxShadow:"0 0 16px #7c3aed44"}}>+ NUOVA SCHEDA</button>
 </div>
 {programs.length===0&&<div style={{border:"1px dashed #1e1e3a",borderRadius:12,padding:36,textAlign:"center"}}>
 <div style={{fontSize:34,marginBottom:8}}>⚔️</div>
 <p style={{color:"#4b5563",fontFamily:R,letterSpacing:2,fontSize:11}}>NESSUNA SCHEDA<br/><span style={{color:"#7c3aed",fontSize:9}}>Crea la tua prima scheda</span></p>
 </div>}
 <div style={{display:"flex",flexDirection:"column",gap:9}}>
 {programs.map(prog=>(
 <button key={prog.id} onClick={()=>onSelect(prog)} style={{background:"linear-gradient(135deg,#0a0a18,#0f0f22)",border:"1px solid #1e1e3a",borderRadius:14,padding:15,cursor:"pointer",textAlign:"left",position:"relative",overflow:"hidden"}}>
 <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${RC[prog.rank||"B"]},transparent)`}}/>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
 <div>
 <div style={{color:"#4b5563",fontSize:8,fontFamily:R,letterSpacing:3,marginBottom:2}}>{prog.type}</div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:800,fontSize:16,letterSpacing:2}}>{prog.name}</div>
 <div style={{color:"#4b5563",fontSize:9,marginTop:2,fontFamily:R}}>{prog.days.length} giorni · {prog.days.reduce((a,d)=>a+d.exercises.length,0)} esercizi</div>
 </div>
 <span style={{fontFamily:R,fontWeight:900,color:RC[prog.rank||"B"],border:`1px solid ${RC[prog.rank||"B"]}`,borderRadius:4,background:`${RC[prog.rank||"B"]}22`,letterSpacing:2,fontSize:14,padding:"3px 9px"}}>{prog.rank||"B"}</span>
 </div>
 <div style={{marginTop:9,display:"flex",gap:4,flexWrap:"wrap"}}>
 {prog.days.map(d=>(
 <span key={d.id} style={{background:"#1a1a2e",border:"1px solid #2d2d4a",borderRadius:5,padding:"2px 8px",color:"#7c3aed",fontSize:8,fontFamily:R,fontWeight:700,letterSpacing:2}}>{d.icon} {d.name}</span>
 ))}
 </div>
 </button>
 ))}
 </div>
 </div>
 </div>;
}

function ProgramScreen({prog,onDay,onBack,onEdit,onDelete}){
 return <div style={{padding:"0 0 100px"}}>
 <div style={{padding:"48px 20px 18px",background:"linear-gradient(180deg,#0a0010,transparent)",borderBottom:"1px solid #7c3aed33",position:"relative"}}>
 <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 0%,#7c3aed22,transparent 70%)"}}/>
 <div style={{position:"relative"}}>
 <button onClick={onBack} style={{background:"none",border:"none",color:"#7c3aed",fontSize:12,cursor:"pointer",fontFamily:R,letterSpacing:2,marginBottom:11,display:"block"}}>← INDIETRO</button>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
 <div>
 <p style={{color:"#7c3aed",fontFamily:R,letterSpacing:4,fontSize:9,margin:"0 0 3px"}}>{prog.type}</p>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:21,margin:0,letterSpacing:3}}>{prog.name}</h2>
 </div>
 <div style={{display:"flex",gap:6}}>
 <button onClick={()=>onEdit(prog)} style={{background:"#1a1a2e",border:"1px solid #2d2d4a",borderRadius:8,color:"#7c3aed",fontSize:12,cursor:"pointer",padding:"6px 10px"}}>✏️</button>
 <button onClick={()=>onDelete(prog.id)} style={{background:"#1a1a2e",border:"1px solid #2d2d4a",borderRadius:8,color:"#ef4444",fontSize:12,cursor:"pointer",padding:"6px 10px"}}>🗑️</button>
 </div>
 </div>
 </div>
 </div>
 <div style={{padding:"16px"}}>
 <h3 style={{color:"#4b5563",fontFamily:R,letterSpacing:4,fontSize:9,margin:"0 0 11px"}}>◈ SELEZIONA GIORNO</h3>
 <div style={{display:"flex",flexDirection:"column",gap:9}}>
 {prog.days.map((day,i)=>(
 <button key={day.id} onClick={()=>onDay(day)} style={{background:"linear-gradient(135deg,#0a0a18,#0f0f22)",border:"1px solid #1e1e3a",borderRadius:14,padding:"15px",cursor:"pointer",textAlign:"left",position:"relative",overflow:"hidden",animation:`slideIn .4s ease ${i*.1}s both`}}>
 <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background:"linear-gradient(180deg,#7c3aed,#2563eb)"}}/>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
 <div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:800,fontSize:17,letterSpacing:2}}>{day.icon} {day.name}</div>
 <div style={{color:"#4b5563",fontSize:9,marginTop:2,fontFamily:R}}>{day.exercises.length} esercizi</div>
 </div>
 <span style={{color:"#7c3aed",fontSize:17}}>›</span>
 </div>
 <div style={{marginTop:7,display:"flex",flexWrap:"wrap",gap:4}}>
 {day.exercises.slice(0,4).map(ex=>(<span key={ex.id} style={{background:"#0f0f1a",border:"1px solid #2d2d4a",borderRadius:4,padding:"2px 7px",color:"#6b7280",fontSize:7,fontFamily:R}}>{ex.name}</span>))}
 {day.exercises.length>4&&<span style={{color:"#7c3aed",fontSize:7,fontFamily:R}}>+{day.exercises.length-4}</span>}
 </div>
 </button>
 ))}
 </div>
 </div>
 </div>;
}

function WorkoutScreen({day,progId,logs,onBack,onLog,onFinish}){
 const[activeEx,setActiveEx]=useState(null);
 const[timerOn,setTimerOn]=useState(false);
 const[timerLeft,setTimerLeft]=useState(90);
 const[logModal,setLogModal]=useState(null);
 const[weight,setWeight]=useState("");
 const[reps,setReps]=useState("");
 const[flash,setFlash]=useState(false);
 const ref=useRef(null);
 const today=new Date().toISOString().split("T")[0];
 const dayKey=`${progId}_${day.id}_${today}`;
 const tLogs=logs[dayKey]||{};
 useEffect(()=>{
 if(timerOn&&timerLeft>0){ref.current=setInterval(()=>setTimerLeft(p=>p-1),1000);}
 else if(timerLeft===0){setTimerOn(false);clearInterval(ref.current);}
 return()=>clearInterval(ref.current);
 },[timerOn,timerLeft]);
 const fmt=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
 const total=day.exercises.reduce((a,e)=>a+e.sets,0);
 const done=Object.values(tLogs).reduce((a,s)=>a+s.filter(x=>x?.weight).length,0);
 const openLog=(ex,si)=>{const l=(tLogs[ex.id]||[])[si-1];setWeight(l?.weight||ex.defaultWeight||"");setReps(l?.reps||ex.reps.split("-")[0]);setLogModal({ex,si});};
 const saveLog=()=>{if(!logModal)return;onLog(dayKey,logModal.ex.id,logModal.si-1,{weight,reps,date:today});setFlash(true);setTimeout(()=>setFlash(false),1200);setLogModal(null);setTimerLeft(90);setTimerOn(true);};

 return <div style={{padding:"0 0 120px"}}>
 {flash&&<div style={{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",zIndex:3000,background:"#10b98122",border:"1px solid #10b981",borderRadius:20,padding:"5px 15px",color:"#10b981",fontFamily:R,fontWeight:700,fontSize:9,letterSpacing:4,pointerEvents:"none"}}>✓ SALVATO</div>}
 <div style={{padding:"48px 16px 14px",background:"linear-gradient(180deg,#0a0010,#05050f)",borderBottom:"1px solid #7c3aed33",position:"sticky",top:0,zIndex:100,backdropFilter:"blur(20px)"}}>
 <button onClick={onBack} style={{background:"none",border:"none",color:"#7c3aed",fontSize:11,cursor:"pointer",fontFamily:R,letterSpacing:2,marginBottom:7,display:"block"}}>← INDIETRO</button>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
 <div>
 <p style={{color:"#7c3aed",fontFamily:R,letterSpacing:4,fontSize:8,margin:"0 0 2px"}}>DUNGEON ATTIVO</p>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:19,margin:0,letterSpacing:3}}>{day.icon} {day.name}</h2>
 </div>
 {timerOn&&<div style={{background:timerLeft<=10?"#ef444422":"#7c3aed22",border:`1px solid ${timerLeft<=10?"#ef4444":"#7c3aed"}`,borderRadius:10,padding:"6px 11px",textAlign:"center"}}>
 <div style={{color:timerLeft<=10?"#ef4444":"#7c3aed",fontFamily:R,fontWeight:900,fontSize:19,letterSpacing:2}}>{fmt(timerLeft)}</div>
 <div style={{color:"#4b5563",fontSize:7,letterSpacing:2,fontFamily:R}}>RIPOSO</div>
 </div>}
 </div>
 <div style={{marginTop:9}}>
 <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
 <span style={{color:"#4b5563",fontSize:8,fontFamily:R,letterSpacing:2}}>PROGRESSO</span>
 <span style={{color:"#7c3aed",fontSize:8,fontFamily:R}}>{done}/{total} SERIE</span>
 </div>
 <Bar val={done} max={total}/>
 </div>
 </div>
 <div style={{padding:"12px 16px"}}>
 {day.exercises.map((ex,idx)=>{
 const exL=tLogs[ex.id]||[];
 const doneEx=exL.filter(l=>l?.weight).length;
 const isOpen=activeEx===ex.id;
 return <div key={ex.id} style={{background:"linear-gradient(135deg,#0a0a18,#0f0f22)",border:`1px solid ${isOpen?"#7c3aed":"#1e1e3a"}`,borderRadius:14,marginBottom:9,overflow:"hidden",boxShadow:isOpen?"0 0 20px #7c3aed33":"none",transition:"all .3s",animation:`slideIn .4s ease ${idx*.08}s both`}}>
 <button onClick={()=>setActiveEx(isOpen?null:ex.id)} style={{width:"100%",background:"none",border:"none",cursor:"pointer",padding:"12px 15px",textAlign:"left"}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
 <div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:800,fontSize:14,letterSpacing:1}}>{ex.name}</div>
 <div style={{color:"#4b5563",fontSize:9,marginTop:2,fontFamily:R,letterSpacing:1}}>
 {ex.muscle} · {ex.sets}×{ex.reps}{ex.defaultWeight?<span style={{color:"#f59e0b",marginLeft:5}}>· 🏋️{ex.defaultWeight}kg</span>:null}
 </div>
 </div>
 <div style={{display:"flex",alignItems:"center",gap:7}}>
 <span style={{background:doneEx>=ex.sets?"#7c3aed22":"#0f0f1a",border:`1px solid ${doneEx>=ex.sets?"#7c3aed":"#2d2d4a"}`,borderRadius:5,padding:"2px 6px",color:doneEx>=ex.sets?"#7c3aed":"#4b5563",fontSize:9,fontFamily:R,fontWeight:700}}>{doneEx}/{ex.sets}</span>
 <span style={{color:"#4b5563",fontSize:12,transform:isOpen?"rotate(90deg)":"none",transition:"transform .2s"}}>›</span>
 </div>
 </div>
 </button>
 {isOpen&&<div style={{padding:"0 15px 13px",borderTop:"1px solid #1e1e3a"}}>
 <div style={{paddingTop:12}}>
 <ExImg ex={ex}/>
 <div style={{background:"#0a0a18",border:"1px solid #1e1e3a",borderRadius:8,padding:"6px 10px",marginBottom:9,display:"flex",alignItems:"center",gap:5}}>
 <span style={{fontSize:11}}>👆</span>
 <span style={{color:"#374151",fontFamily:R,fontSize:8,letterSpacing:1}}>Tocca una serie dopo averla completata</span>
 </div>
 <div style={{display:"flex",flexDirection:"column",gap:6}}>
 {[...Array(ex.sets)].map((_,si)=>{
 const log=exL[si];
 return <button key={si} onClick={()=>openLog(ex,si+1)} style={{background:log?.weight?"#7c3aed22":"#0f0f1a",border:`2px solid ${log?.weight?"#7c3aed":"#2d2d4a"}`,borderRadius:12,padding:"11px",cursor:"pointer",textAlign:"left",width:"100%",display:"flex",alignItems:"center",gap:9}}>
 <div style={{width:32,height:32,borderRadius:"50%",flexShrink:0,background:log?.weight?"#7c3aed":"#1a1a2e",border:`2px solid ${log?.weight?"#7c3aed":"#2d2d4a"}`,display:"flex",alignItems:"center",justifyContent:"center",color:log?.weight?"#fff":"#4b5563",fontFamily:R,fontWeight:900,fontSize:14}}>
 {log?.weight?"✓":si+1}
 </div>
 <div style={{flex:1}}>
 <div style={{color:log?.weight?"#7c3aed":"#6b7280",fontFamily:R,fontWeight:700,fontSize:9,letterSpacing:3}}>SERIE {si+1}</div>
 {log?.weight
 ?<div style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:16}}>{log.weight}<span style={{fontSize:10,color:"#7c3aed"}}> kg</span> × {log.reps}<span style={{fontSize:10,color:"#7c3aed"}}> reps</span></div>
 :<div style={{color:"#374151",fontSize:10,fontFamily:R}}>Obiettivo: <span style={{color:"#6b7280"}}>{ex.reps} reps</span></div>}
 </div>
 <div style={{background:log?.weight?"#7c3aed22":"#1a1a2e",border:`1px solid ${log?.weight?"#7c3aed44":"#2d2d4a"}`,borderRadius:7,padding:"4px 9px",color:log?.weight?"#7c3aed":"#4b5563",fontFamily:R,fontSize:9,fontWeight:700,letterSpacing:1}}>
 {log?.weight?"MODIFICA":"REGISTRA"}
 </div>
 </button>;
 })}
 </div>
 <div style={{display:"flex",gap:6,marginTop:9}}>
 {[60,90,120].map(s=>(
 <button key={s} onClick={()=>{setTimerLeft(s);setTimerOn(true);}} style={{flex:1,background:"#0f0f1a",border:"1px solid #2d2d4a",borderRadius:8,color:"#7c3aed",fontSize:10,fontFamily:R,fontWeight:700,padding:"7px 4px",cursor:"pointer",letterSpacing:1}}>{s}s</button>
 ))}
 </div>
 </div>
 </div>}
 </div>;
 })}
 <button onClick={onFinish} style={{width:"100%",marginTop:5,background:"linear-gradient(135deg,#7c3aed,#2563eb)",border:"none",borderRadius:14,color:"#fff",fontFamily:R,fontWeight:900,fontSize:14,letterSpacing:4,padding:"16px",cursor:"pointer",boxShadow:"0 0 30px #7c3aed55",animation:"pulse 2s infinite"}}>
 ⚔️ COMPLETA DUNGEON ⚔️
 </button>
 </div>
 <Modal open={!!logModal} onClose={()=>setLogModal(null)}>
 {logModal&&<div>
 <div style={{textAlign:"center",marginBottom:16,paddingBottom:13,borderBottom:"1px solid #1e1e3a"}}>
 <div style={{color:"#7c3aed",fontFamily:R,fontSize:9,letterSpacing:4,marginBottom:3}}>SERIE {logModal.si} di {logModal.ex.sets}</div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:19,letterSpacing:2}}>{logModal.ex.name}</div>
 <div style={{color:"#4b5563",fontSize:10,marginTop:3,fontFamily:R}}>Obiettivo: <span style={{color:"#7c3aed"}}>{logModal.ex.reps} reps</span></div>
 </div>
 <div style={{marginBottom:16}}>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:700,fontSize:13,letterSpacing:2,marginBottom:3}}>🏋️ PESO</div>
 <div style={{color:"#374151",fontSize:9,fontFamily:R,marginBottom:7}}>Quanto hai sollevato in kg</div>
 <div style={{display:"flex",alignItems:"center",background:"#0a0a18",border:"1px solid #7c3aed44",borderRadius:12,overflow:"hidden",marginBottom:7}}>
 {[{s:-5,l:"-5"},{s:-1.25,l:"-1¼"}].map(b=>(
 <button key={b.l} onClick={()=>setWeight(w=>String(Math.max(0,(parseFloat(w)||0)+b.s)))} style={{background:"none",border:"none",borderRight:"1px solid #1e1e3a",color:"#ef4444",fontFamily:R,fontWeight:700,fontSize:10,padding:"9px 9px",cursor:"pointer"}}>{b.l}</button>
 ))}
 <input type="number" inputMode="decimal" value={weight} onChange={e=>setWeight(e.target.value)} placeholder="0" style={{flex:1,background:"none",border:"none",color:"#e2e8f0",fontSize:21,fontWeight:900,fontFamily:R,textAlign:"center",outline:"none",padding:"7px 0"}}/>
 <span style={{color:"#4b5563",fontSize:10,fontFamily:R,paddingRight:5}}>kg</span>
 {[{s:1.25,l:"+1¼"},{s:5,l:"+5"}].map(b=>(
 <button key={b.l} onClick={()=>setWeight(w=>String((parseFloat(w)||0)+b.s))} style={{background:"none",border:"none",borderLeft:"1px solid #1e1e3a",color:"#10b981",fontFamily:R,fontWeight:700,fontSize:10,padding:"9px 9px",cursor:"pointer"}}>{b.l}</button>
 ))}
 </div>
 <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
 {["20","40","60","80","100","120"].map(w=>(
 <button key={w} onClick={()=>setWeight(w)} style={{background:weight===w?"#7c3aed33":"#0f0f1a",border:`1px solid ${weight===w?"#7c3aed":"#2d2d4a"}`,borderRadius:7,color:weight===w?"#7c3aed":"#4b5563",fontFamily:R,fontWeight:700,fontSize:10,padding:"4px 9px",cursor:"pointer"}}>{w}kg</button>
 ))}
 </div>
 </div>
 <div style={{marginBottom:18}}>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:700,fontSize:13,letterSpacing:2,marginBottom:3}}>🔁 RIPETIZIONI</div>
 <div style={{color:"#374151",fontSize:9,fontFamily:R,marginBottom:7}}>Quante reps hai fatto</div>
 <div style={{display:"flex",alignItems:"center",background:"#0a0a18",border:"1px solid #7c3aed44",borderRadius:12,overflow:"hidden",marginBottom:7}}>
 <button onClick={()=>setReps(r=>String(Math.max(1,(parseInt(r)||0)-1)))} style={{background:"none",border:"none",borderRight:"1px solid #1e1e3a",color:"#ef4444",fontFamily:R,fontWeight:900,fontSize:19,padding:"7px 16px",cursor:"pointer"}}>−</button>
 <input type="number" inputMode="numeric" value={reps} onChange={e=>setReps(e.target.value)} placeholder="0" style={{flex:1,background:"none",border:"none",color:"#e2e8f0",fontSize:24,fontWeight:900,fontFamily:R,textAlign:"center",outline:"none",padding:"5px 0"}}/>
 <button onClick={()=>setReps(r=>String((parseInt(r)||0)+1))} style={{background:"none",border:"none",borderLeft:"1px solid #1e1e3a",color:"#10b981",fontFamily:R,fontWeight:900,fontSize:19,padding:"7px 16px",cursor:"pointer"}}>+</button>
 </div>
 <div style={{display:"flex",gap:4}}>
 {["6","8","10","12","15","20"].map(r=>(
 <button key={r} onClick={()=>setReps(r)} style={{flex:1,background:reps===r?"#7c3aed33":"#0f0f1a",border:`1px solid ${reps===r?"#7c3aed":"#2d2d4a"}`,borderRadius:7,color:reps===r?"#7c3aed":"#4b5563",fontFamily:R,fontWeight:700,fontSize:10,padding:"4px 0",cursor:"pointer"}}>{r}</button>
 ))}
 </div>
 </div>
 <button onClick={saveLog} disabled={!weight||!reps} style={{width:"100%",background:weight&&reps?"linear-gradient(135deg,#7c3aed,#2563eb)":"#1a1a2e",border:"none",borderRadius:12,color:weight&&reps?"#fff":"#4b5563",fontFamily:R,fontWeight:900,fontSize:14,letterSpacing:3,padding:"15px",cursor:weight&&reps?"pointer":"not-allowed",transition:"all .2s"}}>
 {weight&&reps?`✓ SALVA — ${weight}kg × ${reps} rep`:"Inserisci peso e reps"}
 </button>
 </div>}
 </Modal>
 </div>;
}

function AddScreen({onSave,onBack,editProg}){
 const[name,setName]=useState(editProg?.name||"");
 const[type,setType]=useState(editProg?.type||"PPL");
 const[rank,setRank]=useState(editProg?.rank||"B");
 const[days,setDays]=useState(editProg?.days||[{id:"d1",name:"GIORNO 1",icon:"⚔️",exercises:[]}]);
 const[pickerDay,setPickerDay]=useState(null);
 const addDay=()=>setDays(p=>[...p,{id:`d${Date.now()}`,name:`GIORNO ${p.length+1}`,icon:"🗡️",exercises:[]}]);
 const remDay=id=>setDays(p=>p.filter(d=>d.id!==id));
 const updDay=(id,f,v)=>setDays(p=>p.map(d=>d.id===id?{...d,[f]:v}:d));
 const addEx=dayId=>setDays(p=>p.map(d=>d.id===dayId?{...d,exercises:[...d.exercises,{id:`e${Date.now()}`,name:"",muscle:"",sets:3,reps:"10-12",equipment:"",defaultWeight:""}]}:d));
 const remEx=(dayId,exId)=>setDays(p=>p.map(d=>d.id===dayId?{...d,exercises:d.exercises.filter(e=>e.id!==exId)}:d));
 const updEx=(dayId,exId,f,v)=>setDays(p=>p.map(d=>d.id===dayId?{...d,exercises:d.exercises.map(e=>e.id===exId?{...e,[f]:v}:e)}:d));
 const addFromDB=(ex)=>{
 if(!pickerDay)return;
 if(ex===null){addEx(pickerDay);}
 else{setDays(p=>p.map(d=>d.id===pickerDay?{...d,exercises:[...d.exercises,{id:`e${Date.now()}`,name:ex.name,muscle:ex.muscle,sets:ex.sets,reps:ex.reps,equipment:ex.equipment,defaultWeight:""}]}:d));}
 setPickerDay(null);
 };
 const IS={width:"100%",background:"#0f0f1a",border:"1px solid #2d2d4a",borderRadius:8,color:"#e2e8f0",fontSize:14,fontFamily:R,padding:"10px 12px",outline:"none",boxSizing:"border-box"};
 return <div style={{padding:"48px 16px 120px"}}>
 <ExPicker open={!!pickerDay} onClose={()=>setPickerDay(null)} onSelect={addFromDB}/>
 <button onClick={onBack} style={{background:"none",border:"none",color:"#7c3aed",fontSize:11,cursor:"pointer",fontFamily:R,letterSpacing:2,marginBottom:13,display:"block"}}>← INDIETRO</button>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:19,letterSpacing:4,margin:"0 0 16px"}}>{editProg?"✏️ MODIFICA":"⚔️ NUOVA SCHEDA"}</h2>
 <div style={{display:"flex",flexDirection:"column",gap:11,marginBottom:16}}>
 <div><div style={{color:"#6b7280",fontFamily:R,fontSize:10,letterSpacing:2,marginBottom:4}}>NOME SCHEDA</div><input value={name} onChange={e=>setName(e.target.value)} placeholder="es. MY WARRIOR BUILD" style={IS}/></div>
 <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
 <div><div style={{color:"#6b7280",fontFamily:R,fontSize:10,letterSpacing:2,marginBottom:4}}>TIPO</div><select value={type} onChange={e=>setType(e.target.value)} style={{...IS,appearance:"none"}}>{["PPL","UPPER/LOWER","FULL BODY","PERSONALIZZATA"].map(t=><option key={t}>{t}</option>)}</select></div>
 <div><div style={{color:"#6b7280",fontFamily:R,fontSize:10,letterSpacing:2,marginBottom:4}}>RANK</div><select value={rank} onChange={e=>setRank(e.target.value)} style={{...IS,appearance:"none",color:RC[rank]}}>{RANKS.map(r=><option key={r} value={r}>{r}</option>)}</select></div>
 </div>
 </div>
 <h3 style={{color:"#4b5563",fontFamily:R,letterSpacing:4,fontSize:9,margin:"0 0 9px"}}>◈ GIORNI DI ALLENAMENTO</h3>
 {days.map(day=>(
 <div key={day.id} style={{background:"#0a0a18",border:"1px solid #1e1e3a",borderRadius:14,marginBottom:11,overflow:"hidden"}}>
 <div style={{padding:11,display:"flex",gap:7,borderBottom:"1px solid #1e1e3a",alignItems:"center"}}>
 <input value={day.icon} onChange={e=>updDay(day.id,"icon",e.target.value)} style={{...IS,width:42,textAlign:"center",fontSize:17,padding:"5px 4px"}}/>
 <input value={day.name} onChange={e=>updDay(day.id,"name",e.target.value)} placeholder="Nome giorno" style={{...IS,flex:1}}/>
 {days.length>1&&<button onClick={()=>remDay(day.id)} style={{background:"none",border:"none",color:"#ef4444",fontSize:17,cursor:"pointer"}}>×</button>}
 </div>
 <div style={{padding:"9px 11px"}}>
 {day.exercises.map((ex,ei)=>(
 <div key={ex.id} style={{background:"#0f0f1a",border:"1px solid #2d2d4a",borderRadius:11,padding:11,marginBottom:8}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
 <span style={{color:"#7c3aed",fontFamily:R,fontWeight:700,fontSize:8,letterSpacing:3}}>ESERCIZIO {ei+1}</span>
 <button onClick={()=>remEx(day.id,ex.id)} style={{background:"#ef444411",border:"1px solid #ef444433",borderRadius:5,color:"#ef4444",fontSize:9,cursor:"pointer",padding:"2px 7px",fontFamily:R}}>RIMUOVI</button>
 </div>
 <div style={{marginBottom:8}}>
 <div style={{color:"#6b7280",fontFamily:R,fontSize:9,letterSpacing:2,marginBottom:3}}>💪 NOME ESERCIZIO</div>
 <input value={ex.name} onChange={e=>updEx(day.id,ex.id,"name",e.target.value)} placeholder="es. Panca Piana, Squat..." style={{...IS,fontSize:14,fontWeight:700}}/>
 </div>
 <div style={{marginBottom:8}}>
 <div style={{color:"#6b7280",fontFamily:R,fontSize:9,letterSpacing:2,marginBottom:3}}>🎯 MUSCOLO TARGET</div>
 <input value={ex.muscle} onChange={e=>updEx(day.id,ex.id,"muscle",e.target.value)} placeholder="es. Petto, Dorsali..." style={IS}/>
 </div>
 <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
 <div>
 <div style={{color:"#6b7280",fontFamily:R,fontSize:9,letterSpacing:2,marginBottom:2}}>🔢 N° SERIE</div>
 <div style={{color:"#374151",fontSize:8,fontFamily:R,marginBottom:4}}>Quante volte ripeti</div>
 <div style={{display:"flex",alignItems:"center",background:"#0a0a18",border:"1px solid #2d2d4a",borderRadius:8,overflow:"hidden"}}>
 <button onClick={()=>updEx(day.id,ex.id,"sets",Math.max(1,ex.sets-1))} style={{background:"none",border:"none",color:"#ef4444",fontSize:17,padding:"6px 11px",cursor:"pointer"}}>−</button>
 <span style={{flex:1,textAlign:"center",color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:19}}>{ex.sets}</span>
 <button onClick={()=>updEx(day.id,ex.id,"sets",ex.sets+1)} style={{background:"none",border:"none",color:"#10b981",fontSize:17,padding:"6px 11px",cursor:"pointer"}}>+</button>
 </div>
 </div>
 <div>
 <div style={{color:"#6b7280",fontFamily:R,fontSize:9,letterSpacing:2,marginBottom:2}}>🔁 RIPETIZIONI</div>
 <div style={{color:"#374151",fontSize:8,fontFamily:R,marginBottom:4}}>Reps per serie</div>
 <input value={ex.reps} onChange={e=>updEx(day.id,ex.id,"reps",e.target.value)} placeholder="es. 10-12" style={{...IS,textAlign:"center"}}/>
 </div>
 </div>
 <div style={{marginBottom:6}}>
 <div style={{color:"#6b7280",fontFamily:R,fontSize:9,letterSpacing:2,marginBottom:2}}>🏋️ PESO DI PARTENZA</div>
 <div style={{color:"#374151",fontSize:8,fontFamily:R,marginBottom:5}}>Peso iniziale in kg (opzionale)</div>
 <div style={{display:"flex",alignItems:"center",background:"#0a0a18",border:"1px solid #f59e0b44",borderRadius:10,overflow:"hidden"}}>
 <button onClick={()=>updEx(day.id,ex.id,"defaultWeight",String(Math.max(0,(parseFloat(ex.defaultWeight)||0)-5)))} style={{background:"none",border:"none",borderRight:"1px solid #1e1e3a",color:"#ef4444",fontFamily:R,fontWeight:700,fontSize:13,padding:"8px 11px",cursor:"pointer"}}>−5</button>
 <input type="number" inputMode="decimal" value={ex.defaultWeight} onChange={e=>updEx(day.id,ex.id,"defaultWeight",e.target.value)} placeholder="0" style={{flex:1,background:"none",border:"none",color:"#f59e0b",fontSize:19,fontWeight:900,fontFamily:R,textAlign:"center",outline:"none",padding:"6px 0"}}/>
 <span style={{color:"#6b7280",fontSize:10,fontFamily:R,paddingRight:5}}>kg</span>
 <button onClick={()=>updEx(day.id,ex.id,"defaultWeight",String((parseFloat(ex.defaultWeight)||0)+5))} style={{background:"none",border:"none",borderLeft:"1px solid #1e1e3a",color:"#10b981",fontFamily:R,fontWeight:700,fontSize:13,padding:"8px 11px",cursor:"pointer"}}>+5</button>
 </div>
 </div>
 {ex.name&&<div style={{padding:"7px 11px",background:"#7c3aed11",border:"1px solid #7c3aed33",borderRadius:7,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
 <span style={{color:"#7c3aed",fontFamily:R,fontSize:11,fontWeight:700}}>{ex.name}</span>
 <span style={{color:"#4b5563",fontFamily:R,fontSize:10}}>{ex.sets}×{ex.reps}{ex.defaultWeight?` · 🏋️${ex.defaultWeight}kg`:""}</span>
 </div>}
 </div>
 ))}
 <button onClick={()=>setPickerDay(day.id)} style={{width:"100%",background:"linear-gradient(135deg,#7c3aed11,#2563eb11)",border:"1px dashed #7c3aed55",borderRadius:10,color:"#7c3aed",fontSize:11,fontFamily:R,letterSpacing:2,fontWeight:700,padding:"12px",cursor:"pointer"}}>⚔️ + AGGIUNGI ESERCIZIO</button>
 </div>
 </div>
 ))}
 <button onClick={addDay} style={{width:"100%",background:"none",border:"1px dashed #2d2d4a",borderRadius:12,color:"#4b5563",fontSize:10,fontFamily:R,letterSpacing:2,padding:"12px",cursor:"pointer",marginBottom:13}}>+ AGGIUNGI GIORNO</button>
 <button onClick={()=>{if(name)onSave({id:editProg?.id||`prog_${Date.now()}`,name,type,rank,days});}} style={{width:"100%",background:"linear-gradient(135deg,#7c3aed,#2563eb)",border:"none",borderRadius:14,color:"#fff",fontFamily:R,fontWeight:900,fontSize:14,letterSpacing:4,padding:"16px",cursor:"pointer",boxShadow:"0 0 30px #7c3aed55"}}>✓ SALVA SCHEDA</button>
 </div>;
}

function StatsScreen({logs,programs}){
 const s=computeStats(logs);
 const rc=RC[s.rank]||"#9ca3af";
 const descs={E:"Hai appena iniziato.",D:"Le fondamenta sono poste.",C:"Un guerriero in crescita.",B:"Hunter affidabile.",A:"Élite. Mesi di sacrificio visibili.",S:"Leggendario. Solo i più determinati.",SS:"Tra i migliori del mondo.",SSS:"SHADOW MONARCH."};
 const entries=[];
 Object.entries(logs).forEach(([key,exLogs])=>{const date=key.split("_").pop();Object.entries(exLogs).forEach(([,sets])=>sets.forEach(s=>{if(s?.weight)entries.push({date,weight:parseFloat(s.weight)||0,reps:parseInt(s.reps)||0});}));});
 const dates=[...new Set(entries.map(e=>e.date))].sort().reverse().slice(0,7);
 return <div style={{padding:"48px 16px 100px"}}>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:19,letterSpacing:4,margin:"0 0 16px"}}>◈ STATISTICHE</h2>
 <div style={{background:`linear-gradient(135deg,${rc}11,${rc}22)`,border:`1px solid ${rc}55`,borderRadius:16,padding:16,marginBottom:13,boxShadow:`0 0 40px ${rc}22`}}>
 <div style={{display:"flex",alignItems:"center",gap:13,marginBottom:13}}>
 <div style={{textAlign:"center"}}>
 <div style={{color:rc,fontFamily:R,fontWeight:900,fontSize:50,lineHeight:1,textShadow:`0 0 30px ${rc}`}}>{s.rank}</div>
 <div style={{color:"#4b5563",fontSize:7,letterSpacing:3,fontFamily:R}}>RANK</div>
 </div>
 <div style={{flex:1}}>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:700,fontSize:12,lineHeight:1.4,marginBottom:5}}>{descs[s.rank]}</div>
 <div style={{color:rc,fontFamily:R,fontWeight:900,fontSize:19}}>{s.finalScore.toFixed(1)} <span style={{fontSize:10,color:"#4b5563"}}>/ 100 pts</span></div>
 </div>
 </div>
 {[{l:"VOLUME",d:`${(s.totalVol*1000).toFixed(0)}kg`,v:s.volScore,c:"#06b6d4",w:"40%"},{l:"COSTANZA",d:`${s.recent}/12 sess`,v:s.consistScore,c:"#10b981",w:"30%"}].map(b=>(
 <div key={b.l} style={{marginBottom:7}}>
 <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
 <span style={{color:b.c,fontSize:8,fontFamily:R,letterSpacing:2,fontWeight:700}}>{b.l} <span style={{color:"#374151"}}>×{b.w}</span></span>
 <span style={{color:"#e2e8f0",fontSize:8,fontFamily:R}}>{b.v.toFixed(1)}/100 · {b.d}</span>
 </div>
 <Bar val={b.v} max={100} color={b.c}/>
 </div>
 ))}
 <div style={{marginTop:11,paddingTop:9,borderTop:"1px solid #1e1e3a"}}>
 <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
 <span style={{color:"#4b5563",fontSize:8,fontFamily:R,letterSpacing:2}}>→ RANK {RANKS[Math.min(s.rankIdx+1,RANKS.length-1)]}</span>
 <span style={{color:rc,fontSize:8,fontFamily:R,fontWeight:700}}>{s.progress.toFixed(0)}%</span>
 </div>
 <Bar val={s.progress} max={100} color={rc}/>
 </div>
 </div>
 <div style={{display:"flex",gap:5,marginBottom:16,flexWrap:"wrap"}}>
 {RANKS.map((r,i)=>(
 <div key={r} style={{background:i<=s.rankIdx?`${RC[r]}22`:"#0f0f1a",border:`1px solid ${i===s.rankIdx?RC[r]:i<s.rankIdx?RC[r]+"55":"#1e1e3a"}`,borderRadius:7,padding:"4px 8px",textAlign:"center",boxShadow:i===s.rankIdx?`0 0 10px ${RC[r]}44`:"none"}}>
 <div style={{color:i<=s.rankIdx?RC[r]:"#2d2d4a",fontFamily:R,fontWeight:900,fontSize:14}}>{r}</div>
 {i===s.rankIdx&&<div style={{fontSize:6,color:RC[r],letterSpacing:1,fontFamily:R}}>NOW</div>}
 </div>
 ))}
 </div>
 <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9,marginBottom:16}}>
 {[{l:"SESSIONI",v:s.totalWorkouts,c:"#7c3aed",i:"⚔️"},{l:"SERIE",v:s.totalSets,c:"#06b6d4",i:"🔥"},{l:"VOLUME",v:`${(s.totalVol*1000).toFixed(0)}kg`,c:"#f59e0b",i:"💪"},{l:"SCHEDE",v:programs.length,c:"#10b981",i:"📋"}].map((x,i)=>(
 <div key={i} style={{background:"linear-gradient(135deg,#0a0a18,#0f0f22)",border:`1px solid ${x.c}44`,borderRadius:11,padding:13,textAlign:"center",boxShadow:`0 0 18px ${x.c}22`}}>
 <div style={{fontSize:20,marginBottom:3}}>{x.i}</div>
 <div style={{color:x.c,fontFamily:R,fontWeight:900,fontSize:21}}>{x.v}</div>
 <div style={{color:"#4b5563",fontSize:7,fontFamily:R,letterSpacing:2,marginTop:3}}>{x.l}</div>
 </div>
 ))}
 </div>
 <div style={{background:"#0a0a18",border:"1px solid #ef444433",borderRadius:11,padding:"11px 13px",marginBottom:16,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
 <div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:700,fontSize:11,letterSpacing:2}}>💾 DATI LOCALI</div>
 <div style={{color:"#4b5563",fontSize:8,fontFamily:R,marginTop:2}}>Salvati automaticamente</div>
 </div>
 <button onClick={()=>{if(window.confirm("⚠️ Eliminare tutti i log?")){{localStorage.removeItem("arise_logs");window.location.reload();}}}} style={{background:"#ef444411",border:"1px solid #ef444444",borderRadius:7,color:"#ef4444",fontSize:9,fontFamily:R,fontWeight:700,letterSpacing:2,padding:"6px 10px",cursor:"pointer"}}>RESET</button>
 </div>
 <h3 style={{color:"#4b5563",fontFamily:R,letterSpacing:4,fontSize:9,margin:"0 0 9px"}}>◈ SESSIONI RECENTI</h3>
 {dates.length===0
 ?<div style={{border:"1px dashed #1e1e3a",borderRadius:11,padding:26,textAlign:"center"}}><p style={{color:"#4b5563",fontFamily:R,letterSpacing:2,fontSize:10}}>NESSUNA SESSIONE</p></div>
 :dates.map(date=>{
 const de=entries.filter(e=>e.date===date);
 const vol=de.reduce((a,e)=>a+e.weight*e.reps,0);
 return <div key={date} style={{background:"linear-gradient(135deg,#0a0a18,#0f0f22)",border:"1px solid #1e1e3a",borderRadius:11,padding:"11px 13px",marginBottom:7,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
 <div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:700,fontSize:12,letterSpacing:2}}>{date}</div>
 <div style={{color:"#4b5563",fontSize:9,marginTop:2,fontFamily:R}}>{de.length} serie</div>
 </div>
 <div style={{textAlign:"right"}}>
 <div style={{color:"#f59e0b",fontFamily:R,fontWeight:900,fontSize:14}}>{vol.toFixed(0)}kg</div>
 <div style={{color:"#4b5563",fontSize:7,fontFamily:R,letterSpacing:2}}>VOLUME</div>
 </div>
 </div>;
 })}
 </div>;
}
const TOP_MEDALS = ["🥇","🥈","🥉"];
const RANK_DESCS = {E:"Novizio",D:"Iniziato",C:"Guerriero",B:"Hunter",A:"Élite",S:"Leggenda",SS:"Ombra",SSS:"Shadow Monarch"};

function LeaderboardScreen({ stats, hunterName, onSetName }) {
 const [board, setBoard] = useState([]);
 const [loading, setLoading] = useState(true);
 const [nameInput, setNameInput] = useState(hunterName || "");
 const [editingName, setEditingName] = useState(!hunterName);
 const [publishing, setPublishing] = useState(false);
 const [myEntry, setMyEntry] = useState(null);
 const myId = (() => { try { let id = localStorage.getItem("arise_hunter_id"); if (!id) { id = `h_${Date.now()}_${Math.random().toString(36).slice(2,7)}`; localStorage.setItem("arise_hunter_id", id); } return id; } catch { return "anon"; } })();

 const fetchBoard = async () => {
 setLoading(true);
 try {
 const res = await window.storage.list("hunter:");
 const keys = res?.keys || [];
 const entries = await Promise.all(keys.map(async k => {
 try { const r = await window.storage.get(k, true); return r ? JSON.parse(r.value) : null; } catch { return null; }
 }));
 const valid = entries.filter(Boolean).sort((a, b) => b.score - a.score);
 setBoard(valid);
 const me = valid.find(e => e.id === myId);
 setMyEntry(me || null);
 } catch(e) { setBoard([]); }
 setLoading(false);
 };

 useEffect(() => { fetchBoard(); }, []);

 const publish = async () => {
 const nm = nameInput.trim();
 if (!nm) return;
 setPublishing(true);
 onSetName(nm);
 const entry = {
 id: myId, name: nm, rank: stats.rank, score: parseFloat(stats.finalScore.toFixed(2)), vol: parseFloat((stats.totalVol * 1000).toFixed(1)), sessions: stats.totalWorkouts, updatedAt: new Date().toISOString().split("T")[0], };
 try {
 await window.storage.set(`hunter:${myId}`, JSON.stringify(entry), true);
 setEditingName(false);
 await fetchBoard();
 } catch(e) {}
 setPublishing(false);
 };

 const myPos = board.findIndex(e => e.id === myId);

 return <div style={{padding:"48px 16px 100px"}}>
 {/* Header */}
 <div style={{marginBottom:20}}>
 <p style={{color:"#f59e0b",fontFamily:R,letterSpacing:6,fontSize:10,margin:"0 0 4px",fontWeight:600}}>SHADOW GUILD</p>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:22,letterSpacing:4,margin:0}}>🏆 CLASSIFICA HUNTER</h2>
 <p style={{color:"#4b5563",fontSize:10,fontFamily:R,letterSpacing:1,margin:"4px 0 0"}}>Ordinata per Hunter Score globale · Dati condivisi tra tutti</p>
 </div>

 {/* My card + publish */}
 <div style={{background:"linear-gradient(135deg,#f59e0b11,#f59e0b22)",border:"1px solid #f59e0b44",borderRadius:14,padding:16,marginBottom:18,boxShadow:"0 0 24px #f59e0b22"}}>
 <div style={{color:"#f59e0b",fontFamily:R,fontSize:9,letterSpacing:4,marginBottom:8,fontWeight:700}}>IL TUO PROFILO HUNTER</div>
 {editingName ? (
 <div>
 <div style={{color:"#6b7280",fontFamily:R,fontSize:9,letterSpacing:2,marginBottom:5}}>SCEGLI IL TUO NOME DA HUNTER</div>
 <div style={{display:"flex",gap:8}}>
 <input
 value={nameInput} onChange={e=>setNameInput(e.target.value.slice(0,20))}
 placeholder="es. Shadow_Jinwoo..."
 maxLength={20}
 style={{flex:1,background:"#0a0a18",border:"1px solid #f59e0b55",borderRadius:9,color:"#e2e8f0",fontSize:15,fontFamily:R,fontWeight:700,padding:"10px 12px",outline:"none"}}
 />
 <button onClick={publish} disabled={!nameInput.trim()||publishing} style={{background:nameInput.trim()?"linear-gradient(135deg,#f59e0b,#ef4444)":"#1a1a2e",border:"none",borderRadius:9,color:nameInput.trim()?"#fff":"#4b5563",fontFamily:R,fontWeight:900,fontSize:11,letterSpacing:2,padding:"10px 14px",cursor:nameInput.trim()?"pointer":"not-allowed",whiteSpace:"nowrap"}}>
 {publishing?"...":"ENTRA 🏆"}
 </button>
 </div>
 <div style={{color:"#374151",fontSize:8,fontFamily:R,marginTop:5,letterSpacing:1}}>Massimo 20 caratteri · Visibile a tutti</div>
 </div>
 ) : (
 <div>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
 <div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:18,letterSpacing:2}}>{hunterName}</div>
 <div style={{display:"flex",gap:8,alignItems:"center",marginTop:3}}>
 <span style={{color:RC[stats.rank],fontFamily:R,fontWeight:900,fontSize:13,border:`1px solid ${RC[stats.rank]}`,borderRadius:4,padding:"1px 7px",background:`${RC[stats.rank]}22`}}>{stats.rank}</span>
 <span style={{color:"#4b5563",fontFamily:R,fontSize:10}}>{RANK_DESCS[stats.rank]}</span>
 </div>
 </div>
 <div style={{textAlign:"right"}}>
 <div style={{color:"#f59e0b",fontFamily:R,fontWeight:900,fontSize:22}}>{stats.finalScore.toFixed(1)}</div>
 <div style={{color:"#4b5563",fontSize:8,fontFamily:R,letterSpacing:2}}>HUNTER SCORE</div>
 </div>
 </div>
 <div style={{display:"flex",gap:8,marginBottom:10}}>
 {[{l:"VOL",v:`${(stats.totalVol*1000).toFixed(0)}kg`,c:"#06b6d4"},{l:"SESS",v:stats.totalWorkouts,c:"#10b981"},{l:"POS.",v:myPos>=0?`#${myPos+1}`:"—",c:"#f59e0b"}].map(x=>(
 <div key={x.l} style={{flex:1,background:"#0a0a18",border:`1px solid ${x.c}33`,borderRadius:8,padding:"7px",textAlign:"center"}}>
 <div style={{color:x.c,fontFamily:R,fontWeight:900,fontSize:16}}>{x.v}</div>
 <div style={{color:"#4b5563",fontSize:7,fontFamily:R,letterSpacing:2}}>{x.l}</div>
 </div>
 ))}
 </div>
 <div style={{display:"flex",gap:8}}>
 <button onClick={publish} disabled={publishing} style={{flex:1,background:"linear-gradient(135deg,#f59e0b,#ef4444)",border:"none",borderRadius:9,color:"#fff",fontFamily:R,fontWeight:900,fontSize:11,letterSpacing:2,padding:"9px",cursor:"pointer"}}>
 {publishing?"AGGIORNAMENTO...":"↑ AGGIORNA SCORE"}
 </button>
 
 </div>
 </div>
 )}
 </div>

 {/* Leaderboard */}
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
 <h3 style={{color:"#4b5563",fontFamily:R,letterSpacing:4,fontSize:10,margin:0}}>◈ TOP HUNTERS</h3>
 <button onClick={fetchBoard} style={{background:"none",border:"1px solid #2d2d4a",borderRadius:7,color:"#4b5563",fontFamily:R,fontSize:9,letterSpacing:2,padding:"4px 10px",cursor:"pointer"}}>↻ AGGIORNA</button>
 </div>

 {loading ? (
 <div style={{textAlign:"center",padding:40}}>
 <div style={{width:32,height:32,borderRadius:"50%",border:"3px solid #f59e0b",borderTopColor:"transparent",animation:"spin .8s linear infinite",margin:"0 auto 10px"}}/>
 <p style={{color:"#4b5563",fontFamily:R,letterSpacing:3,fontSize:10}}>CARICAMENTO CLASSIFICA...</p>
 </div>
 ) : board.length === 0 ? (
 <div style={{border:"1px dashed #1e1e3a",borderRadius:12,padding:36,textAlign:"center"}}>
 <div style={{fontSize:34,marginBottom:8}}>🏆</div>
 <p style={{color:"#4b5563",fontFamily:R,letterSpacing:2,fontSize:11}}>NESSUN HUNTER IN CLASSIFICA<br/><span style={{color:"#f59e0b",fontSize:9}}>Sii il primo a entrare!</span></p>
 </div>
 ) : (
 <div style={{display:"flex",flexDirection:"column",gap:8}}>
 {board.map((entry, i) => {
 const isMe = entry.id === myId;
 const medal = TOP_MEDALS[i];
 const rc2 = RC[entry.rank] || "#9ca3af";
 return <div key={entry.id} style={{background:isMe?"linear-gradient(135deg,#f59e0b11,#f59e0b22)":"linear-gradient(135deg,#0a0a18,#0f0f22)",border:`1px solid ${isMe?"#f59e0b55":i<3?"#7c3aed33":"#1e1e3a"}`,borderRadius:13,padding:"12px 14px",position:"relative",overflow:"hidden",boxShadow:isMe?"0 0 20px #f59e0b22":i===0?"0 0 20px #f59e0b33":"none"}}>
 {i===0&&<div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,#f59e0b,#ef4444,transparent)"}}/>}
 <div style={{display:"flex",alignItems:"center",gap:12}}>
 {/* Position */}
 <div style={{minWidth:32,textAlign:"center"}}>
 {medal ? <span style={{fontSize:22}}>{medal}</span> : <span style={{color:"#4b5563",fontFamily:R,fontWeight:900,fontSize:16}}>#{i+1}</span>}
 </div>
 {/* Info */}
 <div style={{flex:1}}>
 <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:3}}>
 <span style={{color:isMe?"#f59e0b":"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:15,letterSpacing:1}}>{entry.name}</span>
 {isMe&&<span style={{color:"#f59e0b",fontFamily:R,fontSize:7,letterSpacing:2,border:"1px solid #f59e0b44",borderRadius:3,padding:"1px 5px"}}>TU</span>}
 </div>
 <div style={{display:"flex",gap:6,alignItems:"center"}}>
 <span style={{color:rc2,fontFamily:R,fontWeight:900,fontSize:11,border:`1px solid ${rc2}`,borderRadius:3,padding:"1px 6px",background:`${rc2}22`}}>{entry.rank}</span>
 <span style={{color:"#4b5563",fontFamily:R,fontSize:9}}>{entry.sessions} sess · {entry.vol}kg</span>
 </div>
 </div>
 {/* Score */}
 <div style={{textAlign:"right"}}>
 <div style={{color:i===0?"#f59e0b":i===1?"#9ca3af":i===2?"#cd7f32":isMe?"#f59e0b":"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:20}}>{entry.score.toFixed(1)}</div>
 <div style={{color:"#4b5563",fontSize:7,fontFamily:R,letterSpacing:2}}>SCORE</div>
 </div>
 </div>
 </div>;
 })}
 </div>
 )}

 <div style={{marginTop:14,padding:"8px 12px",background:"#0a0a18",border:"1px solid #1e1e3a",borderRadius:8}}>
 <p style={{color:"#374151",fontSize:8,fontFamily:R,letterSpacing:1,margin:0,lineHeight:1.6}}>ℹ️ La classifica è condivisa tra tutti gli utenti di questo artifact · I dati sono pubblici · Aggiorna il tuo score dopo ogni sessione</p>
 </div>
 </div>;
}
const MAX_CLAN_MEMBERS = 20;

function ClanScreen({ stats, hunterName, onSetName }) {
 const [view, setView] = useState("home"); // home | create | search | clan
 const [myClan, setMyClan] = useState(null);
 const [loading, setLoading] = useState(true);
 const [clanMembers, setClanMembers] = useState([]);
 const [feed, setFeed] = useState([]);
 const [searchQ, setSearchQ] = useState("");
 const [searchResults, setSearchResults] = useState([]);
 const [searching, setSearching] = useState(false);
 const [clanName, setClanName] = useState("");
 const [clanTag, setClanTag] = useState("");
 const [flash, setFlash] = useState("");
 const [nameInput, setNameInput] = useState(hunterName || "");

 const myId = (() => { try { let id = localStorage.getItem("arise_hunter_id"); if (!id) { id = `h_${Date.now()}_${Math.random().toString(36).slice(2,7)}`; localStorage.setItem("arise_hunter_id", id); } return id; } catch { return "anon"; } })();
 const myClanId = (() => { try { return localStorage.getItem("arise_clan_id") || null; } catch { return null; } })();

 const showFlash = (msg) => { setFlash(msg); setTimeout(() => setFlash(""), 2500); };
 useEffect(() => { loadMyClan(); }, []);

 const loadMyClan = async () => {
 setLoading(true);
 if (!myClanId) { setLoading(false); setView("home"); return; }
 try {
 const res = await window.storage.get(`clan:${myClanId}`, true);
 if (res) {
 const clan = JSON.parse(res.value);
 setMyClan(clan);
 await loadClanData(clan);
 setView("clan");
 } else {
 localStorage.removeItem("arise_clan_id");
 }
 } catch(e) {}
 setLoading(false);
 };

 const loadClanData = async (clan) => {
 if (!clan?.members) return;
 const memberData = await Promise.all(clan.members.map(async id => {
 try {
 const r = await window.storage.get(`hunter:${id}`, true);
 return r ? { ...JSON.parse(r.value), id } : { id, name: "Hunter#"+id.slice(-4), rank:"E", score:0 };
 } catch { return { id, name: "Hunter#"+id.slice(-4), rank:"E", score:0 }; }
 }));
 setClanMembers(memberData.sort((a,b) => (b.score||0)-(a.score||0)));
 try {
 const feedRes = await window.storage.get(`clan_feed:${clan.id}`, true);
 setFeed(feedRes ? JSON.parse(feedRes.value) : []);
 } catch { setFeed([]); }
 };

 const createClan = async () => {
 if (!clanName.trim() || !clanTag.trim()) return;
 if (!hunterName && !nameInput.trim()) return;
 if (!hunterName) onSetName(nameInput.trim());
 setLoading(true);
 const id = `clan_${Date.now()}_${Math.random().toString(36).slice(2,5)}`;
 const clan = {
 id, name: clanName.trim().toUpperCase(), tag: clanTag.trim().toUpperCase().slice(0,5), createdBy: myId, createdAt: new Date().toISOString().split("T")[0], members: [myId], memberCount: 1, };
 try {
 await window.storage.set(`clan:${id}`, JSON.stringify(clan), true);
 await window.storage.set(`clan_name:${clan.name}`, id, true);
 localStorage.setItem("arise_clan_id", id);
 setMyClan(clan); setClanMembers([{ id:myId, name:hunterName||nameInput, rank:stats.rank, score:stats.finalScore }]);
 setView("clan"); showFlash("✓ CLAN CREATO!");
 } catch(e) { showFlash("Errore creazione clan"); }
 setLoading(false);
 };

 const searchClans = async () => {
 if (!searchQ.trim()) return;
 setSearching(true);
 setSearchResults([]);
 try {
 const keys = await window.storage.list("clan:", true);
 const allClans = await Promise.all((keys?.keys||[]).map(async k => {
 try { const r = await window.storage.get(k, true); return r ? JSON.parse(r.value) : null; } catch { return null; }
 }));
 const q = searchQ.trim().toUpperCase();
 const matched = allClans.filter(c => c && (c.name.includes(q) || c.tag?.includes(q)));
 setSearchResults(matched.slice(0,10));
 } catch(e) { setSearchResults([]); }
 setSearching(false);
 };

 const joinClan = async (clan) => {
 if (myClan) { showFlash("Esci prima dal tuo clan!"); return; }
 if ((clan.members||[]).length >= MAX_CLAN_MEMBERS) { showFlash("Clan pieno (max 20)"); return; }
 if ((clan.members||[]).includes(myId)) { showFlash("Sei già in questo clan!"); return; }
 if (!hunterName && !nameInput.trim()) { showFlash("Imposta prima il tuo nome!"); return; }
 if (!hunterName) onSetName(nameInput.trim());
 setLoading(true);
 try {
 const updated = { ...clan, members: [...(clan.members||[]), myId], memberCount: (clan.members||[]).length + 1 };
 await window.storage.set(`clan:${clan.id}`, JSON.stringify(updated), true);
 localStorage.setItem("arise_clan_id", clan.id);
 setMyClan(updated);
 await loadClanData(updated);
 setView("clan"); showFlash("✓ ENTRATO NEL CLAN!");
 } catch(e) { showFlash("Errore"); }
 setLoading(false);
 };

 const leaveClan = async () => {
 if (!myClan || !window.confirm(`Lasciare il clan ${myClan.name}?`)) return;
 setLoading(true);
 try {
 const updated = { ...myClan, members: myClan.members.filter(id => id !== myId), memberCount: Math.max(0, myClan.memberCount-1) };
 await window.storage.set(`clan:${myClan.id}`, JSON.stringify(updated), true);
 localStorage.removeItem("arise_clan_id");
 setMyClan(null); setClanMembers([]); setFeed([]); setView("home");
 showFlash("Hai lasciato il clan");
 } catch(e) { showFlash("Errore"); }
 setLoading(false);
 };

 const publishSession = async () => {
 if (!myClan) return;
 const entry = {
 hunterId: myId, hunterName: hunterName||"Hunter", rank: stats.rank, score: stats.finalScore.toFixed(1), vol: (stats.totalVol*1000).toFixed(0), sessions: stats.totalWorkouts, ts: new Date().toISOString(), date: new Date().toISOString().split("T")[0], };
 try {
 const existing = feed.slice(0,19);
 const newFeed = [entry, ...existing];
 await window.storage.set(`clan_feed:${myClan.id}`, JSON.stringify(newFeed), true);
 setFeed(newFeed); showFlash("✓ SESSIONE PUBBLICATA!");
 } catch(e) { showFlash("Errore"); }
 };

 const refreshClan = async () => {
 if (!myClan) return;
 setLoading(true);
 try {
 const res = await window.storage.get(`clan:${myClan.id}`, true);
 if (res) { const clan = JSON.parse(res.value); setMyClan(clan); await loadClanData(clan); }
 } catch(e) {}
 setLoading(false);
 };

 const timeAgo = (ts) => {
 const diff = Date.now() - new Date(ts).getTime();
 const m = Math.floor(diff/60000);
 if (m < 1) return "ora";
 if (m < 60) return `${m}m fa`;
 const h = Math.floor(m/60);
 if (h < 24) return `${h}h fa`;
 return `${Math.floor(h/24)}g fa`;
 };

 if (loading) return <div style={{padding:"48px 16px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:400,gap:12}}>
 <div style={{width:36,height:36,borderRadius:"50%",border:"3px solid #7c3aed",borderTopColor:"transparent",animation:"spin .8s linear infinite"}}/>
 <span style={{color:"#7c3aed",fontFamily:R,fontSize:10,letterSpacing:4}}>CARICAMENTO...</span>
 </div>;
 if (view === "home") return <div style={{padding:"48px 16px 100px"}}>
 {flash&&<div style={{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",zIndex:3000,background:"#7c3aed22",border:"1px solid #7c3aed",borderRadius:20,padding:"5px 18px",color:"#7c3aed",fontFamily:R,fontWeight:700,fontSize:10,letterSpacing:3,pointerEvents:"none"}}>{flash}</div>}
 <p style={{color:"#7c3aed",fontFamily:R,letterSpacing:6,fontSize:10,margin:"0 0 4px",fontWeight:600}}>SHADOW GUILD</p>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:22,letterSpacing:4,margin:"0 0 6px"}}>⚔️ CLAN</h2>
 <p style={{color:"#4b5563",fontSize:10,fontFamily:R,letterSpacing:1,margin:"0 0 24px"}}>Unisciti a un clan o creane uno con i tuoi amici</p>

 {/* Name setup if needed */}
 {!hunterName && <div style={{background:"#f59e0b11",border:"1px solid #f59e0b44",borderRadius:12,padding:14,marginBottom:16}}>
 <div style={{color:"#f59e0b",fontFamily:R,fontSize:10,letterSpacing:3,marginBottom:8}}>PRIMA IMPOSTA IL TUO NOME</div>
 <div style={{display:"flex",gap:8}}>
 <input value={nameInput} onChange={e=>setNameInput(e.target.value.slice(0,20))} placeholder="Il tuo nome Hunter..." style={{flex:1,background:"#0a0a18",border:"1px solid #f59e0b55",borderRadius:9,color:"#e2e8f0",fontSize:14,fontFamily:R,fontWeight:700,padding:"9px 12px",outline:"none"}}/>
 <button onClick={()=>{if(nameInput.trim())onSetName(nameInput.trim());}} style={{background:"linear-gradient(135deg,#f59e0b,#ef4444)",border:"none",borderRadius:9,color:"#fff",fontFamily:R,fontWeight:900,fontSize:11,letterSpacing:2,padding:"9px 14px",cursor:"pointer"}}>OK</button>
 </div>
 </div>}

 <div style={{display:"flex",flexDirection:"column",gap:12}}>
 <button onClick={()=>setView("create")} style={{background:"linear-gradient(135deg,#7c3aed22,#2563eb22)",border:"1px solid #7c3aed55",borderRadius:14,padding:"20px 18px",cursor:"pointer",textAlign:"left"}}>
 <div style={{color:"#7c3aed",fontSize:28,marginBottom:8}}>🏰</div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:17,letterSpacing:2,marginBottom:4}}>CREA CLAN</div>
 <div style={{color:"#4b5563",fontFamily:R,fontSize:11}}>Fondа il tuo clan e invita gli amici a cercarlo</div>
 </button>
 <button onClick={()=>setView("search")} style={{background:"linear-gradient(135deg,#06b6d422,#7c3aed22)",border:"1px solid #06b6d444",borderRadius:14,padding:"20px 18px",cursor:"pointer",textAlign:"left"}}>
 <div style={{color:"#06b6d4",fontSize:28,marginBottom:8}}>🔍</div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:17,letterSpacing:2,marginBottom:4}}>CERCA CLAN</div>
 <div style={{color:"#4b5563",fontFamily:R,fontSize:11}}>Trova il clan dei tuoi amici per nome o tag</div>
 </button>
 </div>
 </div>;
 if (view === "create") return <div style={{padding:"48px 16px 100px"}}>
 <button onClick={()=>setView("home")} style={{background:"none",border:"none",color:"#7c3aed",fontSize:12,cursor:"pointer",fontFamily:R,letterSpacing:2,marginBottom:16,display:"block"}}>← INDIETRO</button>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:20,letterSpacing:4,margin:"0 0 20px"}}>🏰 CREA CLAN</h2>
 <div style={{display:"flex",flexDirection:"column",gap:14}}>
 <div>
 <div style={{color:"#6b7280",fontFamily:R,fontSize:10,letterSpacing:2,marginBottom:5}}>NOME CLAN</div>
 <div style={{color:"#374151",fontSize:9,fontFamily:R,marginBottom:6}}>Visibile a tutti — gli amici lo cercheranno con questo nome</div>
 <input value={clanName} onChange={e=>setClanName(e.target.value.slice(0,24))} placeholder="es. SHADOW GUILD, IRON HUNTERS..." style={{width:"100%",background:"#0f0f1a",border:"1px solid #7c3aed55",borderRadius:10,color:"#e2e8f0",fontSize:16,fontFamily:R,fontWeight:700,padding:"12px",outline:"none",boxSizing:"border-box",letterSpacing:2}}/>
 <div style={{color:"#374151",fontSize:8,fontFamily:R,marginTop:4,textAlign:"right"}}>{clanName.length}/24</div>
 </div>
 <div>
 <div style={{color:"#6b7280",fontFamily:R,fontSize:10,letterSpacing:2,marginBottom:5}}>TAG CLAN (max 5 caratteri)</div>
 <div style={{color:"#374151",fontSize:9,fontFamily:R,marginBottom:6}}>Abbreviazione del clan mostrata accanto al nome</div>
 <input value={clanTag} onChange={e=>setClanTag(e.target.value.toUpperCase().slice(0,5))} placeholder="es. SHD, IRON..." style={{width:"100%",background:"#0f0f1a",border:"1px solid #7c3aed55",borderRadius:10,color:"#7c3aed",fontSize:20,fontFamily:R,fontWeight:900,padding:"12px",outline:"none",boxSizing:"border-box",letterSpacing:6,textAlign:"center"}}/>
 </div>
 {/* Preview */}
 {(clanName||clanTag)&&<div style={{background:"#7c3aed11",border:"1px solid #7c3aed33",borderRadius:10,padding:"12px 14px",display:"flex",alignItems:"center",gap:12}}>
 <span style={{color:"#7c3aed",fontFamily:R,fontWeight:900,fontSize:13,border:"1px solid #7c3aed",borderRadius:4,padding:"2px 8px"}}>[{clanTag||"TAG"}]</span>
 <span style={{color:"#e2e8f0",fontFamily:R,fontWeight:800,fontSize:16,letterSpacing:2}}>{clanName.toUpperCase()||"NOME CLAN"}</span>
 <span style={{color:"#4b5563",fontFamily:R,fontSize:10,marginLeft:"auto"}}>0/20 membri</span>
 </div>}
 <button onClick={createClan} disabled={!clanName.trim()||!clanTag.trim()} style={{background:clanName.trim()&&clanTag.trim()?"linear-gradient(135deg,#7c3aed,#2563eb)":"#1a1a2e",border:"none",borderRadius:14,color:clanName.trim()&&clanTag.trim()?"#fff":"#4b5563",fontFamily:R,fontWeight:900,fontSize:15,letterSpacing:4,padding:"17px",cursor:"pointer",marginTop:6}}>
 🏰 FONDA IL CLAN
 </button>
 </div>
 </div>;
 if (view === "search") return <div style={{padding:"48px 16px 100px"}}>
 <button onClick={()=>setView("home")} style={{background:"none",border:"none",color:"#7c3aed",fontSize:12,cursor:"pointer",fontFamily:R,letterSpacing:2,marginBottom:16,display:"block"}}>← INDIETRO</button>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:20,letterSpacing:4,margin:"0 0 20px"}}>🔍 CERCA CLAN</h2>
 <div style={{display:"flex",gap:8,marginBottom:16}}>
 <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&searchClans()} placeholder="Nome o tag del clan..." style={{flex:1,background:"#0f0f1a",border:"1px solid #2d2d4a",borderRadius:10,color:"#e2e8f0",fontSize:14,fontFamily:R,padding:"11px 12px",outline:"none"}}/>
 <button onClick={searchClans} disabled={searching} style={{background:"linear-gradient(135deg,#7c3aed,#2563eb)",border:"none",borderRadius:10,color:"#fff",fontFamily:R,fontWeight:900,fontSize:12,letterSpacing:2,padding:"11px 16px",cursor:"pointer"}}>
 {searching?"...":"CERCA"}
 </button>
 </div>
 {searchResults.length===0&&!searching&&searchQ&&<div style={{textAlign:"center",padding:30,color:"#4b5563",fontFamily:R,fontSize:11,letterSpacing:2}}>NESSUN CLAN TROVATO</div>}
 <div style={{display:"flex",flexDirection:"column",gap:10}}>
 {searchResults.map(clan=>(
 <div key={clan.id} style={{background:"linear-gradient(135deg,#0a0a18,#0f0f22)",border:"1px solid #1e1e3a",borderRadius:13,padding:"14px 16px"}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
 <div style={{display:"flex",alignItems:"center",gap:10}}>
 <span style={{color:"#7c3aed",fontFamily:R,fontWeight:900,fontSize:12,border:"1px solid #7c3aed",borderRadius:4,padding:"2px 8px"}}>[{clan.tag}]</span>
 <div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:800,fontSize:15,letterSpacing:1}}>{clan.name}</div>
 <div style={{color:"#4b5563",fontFamily:R,fontSize:9,marginTop:2}}>{clan.memberCount||0}/20 membri · dal {clan.createdAt}</div>
 </div>
 </div>
 <button onClick={()=>joinClan(clan)} disabled={(clan.members||[]).includes(myId)||(clan.memberCount||0)>=20} style={{background:(clan.members||[]).includes(myId)?"#1a1a2e":(clan.memberCount||0)>=20?"#1a1a2e":"linear-gradient(135deg,#7c3aed,#2563eb)",border:"none",borderRadius:9,color:(clan.members||[]).includes(myId)||(clan.memberCount||0)>=20?"#4b5563":"#fff",fontFamily:R,fontWeight:900,fontSize:11,letterSpacing:1,padding:"9px 14px",cursor:"pointer"}}>
 {(clan.members||[]).includes(myId)?"GIÀ DENTRO":(clan.memberCount||0)>=20?"PIENO":"UNISCITI"}
 </button>
 </div>
 </div>
 ))}
 </div>
 </div>;
 const myMemberData = clanMembers.find(m=>m.id===myId);
 const myPos = clanMembers.findIndex(m=>m.id===myId);
 return <div style={{padding:"0 0 100px"}}>
 {flash&&<div style={{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",zIndex:3000,background:"#7c3aed22",border:"1px solid #7c3aed",borderRadius:20,padding:"5px 18px",color:"#7c3aed",fontFamily:R,fontWeight:700,fontSize:10,letterSpacing:3,pointerEvents:"none"}}>{flash}</div>}

 {/* Clan Header */}
 <div style={{padding:"48px 16px 18px",background:"linear-gradient(180deg,#0a0010,transparent)",borderBottom:"1px solid #7c3aed33",position:"relative",overflow:"hidden"}}>
 <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 0%,#7c3aed18,transparent 70%)"}}/>
 <div style={{position:"relative"}}>
 <p style={{color:"#7c3aed",fontFamily:R,letterSpacing:6,fontSize:9,margin:"0 0 4px",fontWeight:600}}>SHADOW GUILD</p>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
 <div>
 <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:3}}>
 <span style={{color:"#7c3aed",fontFamily:R,fontWeight:900,fontSize:13,border:"1px solid #7c3aed",borderRadius:4,padding:"2px 9px"}}>[{myClan.tag}]</span>
 <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:20,margin:0,letterSpacing:3}}>{myClan.name}</h2>
 </div>
 <div style={{color:"#4b5563",fontFamily:R,fontSize:9,letterSpacing:1}}>{myClan.memberCount||clanMembers.length}/20 HUNTER · dal {myClan.createdAt}</div>
 </div>
 <div style={{display:"flex",gap:7}}>
 <button onClick={refreshClan} style={{background:"#1a1a2e",border:"1px solid #2d2d4a",borderRadius:8,color:"#7c3aed",fontSize:13,cursor:"pointer",padding:"7px 11px"}}>↻</button>
 <button onClick={leaveClan} style={{background:"#1a1a2e",border:"1px solid #ef444433",borderRadius:8,color:"#ef4444",fontSize:11,cursor:"pointer",padding:"7px 11px",fontFamily:R,fontWeight:700,letterSpacing:1}}>ESCI</button>
 </div>
 </div>

 {/* My position */}
 {myMemberData&&<div style={{background:"linear-gradient(135deg,#7c3aed11,#7c3aed22)",border:"1px solid #7c3aed44",borderRadius:11,padding:"10px 13px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
 <div style={{display:"flex",alignItems:"center",gap:10}}>
 <span style={{color:"#7c3aed",fontFamily:R,fontWeight:900,fontSize:14}}>#{myPos+1}</span>
 <div>
 <div style={{color:"#e2e8f0",fontFamily:R,fontWeight:800,fontSize:13}}>{hunterName} <span style={{color:"#7c3aed",fontSize:9,border:"1px solid #7c3aed44",borderRadius:3,padding:"1px 5px",marginLeft:4}}>TU</span></div>
 <div style={{display:"flex",gap:6,marginTop:2,alignItems:"center"}}>
 <span style={{color:RC[stats.rank],fontFamily:R,fontWeight:900,fontSize:10,border:`1px solid ${RC[stats.rank]}`,borderRadius:3,padding:"1px 5px",background:`${RC[stats.rank]}22`}}>{stats.rank}</span>
 <span style={{color:"#4b5563",fontFamily:R,fontSize:9}}>{stats.finalScore.toFixed(1)} pts</span>
 </div>
 </div>
 </div>
 <button onClick={publishSession} style={{background:"linear-gradient(135deg,#7c3aed,#2563eb)",border:"none",borderRadius:9,color:"#fff",fontFamily:R,fontWeight:900,fontSize:10,letterSpacing:2,padding:"8px 12px",cursor:"pointer",boxShadow:"0 0 12px #7c3aed44"}}>
 ↑ PUBBLICA
 </button>
 </div>}
 </div>
 </div>

 <div style={{padding:"14px 16px"}}>
 {/* Members ranking */}
 <h3 style={{color:"#4b5563",fontFamily:R,letterSpacing:4,fontSize:9,margin:"0 0 10px"}}>◈ CLASSIFICA CLAN</h3>
 <div style={{display:"flex",flexDirection:"column",gap:7,marginBottom:20}}>
 {clanMembers.map((m,i)=>{
 const isMe=m.id===myId;
 const rc2=RC[m.rank]||"#9ca3af";
 return <div key={m.id} style={{background:isMe?"linear-gradient(135deg,#7c3aed11,#7c3aed22)":"linear-gradient(135deg,#0a0a18,#0f0f22)",border:`1px solid ${isMe?"#7c3aed55":i===0?"#f59e0b33":"#1e1e3a"}`,borderRadius:12,padding:"11px 13px",display:"flex",alignItems:"center",gap:10,position:"relative",overflow:"hidden"}}>
 {i===0&&<div style={{position:"absolute",top:0,left:0,right:0,height:2,background:"linear-gradient(90deg,#f59e0b,transparent)"}}/>}
 <div style={{minWidth:28,textAlign:"center"}}>
 {i<3?<span style={{fontSize:18}}>{"🥇🥈🥉"[i]}</span>:<span style={{color:"#4b5563",fontFamily:R,fontWeight:900,fontSize:14}}>#{i+1}</span>}
 </div>
 <div style={{flex:1}}>
 <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
 <span style={{color:isMe?"#7c3aed":"#e2e8f0",fontFamily:R,fontWeight:800,fontSize:13}}>{m.name||"Hunter"}</span>
 {isMe&&<span style={{color:"#7c3aed",fontFamily:R,fontSize:7,letterSpacing:2,border:"1px solid #7c3aed44",borderRadius:3,padding:"1px 5px"}}>TU</span>}
 </div>
 <div style={{display:"flex",gap:6,alignItems:"center"}}>
 <span style={{color:rc2,fontFamily:R,fontWeight:900,fontSize:10,border:`1px solid ${rc2}`,borderRadius:3,padding:"1px 5px",background:`${rc2}22`}}>{m.rank||"E"}</span>
 <span style={{color:"#4b5563",fontFamily:R,fontSize:9}}>{m.sessions||0} sess · {m.vol||0}kg</span>
 </div>
 </div>
 <div style={{textAlign:"right"}}>
 <div style={{color:i===0?"#f59e0b":isMe?"#7c3aed":"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:18}}>{(m.score||0).toFixed?.(1)??m.score}</div>
 <div style={{color:"#4b5563",fontSize:7,fontFamily:R,letterSpacing:2}}>SCORE</div>
 </div>
 </div>;
 })}
 </div>

 {/* Activity feed */}
 <h3 style={{color:"#4b5563",fontFamily:R,letterSpacing:4,fontSize:9,margin:"0 0 10px"}}>◈ FEED ATTIVITÀ</h3>
 {feed.length===0
 ?<div style={{border:"1px dashed #1e1e3a",borderRadius:11,padding:28,textAlign:"center"}}>
 <p style={{color:"#4b5563",fontFamily:R,letterSpacing:2,fontSize:10}}>NESSUNA ATTIVITÀ<br/><span style={{color:"#7c3aed",fontSize:9}}>Pubblica la tua sessione!</span></p>
 </div>
 :<div style={{display:"flex",flexDirection:"column",gap:8}}>
 {feed.map((entry,i)=>{
 const isMe=entry.hunterId===myId;
 const rc2=RC[entry.rank]||"#9ca3af";
 return <div key={i} style={{background:"linear-gradient(135deg,#0a0a18,#0f0f22)",border:`1px solid ${isMe?"#7c3aed33":"#1e1e3a"}`,borderRadius:11,padding:"11px 13px"}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
 <div style={{display:"flex",gap:9,alignItems:"center"}}>
 <span style={{fontSize:18}}>⚔️</span>
 <div>
 <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
 <span style={{color:isMe?"#7c3aed":"#e2e8f0",fontFamily:R,fontWeight:800,fontSize:13}}>{entry.hunterName}</span>
 <span style={{color:rc2,fontFamily:R,fontWeight:900,fontSize:9,border:`1px solid ${rc2}`,borderRadius:3,padding:"1px 5px",background:`${rc2}22`}}>{entry.rank}</span>
 </div>
 <div style={{color:"#4b5563",fontFamily:R,fontSize:9}}>ha completato una sessione · {entry.vol}kg sollevati</div>
 </div>
 </div>
 <span style={{color:"#374151",fontFamily:R,fontSize:8,letterSpacing:1,flexShrink:0}}>{timeAgo(entry.ts)}</span>
 </div>
 <div style={{display:"flex",gap:8,marginTop:9}}>
 {[{l:"SCORE",v:parseFloat(entry.score).toFixed(1),c:"#7c3aed"},{l:"VOLUME",v:`${entry.vol}kg`,c:"#06b6d4"},{l:"SESSIONI",v:entry.sessions,c:"#10b981"}].map(x=>(
 <div key={x.l} style={{flex:1,background:"#0f0f1a",border:`1px solid ${x.c}22`,borderRadius:7,padding:"6px 4px",textAlign:"center"}}>
 <div style={{color:x.c,fontFamily:R,fontWeight:900,fontSize:13}}>{x.v}</div>
 <div style={{color:"#4b5563",fontSize:7,fontFamily:R,letterSpacing:1}}>{x.l}</div>
 </div>
 ))}
 </div>
 </div>;
 })}
 </div>}
 </div>
 </div>;
}


function OnboardingScreen({ onConfirm }) {
 const [name, setName] = useState("");
 const [phase, setPhase] = useState("intro");
 const [checking, setChecking] = useState(false);
 const [error, setError] = useState("");
 const [available, setAvailable] = useState(null); // null | true | false

 // Check availability debounced
 useEffect(() => {
  if (name.trim().length < 3) { setAvailable(null); setError(""); return; }
  setAvailable(null); setError("");
  const t = setTimeout(async () => {
   setChecking(true);
   try {
    const res = await window.storage.get(`nickname:${name.trim().toUpperCase()}`, true);
    setAvailable(!res);
    if (res) setError("Nome già in uso — scegli un altro");
   } catch { setAvailable(true); } // if storage fails, allow proceeding
   setChecking(false);
  }, 600);
  return () => clearTimeout(t);
 }, [name]);

 const handleConfirm = async () => {
  const n = name.trim();
  if (n.length < 3 || !available || checking) return;
  setChecking(true);
  try {
   // Reserve the nickname in shared storage (key = uppercase name, value = hunterId)
   const myId = (() => { try { let id = localStorage.getItem("arise_hunter_id"); if (!id) { id = `h_${Date.now()}_${Math.random().toString(36).slice(2,7)}`; localStorage.setItem("arise_hunter_id", id); } return id; } catch { return `h_${Date.now()}`; } })();
   // Double-check it's still free (race condition guard)
   const check = await window.storage.get(`nickname:${n.toUpperCase()}`, true);
   if (check) { setError("Nome appena preso da qualcun altro!"); setAvailable(false); setChecking(false); return; }
   await window.storage.set(`nickname:${n.toUpperCase()}`, myId, true);
   onConfirm(n);
  } catch { onConfirm(n); } // if storage fails, proceed anyway
  setChecking(false);
 };

 const borderColor = name.length < 3 ? "#2d2d4a" : checking ? "#f59e0b" : available === true ? "#10b981" : available === false ? "#ef4444" : "#2d2d4a";
 const statusIcon = checking ? "⏳" : available === true ? "✓" : available === false ? "✗" : "";
 const statusColor = checking ? "#f59e0b" : available === true ? "#10b981" : "#ef4444";
 const canSubmit = name.trim().length >= 3 && available === true && !checking;

 return (
  <div style={{position:"fixed",inset:0,zIndex:5000,background:"#05050f",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24}}>
   <div style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"}}>
    {[...Array(20)].map((_,i)=><div key={i} style={{position:"absolute",width:Math.random()*3+1+"px",height:Math.random()*3+1+"px",borderRadius:"50%",background:i%2===0?"#7c3aed":"#06b6d4",left:Math.random()*100+"%",top:Math.random()*100+"%",opacity:Math.random()*.5+.1,animation:`float ${Math.random()*8+6}s ease-in-out infinite`,animationDelay:Math.random()*5+"s"}}/>)}
    <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 40%,#7c3aed22,transparent 70%)"}}/>
   </div>

   <div style={{position:"relative",width:"100%",maxWidth:360,textAlign:"center"}}>
    {phase === "intro" && <>
     <div style={{fontSize:72,marginBottom:16,filter:"drop-shadow(0 0 24px #7c3aed)"}}>⚔️</div>
     <p style={{color:"#7c3aed",fontFamily:R,letterSpacing:8,fontSize:11,margin:"0 0 8px",fontWeight:700}}>SYSTEM NOTIFICATION</p>
     <h1 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:38,letterSpacing:4,margin:"0 0 6px",lineHeight:1,textShadow:"0 0 30px #7c3aed"}}>ARISE</h1>
     <p style={{color:"#4b5563",fontFamily:R,fontSize:12,letterSpacing:3,margin:"0 0 32px"}}>HUNTER TRAINING SYSTEM</p>
     <p style={{color:"#6b7280",fontFamily:R,fontSize:13,lineHeight:1.7,margin:"0 0 36px"}}>
      Un nuovo portale del dungeon si è aperto.<br/>
      <span style={{color:"#7c3aed"}}>Solo i più forti sopravviveranno.</span>
     </p>
     <button onClick={()=>setPhase("name")} style={{width:"100%",background:"linear-gradient(135deg,#7c3aed,#2563eb)",border:"none",borderRadius:14,color:"#fff",fontFamily:R,fontWeight:900,fontSize:16,letterSpacing:5,padding:"18px",cursor:"pointer",boxShadow:"0 0 40px #7c3aed66",animation:"pulse 2s infinite"}}>
      INIZIA IL VIAGGIO
     </button>
    </>}

    {phase === "name" && <>
     <div style={{fontSize:52,marginBottom:14,filter:"drop-shadow(0 0 16px #7c3aed)"}}>🧬</div>
     <p style={{color:"#7c3aed",fontFamily:R,letterSpacing:6,fontSize:10,margin:"0 0 8px",fontWeight:700}}>REGISTRAZIONE HUNTER</p>
     <h2 style={{color:"#e2e8f0",fontFamily:R,fontWeight:900,fontSize:24,letterSpacing:3,margin:"0 0 6px"}}>SCEGLI IL TUO NOME</h2>
     <p style={{color:"#4b5563",fontFamily:R,fontSize:11,letterSpacing:1,margin:"0 0 6px",lineHeight:1.6}}>
      Unico e permanente — non potrai cambiarlo.<br/>Scegli con saggezza, Hunter.
     </p>
     <div style={{background:"#f59e0b11",border:"1px solid #f59e0b33",borderRadius:8,padding:"7px 12px",marginBottom:20,display:"flex",alignItems:"center",gap:7}}>
      <span style={{fontSize:14}}>⚠️</span>
      <span style={{color:"#f59e0b",fontFamily:R,fontSize:9,letterSpacing:1}}>Il nome è definitivo e non modificabile</span>
     </div>
     <div style={{position:"relative",marginBottom:8}}>
      <input
       value={name}
       onChange={e=>{setName(e.target.value.slice(0,20));setError("");setAvailable(null);}}
       onKeyDown={e=>e.key==="Enter"&&canSubmit&&handleConfirm()}
       placeholder="Es. Shadow_Jinwoo..."
       autoFocus
       style={{width:"100%",background:"#0a0a18",border:`2px solid ${borderColor}`,borderRadius:12,color:"#e2e8f0",fontSize:20,fontFamily:R,fontWeight:800,padding:"16px 44px 16px 14px",outline:"none",boxSizing:"border-box",letterSpacing:2,textAlign:"center",transition:"border-color .3s"}}
      />
      {name.length >= 3 && <div style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",color:statusColor,fontSize:16,fontWeight:900}}>{statusIcon}</div>}
      <div style={{position:"absolute",right:44,top:"50%",transform:"translateY(-50%)",color:"#374151",fontFamily:R,fontSize:9}}>{name.length}/20</div>
     </div>

     {/* Status message */}
     <div style={{height:20,marginBottom:10,display:"flex",alignItems:"center",justifyContent:"center"}}>
      {checking && <span style={{color:"#f59e0b",fontFamily:R,fontSize:10,letterSpacing:2}}>⏳ VERIFICA IN CORSO...</span>}
      {!checking && available === true && name.length >= 3 && <span style={{color:"#10b981",fontFamily:R,fontSize:10,letterSpacing:2}}>✓ NOME DISPONIBILE</span>}
      {!checking && error && <span style={{color:"#ef4444",fontFamily:R,fontSize:10,letterSpacing:1}}>✗ {error}</span>}
     </div>

     {/* Name preview */}
     {available === true && !checking && (
      <div style={{background:"linear-gradient(135deg,#10b98111,#10b98122)",border:"1px solid #10b98144",borderRadius:10,padding:"10px 14px",marginBottom:16,display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>
       <span style={{color:RC["E"],fontFamily:R,fontWeight:900,fontSize:12,border:`1px solid ${RC["E"]}`,borderRadius:4,padding:"1px 7px",background:`${RC["E"]}22`}}>E</span>
       <span style={{color:"#e2e8f0",fontFamily:R,fontWeight:800,fontSize:16,letterSpacing:2}}>{name}</span>
       <span style={{color:"#4b5563",fontFamily:R,fontSize:10}}>· Novizio</span>
      </div>
     )}

     <button
      onClick={handleConfirm}
      disabled={!canSubmit}
      style={{width:"100%",background:canSubmit?"linear-gradient(135deg,#7c3aed,#2563eb)":"#1a1a2e",border:"none",borderRadius:14,color:canSubmit?"#fff":"#4b5563",fontFamily:R,fontWeight:900,fontSize:16,letterSpacing:4,padding:"17px",cursor:canSubmit?"pointer":"not-allowed",boxShadow:canSubmit?"0 0 30px #7c3aed55":"none",transition:"all .3s",marginBottom:12}}>
      {checking?"⏳ VERIFICA...":canSubmit?"⚔️ ENTRA NEL DUNGEON":available===false?"Nome non disponibile":"Minimo 3 caratteri"}
     </button>
     <button onClick={()=>setPhase("intro")} style={{background:"none",border:"none",color:"#374151",fontFamily:R,fontSize:11,cursor:"pointer",letterSpacing:2}}>← indietro</button>
    </>}
   </div>
  </div>
 );
}

export default function App(){
 const[screen,setScreen]=useState("home");
 const[hunterName,setHunterName]=useState(()=>{try{return localStorage.getItem("arise_hunter_name")||"";}catch{return "";}});
 const setAndSaveName=(n)=>{setHunterName(n);try{localStorage.setItem("arise_hunter_name",n);}catch{}};
 const[programs,setPrograms]=useState(()=>{
  const saved=load("arise_programs",[]);
  // Remove any pre-built programs (id "ppl") that were saved in old versions
  const clean=saved.filter(p=>p.id!=="ppl");
  // If we removed something, persist the cleaned list immediately
  if(clean.length!==saved.length){try{localStorage.setItem("arise_programs",JSON.stringify(clean));}catch{}}
  return clean;
});
 const[logs,setLogs]=useState(()=>load("arise_logs",{}));
 const[activeProg,setActiveProg]=useState(null);
 const[activeDay,setActiveDay]=useState(null);
 const[editProg,setEditProg]=useState(null);
 const[tab,setTab]=useState("home");
 const[showComplete,setShowComplete]=useState(false);
 useEffect(()=>{save("arise_programs",programs);},[programs]);
 useEffect(()=>{save("arise_logs",logs);},[logs]);
 const stats=computeStats(logs);
 const handleLog=(dayKey,exId,si,data)=>{setLogs(prev=>{const d={...(prev[dayKey]||{})},s=[...(d[exId]||[])];s[si]=data;d[exId]=s;return{...prev,[dayKey]:d};});};
 const handleFinish=()=>{setShowComplete(true);setTimeout(()=>{setShowComplete(false);setScreen("program");},2500);};
 const handleSave=(prog)=>{setPrograms(p=>editProg?p.map(x=>x.id===prog.id?prog:x):[...p,prog]);setEditProg(null);setScreen("home");setTab("home");};
 const navTo=t=>{setTab(t);if(t==="home")setScreen("home");if(t==="stats")setScreen("stats");if(t==="add"){setEditProg(null);setScreen("add");}if(t==="leaderboard")setScreen("leaderboard");if(t==="clan")setScreen("clan");};;
 return <>
 <style>{`
 @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700;900&display=swap');
 *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}body{margin:0;background:#05050f}
 input,select,button{font-family:'Rajdhani',sans-serif}input::placeholder{color:#2d2d4a}
 input::-webkit-inner-spin-button,input::-webkit-outer-spin-button{opacity:.3}
 ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#05050f}::-webkit-scrollbar-thumb{background:#7c3aed44;border-radius:2px}
 @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
 @keyframes slideIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
 @keyframes pulse{0%,100%{box-shadow:0 0 20px #7c3aed44}50%{box-shadow:0 0 40px #7c3aed88}}
 @keyframes completePop{0%{opacity:0;transform:scale(.5)}60%{transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}
 @keyframes scanline{0%{top:-10%}100%{top:110%}}
 @keyframes spin{to{transform:rotate(360deg)}}
  `}</style>
 <div style={{maxWidth:430,margin:"0 auto",minHeight:"100vh",background:"linear-gradient(180deg,#05050f,#080818)",fontFamily:R,color:"#e2e8f0",position:"relative",overflow:"hidden"}}>
 <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
 {[...Array(22)].map((_,i)=><div key={i} style={{position:"absolute",width:Math.random()*3+1+"px",height:Math.random()*3+1+"px",borderRadius:"50%",background:i%3===0?"#7c3aed":i%3===1?"#2563eb":"#06b6d4",left:Math.random()*100+"%",top:Math.random()*100+"%",opacity:Math.random()*.5+.1,animation:`float ${Math.random()*8+6}s ease-in-out infinite`,animationDelay:Math.random()*5+"s"}}/>)}
 </div>
 <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:999,overflow:"hidden"}}>
 <div style={{position:"absolute",left:0,right:0,height:"30%",background:"linear-gradient(180deg,transparent,#7c3aed08,transparent)",animation:"scanline 8s linear infinite"}}/>
 </div>
 {showComplete&&<div style={{position:"fixed",inset:0,zIndex:2000,background:"rgba(0,0,0,.92)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",backdropFilter:"blur(8px)"}}>
 <div style={{textAlign:"center",animation:"completePop .6s ease"}}>
 <div style={{fontSize:72,marginBottom:13}}>⚔️</div>
 <h2 style={{color:"#7c3aed",fontFamily:R,fontWeight:900,fontSize:28,letterSpacing:6,margin:"0 0 7px",textShadow:"0 0 30px #7c3aed"}}>DUNGEON CLEARED</h2>
 <p style={{color:"#06b6d4",fontFamily:R,letterSpacing:4,fontSize:12}}>+EXP GUADAGNATA</p>
 <div style={{color:"#f59e0b",fontSize:12,fontFamily:R,letterSpacing:2,marginTop:9}}>LEVEL UP IN PROGRESS...</div>
 </div>
 </div>}
 {/* ONBOARDING GATE */}
 {!hunterName && <OnboardingScreen onConfirm={setAndSaveName}/>}
 {hunterName && <>
  <div style={{position:"relative",zIndex:1}}>
   {screen==="home"&&<HomeScreen programs={programs} onSelect={p=>{setActiveProg(p);setScreen("program");}} onAdd={()=>{setEditProg(null);setScreen("add");}} stats={stats}/>}
   {screen==="program"&&activeProg&&<ProgramScreen prog={activeProg} onDay={d=>{setActiveDay(d);setScreen("workout");}} onBack={()=>{setScreen("home");setTab("home");}} onEdit={p=>{setEditProg(p);setScreen("add");}} onDelete={id=>{setPrograms(p=>p.filter(x=>x.id!==id));setScreen("home");setTab("home");}}/>}
   {screen==="workout"&&activeDay&&<WorkoutScreen day={activeDay} progId={activeProg?.id} logs={logs} onBack={()=>setScreen("program")} onLog={handleLog} onFinish={handleFinish}/>}
   {screen==="stats"&&<StatsScreen logs={logs} programs={programs}/>}
   {screen==="leaderboard"&&<LeaderboardScreen stats={stats} hunterName={hunterName} onSetName={setAndSaveName}/>}
   {screen==="clan"&&<ClanScreen stats={stats} hunterName={hunterName} onSetName={setAndSaveName}/>}
   {screen==="add"&&<AddScreen onSave={handleSave} onBack={()=>{setScreen(editProg?"program":"home");setEditProg(null);}} editProg={editProg}/>}
  </div>
  <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"linear-gradient(180deg,transparent,#05050f 20%)",backdropFilter:"blur(20px)",borderTop:"1px solid #7c3aed22",padding:"9px 0 21px",zIndex:200,display:"flex",justifyContent:"space-around"}}>
   <div style={{position:"absolute",top:5,right:7,display:"flex",alignItems:"center",gap:3}}>
    <div style={{width:5,height:5,borderRadius:"50%",background:"#10b981",boxShadow:"0 0 6px #10b981"}}/>
    <span style={{color:"#10b98166",fontSize:6,fontFamily:R,letterSpacing:2}}>SYNC</span>
   </div>
   {[{id:"home",icon:"🏠",l:"HOME"},{id:"add",icon:"＋",l:"SCHEDA"},{id:"stats",icon:"📊",l:"STATS"},{id:"leaderboard",icon:"🏆",l:"RANK"},{id:"clan",icon:"⚔️",l:"CLAN"}].map(n=>(
    <button key={n.id} onClick={()=>navTo(n.id)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"5px 7px",opacity:tab===n.id?1:.4,transition:"opacity .2s"}}>
     <span style={{fontSize:18}}>{n.icon}</span>
     <span style={{fontFamily:R,fontWeight:700,fontSize:7,letterSpacing:3,color:tab===n.id?"#7c3aed":"#4b5563"}}>{n.l}</span>
     {tab===n.id&&<div style={{width:4,height:4,borderRadius:"50%",background:"#7c3aed",boxShadow:"0 0 8px #7c3aed"}}/>}
    </button>
   ))}
  </div>
 </>}
 </div>
 </>;
}
