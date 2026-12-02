(() => {"use strict";
const DATA=[
["2026-mj","May/June 2026","31",1,"Potential divider with a resistor shorted out","Spring-system oscillations with a stretched horizontal spring","Electricity; oscillations"],
["2026-mj","May/June 2026","32",1,"Mass supported by a string and spring in equilibrium","Force exerted by a water surface on a copper-wire loop","Forces; surface effects"],
["2026-mj","May/June 2026","33",1,"Pendulum supported by two strings at right angles","Toppling stability of a wooden block with a mass","Forces; stability"],
["2026-mj","May/June 2026","34",1,"Board with an off-centre mass in equilibrium","Rate of water flow through a tube","Moments; fluids"],
["2026-mj","May/June 2026","35",1,"Metre rule balanced on a pivot with end masses","Resistance of two wires in parallel","Moments; electricity"],
["2026-mj","May/June 2026","37",1,"Pendulum supported by two strings at right angles","Toppling stability of a wooden block with a mass","Forces; stability"],
["2026-mj","May/June 2026","38",1,"Board with an off-centre mass in equilibrium","Rate of water flow through a tube","Moments; fluids"],
["2026-fm","February/March 2026","33",1,"Tilted metre rule balanced by a paper-clip chain","Resonance involving a loaded hacksaw blade and pendulum","Equilibrium; oscillations"],
["2025-on","October/November 2025","31",1,"Mass–spring systems in series and parallel","Compression of paper cylinders under a spring-loaded mass","Oscillations; deformation"],
["2025-on","October/November 2025","33",1,"Pendulum bob rolling across a tilted board","LED and LDR experiment involving voltage and photon energy","Mechanics; electricity"],
["2025-on","October/November 2025","34",1,"Horizontal strip supported by a spring and string","Sphere rolling along a two-rail track","Equilibrium; motion"],
["2025-on","October/November 2025","35",1,"Horizontal rod balanced by a string over a pulley","Bottle of water rolling down two metre rules","Moments; rolling motion"],
["2025-on","October/November 2025","36",1,"Two mass–spring systems producing beats","Measuring string tension by pulling the string sideways","Oscillations; forces"],
["2025-mj","May/June 2025","31",1,"Two masses on springs moving in and out of phase","Tracing paper curling on water","Oscillations; surface effects"],
["2025-mj","May/June 2025","32",1,"LDR response to changing distance from a light source","Twisting oscillations of masses on a rubber cord","Electricity; oscillations"],
["2025-mj","May/June 2025","33",1,"Resistor in parallel with a length of resistance wire","Oscillation of a clay sphere suspended on paper clips","Electricity; oscillations"],
["2025-mj","May/June 2025","34",1,"Interrupted pendulum with string catching on a lower rod","Steel balls falling through water in a narrow tube","Pendulum; fluids"],
["2025-mj","May/June 2025","35",1,"Magnet pendulum oscillating above a bar magnet","Added masses changing the centre of gravity of a cardboard sheet","Magnetism; moments"],
["2024-on","October/November 2024","31",1,"Equilibrium position of a wooden strip held by a spring","Spring rolling to and fro on a curved board","Equilibrium; motion"],
["2024-on","October/November 2024","33",1,"Determining resistivity of a metal wire","Collision between two table-tennis-ball pendulums","Electricity; momentum"],
["2024-on","October/November 2024","34",1,"Water flow from a syringe through a nozzle","Swinging magnet picking up a nut","Fluids; momentum"],
["2024-on","October/November 2024","35",1,"Metre rule balanced with several masses","Vertical oscillations of a wooden rod on two springs","Moments; oscillations"],
["2024-on","October/November 2024","36",1,"Equilibrium angle of a suspended cardboard sheet","Period of a conical pendulum","Equilibrium; circular motion"],
["2024-mj","May/June 2024","31",1,"Keeping current constant with resistors and a wire","Torsional oscillations of a loaded rod","Electricity; oscillations"],
["2024-mj","May/June 2024","32",1,"Capacitor discharging through a resistor","Rod held level by a spring at an angle","Electricity; equilibrium"],
["2024-mj","May/June 2024","33",1,"Loaded metre rule balanced on a pivot","Rubber band narrowing as it is stretched","Moments; materials"],
["2024-mj","May/June 2024","34",1,"Equilibrium angle of a string supporting a central pulley","Falling mass spinning a card against air resistance","Equilibrium; rotational motion"],
["2024-mj","May/June 2024","35",1,"Metre rule oscillating while held by springs and loaded","Water-filled glass jars acting as lenses","Oscillations; optics"],
["2024-fm","February/March 2024","33",1,"T-shaped pendulum with masses on its arms","Friction at the foot of a strip leaning on a smooth board","Moments; friction"]
];
const $=s=>document.querySelector(s),list=$("#context-list"),search=$("#search-context"),session=$("#session-filter"),question=$("#question-filter");
function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){const q=search.value.trim().toLowerCase(),s=session.value,qt=question.value;const rows=DATA.filter(r=>{const context=qt==="1"?r[4]:qt==="2"?r[5]:r[4]+" "+r[5];return (s==="all"||r[0]===s)&&(!q||[r[1],r[2],context,r[6]].join(" ").toLowerCase().includes(q))});$("#result-count").textContent=rows.length+" of "+DATA.length+" selected contexts";$("#empty-state").hidden=rows.length!==0;list.innerHTML=rows.map(r=>'<article class="context-card"><div class="context-meta"><span>'+esc(r[1])+'</span><b>9702/'+r[2]+'</b><span>Q1 &amp; Q2</span></div><div class="context-columns">'+(qt!=="2"?'<div><small>QUESTION 1</small><p>'+esc(r[4])+'</p></div>':"")+(qt!=="1"?'<div><small>QUESTION 2</small><p>'+esc(r[5])+'</p></div>':"")+'</div><div class="context-tags">'+r[6].split(";").map(x=>'<span>'+esc(x)+'</span>').join("")+(r[0]==="2026-mj"&&r[2]==="32"?'<a class="related-lab" href="labs/force-equilibrium/index.html">Open related StudyHub lab ↗</a>':r[0]==="2026-mj"&&r[2]==="35"?'<a class="related-lab" href="labs/moments-balance/index.html">Open related StudyHub lab ↗</a>':r[0]==="2026-mj"&&r[2]==="34"?'<a class="related-lab" href="labs/tube-flow/index.html">Open related StudyHub lab ↗</a>':r[0]==="2025-on"&&r[2]==="31"?'<a class="related-lab" href="labs/spring-combinations/index.html">Spring systems series/parallel lab ↗</a>':r[0]==="2025-mj"&&r[2]==="32"?'<a class="related-lab" href="labs/ldr-distance/index.html">LDR distance lab ↗</a><a class="related-lab" href="labs/torsional-oscillation/index.html">Torsional oscillation lab ↗</a>':"")+'</div></article>').join("")}
[search,session,question].forEach(el=>el.addEventListener(el===search?"input":"change",render));$("#clear-filters").addEventListener("click",()=>{search.value="";session.value="all";question.value="all";render()});render();
})();
