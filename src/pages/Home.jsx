import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Irenea       from '../pictures/irenea.jpg';
import Ellaga       from '../pictures/ellaga.jpg';
import Huertas      from '../pictures/huertas.jpg';
import Calumba      from '../pictures/calumba.jpg';
import DarkIrenea   from '../pictures/dark-irenea.png';
import DarkEllaga   from '../pictures/dark-ellaga.png';
import DarkHuertas  from '../pictures/dark-huertas.png';
import DarkCalumba  from '../pictures/dark-calumba.png';
import NevermorePic  from '../pictures/white statue.jpg';
import BlackStatue   from '../pictures/black_statue.jpg';
import PurpleFlower from '../pictures/puple_flower.avif';
import RavenStare   from '../pictures/raven_stare.jpg';
import RavenPerch   from '../pictures/raven_perch.jpg';

// ── DATA ──────────────────────────────────────────────────────
const FIGMA = {
  hci:      "https://www.figma.com/design/4p2fq14fDF1xc7gaEGycDE/HCI-Lab-Act2?node-id=0-1&p=f&t=41SDKHl61waxJqIS-0",
  lab5:     "https://www.figma.com/design/7K1fJEzyXIcltOh8xMSqtk/Lab-Act-5?t=41SDKHl61waxJqIS-0",
  lab4:     "https://www.figma.com/design/2hOC0BjuuqdLK3jKv9mEMH/Lab-4?t=41SDKHl61waxJqIS-0",
  untitled: "https://www.figma.com/design/kk6l1S1vjYKZRpQe3Dp2rn/Untitled?node-id=0-1&p=f&t=QznLQ1NN0q8TGzfx-0",
  netvid:   "https://www.figma.com/design/fiDiktq8bkttLNGnAXuJ6g/NetVid?node-id=0-1&p=f&t=CLis18l3hIobI1lr-0",
  untitled2:"https://www.figma.com/design/VZXH2TyNyhzYIDNCmrqYVi/Untitled?node-id=0-1&p=f&t=l5MNVQxP9SsPf55R-0",
  paypal:   "https://www.figma.com/proto/7rzSsNCuFCtnfPI33BHXmc/ITEC101__Huertas---Ellaga_Paypal-?node-id=1-2&starting-point-node-id=1%3A2",
};
const EMBED = u => `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(u)}`;

const members = [
  {
    id:"irenea", name:"Cail Mae\nIrenea", shortName:"Irenea", role:"Figma Designer", class:"Shadow Artisan",
    img:Irenea, darkImg:DarkIrenea, age:"22", birth:"March 19, 2004", address:"Labac Naic Cavite",
    email:"cail@nevermorecoders.ph", phone:"+63 912 345 6789",
    resume:"/resumes/irenea-resume.pdf",
    social:{ facebook:"https://facebook.com/", instagram:"https://instagram.com/", telegram:"https://t.me/" },
    hobby:["Watching movies","Cooking","Playing online games","Doing makeup"],
    about:"Creative visionary behind the Collective's visual identity. She specialises in Figma design, UI/UX, and visual storytelling that bridges aesthetics with function.",
    skills:["Figma","UI/UX Design","Brand Identity","Prototyping","Visual Design"],
    projects:[
      {title:"HCI Lab Activity 2",year:"2024",desc:"Designed the complete visual identity and UI layout.",figma:FIGMA.hci},
      {title:"Lab Activity 5",    year:"2024",desc:"Led a full brand overhaul covering logo and color system.",figma:FIGMA.lab5},
      {title:"Lab Activity 4",    year:"2024",desc:"Designed a clean, accessible mobile interface.",figma:FIGMA.lab4},
    ],
  },
  {
    id:"ellaga", name:"Juliana\nEllaga", shortName:"Ellaga", role:"Co-Figma Designer", class:"Pixel Witch",
    img:Ellaga, darkImg:DarkEllaga, age:"20", birth:"May 16, 2005", address:"San Juan 1, Ternate, Cavite",
    email:"jul@nevermorecoders.ph", phone:"+63 913 345 6789",
    resume:"/resumes/ellaga-resume.pdf",
    social:{ facebook:"https://facebook.com/", instagram:"https://instagram.com/", telegram:"https://t.me/" },
    hobby:["Eating","Playing games","Watching movies"],
    about:"Brings creative precision to every design challenge. Her collaborative approach ensures the team's vision is always cohesive and impactful.",
    skills:["Figma","UI/UX Design","Brand Identity","Prototyping","Visual Design"],
    projects:[
      {title:"HCI Lab Activity 2",year:"2024",desc:"Co-designed the visual identity and UI layout.",figma:FIGMA.hci},
      {title:"Lab Activity 5",    year:"2024",desc:"Collaborated on a full brand overhaul.",figma:FIGMA.lab5},
      {title:"PayPal UI Prototype",year:"2024",desc:"Co-designed a PayPal interface prototype with Huertas.",figma:FIGMA.paypal},
    ],
  },
  {
    id:"huertas", name:"Maria\nHuertas", shortName:"Huertas", role:"Project Manager", class:"Quest Commander",
    img:Huertas, darkImg:DarkHuertas, age:"24", birth:"October 9, 2001", address:"Malainen Park Residences",
    email:"huertas@nevermorecoders.ph", phone:"+63 915 345 6789",
    resume:"/resumes/huertas-resume.pdf",
    social:{ facebook:"https://facebook.com/", instagram:"https://instagram.com/", telegram:"https://t.me/" },
    hobby:["Horror / Killer / Action movies","Mobile Legends (Rank Mythic 4)","Riding","Swimming (Magdagat)","Volleyball","Cooking","Laundry","Pet lover"],
    about:"The iron spine of the Collective. Ensures every project runs on time, on scope, and on budget — with a talent for keeping teams aligned across every discipline.",
    skills:["Project Planning","Agile/Scrum","Team Coordination","MS Office Suite","Networking & Security","Google Workspace"],
    workExperience:[
      {role:"Cashier / Store Staff",   company:"NHJ Hardware, Naic Cavite",          period:"June 16, 2022 – March 05, 2025"},
      {role:"Pharmacist Assistant",    company:"The Generics Pharmacy (TGP)",         period:"October 14 – December 21, 2021"},
      {role:"Cashier / Barista",       company:"HNW Inc. Truedan Philippines",         period:"January 12, 2020 – February 15, 2021"},
      {role:"Service Crew",            company:"McDonald's SM Bicutan",                period:"March 20 – June 16, 2018"},
    ],
    education:[
      {deg:"BS Information Technology (3rd Year)",school:"Cavite State University",   year:"2022 – Present"},
      {deg:"Senior High School (GAS)",            school:"Sun Valley National HS",    year:"2016 – 2020"},
      {deg:"Computer & Programming (Vocational)", school:"Adamson University",         year:"2017"},
      {deg:"Secondary",                           school:"Sun Valley NHS, Parañaque",  year:"2012 – 2016"},
      {deg:"Elementary",                          school:"Sun Valley Elementary School",year:"2007 – 2012"},
    ],
    personal:{dob:"October 9, 2001",pob:"San Andres, Romblon",gender:"Female",status:"Single",citizenship:"Filipino",height:"5′6″",weight:"51 kg",religion:"Catholic"},
    projects:[
      {title:"HCI Lab Activity 2",    year:"2024",desc:"Managed the full project lifecycle from brief to launch.",figma:FIGMA.hci},
      {title:"Lab Activity 5",        year:"2024",desc:"Implemented an Agile sprint system — 30% faster delivery.",figma:FIGMA.lab5},
      {title:"PayPal UI Prototype",   year:"2024",desc:"Co-designed a PayPal interface prototype.",figma:FIGMA.paypal},
    ],
  },
  {
    id:"calumba", name:"Jovine\nCalumba", shortName:"Calumba", role:"Developer", class:"Code Necromancer",
    img:Calumba, darkImg:DarkCalumba, age:"21", birth:"December 29, 2004", address:"Sitio Ul-Ong Sapang 1, Ternate, Cavite",
    email:"calumba@nevermorecoders.ph", phone:"+63 914 345 6789",
    resume:"/resumes/calumba-resume.pdf",
    social:{ facebook:"https://facebook.com/", instagram:"https://instagram.com/", telegram:"https://t.me/" },
    hobby:["Watching movies","Cooking","Eating","Playing games","Painting","Sketching","Singing","Digital painting"],
    about:"Brings designs to life with clean, efficient code. Strong foundation in modern web technologies — performant, accessible, and maintainable.",
    skills:["React","JavaScript","HTML/CSS","Vite","Responsive Design"],
    projects:[
      {title:"HCI Lab Activity 2",year:"2024",desc:"Built and deployed the full portfolio using React and Vite.",figma:FIGMA.hci},
      {title:"NetVid",            year:"2024",desc:"Designed and developed the NetVid streaming platform UI.",figma:FIGMA.netvid},
      {title:"Untitled Project",  year:"2024",desc:"Integrated third-party APIs for real-time data dashboards.",figma:FIGMA.untitled2},
    ],
  },
];

const allProjects = [
  { id:1, num:"I",   title:"HCI Lab Activity 2",  year:"2024", cat:"Human–Computer Interaction",
    desc:"Exploring interaction design principles, usability heuristics, and user flow prototyping.",
    figmaLink:FIGMA.hci,      figmaEmbed:EMBED(FIGMA.hci),      tags:["HCI","Figma","UI Design"] },
  { id:2, num:"II",  title:"Lab Activity 5",       year:"2024", cat:"Interaction Design",
    desc:"Advanced prototyping and usability testing — crafting invisible systems that feel inevitable.",
    figmaLink:FIGMA.lab5,     figmaEmbed:EMBED(FIGMA.lab5),     tags:["Prototyping","Usability","Figma"] },
  { id:3, num:"III", title:"Lab Activity 4",       year:"2024", cat:"Visual Design",
    desc:"Visual hierarchy, typography systems, and component-based design thinking.",
    figmaLink:FIGMA.lab4,     figmaEmbed:EMBED(FIGMA.lab4),     tags:["Visual Design","Typography"] },
  { id:4, num:"IV",  title:"NetVid",               year:"2024", cat:"Streaming Platform UI",
    desc:"A streaming platform UI/UX exploring dark-mode accessibility and cinematic content discovery.",
    figmaLink:FIGMA.netvid,   figmaEmbed:EMBED(FIGMA.netvid),   tags:["UI Design","Dark Mode","Figma"] },
  { id:5, num:"V",   title:"Untitled Project II",  year:"2024", cat:"Design Exploration",
    desc:"A design exploration investigating new approaches to layout, colour theory, and spatial rhythm.",
    figmaLink:FIGMA.untitled2,figmaEmbed:EMBED(FIGMA.untitled2),tags:["Exploration","Layout"] },
  { id:6, num:"VI",  title:"PayPal UI Prototype",  year:"2024", cat:"FinTech Prototype",
    desc:"A PayPal interface prototype co-designed by Huertas & Ellaga — seamless, trust-forward UX.",
    figmaLink:FIGMA.paypal,   figmaEmbed:EMBED(FIGMA.paypal),   tags:["Prototype","FinTech","Figma"] },
];

// ─── STYLES ──────────────────────────────────────────────────
const S = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Jost:wght@200;300;400;500&family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Julius+Sans+One&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Jost:wght@200;300;400;500&family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

:root{
  --marble-white: #ffffff;
  --marble-vein: #f0f0f0;
  --gold-accent: #b8922e;
  --gothic-purple: #5a189a;
  --black: #1a1a1a;
  --white: #ffffff;
  --bone: #2d2d2d;
  --smoke: #f5f5f5;
  --coal: #fafafa;
  --ash: #e0e0e0;
  --mid: #666;
  --mist: #999;
  --fog: #bbb;
  --pur: #7b35cc;
  --purL: #b48be8;
  --purD: #2a0a55;
  --purG: rgba(123,53,204,.1);
}

/* ── DARK MODE OVERRIDES ── */
body.dark {
  --marble-white: #000000;
  --marble-vein:  #0a0a0a;
  --white:        #000000;
  --smoke:        #080808;
  --coal:         #000000;
  --ash:          #1a1a1a;
  --black:        #f0ede8;
  --bone:         #c8c4bc;
  --mid:          #8a8790;
  --mist:         #5a5860;
  --fog:          #3a3840;
  --gold-accent:  #d4af37;
  --purL:         #c9a0f0;
  --purG:         rgba(123,53,204,.18);
  background: #000000;
  color: #f0ede8;
}

