/* ===== Your projects: edit names, colours and text here =====
   img: path of your record picture, e.g. "assets/records/pink.png".
   Leave it "" to use the CSS-drawn disc. */
const PROJECTS = [
  { name:"Doncat Coffee", domain:"Branding / graphic design", c:"#F7A6C2", img:"", tools:"Illustrator, Photoshop",
    intro:"Visual identity for a donut coffee shop.",
    problem:"A new coffee shop needs a brand that feels playful but still professional.",
    process:["Moodboard and references","Logo sketches and colour palette","Typography and packaging mockups"] },
  { name:"Doncat App", domain:"UI/UX design", c:"#5FD6CC", img:"", tools:"Figma",
    intro:"Mobile app for ordering from the shop, with an animated prototype.",
    problem:"Customers want to order quickly without waiting in line.",
    process:["User flow and wireframes","Visual design and components","Animated prototype in Figma"] },
  { name:"CJ Subway", domain:"Game /3D", c:"#F2A41F", img:"", tools:"Unity, Blender, 3ds Max",
    intro:"A Subway Surfers-style 3D endless runner.",
    problem:"Build a fun, readable runner with clear interface and simple controls.",
    process:["Character and environment design","Game interface and menus","Gameplay in Unity"] }
];
const ABOUT = `<div class="about-wrap">
  <img class="about-vinyl" src="assets/about-vinyl.png" alt="About">
  <div class="glass">
    <h2>About Me</h2>
    <p>Hi, I'm Tessnim, a multimedia design student. I design brand identities, mobile apps and game interfaces, and I like turning ideas into visuals that are clear, playful and easy to use.</p>
    <h2>Software</h2>
    <p>Illustrator, Photoshop, Figma<br>After Effects (basic), Premiere Pro (basic)<br>Audition<br>Blender, 3ds Max, Unity<br>HTML, CSS, Bootstrap, JavaScript, PHP</p>
    <h2>Skills</h2>
    <p>Brand identity<br>UI/UX design<br>Prototyping<br>Web design<br>Game interface</p>
    <h2>Education</h2>
    <p>ISAMM, Institut Supérieur des Arts Multimédia de la Manouba<br>Lycée Béchir Nabhani</p>
    <a class="btn" href="assets/Tessnim-Hamrouni-CV.pdf" download>Download CV</a>
  </div>
</div>`;
const CONTACT = `<p class="tag">Contact</p><h1>Let's talk.</h1>
<p>Open to internships in graphic design and UI/UX.</p>
<a class="btn" href="mailto:hamrounitessnim18@gmail.com">hamrounitessnim18@gmail.com</a>`;
/* =========================================================== */

const $ = s => document.querySelector(s);
const player = $("#player"), rec = $("#rec"), openBtn = $("#open"), hint = $("#hint");
let current = null, timer = null;

/* build the three draggable discs */
PROJECTS.forEach((p, i) => {
  const d = document.createElement("div");
  d.className = "disc"; d.style.setProperty("--c", p.c);
  d.innerHTML = `<div class="spin ${p.img ? "pic" : ""}">${p.img ? `<img src="${p.img}" alt="">` : `<span class="lab">${p.name.split(" ")[0]}</span>`}</div><small>${p.domain}</small>`;
  $("#discs").appendChild(d);
  enableDrag(d, i);
});

/* play a project: record goes on the platter, arm moves, button appears */
function play(i) {
  current = i; const p = PROJECTS[i];
  rec.style.setProperty("--c", p.c);
  const sp = rec.querySelector(".spin"); sp.classList.toggle("pic", !!p.img);
  sp.innerHTML = p.img ? `<img src="${p.img}" alt="">` : `<span class="lab">${p.name.split(" ")[0]}</span>`;
  player.classList.add("playing");
  hint.style.opacity = 0; openBtn.classList.remove("show");
  clearTimeout(timer);
  timer = setTimeout(() => { openBtn.textContent = "Open " + p.name + " →"; openBtn.classList.add("show"); }, 1800);
}

/* drag with the mouse or finger; a simple click also plays */
function enableDrag(el, i) {
  let sx, sy, moved;
  el.addEventListener("pointerdown", e => {
    el.setPointerCapture(e.pointerId); sx = e.clientX; sy = e.clientY; moved = false; el.classList.add("drag"); el.style.transition = "none";
  });
  el.addEventListener("pointermove", e => {
    if (!el.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.hypot(dx, dy) > 6) moved = true;
    el.style.transform = `translate(${dx}px,${dy}px) scale(1.12)`;
    const r = player.getBoundingClientRect();
    player.classList.toggle("over", e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom);
  });
  el.addEventListener("pointerup", e => {
    const r = player.getBoundingClientRect();
    const onPlayer = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    el.classList.remove("drag"); player.classList.remove("over");
    el.style.transition = "transform .45s"; el.style.transform = "";   // fly back home
    if (onPlayer || !moved) play(i);
  });
}

/* pages */
function show(html, page) { $("#panel").classList.toggle("about", page === "about"); $("#panelBody").innerHTML = html; $("#panel").hidden = false; scrollTo(0, 0); }
openBtn.onclick = () => {
  const p = PROJECTS[current];
  show(`<p class="tag">${p.domain} · ${p.tools}</p><h1>${p.name}</h1><p>${p.intro}</p>
    <h2>The problem</h2><p>${p.problem}</p>
    <h2>Process</h2><ul>${p.process.map(x => `<li>${x}</li>`).join("")}</ul>
    <h2>Final visuals</h2><div class="ph">Images coming soon</div><div class="ph">Images coming soon</div>`);
};
document.querySelectorAll("[data-open]").forEach(b => b.onclick = () => show(b.dataset.open === "about" ? ABOUT : CONTACT, b.dataset.open));
document.querySelectorAll("[data-close]").forEach(b => b.onclick = e => { e.preventDefault(); $("#panel").hidden = true; });