/* surface overrides */
body.dark .nav          { background: rgba(0,0,0,0.95); border-bottom-color: rgba(255,255,255,0.06); }
body.dark .hero         { background: #000000; }
body.dark .hero-ov      { background: radial-gradient(circle, transparent 35%, #000000 80%); }
body.dark .hero-meta    { background: rgba(0,0,0,0.8); border-color: rgba(255,255,255,0.08); }
body.dark .hero-bg-img  { filter: brightness(1.02) saturate(1.05); }
body.dark .band         { background: #000000; }
body.dark .band-ov      { background: linear-gradient(to right, rgba(0,0,0,0.92), rgba(0,0,0,0.5)); }
body.dark .band         { background: #000000; }
body.dark .band-ov      { background: linear-gradient(to right, rgba(0,0,0,0.9), rgba(0,0,0,0.5)); }
body.dark .sec          { background: #000000; }
body.dark .terminal     { background: #000000; border-color: rgba(255,255,255,0.07); }
body.dark .paper-sec    { background: #000000; }
body.dark .paper-element{ background: #111108; background-image: radial-gradient(#1a1810 0.5px, transparent 0.5px); border-color: rgba(255,255,255,0.06); }
body.dark .paper-tear svg path { fill: #111108; }
body.dark .ml-card      { border-color: rgba(255,255,255,0.07); }
body.dark .ml-card:hover{ background: #0a0a0a; border-color: var(--gold-accent); }
body.dark .c-field      { background: #0a0a0a; border-color: rgba(255,255,255,0.1); color: #f0ede8; }
body.dark .arch         { border-color: rgba(255,255,255,0.06); }
body.dark .arch-ov      { background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 60%); }
body.dark .pf-hero      { background: #000000; }
body.dark .pf-nav       { background: rgba(0,0,0,0.95); border-color: rgba(255,255,255,0.06); }
body.dark .pf-skill     { background: #0a0a0a; border-color: rgba(255,255,255,0.1); color: #c8c4bc; }
body.dark .pf-hob       { background: #0a0a0a; border-color: rgba(255,255,255,0.1); color: #c8c4bc; }
body.dark .pf-sec       { border-color: rgba(255,255,255,0.06); }
body.dark .pf-work-item { border-color: rgba(255,255,255,0.06); }
body.dark .about-inner  { background: #000000; }
body.dark .about-img-wrap { background: #000000; }
body.dark .about-img    { border-color: rgba(212,175,55,0.5); }
body.dark .proj-row     { border-color: rgba(255,255,255,0.07); }
body.dark .proj-row:hover { background: #0a0a0a; }
body.dark .footer       { background: #000000; border-color: rgba(255,255,255,0.06); }
body.dark .hob-item     { background: #0a0a0a; border-color: rgba(255,255,255,0.07); }
body.dark .c-letter     { background: #111108; border-color: rgba(255,255,255,0.08); }
body.dark .gate-screen  { background: #000000; }
body.dark .dark-toggle  { background: #0a0a0a; }

/* ── DARK MODE TOGGLE BUTTON ── */
.dark-toggle {
  position: fixed;
  bottom: 32px;
  left: 32px;
  z-index: 9000;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(123,53,204,0.3);
  background: var(--marble-white);
  color: var(--black);
  cursor: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  transition: background 0.4s, color 0.4s, border-color 0.4s, transform 0.3s;
  box-shadow: 0 4px 20px rgba(0,0,0,0.12);
}
.dark-toggle:hover {
  transform: scale(1.1) rotate(20deg);
  border-color: var(--gold-accent);
}
body.dark .dark-toggle {
  background: #1a1a1f;
  color: #f0ede8;
  border-color: rgba(212,175,55,0.3);
  box-shadow: 0 4px 20px rgba(0,0,0,0.4);
}

html,body {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}

body {
  font-family: 'Jost', sans-serif;
  background: var(--marble-white);
  color: var(--black);
  cursor: none;
  overscroll-behavior: none;
  /* Subtle marble grain effect */
  background-image: linear-gradient(125deg, transparent 0%, rgba(0, 0, 0, 0.02) 50%, transparent 100%);
}

/* ── CURSOR RING ── */
.cur-ring{position:fixed;width:36px;height:36px;border:1px solid rgba(255,255,255,.4);
  border-radius:0;pointer-events:none;z-index:99999;transform:translate(-50%,-50%);
  transition:width .25s,height .25s,border-color .25s,border-radius .25s;mix-blend-mode:difference}
.cur-ring.snap{animation:curSnap .35s cubic-bezier(.16,1,.3,1) forwards}
.cur-dot{position:fixed;width:4px;height:4px;background:var(--white);pointer-events:none;z-index:99999;transform:translate(-50%,-50%)}

/* ── HANDPRINT ── */
.handprint{position:fixed;pointer-events:none;z-index:9990;animation:handFade 1.8s ease forwards}
@keyframes handFade{0%{opacity:.35}100%{opacity:0;transform:scale(1.3)}}

/* ── KEYFRAMES ── */
@keyframes curSnap{0%{transform:translate(-50%,-50%) scale(1)}30%{transform:translate(-50%,-50%) scale(1.6)}70%{transform:translate(-50%,-50%) scale(.85)}100%{transform:translate(-50%,-50%) scale(1)}}
@keyframes gateSwingL{0%{transform:perspective(800px) rotateY(0deg)}100%{transform:perspective(800px) rotateY(-110deg)}}
@keyframes gateSwingR{0%{transform:perspective(800px) rotateY(0deg)}100%{transform:perspective(800px) rotateY(110deg)}}
@keyframes gateZoom{0%{opacity:1;transform:scale(1)}60%{opacity:1;transform:scale(3)}100%{opacity:0;transform:scale(6)}}
@keyframes heroReveal{0%{opacity:0;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes panSlow{0%{transform:scale(1.08) translateX(0)}100%{transform:scale(1.08) translateX(-2%)}}
@keyframes ravenPulse{0%,100%{transform:translate(var(--rx),var(--ry)) scale(1) rotate(var(--rr))}50%{transform:translate(var(--rx),var(--ry)) scale(1.06) rotate(calc(var(--rr) + 4deg))}}
@keyframes ravenFly{0%{transform:translate(-10vw,50vh) scale(.4) rotate(-20deg);opacity:0}30%{opacity:1}100%{transform:translate(110vw,-20vh) scale(.8) rotate(10deg);opacity:0}}
@keyframes typeChar{from{width:0}to{width:100%}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes crystalPulse{0%,100%{box-shadow:0 0 20px var(--purG),inset 0 0 20px rgba(123,53,204,.1)}50%{box-shadow:0 0 40px rgba(123,53,204,.35),inset 0 0 30px rgba(123,53,204,.2)}}
@keyframes floatGent{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes thingSnap{0%{transform:rotate(0deg)}20%{transform:rotate(-20deg) translateX(-4px)}50%{transform:rotate(15deg) translateX(3px)}80%{transform:rotate(-8deg)}100%{transform:rotate(0deg)}}
@keyframes shimTxt{0%,100%{opacity:.4}50%{opacity:1}}
@keyframes archHover{from{flex:1}to{flex:2.2}}

.fu{opacity:0;transform:translateY(28px);transition:opacity .9s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1)}
.fu.v{opacity:1;transform:translateY(0)}

/* ═══════════════════════════════════════════
    GATE SCREEN (Marble White Version)
═══════════════════════════════════════════ */
@keyframes gateSwingL {
  0% { transform: rotateY(0); }
  100% { transform: rotateY(-110deg); }
}

/* 3. Swing the Right Gate */
@keyframes gateSwingR {
  0% { transform: rotateY(0); }
  100% { transform: rotateY(110deg); }
}

/* 4. Zoom the camera through the opening */
@keyframes gateZoom {
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(3.5); opacity: 0; }
}

.gate-screen {
  position: fixed; inset: 0; z-index: 9000;
  background: var(--marble-white); /* Changed from black */
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  overflow: hidden;
}

.gate-bg {
  position: absolute; inset: 0;
  background-image: var(--gateBg);
  background-size: cover; background-position: center 20%;
  /* Brightened up the background image so it's not a dark void */
  filter: brightness(0.9) saturate(0.5) sepia(0.2); 
  animation: panSlow 20s ease-in-out alternate infinite;
  opacity: 0.4; /* Softens the image against the white background */
}

.gate-fog {
  position: absolute; bottom: 0; left: 0; right: 0; height: 40%;
  /* Changed gradient from black to white/transparent */
  background: linear-gradient(to top, var(--marble-white), transparent); 
  pointer-events: none;
}

/* Gate label */
.gate-label {
  position: relative;
  z-index: 2;
  text-align: center;
  margin-top: 5vh; 
  margin-bottom: 30px; 
  animation: fadeIn 1.5s .3s both;
}

/* Update the gate title and subtitle sections */
.gate-title {
  font-family: 'Julius Sans One', sans-serif; /* Changed from Playfair Display */
  font-size: clamp(36px, 6vw, 80px);
  font-weight: 400; /* Julius Sans One only has 400 weight */
  color: var(--black);
  letter-spacing: 0.1em; /* This font looks great with extra spacing */
  line-height: 1.1;
  text-transform: uppercase; /* Julius Sans One is an all-caps font */
}

.gate-title em {
  font-style: normal; /* Julius Sans One does not have a true italic */
  color: var(--gold-accent);
}

.gate-sub {
  font-family: 'Julius Sans One', sans-serif; /* Keep it consistent */
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.6em;
  text-transform: uppercase;
  color: var(--mid);
  margin-top: 10px;
}

/* Wrought iron gate */
.gate-container {
  position: relative;
  z-index: 2;
  width: min(680px, 90vw);
  height: 460px;
  display: flex;
  align-items: flex-start;
  cursor: none;
  gap: 0;
  /* Add a slight drop shadow to the gate so it pops off the white */
  filter: drop-shadow(0 10px 20px rgba(0,0,0,0.1));
  perspective: 1500px;
}

.gate-half {
  flex: 1;
  height: 100%;
  transform-origin: left center;
  transition: transform 1.2s cubic-bezier(.77,0,.18,1);
  position: relative;
  overflow: visible;
}

/* SVG gate panels */
.gate-svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
  /* This ensures the gate metal remains dark/black */
  stroke: var(--black); 
}

/* Glowing hint */
.gate-hint {
  position: relative; z-index: 2; margin-top: 36px;
  font-size: 9px; font-weight: 300; letter-spacing: .45em; 
  text-transform: uppercase;
  color: var(--mid); /* Darker for light background */
  animation: shimTxt 2.5s ease infinite, fadeIn 1s 1.5s both;
}

.gate-container.open .gate-half.left {
  animation: gateSwingL 2s cubic-bezier(.77,0,.18,1) forwards;
}

/* Right half swings outward from its left edge */
.gate-container.open .gate-half.right {
  transform-origin: right center; 
  animation: gateSwingR 2s cubic-bezier(.77,0,.18,1) forwards;
}

/* The entire container zooms in as the gates open */
.gate-container.zoom {
  animation: gateZoom 1.5s cubic-bezier(.55,0,1,.45) 0.5s forwards;
}
/* ═══════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════ */
.app { opacity: 0; transition: opacity .8s ease; }
.app.ready { opacity: 1; }

/* ── CLEAN LUXURY NAV ── */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 30px 80px; /* Increased side padding to push items away from the center */
  display: flex;
  justify-content: space-between; /* This forces the Logo left and Links right */
  align-items: center;
  background: transparent !important;
  z-index: 1000;
}

.nav > * { pointer-events: all; } /* Allows clicking on specific items */

/* Brand / Logo Area */
.nav-brand {
  display: flex;
  flex-direction: column;
  gap: 4px;
  cursor: none;
  text-decoration: none;
}

.nav-name {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 0.2em;
  color: var(--black);
  text-transform: uppercase;
}

.nav-sub {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 8px;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: var(--mid);
}

/* Links Container */
.nav-links {
  display: flex;
  gap: 40px;
  align-items: center;
}

/* Base Link Style */
.nav-link {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 10px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--black) !important;
  transition: all 0.3s ease;
  opacity: 0.5;
  position: relative;
  cursor: none;
}

/* Active & Hover States */
.nav-link:hover, 
.nav-link.active {
  opacity: 1;
  color: #7b35cc !important; /* Signature Purple */
}

/* Luxury Purple Dot for Active State */
.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  background: #7b35cc;
  border-radius: 50%;
  box-shadow: 0 0 8px rgba(123, 53, 204, 0.4);
}

/* Call to Action (Get In Touch) */
.nav-cta {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--black);
  background: transparent;
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 12px 28px;
  cursor: none;
  transition: all 0.3s;
}

.nav-cta:hover {
  border-color: #7b35cc;
  color: #7b35cc;
  background: rgba(123, 53, 204, 0.05);
}


/* ── HERO (Luxury Marble Version) ── */
.hero {
  position: relative;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center; /* Changed to center for that gallery look */
  justify-content: center; /* Center the text horizontally */
  padding: 0 56px;
  background: var(--marble-white);
}

.hero-container {
  position: relative;
  padding: 0;
}

.hero-bg-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain; /* Shows the full statue without cropping */
  object-position: center; 
  /* Brightened up completely to match white background */
  filter: brightness(1) saturate(1); 
  animation: heroReveal .9s ease both;
  z-index: 1;
}

/* Removed the dark purple/black gradients */
.hero-ov {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, transparent 40%, var(--marble-white) 100%);
  z-index: 2;
  pointer-events: none;
}

.hero-txt {
  position: relative;
  z-index: 10; /* Put text in front of the statue */
  text-align: center;
  max-width: 100%;
  animation: fadeUp .9s .15s both;
}

/* Updated to your new Luxury Typography */
.hero-h {
  font-family: 'Julius Sans One', sans-serif;
  font-size: clamp(52px, 9vw, 128px);
  font-weight: 400;
  line-height: 0.95;
  color: #0a0a0a;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  text-shadow: 0 2px 40px rgba(255,255,255,0.9), 0 0 80px rgba(255,255,255,0.7);
  mix-blend-mode: normal;
}

/* Each word row */
.hero-h .row {
  display: block;
}

.hero-h em {
  font-style: normal;
  color: #7b35cc;
  text-shadow: 0 2px 40px rgba(255,255,255,0.95), 0 0 60px rgba(255,255,255,0.8);
}

/* ── DELETED ASSETS ── */
.hero-flower, 
.hero-eye, 
.hero-scroll-bar::after {
  display: none !important; /* Removes the purple flower and lines */
}

.hero-meta {
  justify-content: center;
  margin-top: 40px;
  background: rgba(255,255,255,0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.6);
  border-radius: 2px;
  padding: 28px 40px;
  max-width: 560px;
  margin-left: auto;
  margin-right: auto;
}

.hero-meta-txt {
  color: #2a2a2a;
  text-align: center;
  font-size: 14px;
  line-height: 1.9;
  letter-spacing: 0.02em;
}

.hero-cta {
  display: inline-block;
  margin-top: 20px;
  font-family: 'Julius Sans One', sans-serif;
  font-size: 10px;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: #1a1a1a;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--gold-accent);
  padding-bottom: 4px;
  cursor: none;
  transition: color 0.3s, letter-spacing 0.3s;
}

.hero-cta:hover {
  color: var(--gold-accent);
  letter-spacing: 0.45em;
}
/* ── REMOVE CIRCLED ELEMENTS ── */

/* 1. Removes the Floating Raven */
.scroll-raven { 
  display: none !important; 
}

/* 2. Removes the Crystal Ball (Progress % at bottom left) */
.crystal { 
  display: none !important; 
}

/* 3. Removes the "Purple Star" and "Scroll" text on the right */
.hero-scroll-rail, .hero-flower {
  display: none !important;
}

/* 4. Removes the vertical side lines/borders */
.hero-ov::after, .hero::before, .hero::after {
  display: none !important;
}

/* ── 3D PAPER SCULPTURE (Scroll Reactive) ── */
@keyframes paperFloat {
  0%,100% { transform: translateY(0px) rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(var(--rz)) scale(var(--sc)); }
  50% { transform: translateY(-8px) rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(var(--rz)) scale(var(--sc)); }
}

.paper-sculpture {
  position: fixed;
  right: 48px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 500;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.paper-3d {
  width: 52px;
  height: 66px;
  position: relative;
  perspective: 400px;
  transform-style: preserve-3d;
  animation: paperFloat 4s ease-in-out infinite;
  --rx: 0deg; --ry: 0deg; --rz: 0deg; --sc: 1;
}

.paper-face {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,235,228,0.9) 60%, rgba(220,210,195,0.85) 100%);
  border: 1px solid rgba(184,146,46,0.2);
  box-shadow:
    2px 2px 0 rgba(0,0,0,0.06),
    4px 4px 0 rgba(0,0,0,0.04),
    6px 6px 0 rgba(0,0,0,0.02),
    inset 0 0 20px rgba(184,146,46,0.04);
  transform-origin: center;
  transition: transform 0.12s ease-out;
}

.paper-face::before {
  content: '';
  position: absolute;
  top: 10px; left: 8px; right: 8px;
  height: 1px;
  background: rgba(123,53,204,0.12);
  box-shadow: 0 8px 0 rgba(123,53,204,0.08), 0 16px 0 rgba(123,53,204,0.06), 0 24px 0 rgba(123,53,204,0.05), 0 32px 0 rgba(123,53,204,0.04);
}

.paper-fold {
  position: absolute;
  bottom: 0; right: 0;
  width: 16px; height: 16px;
  background: linear-gradient(225deg, rgba(240,235,228,0.5) 0%, rgba(200,190,175,0.7) 100%);
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
}

.paper-shadow-l {
  position: absolute;
  inset: 0;
  transform: translateX(-3px) translateY(3px) translateZ(-1px);
  background: rgba(0,0,0,0.04);
}

.paper-shadow-m {
  position: absolute;
  inset: 0;
  transform: translateX(-6px) translateY(6px) translateZ(-2px);
  background: rgba(0,0,0,0.025);
}

.paper-label {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 7px;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: rgba(0,0,0,0.2);
  writing-mode: vertical-rl;
  text-orientation: mixed;
  transform: rotate(180deg);
  margin-top: 4px;
}

/* ── GATE PILLARS (Side Decorations) ── */
.gate-pillars {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.gate-pillar {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
}

.gate-pillar.left { left: calc(50% - min(340px, 45vw) - 56px); }
.gate-pillar.right { right: calc(50% - min(340px, 45vw) - 56px); }

.pillar-body {
  flex: 1;
  width: 8px;
  background: linear-gradient(to right, #1a1a2e, #2a1a4a, #1a1a2e);
  border-left: 1px solid rgba(123,53,204,0.3);
  border-right: 1px solid rgba(123,53,204,0.3);
  position: relative;
  margin: 8px 0;
}

.pillar-body::before,
.pillar-body::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background: rgba(123,53,204,0.4);
}
.pillar-body::before { top: 25%; }
.pillar-body::after  { top: 65%; }

.pillar-cap {
  width: 32px;
  height: 10px;
  background: linear-gradient(to bottom, #2a1a4a, #1a1a2e);
  border: 1px solid rgba(123,53,204,0.4);
  border-radius: 2px;
}

.pillar-orb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #b48be8, #7b35cc, #2a0a55);
  box-shadow: 0 0 12px rgba(123,53,204,0.6), 0 0 24px rgba(123,53,204,0.3);
  animation: crystalPulse 3s ease-in-out infinite;
}

.pillar-spike {
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-bottom: 18px solid #7b35cc;
  opacity: 0.7;
  filter: drop-shadow(0 0 6px rgba(123,53,204,0.8));
}

/* ── REMOVE SIDE LINES ── */
.app::before, .app::after { display: none !important; }
.side-label { display: none !important; }

/* ── HERO META SHOWN ── */
.hero-meta { display: flex !important; flex-direction: column; align-items: center; gap: 20px; }
/* ── ARCH GALLERY (Luxury Marble Version) ── */
.gallery-sec {
  background: var(--marble-white); /* Changed from black to white */
  padding: 120px 56px;
}

.gallery-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 60px;
}

.gallery-head-r {
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  font-weight: 300;
  color: var(--mid); /* Soft gray text */
  max-width: 280px;
  text-align: right;
  line-height: 1.8;
  letter-spacing: 0.05em;
}

.gallery-row {
  display: flex;
  gap: 16px; /* Increased gap for a cleaner look */
  align-items: flex-end;
}

.arch-wrap {
  position: relative;
  flex: 1;
  cursor: none;
  transition: flex .7s cubic-bezier(.16, 1, .3, 1);
  min-width: 0;
}

.arch-wrap:hover {
  flex: 2.2; /* Slightly less aggressive expansion for a smoother feel */
}

.arch {
  position: relative;
  overflow: hidden;
  border-radius: 999px;
  background: var(--soft-grey); /* Placeholder color for loading */
}

/* Height variations */
.arch-wrap:nth-child(1) .arch { height: 380px; }
.arch-wrap:nth-child(2) .arch { height: 480px; }
.arch-wrap:nth-child(3) .arch { height: 420px; }
.arch-wrap:nth-child(4) .arch { height: 520px; }

.arch img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  filter: brightness(1) saturate(0.8); /* Clean, natural colors instead of grayscale[cite: 1] */
  transition: filter .7s, transform .8s cubic-bezier(.16, 1, .3, 1);
}

.arch-wrap:hover .arch img {
  filter: brightness(1.05) saturate(1);
  transform: scale(1.05);
}

.arch-ov {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  /* Soft white fade at the bottom instead of heavy black[cite: 1] */
  background: linear-gradient(to top, rgba(255,255,255,0.9) 0%, transparent 40%);
}

.arch-border {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid rgba(0, 0, 0, 0.05); /* Very subtle dark border[cite: 1] */
  z-index: 3;
  pointer-events: none;
  transition: border-color .5s;
}

.arch-wrap:hover .arch-border {
  border-color: var(--gold-accent); /* Highlight with gold on hover[cite: 1] */
}

.arch-info {
  position: absolute;
  bottom: 30px;
  left: 20px;
  right: 20px;
  z-index: 4;
  opacity: 0;
  transform: translateY(10px);
  transition: all .5s cubic-bezier(.16, 1, .3, 1);
  text-align: center;
}

.arch-wrap:hover .arch-info {
  opacity: 1;
  transform: translateY(0);
}

.arch-role {
  font-family: 'Julius Sans One', sans-serif; /* Updated to luxury font[cite: 1] */
  font-size: 8px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--gold-accent); /* Changed from purple to gold[cite: 1] */
  margin-bottom: 8px;
}

.arch-name {
  font-family: 'Julius Sans One', sans-serif; /* Updated to luxury font[cite: 1] */
  font-size: 16px;
  font-weight: 400;
  color: var(--black);
  line-height: 1.2;
  letter-spacing: 0.1em;
}

.arch-btn {
  margin-top: 14px;
  font-family: 'Julius Sans One', sans-serif;
  font-size: 8px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--mid);
  background: none;
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 8px 18px;
  cursor: none;
  transition: all .35s;
  display: inline-block;
}

.arch-btn:hover {
  border-color: var(--gold-accent);
  color: var(--black);
  background: rgba(197, 160, 89, 0.05);
}

.arch-lbl {
  text-align: center;
  margin-top: 18px;
  font-family: 'Julius Sans One', sans-serif;
  font-size: 9px;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: var(--mid);
  transition: color .35s;
}

.arch-wrap:hover .arch-lbl {
  color: var(--gold-accent);
}

/* Decorative side bars to fill the 'plane' sides */
.app::before,
.app::after {
  content: '';
  position: fixed;
  top: 15%;
  bottom: 15%;
  width: 1px;
  background: rgba(0, 0, 0, 0.05); /* Subtle marble-vein line */
  z-index: 1;
}

.app::before { left: 40px; }
.app::after { right: 40px; }

/* Optional: Vertical text for the side */
.side-label {
  position: fixed;
  left: 20px;
  top: 50%;
  transform: rotate(-90deg) translateY(-50%);
  font-family: 'Julius Sans One', sans-serif;
  font-size: 8px;
  letter-spacing: 0.5em;
  text-transform: uppercase;
  color: var(--mid);
  opacity: 0.4;
}

/* ── TYPEWRITER TERMINAL ── */
.terminal{
  background:rgba(0,0,0,.92);border:1px solid rgba(255,255,255,.06);
  padding:32px 36px;position:relative;overflow:hidden;
}
.terminal::before{content:'';position:absolute;inset:0;
  background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(255,255,255,.01) 2px,rgba(255,255,255,.01) 4px);
  pointer-events:none}
.terminal-bar{display:flex;align-items:center;gap:8px;margin-bottom:18px}
.terminal-dot{width:10px;height:10px;border-radius:50%}
.terminal-txt{font-family:'Courier Prime',monospace;font-size:15px;color:var(--bone);
  line-height:1.8;white-space:pre-wrap;position:relative}
.terminal-cursor{display:inline-block;width:8px;height:15px;background:var(--purL);
  vertical-align:bottom;margin-left:2px;animation:blink 1s infinite}
.terminal-line{overflow:hidden;white-space:nowrap;border-right:none}
.terminal-label{font-family:'Courier Prime',monospace;font-size:10px;
  color:var(--purL);letter-spacing:.12em;margin-bottom:6px}

/* ── PROJECTS (Luxury List Version) ── */
.proj-sec {
  background: var(--marble-white);
  padding: 120px 56px;
}

.proj-row {
  display: grid;
  grid-template-columns: 80px 1fr 1fr 120px;
  align-items: center;
  gap: 40px;
  padding: 48px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08); /* Crisp dark line */
  cursor: none;
  position: relative;
  transition: all 0.4s cubic-bezier(.16,1,.3,1);
}

.proj-row:hover {
  padding-left: 20px;
  background: rgba(197, 160, 89, 0.03); /* Extremely subtle gold tint */
}

.proj-num {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 14px;
  color: var(--gold-accent); /* Numbers in gold */
  letter-spacing: 0.2em;
}

.proj-cat {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 8px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #7b35cc; /* Purple accent for categories */
  margin-bottom: 10px;
}

.proj-title {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 24px;
  font-weight: 400;
  color: var(--black);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.proj-desc {
  font-size: 13px;
  line-height: 1.8;
  color: var(--mid);
  max-width: 380px;
}

.proj-link {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 9px;
  letter-spacing: 0.2em;
  color: var(--black);
  text-decoration: none;
  border-bottom: 1px solid var(--gold-accent);
  padding-bottom: 4px;
  transition: 0.3s;
}

.proj-link:hover {
  color: #7b35cc;
  border-color: #7b35cc;
}

/* ── HOBBIES (Gallery Cards) ── */
.hob-sec {
  background: var(--soft-grey);
  padding: 120px 56px;
}

.hob-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px; /* Space between cards for airiness */
  margin-top: 60px;
}

.hob-card {
  background: var(--white);
  padding: 40px 30px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 10px 30px rgba(0,0,0,0.02);
  transition: all 0.4s ease;
}

.hob-card:hover {
  transform: translateY(-10px);
  border-color: var(--gold-accent);
  box-shadow: 0 20px 40px rgba(197, 160, 89, 0.1);
}

.hob-name {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 18px;
  color: var(--black);
  text-transform: uppercase;
  margin-bottom: 10px;
}

.hob-role {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 8px;
  letter-spacing: 0.3em;
  color: #7b35cc;
  margin-bottom: 30px;
}

.hob-list li {
  font-size: 12px;
  color: var(--mid);
  border-bottom: 1px solid #f0f0f0;
  padding: 12px 0;
}

/* ── BAND / QUOTE (Clean Break) ── */
.band {
  background: var(--marble-white);
  padding: 140px 0;
  text-align: center;
}

.band-img {
  filter: brightness(1.1) contrast(1.05); /* Brighten the band image */
  opacity: 0.15; /* Make it a very subtle background texture */
}

.band-q {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(24px, 4vw, 42px);
  font-weight: 400;
  color: var(--black);
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.5;
}

.band-rule {
  width: 60px;
  height: 2px;
  background: var(--gold-accent);
  margin: 40px auto;
}

.band-attr {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 10px;
  letter-spacing: 0.5em;
  color: #7b35cc;
  text-transform: uppercase;
}
/* ── RAVEN STRIP (The Centerpiece) ── */
.raven-strip {
  background: var(--marble-white);
  padding: 80px 56px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 60px;
  align-items: center;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.raven-img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 999px 999px 0 0;
  filter: brightness(1.05) contrast(1.02); /* Cleaned up from dark filter */
  border: 1px solid var(--gold-accent);
  transition: transform 0.6s ease;
}

.raven-img-wrap:hover .raven-img {
  transform: translateY(-5px);
}

.raven-q {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(18px, 2.5vw, 28px);
  font-weight: 400;
  color: var(--black);
  line-height: 1.6;
  margin-bottom: 20px;
}

.raven-attr {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 9px;
  letter-spacing: 0.5em;
  color: #7b35cc; /* Signature Purple */
}

/* ══════════════════════════════════════
   PAPER MANIFESTO SECTION
══════════════════════════════════════ */
.paper-sec {
  height: 250vh;
  background: var(--marble-white);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  position: relative;
}

.paper-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Ambient glow behind paper */
.paper-ambient {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(123,53,204,0.05) 0%, rgba(184,146,46,0.03) 40%, transparent 70%);
  pointer-events: none;
}

/* Shadow depth sheets */
.paper-shadow {
  position: absolute;
  width: 350px;
  height: 480px;
  background: rgba(184,146,46,0.04);
  border: 1px solid rgba(184,146,46,0.07);
  will-change: transform, opacity;
  transform-origin: center;
  border-radius: 1px;
}
.paper-shadow-2 {
  background: rgba(0,0,0,0.02);
  border-color: rgba(0,0,0,0.03);
}

/* Main paper */
.paper-element {
  position: relative;
  width: 350px;
  height: 480px;
  background: #fdfbf7;
  background-image: radial-gradient(#e1d7c6 0.5px, transparent 0.5px);
  background-size: 20px 20px;
  border: 1px solid rgba(0,0,0,0.06);
  box-shadow:
    0 2px 4px rgba(0,0,0,0.03),
    0 8px 24px rgba(0,0,0,0.07),
    0 32px 64px rgba(0,0,0,0.09);
  will-change: transform, opacity;
  transform-origin: center center;
  border-radius: 1px;
  overflow: visible;
  /* perspective applied directly on the element's parent via JS */
}

/* Torn top edge */
.paper-tear {
  position: absolute;
  top: -17px;
  left: -1px;
  right: -1px;
  height: 20px;
  pointer-events: none;
  z-index: 2;
}
.paper-tear svg {
  display: block;
  width: 100%;
  height: 20px;
}

/* Bottom fold corner */
.paper-fold-corner {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 0 28px 28px;
  border-color: transparent transparent rgba(220,210,195,0.8) transparent;
  z-index: 2;
}
.paper-fold-corner::after {
  content: '';
  position: absolute;
  bottom: -28px;
  right: 0;
  width: 0; height: 0;
  border-style: solid;
  border-width: 28px 28px 0 0;
  border-color: rgba(180,160,140,0.2) transparent transparent transparent;
}

.paper-content {
  padding: 50px 42px 44px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  position: relative;
  z-index: 1;
}

/* Label */
.paper-label {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 9px;
  letter-spacing: 0.5em;
  color: #7b35cc;
  text-transform: uppercase;
  margin-bottom: 26px;
  opacity: 0;
  transform: translateY(-6px);
  transition: opacity 0.5s 0.1s ease, transform 0.5s 0.1s ease;
}

/* Ink lines */
.paper-lines {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 26px;
  width: 100%;
}
.paper-line {
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(123,53,204,0.18), transparent);
  transform-origin: left center;
  transform: scaleX(0);
  transition: transform 0.6s cubic-bezier(.16,1,.3,1);
}
.paper-line:nth-child(2) { transition-delay: 0.08s; }
.paper-line:nth-child(3) { transition-delay: 0.16s; }

/* Quote text */
.paper-text {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: 20px;
  line-height: 1.75;
  color: #1a1a1a;
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.7s 0.3s ease, transform 0.7s 0.3s cubic-bezier(.16,1,.3,1);
}

.paper-divider {
  width: 28px;
  height: 1px;
  background: rgba(184,146,46,0.4);
  margin: 24px auto;
  opacity: 0;
  transition: opacity 0.4s 0.55s ease;
}

/* Wax seal */
.paper-seal-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.paper-seal {
  width: 46px;
  height: 46px;
  border: 1.5px solid var(--gold-accent);
  color: var(--gold-accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Julius Sans One', sans-serif;
  font-size: 11px;
  letter-spacing: 0.05em;
  background: radial-gradient(circle at 38% 38%, rgba(184,146,46,0.14), transparent 70%);
  position: relative;
  z-index: 1;
  opacity: 0;
  transform: scale(0.5) rotate(-15deg);
  transition: opacity 0.5s 0.65s ease, transform 0.6s 0.65s cubic-bezier(.34,1.56,.64,1);
}
.paper-seal-glow {
  position: absolute;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(184,146,46,0.18) 0%, transparent 70%);
  animation: sealPulse 3.2s ease-in-out infinite;
}
@keyframes sealPulse {
  0%,100% { transform: scale(0.9); opacity: 0.5; }
  50%      { transform: scale(1.5); opacity: 1; }
}

/* ── Ink-in state (JS toggles .paper-inked) ── */
.paper-inked .paper-label   { opacity: 1; transform: translateY(0); }
.paper-inked .paper-line    { transform: scaleX(1); }
.paper-inked .paper-text    { opacity: 1; transform: translateY(0); }
.paper-inked .paper-divider { opacity: 1; }
.paper-inked .paper-seal    { opacity: 1; transform: scale(1) rotate(0deg); }

/* Section label on side */
.paper-side-label {
  position: absolute;
  left: 48px;
  top: 50%;
  transform: rotate(-90deg) translateX(-50%);
  font-family: 'Julius Sans One', sans-serif;
  font-size: 8px;
  letter-spacing: 0.5em;
  color: rgba(0,0,0,0.18);
  text-transform: uppercase;
  white-space: nowrap;
  transform-origin: left center;
}

/* ══════════════════════════════════════
   FLYING PAPERS (hover on arch cards)
══════════════════════════════════════ */
.arch-wrap { isolation: isolate; }

.flying-papers {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 20;
  overflow: visible;
}

.fp {
  position: absolute;
  width: 44px;
  height: 58px;
  background: #fdfbf7;
  background-image: radial-gradient(#e8dfd0 0.4px, transparent 0.4px);
  background-size: 8px 8px;
  border: 1px solid rgba(0,0,0,0.07);
  box-shadow: 0 4px 14px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.08);
  opacity: 0;
  transform-origin: center;
  /* lines on the mini paper */
}
.fp::before {
  content: '';
  position: absolute;
  top: 10px; left: 6px; right: 6px;
  height: 1px;
  background: rgba(123,53,204,0.15);
  box-shadow: 0 6px 0 rgba(123,53,204,0.1), 0 12px 0 rgba(123,53,204,0.07), 0 18px 0 rgba(123,53,204,0.05);
}
.fp::after {
  content: '';
  position: absolute;
  bottom: 0; right: 0;
  width: 10px; height: 10px;
  border-style: solid;
  border-width: 0 0 10px 10px;
  border-color: transparent transparent rgba(210,195,175,0.7) transparent;
}

/* Each paper gets its own orbit keyframe via inline style vars */
@keyframes orbit0 { 0%{transform:rotate(0deg)   translateX(var(--r)) rotate(0deg)   rotateY(0deg)   scale(1)}   50%{transform:rotate(180deg)  translateX(calc(var(--r)*1.1)) rotate(-180deg)  rotateY(180deg) scale(0.8)} 100%{transform:rotate(360deg)  translateX(var(--r)) rotate(-360deg)  rotateY(360deg) scale(1)} }
@keyframes orbit1 { 0%{transform:rotate(90deg)  translateX(var(--r)) rotate(-90deg)  rotateY(0deg)   scale(0.9)} 50%{transform:rotate(270deg) translateX(calc(var(--r)*1.15)) rotate(-270deg) rotateY(180deg) scale(1.1)} 100%{transform:rotate(450deg) translateX(var(--r)) rotate(-450deg) rotateY(360deg) scale(0.9)} }
@keyframes orbit2 { 0%{transform:rotate(180deg) translateX(var(--r)) rotate(-180deg) rotateY(0deg)   scale(1.1)} 50%{transform:rotate(360deg) translateX(calc(var(--r)*0.9))  rotate(-360deg) rotateY(180deg) scale(0.85)} 100%{transform:rotate(540deg) translateX(var(--r)) rotate(-540deg) rotateY(360deg) scale(1.1)} }
@keyframes orbit3 { 0%{transform:rotate(270deg) translateX(var(--r)) rotate(-270deg) rotateY(0deg)   scale(0.85)} 50%{transform:rotate(450deg) translateX(calc(var(--r)*1.2))  rotate(-450deg) rotateY(180deg) scale(1)} 100%{transform:rotate(630deg) translateX(var(--r)) rotate(-630deg) rotateY(360deg) scale(0.85)} }
@keyframes orbit4 { 0%{transform:rotate(45deg)  translateX(var(--r)) rotate(-45deg)  rotateY(0deg)   scale(1)}   50%{transform:rotate(225deg) translateX(calc(var(--r)*1.05)) rotate(-225deg) rotateY(180deg) scale(0.9)} 100%{transform:rotate(405deg) translateX(var(--r)) rotate(-405deg) rotateY(360deg) scale(1)} }
@keyframes orbit5 { 0%{transform:rotate(225deg) translateX(var(--r)) rotate(-225deg) rotateY(0deg)   scale(0.95)} 50%{transform:rotate(405deg) translateX(calc(var(--r)*1.1))  rotate(-405deg) rotateY(180deg) scale(1.1)} 100%{transform:rotate(585deg) translateX(var(--r)) rotate(-585deg) rotateY(360deg) scale(0.95)} }

.fp-active {
  animation-play-state: running !important;
  opacity: 1 !important;
  transition: opacity 0.4s ease;
}

/* ══════════════════════════════════════
   PROFILE PAGE — ALWAYS-ORBITING PAPERS
══════════════════════════════════════ */
.pf-img-wrap {
  position: relative;
  isolation: isolate;
  overflow: visible !important;
}

.pf-flying-papers {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 10;
  overflow: visible;
}

.pf-fp {
  position: absolute;
  top: 50%; left: 50%;
  width: 52px; height: 68px;
  margin-top: -34px; margin-left: -26px;
  background: #fdfbf7;
  background-image: radial-gradient(#e8dfd0 0.4px, transparent 0.4px);
  background-size: 8px 8px;
  border: 1px solid rgba(0,0,0,0.08);
  box-shadow: 0 6px 20px rgba(0,0,0,0.13), 0 1px 4px rgba(0,0,0,0.07);
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  transform-origin: center;
}
.pf-fp::before {
  content: '';
  position: absolute;
  top: 12px; left: 7px; right: 7px; height: 1px;
  background: rgba(123,53,204,0.18);
  box-shadow: 0 7px 0 rgba(123,53,204,0.12), 0 14px 0 rgba(123,53,204,0.08), 0 21px 0 rgba(123,53,204,0.05), 0 28px 0 rgba(184,146,46,0.1);
}
.pf-fp::after {
  content: '';
  position: absolute;
  bottom: 0; right: 0;
  border-style: solid;
  border-width: 0 0 13px 13px;
  border-color: transparent transparent rgba(210,195,175,0.75) transparent;
}

/* 8 papers, each with different orbit */
@keyframes pfOrbit0 { from{transform:rotate(0deg)   translateX(160px) rotate(0deg)   rotateY(0deg)}   to{transform:rotate(360deg)  translateX(160px) rotate(-360deg)  rotateY(720deg)}  }
@keyframes pfOrbit1 { from{transform:rotate(45deg)  translateX(190px) rotate(-45deg)  rotateY(90deg)}  to{transform:rotate(405deg) translateX(190px) rotate(-405deg) rotateY(810deg)} }
@keyframes pfOrbit2 { from{transform:rotate(90deg)  translateX(140px) rotate(-90deg)  rotateY(180deg)} to{transform:rotate(450deg) translateX(140px) rotate(-450deg) rotateY(900deg)} }
@keyframes pfOrbit3 { from{transform:rotate(135deg) translateX(210px) rotate(-135deg) rotateY(270deg)} to{transform:rotate(495deg) translateX(210px) rotate(-495deg) rotateY(990deg)} }
@keyframes pfOrbit4 { from{transform:rotate(180deg) translateX(170px) rotate(-180deg) rotateY(0deg)}   to{transform:rotate(540deg) translateX(170px) rotate(-540deg) rotateY(720deg)}  }
@keyframes pfOrbit5 { from{transform:rotate(225deg) translateX(200px) rotate(-225deg) rotateY(90deg)}  to{transform:rotate(585deg) translateX(200px) rotate(-585deg) rotateY(810deg)} }
@keyframes pfOrbit6 { from{transform:rotate(270deg) translateX(150px) rotate(-270deg) rotateY(180deg)} to{transform:rotate(630deg) translateX(150px) rotate(-630deg) rotateY(900deg)} }
@keyframes pfOrbit7 { from{transform:rotate(315deg) translateX(185px) rotate(-315deg) rotateY(270deg)} to{transform:rotate(675deg) translateX(185px) rotate(-675deg) rotateY(990deg)} }

/* ══════════════════════════════════════
   CONTACT — FLOATING LETTER PAPERS
══════════════════════════════════════ */
.contact-letter-wrap {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}
.c-letter {
  position: absolute;
  width: 56px; height: 72px;
  background: #fdfbf7;
  background-image: radial-gradient(#e8dfd0 0.4px, transparent 0.4px);
  background-size: 10px 10px;
  border: 1px solid rgba(0,0,0,0.06);
  box-shadow: 0 8px 24px rgba(0,0,0,0.1), 0 2px 6px rgba(0,0,0,0.06);
  animation: letterFloat linear infinite;
  opacity: 0;
}
.c-letter::before {
  content: '';
  position: absolute;
  top: 14px; left: 8px; right: 8px; height: 1px;
  background: rgba(123,53,204,0.15);
  box-shadow: 0 8px 0 rgba(123,53,204,0.1), 0 16px 0 rgba(123,53,204,0.07), 0 24px 0 rgba(123,53,204,0.05);
}
.c-letter::after {
  content: '';
  position: absolute;
  bottom: 0; right: 0;
  border-style: solid;
  border-width: 0 0 14px 14px;
  border-color: transparent transparent rgba(210,195,175,0.7) transparent;
}
@keyframes letterFloat {
  0%   { transform: translateY(110%) rotate(var(--lr)) scale(0.7); opacity:0; }
  8%   { opacity: 0.85; }
  88%  { opacity: 0.85; }
  100% { transform: translateY(-110vh) rotate(calc(var(--lr) + var(--lspin))) scale(0.9); opacity:0; }
}

/* ══════════════════════════════════════
   MAGIC CURSOR TRAIL (sparkles)
══════════════════════════════════════ */
.spark {
  position: fixed;
  pointer-events: none;
  z-index: 99999;
  border-radius: 50%;
  transform: translate(-50%,-50%) scale(1);
  animation: sparkLife 0.9s ease forwards;
}
@keyframes sparkLife {
  0%   { opacity:1; transform:translate(-50%,-50%) scale(1); }
  100% { opacity:0; transform:translate(calc(-50% + var(--sx)), calc(-50% + var(--sy))) scale(0); }
}

/* ══════════════════════════════════════
   FLOATING BACKGROUND RUNES
══════════════════════════════════════ */
.rune {
  position: fixed;
  pointer-events: none;
  z-index: 1;
  font-family: 'Playfair Display', serif;
  font-size: 13px;
  color: rgba(123,53,204,0.07);
  letter-spacing: 0.05em;
  animation: runeRise linear infinite;
  user-select: none;
  will-change: transform, opacity;
}
@keyframes runeRise {
  0%   { transform: translateY(0) rotate(0deg); opacity:0; }
  8%   { opacity:1; }
  92%  { opacity:1; }
  100% { transform: translateY(-100vh) rotate(20deg); opacity:0; }
}

/* ══════════════════════════════════════
   INK SPLATTER on click
══════════════════════════════════════ */
.ink {
  position: fixed;
  pointer-events: none;
  z-index: 99998;
  border-radius: 50%;
  transform: translate(-50%,-50%) scale(0);
  animation: inkBloom 0.7s cubic-bezier(.16,1,.3,1) forwards;
}
@keyframes inkBloom {
  0%   { transform:translate(-50%,-50%) scale(0); opacity:0.5; }
  55%  { transform:translate(-50%,-50%) scale(1); opacity:0.2; }
  100% { transform:translate(-50%,-50%) scale(1.6); opacity:0; }
}

/* ══════════════════════════════════════
   SECTION SHIMMER — golden line sweeps across on scroll reveal
══════════════════════════════════════ */
.shimmer-sweep {
  position: absolute;
  top: 0; left: -100%; width: 60%; height: 100%;
  background: linear-gradient(90deg, transparent 0%, rgba(184,146,46,0.06) 50%, transparent 100%);
  pointer-events: none;
  z-index: 0;
  animation: sweepOnce 1.2s ease forwards;
}
@keyframes sweepOnce {
  from { left: -60%; }
  to   { left: 110%; }
}

/* ══════════════════════════════════════
   HERO PARALLAX
══════════════════════════════════════ */
.hero-bg-img {
  will-change: transform;
  transition: transform 0.05s linear, opacity 0.6s ease;
}
.band-img, .about-img {
  transition: opacity 0.6s ease;
}
.hero-txt {
  will-change: transform;
  transition: transform 0.08s linear;
}

/* ══════════════════════════════════════
   MAGNETIC BUTTON BASE
══════════════════════════════════════ */
.mag {
  display: inline-block;
  transition: transform 0.4s cubic-bezier(.16,1,.3,1);
  will-change: transform;
}

/* ══════════════════════════════════════
   PAGE TRANSITION — INK WASH
══════════════════════════════════════ */
.ink-wash {
  position: fixed;
  inset: 0;
  z-index: 99990;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.ink-wash-circle {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: radial-gradient(circle at center,
    #0a0208 0%,
    #120a1e 40%,
    #1a0a2a 70%,
    rgba(26,10,42,0) 100%
  );
  transform: scale(0);
  opacity: 0;
}
.ink-wash.entering .ink-wash-circle {
  animation: inkWashIn 0.55s cubic-bezier(.4,0,.2,1) forwards;
}
.ink-wash.exiting .ink-wash-circle {
  animation: inkWashOut 0.45s cubic-bezier(.4,0,.2,1) forwards;
}
@keyframes inkWashIn {
  0%   { transform: scale(0);   opacity: 1; }
  100% { transform: scale(120); opacity: 1; }
}
@keyframes inkWashOut {
  0%   { transform: scale(120); opacity: 1; }
  100% { transform: scale(0);   opacity: 0; }
}

/* ── SPOTLIGHT (dark sections) ── */
.spotlight {
  position: fixed;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 3;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, rgba(184,146,46,0.04) 0%, transparent 70%);
  transition: opacity 0.4s;
  will-change: transform;
}
  background: var(--white);
  padding: 120px 56px;
}

.ml-card {
  padding: 50px 40px;
  border: 1px solid #f0f0f0;
  background: transparent;
  transition: all 0.5s cubic-bezier(.16,1,.3,1);
}

.ml-card:hover {
  background: var(--marble-white);
  border-color: var(--gold-accent);
  transform: translateY(-8px);
}

.ml-year {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 9px;
  letter-spacing: 0.4em;
  color: #7b35cc;
  margin-bottom: 16px;
}

.ml-title {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 20px;
  color: var(--black);
  margin-bottom: 15px;
  text-transform: uppercase;
}

.ml-desc {
  font-size: 13px;
  line-height: 1.8;
  color: var(--mid);
}

/* ── ABOUT (The Collective Story) ── */
.about-img {
  height: 600px;
  filter: brightness(1.05); /* Removed grayscale for luxury look */
  border-radius: 999px 999px 0 0;
  border: 1px solid var(--gold-accent);
}

.about-txt {
  font-size: 16px;
  line-height: 2;
  color: var(--black);
  font-weight: 300;
}

.about-stat {
  border-left: 1px solid var(--gold-accent);
  padding-left: 20px;
}

.about-n {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 52px;
  color: var(--black);
}

.about-n span {
  color: #7b35cc; /* Purple number accents */
}

/* ── CONTACT (Minimalist Inquiries) ── */
.c-field {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 12px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  color: var(--black);
  padding: 20px 0;
}

.c-field:focus {
  border-color: #7b35cc;
}

.c-sub {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 10px;
  letter-spacing: 0.3em;
  color: var(--black);
  border: 1px solid var(--black);
  padding: 15px 40px;
  background: transparent;
}

.c-sub:hover {
  background: var(--black);
  color: var(--white);
}

.c-info-lbl {
  font-family: 'Julius Sans One', sans-serif;
  color: #7b35cc;
}

.c-info-val {
  font-size: 15px;
  color: var(--black);
}

/* ── THING ── */
.thing-fixed{position:fixed;bottom:44px;right:44px;z-index:9000;
  display:flex;flex-direction:column;align-items:center;gap:3px;
  animation:fadeIn 1.5s 1s both;cursor:none;
  filter:drop-shadow(0 5px 18px rgba(123,53,204,.22))}
.t-hand{width:52px;height:36px;position:relative;transform-origin:bottom center}
.t-hand.snap{animation:thingSnap .45s cubic-bezier(.16,1,.3,1) forwards}
.t-palm{width:42px;height:28px;background:linear-gradient(135deg,#f0e0c0,#d8b880,#c8a060);
  border-radius:8px 12px 8px 8px;position:absolute;bottom:0;left:4px;
  box-shadow:0 4px 14px rgba(0,0,0,.35)}
.t-f{position:absolute;background:linear-gradient(to top,#d0a870,#e8cc98);border-radius:3px 3px 1px 1px}
.t-f1{width:8px;height:18px;top:-17px;left:4px;transform:rotate(-4deg);animation:floatGent 2.4s 0s ease-in-out infinite}
.t-f2{width:9px;height:22px;top:-21px;left:13px;transform:rotate(-1deg);animation:floatGent 2.4s .15s ease-in-out infinite}
.t-f3{width:9px;height:19px;top:-18px;left:23px;transform:rotate(2deg);animation:floatGent 2.4s .3s ease-in-out infinite}
.t-f4{width:8px;height:15px;top:-14px;left:32px;transform:rotate(6deg);animation:floatGent 2.4s .45s ease-in-out infinite}
.t-thumb{width:7px;height:13px;bottom:6px;left:-5px;transform:rotate(-40deg);border-radius:3px;
  background:linear-gradient(to top,#c08840,#dcb880);position:absolute}
.t-arm{width:10px;height:58px;background:linear-gradient(to top,#c8a060,#e0c090,#f0e0c0);
  border-radius:5px 5px 2px 2px;margin:0 auto}
.t-lbl{font-size:7px;font-weight:300;letter-spacing:.28em;text-transform:uppercase;color:var(--ash);margin-top:4px}
.thing-popup{position:fixed;bottom:130px;right:44px;z-index:9001;
  background:rgba(0,0,0,.95);border:1px solid rgba(123,53,204,.3);
  padding:13px 18px;max-width:210px;line-height:1.6;
  font-family:'Courier Prime',monospace;font-size:12px;font-style:italic;color:var(--bone);
  animation:fadeIn .4s ease;box-shadow:0 8px 28px rgba(123,53,204,.18)}

/* ── FOOTER ── */
.footer{
  background:var(--black);
  padding:36px 56px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  border-top:1px solid rgba(255,255,255,.05)
  }

.footer-brand{
font-family:'Playfair Display',serif;
font-size:15px;font-weight:700;
color:var(--white);letter-spacing:.04em
}

.footer-sub{
font-size:8px;
font-weight:300;
letter-spacing:.32em;
text-transform:uppercase;
color:var(--mist);margin-top:3px
}

.footer-copy{
font-size:10px;
font-weight:300;
color:var(--ash)
}

.footer-links{
display:flex;
gap:26px
}

.footer-links a{
font-size:8px;
font-weight:300;
letter-spacing:.22em;
text-transform:uppercase;

color:var(--ash);
text-decoration:none;
transition:color .3s;cursor:none
}
.footer-links a:hover{color:var(--purL)}

/* ── PROFILE NAV (Luxury Marble Version) ── */
.pf-nav {
  position: sticky;
  top: 0;
  z-index: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 56px;
  background: rgba(255, 255, 255, 0.9); /* White marble glassmorphism */
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.pf-logo-n {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 15px;
  font-weight: 400;
  color: var(--black);
  letter-spacing: 0.2em;
}

.pf-back {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 9px;
  letter-spacing: 0.2em;
  color: var(--black);
  background: none;
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 10px 24px;
  transition: all 0.35s;
}

.pf-back:hover {
  border-color: var(--gold-accent);
  color: var(--gold-accent);
  background: rgba(197, 160, 89, 0.05);
}

/* ── SOCIAL LINKS ── */
.social-links { display:flex; gap:14px; margin-left:260px; margin-top:20px; align-items:center; }
.social-link { display:flex; align-items:center; justify-content:center; width:40px; height:40px; border-radius:50%; border:1px solid rgba(123,53,204,0.3); color:var(--black); text-decoration:none; font-size:16px; transition:all 0.3s cubic-bezier(.16,1,.3,1); background:transparent; }
.social-link:hover { background:#7b35cc; border-color:#7b35cc; color:#fff; transform:translateY(-3px); }
body.dark .social-link { border-color:rgba(201,160,240,0.3); color:#f0ede8; }
body.dark .social-link:hover { background:#7b35cc; color:#fff; }

/* ── CONTACT SOCIAL ROW ── */
.c-social-lbl { font-family:'Julius Sans One',sans-serif; font-size:9px; letter-spacing:0.4em; color:var(--mist); text-transform:uppercase; margin:24px 0 12px; }
.c-social-row { display:flex; flex-wrap:wrap; gap:10px; }
.c-social-btn { display:flex; align-items:center; gap:8px; padding:10px 16px; border:1px solid var(--ash); border-radius:2px; text-decoration:none; font-family:'Julius Sans One',sans-serif; font-size:9px; letter-spacing:0.3em; text-transform:uppercase; color:var(--black); transition:all 0.3s ease; background:transparent; }
.c-social-btn:hover { background:#7b35cc; border-color:#7b35cc; color:#fff; }
body.dark .c-social-btn { border-color:rgba(255,255,255,0.1); color:#f0ede8; }
body.dark .c-social-btn:hover { background:#7b35cc; border-color:#7b35cc; }

/* ── DOWNLOAD RESUME ── */
.pf-download { display:inline-flex; align-items:center; gap:8px; margin-top:20px; padding:12px 24px; border:1px solid var(--gold-accent); color:var(--gold-accent); font-family:'Julius Sans One',sans-serif; font-size:9px; letter-spacing:0.35em; text-transform:uppercase; text-decoration:none; border-radius:2px; transition:all 0.3s ease; background:transparent; cursor:pointer; }
.pf-download:hover { background:var(--gold-accent); color:#fff; }
body.dark .pf-download { border-color:#d4af37; color:#d4af37; }
body.dark .pf-download:hover { background:#d4af37; color:#0d0d0f; }

/* ── PROFILE SUBNAV ── */
.pf-subnav { position:sticky; top:60px; z-index:100; background:var(--marble-white); border-bottom:1px solid var(--ash); display:flex; gap:0; overflow-x:auto; scrollbar-width:none; }
.pf-subnav::-webkit-scrollbar { display:none; }
.pf-subnav-link { font-family:'Julius Sans One',sans-serif; font-size:9px; letter-spacing:0.35em; text-transform:uppercase; color:var(--mist); padding:16px 20px; border-bottom:2px solid transparent; white-space:nowrap; cursor:pointer; transition:all 0.2s; background:none; border-top:none; border-left:none; border-right:none; }
.pf-subnav-link:hover { color:var(--black); }
.pf-subnav-link.act { color:#7b35cc; border-bottom-color:#7b35cc; }
body.dark .pf-subnav { background:#0d0d0f; border-color:rgba(255,255,255,0.06); }
body.dark .pf-subnav-link:hover { color:#f0ede8; }
body.dark .pf-subnav-link.act { color:#c9a0f0; border-bottom-color:#c9a0f0; }

/* ── ACCORDION ── */
.accordion-item { border-bottom:1px solid var(--ash); }
.accordion-header { display:flex; justify-content:space-between; align-items:center; padding:20px 0; cursor:pointer; font-family:'Julius Sans One',sans-serif; font-size:10px; letter-spacing:0.4em; text-transform:uppercase; color:var(--mist); background:none; border:none; width:100%; text-align:left; transition:color 0.2s; }
.accordion-header:hover { color:var(--black); }
.accordion-arrow { font-size:12px; transition:transform 0.3s cubic-bezier(.16,1,.3,1); display:inline-block; }
.accordion-arrow.open { transform:rotate(180deg); }
.accordion-body { overflow:hidden; max-height:0; transition:max-height 0.45s cubic-bezier(.16,1,.3,1), padding 0.3s; }
.accordion-body.open { max-height:1000px; padding-bottom:24px; }
body.dark .accordion-item { border-color:rgba(255,255,255,0.07); }
body.dark .accordion-header { color:var(--mist); }
body.dark .accordion-header:hover { color:#f0ede8; }

/* ── PROFILE HERO ── */
.pf-hero {
  position: relative;
  height: 90vh;
  background: var(--marble-white);
  display: grid;
  /* Change from 1fr 1fr to this: */
  grid-template-columns: 0.8fr 1.2fr; 
  align-items: center; /* Vertically centers the name and image */
  overflow: hidden;
}
.pf-img-wrap {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: 56px; /* Pushes image away from the left edge */
}

.pf-img {
  width: 100%;
  height: 80%;
  object-fit: contain;
  transition: transform 0.8s ease, opacity 0.5s ease;
}
.pf-img-ov {
  position: absolute;
  inset: 0;
  /* Fade into white instead of black */
  background: linear-gradient(to right, transparent 60%, var(--marble-white) 100%),
              linear-gradient(to top, var(--marble-white) 0%, transparent 20%);
}

.pf-name {
  font-family: 'Julius Sans One', sans-serif;
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 400;
  color: var(--black);
  line-height: 1.1;
  text-transform: uppercase;
  margin-bottom: 30px;
}

.pf-char {
  color: #7b35cc; /* Signature Purple */
  font-family: 'Julius Sans One', sans-serif;
}

.pf-char::before { background: #7b35cc; }

/* ── BODY & CONTENT ── */
.pf-lbl {
  font-family: 'Julius Sans One', sans-serif;
  color: var(--gold-accent);
  border-bottom: 1px solid #f0f0f0;
}

.pf-lbl::before { background: var(--gold-accent); }

.pf-about {
  color: var(--black);
  font-size: 16px;
  line-height: 2;
  font-weight: 300;
}

/* ── TAGS & SKILLS (Gold & White) ── */
.pf-hob, .pf-skill {
  font-family: 'Julius Sans One', sans-serif;
  background: var(--white);
  border: 1px solid #eeeeee;
  color: var(--mid);
  padding: 10px 20px;
}

.pf-hob:hover, .pf-skill:hover {
  border-color: var(--gold-accent);
  color: var(--black);
  box-shadow: 0 5px 15px rgba(197, 160, 89, 0.1);
}

/* ── PROJECTS & WORK (High Contrast List) ── */
.pf-proj, .pf-work-item {
  border-bottom: 1px solid #f0f0f0;
  background: transparent;
  padding: 30px 0;
}

.pf-proj-title, .pf-work-role {
  font-family: 'Julius Sans One', sans-serif;
  color: var(--black);
  text-transform: uppercase;
  font-size: 18px;
}

.pf-work-co { color: #7b35cc; font-family: 'Julius Sans One', sans-serif; }

.pf-proj-fig {
  border: 1px solid var(--gold-accent);
  color: var(--gold-accent);
  font-family: 'Julius Sans One', sans-serif;
}

.pf-proj-fig:hover {
  background: var(--gold-accent);
  color: var(--white);
}

/* ── THE "OTHERS" SECTION (Team Circle) ── */
.pf-other {
  background: var(--white);
  border: 1px solid #f0f0f0;
}

.pf-other:hover {
  border-color: var(--gold-accent);
  background: var(--marble-white);
}

.pf-other-name {
  font-family: 'Julius Sans One', sans-serif;
  color: var(--black);
  text-transform: uppercase;
  font-size: 13px;
}

/* ── CTA SECTION ── */
.pf-cta {
  background: var(--soft-grey);
  border-top: 1px solid #eeeeee;
}

.pf-cta::before {
  background: radial-gradient(ellipse at 60% 50%, rgba(197, 160, 89, 0.08), transparent 70%);
}

.pf-cta-txt {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  color: var(--black);
}

.pf-cta-btn {
  font-family: 'Julius Sans One', sans-serif;
  border: 1px solid var(--black);
  color: var(--black);
}

.pf-cta-btn:hover {
  background: var(--black);
  color: var(--white);
}

/* ══════════════════════════════════════
   RESPONSIVE — TABLET (max 900px)
══════════════════════════════════════ */
@media(max-width:900px){
  .nav,.pf-nav           { padding:16px 20px }
  .nav-links             { display:none }
  .nav-name              { font-size:11px }
  .nav-cta               { font-size:9px; padding:8px 14px }

  .hero                  { padding:0 20px 80px; align-items:flex-end }
  .hero-h                { font-size:clamp(36px,10vw,72px); letter-spacing:0.08em, margin-top:50px; }
  .hero-flower           { display:none }
  .hero-meta             { padding:20px 24px; max-width:100% }
  .hero-meta-txt         { font-size:13px }

  .sec                   { padding:72px 22px }
  .sec-h                 { font-size:clamp(32px,8vw,56px) }

  .gallery-row           { overflow-x:auto; gap:10px; padding-bottom:16px; flex-wrap:nowrap }
  .arch-wrap             { flex:0 0 160px }
  .arch                  { height:240px }

  .proj-row              { grid-template-columns:1fr; gap:12px; padding:20px 0 }
  .hob-grid              { grid-template-columns:1fr 1fr }
  .ml-grid               { grid-template-columns:1fr }
  .about-inner,
  .contact-inner         { grid-template-columns:1fr; gap:40px }

  .pf-hero               { grid-template-columns:1fr; height:auto }
  .pf-img-wrap           { height:360px }
  .pf-txt                { padding:32px 20px }
  .pf-body               { padding:48px 20px }
  .pf-cc-grid,
  .pf-others,
  .pf-personal-grid      { grid-template-columns:1fr }
  .pf-cta                { flex-direction:column; gap:20px; padding:56px 20px }

  .paper-sec             { height:180vh }
  .paper-element         { width:280px; height:380px }
  .paper-shadow          { width:280px; height:380px }

  .footer                { flex-direction:column; gap:12px; text-align:center; padding:24px 20px }
  .crystal               { bottom:16px; left:16px; width:48px; height:48px }
  .thing-fixed           { bottom:16px; right:16px }
  .dark-toggle           { bottom:80px; left:16px; width:38px; height:38px; font-size:15px }
  .band                  { height:260px }

  .paper-sculpture       { display:none }
  .gate-pillar           { display:none }
}

/* ══════════════════════════════════════
   RESPONSIVE — MOBILE (max 480px)
══════════════════════════════════════ */
@media(max-width:480px){
  .nav,.pf-nav           { padding:14px 16px }
  .nav-name              { font-size:10px; letter-spacing:0.2em }
  .nav-cta               { display:none }

  .hero                  { padding:0 16px 72px }
  .hero-h                { font-size:clamp(28px,11vw,52px); letter-spacing:0.05em }
  .hero-meta             { padding:16px 18px }
  .hero-meta-txt         { font-size:12px; line-height:1.7 }

  .sec                   { padding:56px 16px }
  .sec-h                 { font-size:clamp(26px,9vw,44px) }
  .gallery-head          { flex-direction:column; gap:16px }
  .gallery-row           { gap:8px }
  .arch-wrap             { flex:0 0 140px }
  .arch                  { height:200px }
  .arch-name             { font-size:11px }
  .arch-role             { font-size:8px }

  .paper-element         { width:240px; height:320px }
  .paper-shadow          { width:240px; height:320px }
  .paper-text            { font-size:16px }

  .ml-card               { padding:32px 20px }
  .pf-img-wrap           { height:280px }
  .pf-name               { font-size:clamp(24px,8vw,40px) }

  .contact-inner         { grid-template-columns:1fr }
  .c-field               { padding:14px 16px; font-size:13px }

  .hob-grid              { grid-template-columns:1fr }
  .footer                { padding:20px 16px; font-size:11px }

  .crystal               { display:none }
  .thing-fixed           { display:none }
  .dark-toggle           { bottom:20px; left:16px }
  .scroll-paper          { display:none }
}

/* ══════════════════════════════════════
   MOBILE NAV HAMBURGER
══════════════════════════════════════ */
.nav-hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: 4px;
  background: none;
  border: none;
}
.nav-hamburger span {
  display: block;
  width: 22px; height: 1px;
  background: var(--black);
  transition: all 0.3s ease;
}
.nav-mobile-menu {
  display: none;
  position: fixed;
  inset: 0;
  background: var(--marble-white);
  z-index: 9998;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 36px;
}
.nav-mobile-menu.open { display:flex }
.nav-mobile-menu a {
  font-family: 'Julius Sans One', sans-serif;
  font-size: 13px;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: var(--black);
  text-decoration: none;
}
.nav-mobile-close {
  position: absolute;
  top: 24px; right: 24px;
  background: none; border: none;
  font-size: 24px; color: var(--black);
  cursor: pointer;
}
body.dark .nav-mobile-menu { background: #0d0d0f }
body.dark .nav-mobile-menu a { color: #f0ede8 }
body.dark .nav-hamburger span { background: #f0ede8 }
body.dark .nav-mobile-close { color: #f0ede8 }

@media(max-width:900px){
  .nav-hamburger { display:flex }
}

.statue-center {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  height: 85vh; /* Large presence */
  z-index: 2; /* In front of text */
  filter: drop-shadow(0 20px 50px rgba(0,0,0,0.15));
}

.gothic-header {
  font-family: 'Playfair Display', serif; /* Use a Blackletter font if you import one */
  font-weight: 900;
  font-size: clamp(40px, 8vw, 120px);
  color: rgba(0, 0, 0, 0.05); /* Ghostly subtle gothic lettering */
  text-transform: uppercase;
  letter-spacing: -0.02em;
  line-height: 0.8;
}

`;

// ── KINETIC 3D SCROLL RAVEN ────────────────────────────────────
const ScrollRaven = ({ isTransitioning }) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
      
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on mount to set initial position
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 1. Zoom Logic: translateZ creates the 3D depth
  const zoomZ = Math.sin(scrollProgress * Math.PI * 2) * 250; 
  
  // 2. Vertical Drift: Follows the scroll but slightly slower (parallax)
  const driftY = scrollProgress * 50; 

  return (
    <div style={{
      position: 'fixed',
      top: '40%', 
      right: '5%', 
      zIndex: 50,  
      pointerEvents: 'none',
      perspective: '1200px', 
      transformStyle: 'preserve-3d',
    }}>
      <div style={{
        transform: isTransitioning 
          ? `translate3d(100vw, -100vh, 500px) rotate(45deg)` 
          : `translate3d(0, ${driftY}px, ${zoomZ}px) rotate(${-10 + (scrollProgress * 20)}deg)`,
        opacity: isTransitioning ? 0.5 : 0.1, // Keep it subtle for a minimalist look
        transition: isTransitioning 
          ? 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)' 
          : 'transform 0.3s ease-out', // Smooth "following" feel
        filter: 'drop-shadow(0 0 30px rgba(123, 53, 204, 0.3))'
      }}>
        {/* Your Custom Raven SVG */}
        <svg width="300" height="300" viewBox="0 0 100 100" style={{ fill: '#7b35cc' }}>
          <path d="M50 10 L35 35 L10 40 L30 55 L25 85 L50 70 L75 85 L70 55 L90 40 L65 35 Z" />
          <circle cx="50" cy="45" r="3" fill="#b48be8" />
        </svg>
      </div>
    </div>
  );
};

// ── TYPEWRITER HOOK ────────────────────────────────────────────
function useTypewriter(text, speed = 38, startDelay = 0) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed(""); setDone(false);
    let i = 0;
    const t = setTimeout(() => {
      const iv = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) { clearInterval(iv); setDone(true); }
      }, speed);
      return () => clearInterval(iv);
    }, startDelay);
    return () => clearTimeout(t);
  }, [text, speed, startDelay]);
  return { displayed, done };
}

// ── FADE-UP HOOK ──────────────────────────────────────────────
function useFadeUp(ref) {
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("v"); obs.disconnect(); }
    }, { threshold: 0.07 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
}
function Fade({ children, delay = 0, style = {} }) {
  const ref = useRef(null); useFadeUp(ref);
  return <div ref={ref} className="fu" style={{ transitionDelay:`${delay}ms`, ...style }}>{children}</div>;
}

// ── CURSOR + HANDPRINTS ───────────────────────────────────────
function Cursor({ onSnap }) {
  const ring = useRef(null), dot = useRef(null);
  const [prints, setPrints] = useState([]);
  useEffect(() => {
    const mv = e => {
      if (ring.current) { ring.current.style.left = e.clientX+"px"; ring.current.style.top = e.clientY+"px"; }
      if (dot.current)  { dot.current.style.left  = e.clientX+"px"; dot.current.style.top  = e.clientY+"px"; }
    };
    const cl = e => {
      const id = Date.now();
      setPrints(p => [...p, { id, x: e.clientX - 20, y: e.clientY - 20 }]);
      setTimeout(() => setPrints(p => p.filter(x => x.id !== id)), 1900);
    };
    window.addEventListener("mousemove", mv);
    window.addEventListener("click", cl);
    return () => { window.removeEventListener("mousemove",mv); window.removeEventListener("click",cl); };
  }, []);

  return (
    <>
      <div ref={ring} className="cur-ring" />
      <div ref={dot}  className="cur-dot"  />
      {prints.map(p => (
        <div key={p.id} className="handprint" style={{ left:p.x, top:p.y }}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <ellipse cx="20" cy="30" rx="10" ry="7" fill="rgba(123,53,204,.25)"/>
            <rect x="14" y="18" width="3" height="12" rx="1.5" fill="rgba(123,53,204,.2)" transform="rotate(-8 15 24)"/>
            <rect x="18" y="15" width="3" height="14" rx="1.5" fill="rgba(123,53,204,.2)" transform="rotate(-2 19 22)"/>
            <rect x="22" y="15" width="3" height="14" rx="1.5" fill="rgba(123,53,204,.2)" transform="rotate(3 23 22)"/>
            <rect x="26" y="17" width="3" height="12" rx="1.5" fill="rgba(123,53,204,.2)" transform="rotate(9 27 23)"/>
            <rect x="10" y="22" width="3" height="9" rx="1.5" fill="rgba(123,53,204,.2)" transform="rotate(-25 11 26)"/>
          </svg>
        </div>
      ))}
    </>
  );
}

/*
// ── SCROLL RAVEN ──────────────────────────────────────────────
function ScrollRaven({ isFlying }) {
  const [pos, setPos] = useState({ x: 80, y: 60, r: -5 });
  useEffect(() => {
    const onScroll = () => {
      const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      const x = 70 + Math.sin(pct * Math.PI * 3) * 12;
      const y = 8 + pct * 60;
      const r = Math.sin(pct * Math.PI * 4) * 8;
      setPos({ x, y, r });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isFlying) return (
    <div className="scroll-raven flying" style={{ top:"50vh", left:0 }}>
      <img src={RavenStare} alt="" />
    </div>
  );
  return (
    <div className="scroll-raven" style={{
      left: `${pos.x}vw`, top: `${pos.y}vh`,
      transform: `rotate(${pos.r}deg)`,
      animation: `ravenPulse 3s ease-in-out infinite`,
      '--rx':'0px','--ry':'0px','--rr':`${pos.r}deg`,
    }}>
      <img src={RavenPerch} alt="" />
    </div>
  );
}
*/
// ── CRYSTAL BALL ──────────────────────────────────────────────
function CrystalBall() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const p = Math.round(window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100);
      setPct(Math.min(100, Math.max(0, p)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="crystal">
      <div className="crystal-inner"
        style={{'--prog':`${pct}%`, background:`conic-gradient(#7b35cc ${pct}%, rgba(255,255,255,.04) ${pct}%)`}}>
        <span className="crystal-pct">{pct}%</span>
      </div>
      <div className="crystal-blur"/>
    </div>
  );
}

// ── PAPER MANIFESTO SECTION ───────────────────────────────────
function PaperManifesto() {
  const secRef  = useRef(null);
  const elRef   = useRef(null);
  const sh1Ref  = useRef(null);
  const sh2Ref  = useRef(null);
  const rafRef  = useRef(null);
  const pRef    = useRef(0);
  const inked   = useRef(false);

  useEffect(() => {
    const sec = secRef.current;
    const el  = elRef.current;
    const sh1 = sh1Ref.current;
    const sh2 = sh2Ref.current;
    if (!sec || !el) return;

    const apply = (p) => {
      const bell = Math.sin(p * Math.PI);                // 0 → 1 → 0
      const sc   = 0.15 + bell * 1.1;                   // 0.15 → 1.25 → 0.15
      const ry   = (0.5 - p) * 300;                     // 150° → 0° → −150°
      const rx   = Math.sin(p * Math.PI * 2) * 22;
      const op   = Math.min(1, bell * 2.8);

      el.style.transform = `rotateY(${ry}deg) rotateX(${rx}deg) scale(${sc})`;
      el.style.opacity   = op;

      if (sh1) {
        sh1.style.transform = `rotateY(${ry * 0.75}deg) rotateX(${rx * 0.6}deg) translate(${10*bell}px,${10*bell}px) scale(${sc*0.95})`;
        sh1.style.opacity   = String(op * 0.6);
      }
      if (sh2) {
        sh2.style.transform = `rotateY(${ry * 0.5}deg) rotateX(${rx * 0.4}deg) translate(${20*bell}px,${20*bell}px) scale(${sc*0.9})`;
        sh2.style.opacity   = String(op * 0.35);
      }

      const shouldInk = p > 0.28 && p < 0.72;
      if (shouldInk !== inked.current) {
        inked.current = shouldInk;
        el.classList.toggle('paper-inked', shouldInk);
      }
    };

    const tick = () => {
      const rect  = sec.getBoundingClientRect();
      const total = sec.offsetHeight - window.innerHeight;
      let p = 0;
      if (total > 0) {
        p = Math.max(0, Math.min(1, -rect.top / total));
      } else {
        const mid = rect.top + rect.height / 2;
        p = 1 - Math.abs(mid - window.innerHeight / 2) / (window.innerHeight / 2);
        p = Math.max(0, Math.min(1, p));
      }
      pRef.current = p;
      apply(p);
      rafRef.current = requestAnimationFrame(tick);
    };

    // Kick off RAF loop — runs every frame, no scroll lag
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  return (
    <section className="paper-sec" ref={secRef}>
      <div className="paper-sticky">
        <div className="paper-ambient"/>
        <div className="paper-side-label">The Manifesto</div>

        <div style={{ position:'relative', perspective:'1100px', perspectiveOrigin:'50% 48%' }}>
          {/* Shadow depth layers */}
          <div className="paper-shadow paper-shadow-2" ref={sh2Ref}
            style={{ position:'absolute', inset:0, opacity:0 }}/>
          <div className="paper-shadow" ref={sh1Ref}
            style={{ position:'absolute', inset:0, opacity:0 }}/>

          {/* Main paper */}
          <div className="paper-element" ref={elRef}
            style={{ opacity:0, transform:'rotateY(150deg) scale(0.15)' }}>

            <div className="paper-tear">
              <svg viewBox="0 0 350 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,20 C12,7 28,17 48,9 C68,1 84,15 108,7 C132,-1 152,13 178,5 C204,-3 224,11 252,3 C278,-5 304,9 328,4 C342,1 350,7 350,20 Z" fill="#fdfbf7"/>
              </svg>
            </div>
            <div className="paper-fold-corner"/>

            <div className="paper-content">
              <span className="paper-label">The Manifesto</span>
              <div className="paper-lines">
                <div className="paper-line"/><div className="paper-line"/><div className="paper-line"/>
              </div>
              <p className="paper-text">
                "We build in the silence<br/>
                of the night to craft<br/>
                the light of the morning."
              </p>
              <div className="paper-divider"/>
              <div className="paper-seal-wrap">
                <div className="paper-seal-glow"/>
                <div className="paper-seal">NC</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FLYING PAPERS (orbit around arch cards on hover) ──────────
const PAPER_COUNT = 6;
const PAPER_CONFIGS = [
  { anim:'orbit0', dur:3.8, r:90,  delay:0    },
  { anim:'orbit1', dur:4.4, r:110, delay:0.4  },
  { anim:'orbit2', dur:3.2, r:75,  delay:0.8  },
  { anim:'orbit3', dur:5.1, r:130, delay:0.2  },
  { anim:'orbit4', dur:4.0, r:100, delay:1.0  },
  { anim:'orbit5', dur:3.6, r:85,  delay:0.6  },
];

function FlyingPapers({ active }) {
  return (
    <div className="flying-papers" aria-hidden="true">
      {PAPER_CONFIGS.map((cfg, i) => (
        <div
          key={i}
          className={`fp${active ? ' fp-active' : ''}`}
          style={{
            '--r': `${cfg.r}px`,
            top: '50%',
            left: '50%',
            marginTop: '-29px',
            marginLeft: '-22px',
            animationName: cfg.anim,
            animationDuration: `${cfg.dur}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationDelay: `${cfg.delay}s`,
            animationPlayState: active ? 'running' : 'paused',
            opacity: active ? 1 : 0,
          }}
        />
      ))}
    </div>
  );
}

// ── MAGIC CURSOR TRAIL ─────────────────────────────────────────
const SPARK_COLORS = ['#7b35cc','#b48be8','#d4af37','#e8d5a3','#ffffff'];
function MagicCursor() {
  useEffect(() => {
    let last = 0;
    const onMove = (e) => {
      const now = Date.now();
      if (now - last < 40) return; // throttle: max ~25 sparks/sec
      last = now;
      for (let i = 0; i < 3; i++) {
        const el = document.createElement('div');
        el.className = 'spark';
        const size = 4 + Math.random() * 6;
        const angle = Math.random() * Math.PI * 2;
        const dist = 20 + Math.random() * 40;
        el.style.cssText = `
          left:${e.clientX}px; top:${e.clientY}px;
          width:${size}px; height:${size}px;
          background:${SPARK_COLORS[Math.floor(Math.random()*SPARK_COLORS.length)]};
          --sx:${Math.cos(angle)*dist}px; --sy:${Math.sin(angle)*dist - 20}px;
          animation-duration:${0.6 + Math.random()*0.5}s;
          animation-delay:${i*0.06}s;
        `;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1200);
      }
    };
    window.addEventListener('mousemove', onMove, { passive:true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return null;
}

// ── INK SPLATTER on click ──────────────────────────────────────
function InkSplatter() {
  useEffect(() => {
    const onClick = (e) => {
      // skip if clicking interactive elements
      if (['INPUT','TEXTAREA','BUTTON','A'].includes(e.target.tagName)) return;
      for (let i = 0; i < 4; i++) {
        const el = document.createElement('div');
        el.className = 'ink';
        const size = 30 + Math.random() * 60;
        const angle = (i / 4) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 10 + Math.random() * 30;
        el.style.cssText = `
          left:${e.clientX + Math.cos(angle)*dist}px;
          top:${e.clientY + Math.sin(angle)*dist}px;
          width:${size}px; height:${size}px;
          background:${Math.random()>0.5 ? 'rgba(123,53,204,0.15)' : 'rgba(184,146,46,0.12)'};
          animation-duration:${0.5+Math.random()*0.3}s;
          animation-delay:${i*0.04}s;
        `;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1000);
      }
    };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);
  return null;
}

// ── CONTACT FLYING LETTERS ─────────────────────────────────────
const LETTER_COUNT = 12;
function ContactLetters() {
  const letters = useMemo(() => Array.from({ length: LETTER_COUNT }, (_, i) => ({
    id: i,
    x: 3 + (i / LETTER_COUNT) * 94,
    dur: 8 + Math.random() * 12,
    delay: -(Math.random() * 20),
    rot: -25 + Math.random() * 50,
    spin: -180 + Math.random() * 360,
  })), []);

  return (
    <div className="contact-letter-wrap" aria-hidden="true">
      {letters.map(l => (
        <div key={l.id} className="c-letter" style={{
          left: `${l.x}%`,
          '--lr': `${l.rot}deg`,
          '--lspin': `${l.spin}deg`,
          animationDuration: `${l.dur}s`,
          animationDelay: `${l.delay}s`,
        }}/>
      ))}
    </div>
  );
}

// ── HERO PARALLAX ─────────────────────────────────────────────
function useParallax() {
  useEffect(() => {
    const img = document.querySelector('.hero-bg-img');
    const txt = document.querySelector('.hero-txt');
    if (!img || !txt) return;
    const onMove = (e) => {
      const cx = (e.clientX / window.innerWidth  - 0.5);
      const cy = (e.clientY / window.innerHeight - 0.5);
      img.style.transform = `scale(1.08) translate(${cx * -18}px, ${cy * -12}px)`;
      txt.style.transform = `translate(${cx * 10}px, ${cy * 6}px)`;
    };
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('mousemove', onMove, { passive: true });
      return () => hero.removeEventListener('mousemove', onMove);
    }
  }, []);
}

// ── MAGNETIC BUTTON ────────────────────────────────────────────
function MagneticBtn({ children, className, onClick, style }) {
  const ref = useRef(null);
  const raf = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.sqrt(dx*dx + dy*dy);
    const radius = 90;
    if (dist < radius) {
      const pull = (1 - dist / radius) * 0.45;
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        el.style.transform = `translate(${dx * pull}px, ${dy * pull}px)`;
      });
    }
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 0.6s cubic-bezier(.16,1,.3,1)';
    el.style.transform  = 'translate(0,0)';
    setTimeout(() => { if (el) el.style.transition = ''; }, 650);
  };

  useEffect(() => {
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <button ref={ref} className={className} onClick={onClick}
      onMouseLeave={onLeave} style={{ ...style, willChange:'transform' }}>
      {children}
    </button>
  );
}

// ── PAGE TRANSITION ────────────────────────────────────────────
function InkWash({ phase }) {
  // phase: 'idle' | 'entering' | 'exiting'
  if (phase === 'idle') return null;
  return (
    <div className={`ink-wash ${phase}`}>
      <div className="ink-wash-circle"/>
    </div>
  );
}

// ── SPOTLIGHT FOLLOW ───────────────────────────────────────────
function Spotlight() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        el.style.left = e.clientX + 'px';
        el.style.top  = e.clientY + 'px';
      });
    };
    let raf = { current: null };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return <div className="spotlight" ref={ref}/>;
}

// ── SCROLL-REACTIVE 3D PAPER SCULPTURE ────────────────────────
function ScrollPaper() {
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setScroll(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll 0→1 maps to: spin 0→720deg, scale 0.7→1.3, tilt varies
  const ry  = scroll * 720;
  const rx  = Math.sin(scroll * Math.PI * 2) * 35;
  const rz  = Math.cos(scroll * Math.PI * 3) * 15;
  const sc  = 0.75 + scroll * 0.55;

  return (
    <div className="paper-sculpture">
      <div
        className="paper-3d"
        style={{ '--ry':`${ry}deg`, '--rx':`${rx}deg`, '--rz':`${rz}deg`, '--sc':sc }}
      >
        <div className="paper-shadow-m"/>
        <div className="paper-shadow-l"/>
        <div className="paper-face">
          <div className="paper-fold"/>
        </div>
      </div>
      <div className="paper-label">Scroll</div>
    </div>
  );
}

// ── NEVERMORE GATE ────────────────────────────────────────────
function NevermoreGate({ onEnter, dark }) {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(true);
    setTimeout(onEnter, 2300);
  };

  const IronPanel = ({ flip }) => (
    <svg className="gate-svg" viewBox="0 0 300 460" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      {/* ... keep your internal SVG code exactly the same ... */}
      {[30,80,130,180,230,280].map(x => (
        <g key={x}>
          <rect x={x-4} y={20} width={8} height={440} rx={3} fill="#1e1e2e" stroke="#4a2a7a" strokeWidth={.8}/>
          <rect x={x-12} y={140} width={24} height={6} rx={2} fill="#2a1a4a" stroke="#5a3a8a" strokeWidth={.5}/>
          <rect x={x-12} y={280} width={24} height={6} rx={2} fill="#2a1a4a" stroke="#5a3a8a" strokeWidth={.5}/>
          <polygon points={`${x},10 ${x-6},30 ${x+6},30`} fill="#7b35cc" opacity={.8}/>
          <polygon points={`${x},4 ${x-3},14 ${x+3},14`} fill="#b48be8" opacity={.9}/>
        </g>
      ))}
      <path d="M10,60 Q150,-30 290,60" fill="none" stroke="#4a2a7a" strokeWidth={10} strokeLinecap="round"/>
      <path d="M10,60 Q150,-30 290,60" fill="none" stroke="#7b35cc" strokeWidth={2} strokeLinecap="round" opacity={.6}/>
      <circle cx={150} cy={55} r={16} fill="none" stroke="#7b35cc" strokeWidth={2}/>
      <circle cx={150} cy={55} r={8}  fill="rgba(123,53,204,.3)"/>
      <text x={150} y={60} textAnchor="middle" fontSize={10} fill="#b48be8" fontFamily="serif">✦</text>
      <rect x={5} y={440} width={290} height={12} rx={4} fill="#1e1e2e" stroke="#4a2a7a" strokeWidth={.8}/>
    </svg>
  );

  return (
    <div className="gate-screen">
      <div className="gate-bg" style={{ backgroundImage:`url(${dark ? BlackStatue : NevermorePic})` }}/>
      <div className="gate-fog"/>

      {/* PILLAR DECORATIONS */}
      <div className="gate-pillars">
        {["left","right"].map(side => (
          <div className={`gate-pillar ${side}`} key={side}>
            <div className="pillar-spike"/>
            <div className="pillar-orb"/>
            <div className="pillar-cap"/>
            <div className="pillar-body"/>
            <div className="pillar-cap"/>
          </div>
        ))}
      </div>
      
      {/* FIXED LABEL: Centered and layered correctly */}
      <div className="gate-label">
        <div className="gate-title">Nevermore<br/><em>Coders</em></div>
        <div className="gate-sub">The Collective · Philippines</div>
      </div>

      {/* FIXED CONTAINER: No gaps */}
      <div className={`gate-container ${open ? "open zoom" : ""}`} onClick={handleClick}>
        <div className="gate-half left"><IronPanel flip="L"/></div>
        <div className="gate-half right"><IronPanel flip="R"/></div>
      </div>
      
      <div className="gate-hint">Click to enter · Nevermore Academy</div>
    </div>
  );
}

// ── THING ─────────────────────────────────────────────────────
const THING_LINES = [
  "It is a privilege to meet you.",
  "Wednesday sends her regards.",
  "The raven watches. Always.",
  "We code where the light fears to go.",
  "Darkness suits you.",
];
function Thing() {
  const [msg, setMsg] = useState(false);
  const [idx, setIdx] = useState(0);
  const [snap, setSnap] = useState(false);
  const hand = useRef(null);
  const click = () => {
    setSnap(true); setTimeout(() => setSnap(false), 450);
    setIdx(i => (i+1) % THING_LINES.length);
    setMsg(true); setTimeout(() => setMsg(false), 3000);
  };
  return (
    <>
      <div className="thing-fixed" onClick={click}>
        <div className={`t-hand${snap?" snap":""}`} ref={hand}>
          <div className="t-palm"><div className="t-thumb"/></div>
          <div className="t-f t-f1"/><div className="t-f t-f2"/>
          <div className="t-f t-f3"/><div className="t-f t-f4"/>
        </div>
        <div className="t-arm"/>
        <div className="t-lbl">Thing</div>
      </div>
      {msg && <div className="thing-popup">{THING_LINES[idx]}</div>}
    </>
  );
}

// ── TYPEWRITER SECTION ────────────────────────────────────────
function Terminal({ lines }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const [lineIdx, setLineIdx] = useState(0);
  const { displayed, done } = useTypewriter(active ? (lines[lineIdx] || "") : "", 30, 0);
  useEffect(() => {
    if (done && lineIdx < lines.length - 1) {
      const t = setTimeout(() => setLineIdx(i => i + 1), 400);
      return () => clearTimeout(t);
    }
  }, [done, lineIdx, lines.length]);
  return (
    <div className="terminal" ref={ref}>
      <div className="terminal-bar">
        <div className="terminal-dot" style={{ background:"#ff5f57" }}/>
        <div className="terminal-dot" style={{ background:"#febc2e" }}/>
        <div className="terminal-dot" style={{ background:"#28c840" }}/>
        <span style={{ marginLeft:8, fontSize:9, color:"var(--mist)", letterSpacing:".2em", fontFamily:"'Courier Prime',monospace" }}>nevermore_coders.log</span>
      </div>
      <div className="terminal-txt">
        {lines.slice(0, lineIdx).map((l, i) => (
          <div key={i} style={{ color: l.startsWith(">") ? "var(--purL)" : "var(--bone)" }}>{l}</div>
        ))}
        <div style={{ color: lines[lineIdx]?.startsWith(">") ? "var(--purL)" : "var(--bone)" }}>
          {displayed}
          {!done && <span className="terminal-cursor"/>}
        </div>
      </div>
    </div>
  );
}

// ── ACCORDION ITEM ────────────────────────────────────────────
function AccordionItem({ label, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="accordion-item">
      <button className="accordion-header" onClick={() => setOpen(o => !o)}>
        {label}
        <span className={`accordion-arrow${open ? ' open' : ''}`}>▼</span>
      </button>
      <div className={`accordion-body${open ? ' open' : ''}`}>
        {children}
      </div>
    </div>
  );
}

// ── PROFILE DETAIL ────────────────────────────────────────────
function ProfilePage({ person, onBack, onViewOther, triggerFly, dark }) {
  const others  = members.filter(m => m.id !== person.id);
  const hobbies = Array.isArray(person.hobby) ? person.hobby : [person.hobby];
  const [activeSection, setActiveSection] = useState('about');
  const profileImg = dark && person.darkImg ? person.darkImg : person.img;

  useEffect(() => { window.scrollTo(0, 0); }, [person.id]);

  const sections = [
    { id:'about',   label:'About'    },
    { id:'hobbies', label:'Hobbies'  },
    { id:'skills',  label:'Skills'   },
    ...(person.workExperience ? [{ id:'work', label:'Work Exp' }] : []),
    ...(person.education      ? [{ id:'edu',  label:'Education'}] : []),
    { id:'projects',label:'Projects' },
  ];

  const scrollTo = (id) => {
    setActiveSection(id);
    const el = document.getElementById(`pf-section-${id}`);
    if (el) el.scrollIntoView({ behavior:'smooth', block:'start' });
  };

  return (
    <>
      <nav className="pf-nav">
        <div className="pf-logo" onClick={onBack}>
          <div className="pf-logo-n">Nevermore Coders</div>
          <div className="pf-logo-s">The Collective · Philippines</div>
        </div>
        <button className="pf-back" onClick={() => { triggerFly(); setTimeout(onBack, 900); }}>← Return</button>
      </nav>

      {/* HERO */}
      <div className="pf-hero">
        <div className="pf-img-wrap">
          <img src={profileImg} alt={person.name} className="pf-img"/>
          <div className="pf-img-ov"/>
        </div>
        <div className="pf-txt pf-fade" style={{ animation:"fadeUp .8s .1s both" }}>
          <div className="pf-char">{person.role} · {person.class}</div>
          <h1 className="pf-name">{person.name}</h1>
          <div className="pf-meta">
            <div className="pf-meta-item">Age {person.age} · {person.birth}</div>
            <div className="pf-meta-item">{person.address}</div>
            <div className="pf-meta-item" style={{ color:"var(--mist)", marginTop:6 }}>{person.email}</div>
            <div className="pf-meta-item" style={{ color:"var(--mist)" }}>{person.phone}</div>
          </div>

          {/* SOCIAL LINKS */}
          {person.social && (
            <div className="social-links">
              {person.social.facebook && (
                <a href={person.social.facebook} target="_blank" rel="noreferrer" className="social-link" title="Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
              )}
              {person.social.instagram && (
                <a href={person.social.instagram} target="_blank" rel="noreferrer" className="social-link" title="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
              )}
              {person.social.telegram && (
                <a href={person.social.telegram} target="_blank" rel="noreferrer" className="social-link" title="Telegram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/></svg>
                </a>
              )}
              {person.social.whatsapp && (
                <a href={person.social.whatsapp} target="_blank" rel="noreferrer" className="social-link" title="WhatsApp">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                </a>
              )}
            </div>
          )}

          {/* DOWNLOAD RESUME */}
          <a href={person.resume || '#'} download className="pf-download">
            ↓ Download Resume
          </a>
        </div>
      </div>

      {/* PROFILE SUBNAV */}
      <div className="pf-subnav">
        {sections.map(s => (
          <button
            key={s.id}
            className={`pf-subnav-link${activeSection === s.id ? ' act' : ''}`}
            onClick={() => scrollTo(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="pf-body">

        {/* ABOUT — Accordion */}
        <div id="pf-section-about">
          <AccordionItem label="About" defaultOpen={true}>
            <p className="pf-about">{person.about}</p>
          </AccordionItem>
        </div>

        {/* HOBBIES — Accordion */}
        <div id="pf-section-hobbies">
          <AccordionItem label="Hobbies & Interests">
            <div className="pf-hobs">{hobbies.map((h,i)=><div className="pf-hob" key={i}>{h}</div>)}</div>
          </AccordionItem>
        </div>

        {/* SKILLS — Accordion */}
        <div id="pf-section-skills">
          <AccordionItem label="Skills">
            <div className="pf-skills">{person.skills.map(s=><div className="pf-skill" key={s}>{s}</div>)}</div>
          </AccordionItem>
        </div>

        {/* WORK EXPERIENCE — Accordion */}
        {person.workExperience && (
          <div id="pf-section-work">
            <AccordionItem label="Work Experience">
              <div className="pf-work-grid">
                {person.workExperience.map((w,i)=>(
                  <div className="pf-work-item" key={i}>
                    <div><div className="pf-work-role">{w.role}</div><div className="pf-work-co">{w.company}</div></div>
                    <div className="pf-work-period">{w.period}</div>
                  </div>
                ))}
              </div>
            </AccordionItem>
          </div>
        )}

        {/* EDUCATION — Accordion */}
        {person.education && (
          <div id="pf-section-edu">
            <AccordionItem label="Education">
              <div className="pf-work-grid">
                {person.education.map((e,i)=>(
                  <div className="pf-work-item" key={i}>
                    <div><div className="pf-work-role">{e.deg}</div><div className="pf-work-co">{e.school}</div></div>
                    <div className="pf-work-period">{e.year}</div>
                  </div>
                ))}
              </div>
            </AccordionItem>
          </div>
        )}

        {/* PERSONAL — Accordion (Huertas only) */}
        {person.personal && (
          <AccordionItem label="Personal Details">
            <div className="pf-personal-grid">
              {Object.entries(person.personal).map(([k,v])=>(
                <div className="pf-personal-item" key={k}>
                  <div className="pf-lbl" style={{fontSize:8}}>{k.toUpperCase()}</div>
                  <div style={{marginTop:4}}>{v}</div>
                </div>
              ))}
            </div>
          </AccordionItem>
        )}

        {/* PROJECTS — Accordion */}
        <div id="pf-section-projects">
          <AccordionItem label="Projects">
            <div className="pf-cc-grid">
              {person.projects.map((p,i)=>(
                <div className="pf-cc" key={i}>
                  <div className="pf-cc-year">{p.year}</div>
                  <div className="pf-cc-title">{p.title}</div>
                  <div className="pf-cc-desc">{p.desc}</div>
                  <a href={p.figma} target="_blank" rel="noreferrer" className="pf-cc-link">Open Figma ↗</a>
                </div>
              ))}
            </div>
          </AccordionItem>
        </div>

        {/* VIEW OTHERS */}
        <div className="pf-others">
          <p className="pf-lbl" style={{marginBottom:20}}>Other Members</p>
          <div className="pf-others-row">
            {others.map(m=>(
              <div className="pf-other" key={m.id} onClick={()=>{ triggerFly(); setTimeout(()=>onViewOther(m),900); }}>
                <img src={dark && m.darkImg ? m.darkImg : m.img} alt={m.name} className="pf-other-img"/>
                <div className="pf-other-name">{m.name.replace("\n"," ")}</div>
                <div className="pf-other-role">{m.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="pf-cta">
          <div>
            <p className="pf-lbl">Want to collaborate?</p>
            <h2 className="sec-h" style={{fontSize:"clamp(28px,4vw,48px)"}}>Let's build<br/><em>something.</em></h2>
          </div>
          <a href={`mailto:${person.email}`} className="pf-cta-btn">Send a Message →</a>
        </div>
      </div>
    </>
  );
}

// ── FOOTER ────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div><div className="footer-brand">Nevermore Coders</div><div className="footer-sub">The Collective · Philippines · Est. 2023</div></div>
      <p className="footer-copy">© 2024 Nevermore Coders. All rights reserved.</p>
      <div className="footer-links"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">LinkedIn</a></div>
    </footer>
  );
}

const PAGES = ["Home","Profiles","Projects","About","Contact"];

// ── MAIN ──────────────────────────────────────────────────────
export default function App() {
  const [gateOpen,  setGateOpen]  = useState(false);
  const [appReady,  setAppReady]  = useState(false);
  const [page,      setPage]      = useState("Home");
  const [person,    setPerson]    = useState(null);
  const [hovProj,   setHovProj]   = useState(null);
  const [isFlying,  setIsFlying]  = useState(false);
  const [dark,      setDark]      = useState(false);
  const [txPhase,   setTxPhase]   = useState('idle');
  const [mobileMenu,setMobileMenu]= useState(false);

  // Sync dark class to body
  useEffect(() => {
    document.body.classList.toggle('dark', dark);
  }, [dark]);

  const toggleDark = () => setDark(d => !d);

  const enterSite = () => { setGateOpen(true); setTimeout(() => setAppReady(true), 400); };

  // Ink wash transition wrapper
  const transition = useCallback((fn) => {
    setTxPhase('entering');
    setTimeout(() => {
      fn();
      setTxPhase('exiting');
      setTimeout(() => setTxPhase('idle'), 500);
    }, 480);
  }, []);

  const triggerFly = useCallback(() => {
    setIsFlying(true);
    setTimeout(() => setIsFlying(false), 1000);
  }, []);

  const go = (p) => {
    transition(() => {
      setPage(p); setPerson(null);
      window.scrollTo({ top:0, behavior:'instant' });
    });
  };
  const open = (m) => {
    transition(() => {
      setPerson(m); window.scrollTo(0,0);
    });
  };

  // Parallax — only active on home
  useParallax();

  // ── GALLERY ──
  const [hovMember, setHovMember] = useState(null);
  const Gallery = () => (
    <section className="sec gallery-sec">
      <Fade>
        <div className="gallery-head">
          <div><p className="sec-eye">The Alliance</p><h2 className="sec-h">Meet the<br/><em>Collective.</em></h2></div>
          <p className="gallery-head-r">Four disciplines.<br/>One unified vision.<br/>Darkness made beautiful.</p>
        </div>
        <div className="gallery-row">
          {members.map(m => (
            <div className="arch-wrap" key={m.id} onClick={() => open(m)}
              onMouseEnter={() => setHovMember(m.id)}
              onMouseLeave={() => setHovMember(null)}>
              <div className="arch">
                <img src={dark && m.darkImg ? m.darkImg : m.img} alt={m.name}/>
                <div className="arch-ov"/><div className="arch-border"/>
                <div className="arch-info">
                  <div className="arch-role">{m.role}</div>
                  <div className="arch-name">{m.name.replace("\n"," ")}</div>
                  <button className="arch-btn">View Profile</button>
                </div>
              </div>
              <div className="arch-lbl">{m.shortName}</div>
            </div>
          ))}
        </div>
      </Fade>
    </section>
  );

  // ── PROJECTS ──
  const Projects = () => (
    <section className="sec proj-sec">
      <Fade>
        <p className="sec-eye">Completed Works</p>
        <h2 className="sec-h">Finished<br/><em>Projects.</em></h2>
        <div className="sec-rule"/>
        <div className="proj-grid">
          {allProjects.map(pr => (
            <div className="proj-row" key={pr.id}
              onMouseEnter={() => setHovProj(pr)}
              onMouseLeave={() => setHovProj(null)}>
              <div className="proj-num">{pr.num}</div>
              <div className="proj-info">
                <div className="proj-cat">{pr.cat}</div>
                <div className="proj-title">{pr.title}</div>
              </div>
              <div className="proj-desc">{pr.desc}</div>
              <div className="proj-actions">
                <span className="proj-year">{pr.year}</span>
                <a href={pr.figmaLink} target="_blank" rel="noreferrer" className="proj-link">Open Figma</a>
              </div>
            </div>
          ))}
        </div>
      </Fade>
      {hovProj && (
        <div className="proj-preview show">
          <iframe src={hovProj.figmaEmbed} allowFullScreen loading="lazy" title={hovProj.title}/>
          <div className="proj-preview-bar">
            <span>{hovProj.cat}</span>
            <a href={hovProj.figmaLink} target="_blank" rel="noreferrer">Open ↗</a>
          </div>
        </div>
      )}
    </section>
  );

  // ── HOBBIES ──
  const Hobbies = () => (
    <section className="sec hob-sec">
      <Fade>
        <p className="sec-eye">Beyond the Work</p>
        <h2 className="sec-h">Interests &amp;<br/><em>Passions.</em></h2>
        <div className="hob-grid">
          {members.map(m => (
            <div className="hob-card" key={m.id}>
              <div className="hob-name">{m.name.replace("\n"," ")}</div>
              <div className="hob-role">{m.role}</div>
              <ul className="hob-list">
                {(Array.isArray(m.hobby)?m.hobby:[m.hobby]).map((h,i)=><li key={i}>{h}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Fade>
    </section>
  );

  return (
    <>
      <style>{S}</style>
      <Cursor/>

      {/* GATE — always rendered, disappears after enter */}
      {!appReady && <NevermoreGate onEnter={enterSite} dark={dark}/>}

      {/* MAIN APP */}
      <div className={`app${appReady?" ready":""}`}>
        {appReady && (
          <>
            <InkWash phase={txPhase}/>
            <Spotlight/>
            <ScrollPaper/>
            <CrystalBall/>
            <Thing/>
            <MagicCursor/>
            <InkSplatter/>
            <button
              className="dark-toggle"
              onClick={toggleDark}
              title={dark ? "Switch to Light" : "Switch to Dark"}
              aria-label="Toggle dark mode"
            >
              {dark ? '☀' : '☾'}
            </button>

            {/* ── PROFILE VIEW ── */}
            {person ? (
              <>
                <ProfilePage
                  person={person}
                  dark={dark}
                  onBack={() => { setPerson(null); setPage("Profiles"); window.scrollTo(0,0); }}
                  onViewOther={m => { setPerson(m); window.scrollTo(0,0); }}
                  triggerFly={triggerFly}
                />
                <Footer/>
              </>
            ) : (
              <>
                {/* NAV */}
                <nav className="nav">
                  <div className="nav-brand" onClick={() => go("Home")}>
                    <div className="nav-name">Nevermore Coders</div>
                    <div className="nav-sub">The Collective · Philippines</div>
                  </div>
                  <div className="nav-links">
                    {PAGES.map(n => (
                      <a key={n} href="#" className={page===n?"act":""} onClick={e=>{e.preventDefault();go(n);}}>
                        {n}
                      </a>
                    ))}
                  </div>
                  <MagneticBtn className="nav-cta" onClick={() => go("Contact")}>Get in Touch</MagneticBtn>
                  <button className="nav-hamburger" onClick={()=>setMobileMenu(true)} aria-label="Open menu">
                    <span/><span/><span/>
                  </button>
                </nav>

                {/* MOBILE MENU */}
                <div className={`nav-mobile-menu${mobileMenu?" open":""}`}>
                  <button className="nav-mobile-close" onClick={()=>setMobileMenu(false)}>✕</button>
                  {PAGES.map(n=>(
                    <a key={n} href="#" onClick={e=>{e.preventDefault();go(n);setMobileMenu(false);}}>
                      {n}
                    </a>
                  ))}
                </div>

                {/* ── HOME ── */}
                {page === "Home" && <>
                  {/* HERO */}
                  <section className="hero">
                    <img src={dark ? BlackStatue : NevermorePic} alt="" className="hero-bg-img"/>
                    <div className="hero-ov"/>
                    <img src={PurpleFlower} alt="" className="hero-flower" aria-hidden="true"/>
                    <div className="hero-txt">
                      <p className="hero-eye">Nevermore Coders · The Collective</p>
                      <h1 className="hero-h">
                        <br></br>
                        <span className="row in">Nevermore Coders</span>

                      </h1>
                      <div className="hero-meta">
                        <p className="hero-meta-txt">
                          Four minds forged in shadow. Designers, developers, and architects who find beauty in the spaces between light and dark.
                        </p>
                        <div className="hero-divider"/>
                        <MagneticBtn className="hero-cta" onClick={() => go("Profiles")}>Explore the Collective</MagneticBtn>
                      </div>
                    </div>
                    <div className="hero-scroll-rail">
                      <div className="hero-scroll-txt">Scroll</div>
                      <div className="hero-scroll-bar"/>
                    </div>
                  </section>

                  {/* TYPEWRITER TERMINAL */}
                  <section className="sec" style={{ paddingTop:80, paddingBottom:80 }}>
                    <Terminal lines={[
                      "> Initialising Nevermore Coders...",
                      "> Guild members: 4",
                      "> Disciplines loaded: Design, Development, Project Management",
                      "> Projects completed: 6",
                      "> Status: Operational in the dark.",
                      "> Welcome to the Collective.",
                      "_",
                    ]}/>
                  </section>

                  {/* PAPER MANIFESTO */}
                  <PaperManifesto/>

                  {/* BAND */}
                  <div className="band">
                    <img src={dark ? BlackStatue : NevermorePic} alt="Nevermore" className="band-img"/>
                    <div className="band-ov"/>
                    <div className="band-center">
                      <p className="band-q">"I act as if I don't care if people like me.<br/>Deep down, I secretly don't care."</p>
                      <div className="band-rule"/>
                      <p className="band-attr">Wednesday Addams · Nevermore Academy</p>
                    </div>
                  </div>

                  <Gallery/>
                  <Hobbies/>

                  {/* MILESTONES */}
                  <section className="sec ml-sec">
                    <Fade>
                      <p className="sec-eye">Our Journey</p>
                      <h2 className="sec-h">The<br/><em>Chronicle.</em></h2>
                      <div className="ml-grid">
                        {[
                          {year:"2023",title:"The Collective Awakens",desc:"Four independent practitioners converged their crafts into one studio — built to solve problems no single mind could untangle alone."},
                          {year:"2024",title:"Recognition Earned",desc:"Recognised for pioneering approaches to design and development. Proof that dark aesthetics and sharp thinking coexist beautifully."},
                          {year:"2025",title:"Knowledge Expansion",desc:"Growing knowledge in programming language."},
                        ].map(m => (
                          <div className="ml-card" key={m.title}>
                            <div className="ml-year">{m.year}</div>
                            <div className="ml-title">{m.title}</div>
                            <div className="ml-desc">{m.desc}</div>
                          </div>
                        ))}
                      </div>
                    </Fade>
                  </section>
                </>}

                {page === "Profiles" && <div style={{ paddingTop:80 }}><Gallery/></div>}
                {page === "Projects" && <div style={{ paddingTop:80 }}><Projects/></div>}

                {page === "About" && (
                  <section className="sec" style={{ paddingTop:140, background:"var(--coal)" }}>
                    <Fade>
                      <div className="about-inner">
                        <div className="about-img-wrap">
                          <img src={dark ? BlackStatue : NevermorePic} alt="Nevermore" className="about-img"/>
                          <div className="about-glow"/>
                        </div>
                        <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
                          <p className="sec-eye">Who We Are</p>
                          <h2 className="sec-h">A coven of<br/><em>craft &amp; code.</em></h2>
                          <p className="about-txt">Nevermore Coders was born when four independent practitioners — each at the apex of their craft — decided the most interesting problems demand more than one discipline to solve.</p>
                          <p className="about-txt">We operate at the intersection of design, code, and strategy. From pixel-perfect UI to scalable systems — built in the dark, with precision.</p>
                          <div className="about-stats">
                            {[["4","Members"],["6+","Projects"],["2","Years"],["1","Award"]].map(([n,l]) => (
                              <div className="about-stat" key={l}>
                                <div className="about-n">{n.replace("+","")}<span>{n.includes("+")?"+":""}</span></div>
                                <div className="about-nl">{l}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Fade>
                  </section>
                )}

                {page === "Contact" && (
                  <section className="sec" style={{ paddingTop:140, position:'relative', overflow:'hidden' }}>
                    <ContactLetters/>
                    <Fade>
                      <p className="sec-eye">Reach Out</p>
                      <h2 className="sec-h">Begin a<br/><em>Conversation.</em></h2>
                      <div className="contact-inner">
                        <div className="c-form">
                          <input className="c-field" placeholder="Your name"/>
                          <input className="c-field" placeholder="Email address"/>
                          <input className="c-field" placeholder="Subject"/>
                          <textarea className="c-field c-ta" placeholder="Your message…"/>
                          <MagneticBtn className="c-sub">Send Message →</MagneticBtn>
                        </div>
                        <div className="c-info">
                          {[
                            ["General","hello@nevermorecoders.ph"],
                            ["Projects","projects@nevermorecoders.ph"],
                            ["Location","Philippines"],
                            ["Phone","+63 912 345 6789"],
                          ].map(([l,v]) => (
                            <div className="c-info-item" key={l}>
                              <div className="c-info-lbl">{l}</div>
                              <div className="c-info-val">{v}</div>
                            </div>
                          ))}

                          {/* SOCIAL LINKS */}
                          <div className="c-social-lbl">Find us on</div>
                          <div className="c-social-row">
                            <a href="https://facebook.com/" target="_blank" rel="noreferrer" className="c-social-btn">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                              Facebook
                            </a>
                            <a href="https://instagram.com/" target="_blank" rel="noreferrer" className="c-social-btn">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
                              Instagram
                            </a>
                            <a href="https://t.me/" target="_blank" rel="noreferrer" className="c-social-btn">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/></svg>
                              Telegram
                            </a>
                          </div>
                        </div>
                      </div>
                    </Fade>
                  </section>
                )}

                <Footer/>
              </>
            )}
          </>
        )}
      </div>
    </>
  );
}