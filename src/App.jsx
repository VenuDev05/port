import { Fragment, useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import * as THREE from "three";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* ============================================================
   YOUR DETAILS. Nothing else needs editing.
   - Add or copy a { } block to add a card.
   - Make a list empty [] to hide that section.
   - Images and resume go in /public/image/
   ============================================================ */
const DATA = {
  name: "Venu K",
  role: "MERN Stack Developer",
  typing: ["MERN Stack Developer", "React Developer", "Node.js Developer"],
  availability: "Open to freelance work",   // "" to hide
  tagline: "I build responsive, user-friendly web applications with the MERN stack.",
  photo: "image/venu.jpeg",
  resume: "image/resume.pdf",
  email: "venu.dev63@gmail.com",
  about: "I am a full-stack web developer who builds responsive, user-friendly applications with React, JavaScript, Node.js, Express and MongoDB. I also work with PHP, Laravel and WordPress, and have experience in REST API development, database management and front-end UI development.",
  stats: [
    { value: "15+", label: "Projects" },
    { value: "10+", label: "Technologies" },
    { value: "1", label: "Years experience" }
  ],
  skills: [
    { title: "Frontend", items: ["React", "JavaScript", "HTML", "CSS"] },
    { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "PHP", "Laravel"] },
    { title: "Database", items: ["MongoDB", "Mongoose"] },
    { title: "Tools", items: ["Git", "GitHub", "Postman", "WordPress"] }
  ],
  projects: [
    { title: "LocalView", text: "A service management web app built to help clients get the support they need.", tags: ["React", "Firebase"], image: "image/localview.png", live: "https://service-management-ten.vercel.app/", code: "https://github.com/VenuDev05/service-management.git" },
    // Remove the // below when your next projects are ready
    // { title: "Project Two", text: "What it does and your part in it.", tags: ["MongoDB"], image: "", live: "", code: "" },
    // { title: "Project Three", text: "What it does and your part in it.", tags: ["Express"], image: "", live: "", code: "" },
  ],
  experience: [
    { title: "Process Executive", place: "Infosys", period: "Nov 2026 - Present", text: "Gaining broad professional experience and building my network within a well-established organization." },
    { title: "Web Developer (Intern)", place: "Elintsys Technologies", period: "May 2026 - June 2026", text: "Learned how real-time projects are run and applied my skills to the project work assigned to me." }
  ],
  education: [
    { title: "B.Sc. IT", place: "Government Arts College, Coimbatore", period: "June 2023 - May 2026", text: "Built my foundation in information technology and gained practical perspective." },
    { title: "MERN Stack Developer (Intern)", place: "BlueKode Academy", period: "Nov 2025 - April 2026", text: "Upskilled in new technologies and learned to design, develop and deploy web applications." }
  ],
  certifications: [
    { title: "MERN Stack Developer", place: "BlueKode Academy", period: "2026", text: "" },
    { title: "Frontend Developer", place: "Unified Mentor Pvt Ltd", period: "2025", text: "" }
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/VenuDev05" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/venu03/" }
  ]
};

const CSS = `
:root{--bg:#090b10;--panel:#11141c;--line:#232836;--text:#eef1f7;--mute:#98a1b3;--accent:#6c8cff;--accent2:#57e0c1}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font:16px/1.7 Inter,system-ui,sans-serif;overflow-x:hidden}
h1,h2,h3,.logo,.num{font-family:"Space Grotesk",Inter,system-ui,sans-serif;line-height:1.15;letter-spacing:-.02em}
a{color:inherit;text-decoration:none}
p{color:var(--mute)}
#bg{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.progress{position:fixed;top:0;left:0;right:0;height:3px;z-index:20;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,var(--accent),var(--accent2))}
.glow{position:fixed;top:-250px;left:-250px;width:500px;height:500px;border-radius:50%;pointer-events:none;z-index:-1;opacity:0;background:radial-gradient(circle,rgba(108,140,255,.13),transparent 65%)}
.loader{position:fixed;inset:0;z-index:30;display:grid;place-content:center;justify-items:center;gap:16px;background:var(--bg)}
.loader i{display:block;width:180px;height:2px;background:var(--accent);transform-origin:left}

header{position:fixed;top:14px;left:0;right:0;z-index:10;padding:0 16px}
nav{max-width:1140px;margin:auto;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:10px 12px 10px 22px;border:1px solid var(--line);border-radius:60px;background:rgba(13,16,23,.72);backdrop-filter:blur(14px)}
.logo{font-weight:700;font-size:1.15rem}
.logo span{color:var(--accent)}
.links{display:flex;gap:2px;font-size:.86rem}
.links a{padding:7px 12px;border-radius:30px;color:var(--mute);transition:color .2s,background .2s}
.links a:hover{color:var(--text)}
.links a.on{color:var(--text);background:rgba(108,140,255,.18)}
.menu{display:none;background:none;border:1px solid var(--line);color:var(--text);border-radius:30px;padding:6px 16px;font:inherit;cursor:pointer}

section{max-width:1140px;margin:auto;padding:120px 24px 20px}
#home{min-height:100svh;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding-bottom:60px}
.hero{max-width:620px}
.badge{display:inline-flex;align-items:center;gap:10px;padding:6px 16px;border:1px solid var(--line);border-radius:30px;background:var(--panel);font-size:.82rem;color:var(--mute);margin-bottom:24px}
.badge i{width:8px;height:8px;border-radius:50%;background:var(--accent2);animation:pulse 1.8s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(87,224,193,.6)}100%{box-shadow:0 0 0 10px transparent}}
h1{font-size:clamp(3rem,9vw,6rem)}
.mask{display:inline-block;overflow:hidden;vertical-align:top;padding:0 .04em .12em}
.mask>span{display:inline-block}
.typed{font-size:clamp(1.15rem,3vw,1.6rem);color:var(--accent2);min-height:1.8em;margin:6px 0 14px;font-family:ui-monospace,Menlo,monospace}
.typed:after{content:"|";animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.btn{display:inline-block;padding:13px 26px;border-radius:40px;border:1px solid var(--line);background:var(--panel);color:var(--text);font:600 .92rem Inter,system-ui,sans-serif;cursor:pointer;transition:border-color .2s,background .2s}
.btn:hover{border-color:var(--accent)}
.btn.fill{background:var(--accent);border-color:var(--accent);color:#070a14}

.marquee{overflow:hidden;border-block:1px solid var(--line);padding:18px 0;background:rgba(17,20,28,.6)}
.track{display:flex;width:max-content;white-space:nowrap}
.half{display:flex}
.track span{padding:0 28px;font:500 1.1rem "Space Grotesk",system-ui,sans-serif;color:var(--mute)}
.track span:after{content:"✦";color:var(--accent);margin-left:56px;font-size:.8rem}

.head{margin-bottom:40px}
.eyebrow{font:500 .8rem ui-monospace,Menlo,monospace;color:var(--accent2);letter-spacing:.18em;text-transform:uppercase}
h2{font-size:clamp(2rem,5vw,3.2rem);margin-top:8px}
h3{font-size:1.2rem}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:20px}
.projects{grid-template-columns:repeat(auto-fill,minmax(min(340px,100%),1fr))}
.skills{grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))}
@media(min-width:800px){
  .projects>:only-child{grid-column:1/-1}
  .projects>:only-child .card{display:grid;grid-template-columns:1.25fr 1fr;gap:36px;align-items:center}
  .projects>:only-child .shot{height:320px;margin:0}
}
.card{position:relative;overflow:hidden;background:linear-gradient(160deg,rgba(23,27,38,.92),rgba(13,16,23,.92));border:1px solid var(--line);border-radius:20px;padding:28px;transition:border-color .3s}
.card:hover{border-color:#3b4670}
.card:after{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(340px circle at var(--x,50%) var(--y,50%),rgba(108,140,255,.14),transparent 60%)}
.card:hover:after{opacity:1}

.about{display:grid;grid-template-columns:minmax(0,340px) 1fr;gap:40px;align-items:center}
.photo{aspect-ratio:4/5;padding:10px}
.photo>div,.shot{display:grid;place-items:center;overflow:hidden;border-radius:14px;color:var(--mute);background:linear-gradient(135deg,#1a2140,#10242a)}
.photo>div{width:100%;height:100%}
img{width:100%;height:100%;object-fit:cover}
.lead{font-size:clamp(1.05rem,2vw,1.35rem);color:var(--text)}
.stats{display:flex;flex-wrap:wrap;gap:40px;margin-top:32px;border-top:1px solid var(--line);padding-top:24px}
.num{display:block;font-size:2.6rem;font-weight:700}

.tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.tag{font-size:.78rem;padding:4px 12px;border-radius:30px;border:1px solid var(--line);background:rgba(255,255,255,.03)}
.shot{height:190px;margin-bottom:20px}
.shot>*{transition:scale .5s}
.card:hover .shot>*{scale:1.07}
.index{font:500 .8rem ui-monospace,Menlo,monospace;color:var(--accent)}
.row{display:flex;gap:20px;margin-top:18px;font-weight:600;font-size:.9rem}
.row a:hover{color:var(--accent)}

.time{position:relative;padding-left:34px;display:grid;gap:20px}
.rail{position:absolute;left:5px;top:8px;bottom:8px;width:2px;background:var(--line)}
.rail i{display:block;height:100%;transform-origin:top;background:linear-gradient(var(--accent),var(--accent2))}
.item{position:relative}
.item:before{content:"";position:absolute;left:-34px;top:32px;width:12px;height:12px;border-radius:50%;background:var(--bg);border:2px solid var(--accent)}
.meta{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px}
.period{font:500 .8rem ui-monospace,Menlo,monospace;color:var(--mute)}
.place{color:var(--accent2);margin:2px 0 6px}

form{display:grid;gap:14px}
input,textarea{width:100%;padding:14px 16px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--text);font:inherit;outline:none;transition:border-color .2s,box-shadow .2s}
input:focus,textarea:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(108,140,255,.2)}
footer{max-width:1140px;margin:80px auto 0;padding:28px 24px;border-top:1px solid var(--line);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;color:var(--mute);font-size:.88rem}

@media(max-width:940px){
  .menu{display:block}
  .links{display:none;position:absolute;left:16px;right:16px;top:66px;flex-direction:column;padding:12px;border:1px solid var(--line);border-radius:20px;background:#0d1017}
  .links.open{display:flex}
  .about{grid-template-columns:1fr}
  .photo{width:min(340px,100%);margin:auto}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.badge i,.typed:after{animation:none}}
`;

const FONTS = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 3D background: particle globe + star field ---------- */
function Background() {
  const ref = useRef(null);

  useEffect(() => {
    const renderer = new THREE.WebGLRenderer({ canvas: ref.current, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 14;

    const cloud = (positions, color, size, opacity) =>
      new THREE.Points(
        new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(positions, 3)),
        new THREE.PointsMaterial({ color, size, opacity, transparent: true })
      );

    // evenly spread points on a sphere
    const count = 1600;
    const sphere = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      sphere.set([Math.cos(a) * r * 4.2, y * 4.2, Math.sin(a) * r * 4.2], i * 3);
    }

    const globe = new THREE.Group();
    const dots = cloud(sphere, 0x8ea6ff, 0.055, 0.95);
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.7, 1),
      new THREE.MeshBasicMaterial({ color: 0x57e0c1, wireframe: true, transparent: true, opacity: 0.18 })
    );
    const rings = [[5.3, 1.25, 0.2], [6, 1.9, -0.5]].map(([radius, x, y]) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.012, 8, 160),
        new THREE.MeshBasicMaterial({ color: 0x6c8cff, transparent: true, opacity: 0.35 })
      );
      ring.rotation.set(x, y, 0);
      return ring;
    });
    globe.add(dots, core, ...rings);

    const stars = cloud(new Float32Array(900 * 3).map(() => (Math.random() - 0.5) * 50), 0xaab6d8, 0.045, 0.5);
    scene.add(globe, stars);

    const mouse = { x: 0, y: 0 };
    let home = { x: 6, y: 0, scale: 1 };
    const move = (e) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };
    const render = (time = 0) => {
      const scrolled = Math.min(window.scrollY / window.innerHeight, 1);
      globe.position.set(home.x * (1 - scrolled), home.y, -6 * scrolled);
      globe.scale.setScalar(home.scale);
      dots.material.opacity = 0.95 - scrolled * 0.7;
      core.material.opacity = 0.18 - scrolled * 0.13;
      rings.forEach((r) => (r.material.opacity = 0.35 - scrolled * 0.28));
      dots.rotation.y = time * 0.12;
      core.rotation.set(time * 0.15, -time * 0.2, 0);
      rings[0].rotation.z = time * 0.1;
      rings[1].rotation.z = -time * 0.07;
      stars.rotation.y = time * 0.01 + window.scrollY * 0.0001;
      globe.rotation.x += (mouse.y * 0.5 - globe.rotation.x) * 0.05;
      globe.rotation.y += (mouse.x * 0.8 - globe.rotation.y) * 0.05;
      renderer.render(scene, camera);
    };
    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const half = Math.tan(THREE.MathUtils.degToRad(27.5)) * camera.position.z * camera.aspect;
      home = w > 940 ? { x: half * 0.45, y: 0, scale: 1 } : { x: half * 0.6, y: 3.4, scale: 0.5 };
      render(gsap.ticker.time);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("resize", resize);
    resize();
    if (reduced()) window.addEventListener("scroll", resize);
    else gsap.ticker.add(render);

    return () => {
      gsap.ticker.remove(render);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", resize);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      renderer.dispose();
    };
  }, []);

  return <canvas id="bg" ref={ref} />;
}

/* ---------- reusable pieces ---------- */
function Typed({ words }) {
  const [{ word, length, deleting }, set] = useState({ word: 0, length: 0, deleting: false });
  const text = words[word % words.length] ?? "";

  useEffect(() => {
    if (reduced()) return;
    const full = length === text.length;
    const wait = !deleting && full ? 1600 : deleting ? 40 : 80;
    const id = setTimeout(() => {
      if (!deleting && full) set({ word, length, deleting: true });
      else if (deleting && length === 0) set({ word: word + 1, length: 0, deleting: false });
      else set({ word, length: length + (deleting ? -1 : 1), deleting });
    }, wait);
    return () => clearTimeout(id);
  }, [word, length, deleting, text]);

  return <div className="typed">{reduced() ? text : text.slice(0, length)}</div>;
}

function Card({ children, className = "", as: Tag = "div", tilt = true, ...rest }) {
  const move = (e) => {
    if (e.pointerType !== "mouse" || reduced()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    if (tilt) gsap.to(el, {
      rotationY: (x / r.width - 0.5) * 8, rotationX: -(y / r.height - 0.5) * 8,
      transformPerspective: 900, duration: 0.4, overwrite: "auto",
    });
  };
  const leave = (e) => tilt && gsap.to(e.currentTarget, { rotationX: 0, rotationY: 0, duration: 0.6, overwrite: "auto" });

  return (
    <Tag className={`card ${className}`} onPointerMove={move} onPointerLeave={leave} {...rest}>
      {children}
    </Tag>
  );
}

// button that is gently pulled towards the mouse
function Magnetic({ as: Tag = "a", children, ...rest }) {
  const move = (e) => {
    if (e.pointerType !== "mouse" || reduced()) return;
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.3 });
  };
  const leave = (e) => gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });
  return <Tag onPointerMove={move} onPointerLeave={leave} {...rest}>{children}</Tag>;
}

const Section = ({ id, number, label, title, children }) => (
  <section id={id}>
    <div className="head reveal">
      <span className="eyebrow">{String(number).padStart(2, "0")} / {label}</span>
      <h2>{title}</h2>
    </div>
    {children}
  </section>
);

const Tags = ({ items }) => (
  <div className="tags">{items.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
);

const Out = ({ href, className, children }) =>
  href ? <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a> : null;

const Timeline = ({ items }) => (
  <div className="time">
    <span className="rail"><i /></span>
    {items.map((x, i) => (
      <div className="item reveal" key={i}>
        <Card as="article" tilt={false}>
          <div className="meta"><h3>{x.title}</h3><span className="period">{x.period}</span></div>
          <div className="place">{x.place}</div>
          {x.text && <p>{x.text}</p>}
        </Card>
      </div>
    ))}
  </div>
);

const TITLES = {
  about: ["About", "Who I am"],
  skills: ["Skills", "What I work with"],
  projects: ["Projects", "Selected work"],
  experience: ["Experience", "Where I have worked"],
  education: ["Education", "What I studied"],
  certifications: ["Certifications", "What I have earned"],
  contact: ["Contact", "Let's work together"],
};


/* ---------- page ---------- */
export default function App() {
  const root = useRef(null);
  const [open, setOpen] = useState(false);

  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  // EmailJS credentials
  const SERVICE_ID = "service_03z10rm";
  const TEMPLATE_ID = "template_12fwvah";
  const PUBLIC_KEY = "1bA-u34Rl7UeQWW8N";

  const send = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        formRef.current,
        {
          publicKey: PUBLIC_KEY,
        }
      );

      setStatus("Your message has been sent successfully!");
      formRef.current.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Failed to send message. Please try again.");

    } finally {
      setLoading(false);
    }
  };

  const ids = Object.keys(TITLES).filter((id) =>
    id === "contact" ? true : id === "about" ? DATA.about : DATA[id].length
  );
  const has = (id) => ids.includes(id);
  const skills = DATA.skills.flatMap((s) => s.items);
  const meta = (id) => ({ id, number: ids.indexOf(id) + 1, label: TITLES[id][0], title: TITLES[id][1] });

  useGSAP(() => {
    document.title = `${DATA.name} - ${DATA.role}`;
    const q = gsap.utils.selector(root);

    gsap.utils.toArray("section").forEach((section) => {
      const link = q(`.links a[href="#${section.id}"]`)[0];
      ScrollTrigger.create({
        trigger: section, start: "top 45%", end: "bottom 45%",
        onToggle: (self) => link?.classList.toggle("on", self.isActive),
      });
    });
    gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

    if (reduced()) {
      gsap.set(".loader", { display: "none" });
      return;
    }

    // intro
    gsap.timeline({ defaults: { ease: "power4.out" } })
      .from(".loader i", { scaleX: 0, duration: 0.8, ease: "power2.inOut" })
      .to(".loader", { yPercent: -100, duration: 0.7, ease: "power4.inOut" })
      .set(".loader", { display: "none" })
      .from("header", { y: -80, opacity: 0, duration: 0.8 }, "-=0.3")
      .from(".mask>span", { yPercent: 110, duration: 1, stagger: 0.12 }, "<")
      .from(".intro", { y: 30, opacity: 0, duration: 0.8, stagger: 0.1 }, "<0.3");

    // skills ticker
    if (q(".track").length) gsap.to(".track", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });

    // scroll reveals
    gsap.set(".reveal", { y: 60, opacity: 0 });
    ScrollTrigger.batch(".reveal", {
      start: "top 90%",
      once: true,
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", overwrite: true }),
    });

    // counting stats
    q(".num").forEach((el) => {
      const [, number, suffix] = el.dataset.value.match(/^(\d+)(.*)$/) || [];
      if (!number) return;
      const counter = { v: 0 };
      gsap.to(counter, {
        v: Number(number), duration: 1.8, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => (el.textContent = Math.round(counter.v) + suffix),
      });
    });

    // timeline line draws while scrolling
    q(".time").forEach((time) => {
      gsap.from(time.querySelector(".rail i"), {
        scaleY: 0, ease: "none",
        scrollTrigger: { trigger: time, start: "top 80%", end: "bottom 55%", scrub: true },
      });
    });

    // soft light that follows the mouse
    const x = gsap.quickTo(".glow", "x", { duration: 0.6 });
    const y = gsap.quickTo(".glow", "y", { duration: 0.6 });
    const follow = (e) => {
      if (e.pointerType !== "mouse") return;
      gsap.set(".glow", { opacity: 1 });
      x(e.clientX);
      y(e.clientY);
    };
    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, { scope: root });

  return (
    <div ref={root}>
      <link rel="stylesheet" href={FONTS} />
      <style>{CSS}</style>
      <Background />
      <div className="glow" />
      <div className="progress" />
      <div className="loader"><b className="logo">{DATA.name}</b><i /></div>

      <header>
        <nav>
          <a className="logo" href="#home">{DATA.name}<span>.</span></a>
          <div className={`links ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
            <a href="#home">Home</a>
            {ids.map((id) => <a key={id} href={`#${id}`}>{TITLES[id][0]}</a>)}
          </div>
          <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close" : "Menu"}</button>
        </nav>
      </header>

      <main>
        <section id="home">
          <div className="hero">
            {DATA.availability && <div className="badge intro"><i />{DATA.availability}</div>}
            <h1 aria-label={DATA.name}>
              {DATA.name.split(" ").map((w, i) => (
                <Fragment key={i}><span className="mask" aria-hidden="true"><span>{w}</span></span>{" "}</Fragment>
              ))}
            </h1>
            <div className="intro"><Typed words={DATA.typing?.length ? DATA.typing : [DATA.role]} /></div>
            <p className="intro">{DATA.tagline}</p>
            <div className="btns intro">
              {has("projects") && <Magnetic className="btn fill" href="#projects">View my work</Magnetic>}
              <Magnetic className="btn" href="#contact">Contact me</Magnetic>
              {DATA.resume && <Magnetic className="btn" href={DATA.resume} download>Download resume</Magnetic>}
            </div>
          </div>
        </section>

        {skills.length > 0 && (
          <div className="marquee" aria-hidden="true">
            <div className="track">
              {/* two identical halves make the loop seamless */}
              {[0, 1].map((half) => (
                <div className="half" key={half}>
                  {[...skills, ...skills].map((s, i) => <span key={i}>{s}</span>)}
                </div>
              ))}
            </div>
          </div>
        )}

        {has("about") && (
          <Section {...meta("about")}>
            <div className="about">
              <div className="reveal">
                <Card className="photo"><div>{DATA.photo ? <img src={DATA.photo} alt={DATA.name} /> : "Your photo"}</div></Card>
              </div>
              <div className="reveal">
                <p className="lead">{DATA.about}</p>
                <div className="stats">
                  {DATA.stats.map((s) => <div key={s.label}><span className="num" data-value={s.value}>{s.value}</span><p>{s.label}</p></div>)}
                </div>
              </div>
            </div>
          </Section>
        )}

        {has("skills") && (
          <Section {...meta("skills")}>
            <div className="grid skills">
              {DATA.skills.map((s) => (
                <div className="reveal" key={s.title}>
                  <Card style={{ height: "100%" }}><h3>{s.title}</h3><Tags items={s.items} /></Card>
                </div>
              ))}
            </div>
          </Section>
        )}

        {has("projects") && (
          <Section {...meta("projects")}>
            <div className="grid projects">
              {DATA.projects.map((p, i) => (
                <div className="reveal" key={i}>
                  <Card as="article" style={{ height: "100%" }}>
                    <div className="shot">{p.image ? <img src={p.image} alt={p.title} /> : <span>Project image</span>}</div>
                    <div>
                      <span className="index">{String(i + 1).padStart(2, "0")}</span>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                      <Tags items={p.tags} />
                      <div className="row"><Out href={p.live}>Live demo ↗</Out><Out href={p.code}>Source code ↗</Out></div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </Section>
        )}

        {["experience", "education", "certifications"].map((id) =>
          has(id) && (
            <Section key={id} {...meta(id)}>
              <Timeline items={DATA[id]} />
            </Section>
          )
        )}

        <Section {...meta("contact")}>
          <div className="grid">
            <div className="reveal">
              <Card tilt={false} style={{ height: "100%" }}>
                <h3>Get in touch</h3>
                <p>Have a role or a project in mind? Send me a message.</p>
                <p style={{ marginTop: 16 }}><a href={`mailto:${DATA.email}`}>Mail : {DATA.email}</a></p>
                <p style={{ marginTop: 16 }}>Mobile : 6381567863</p>
                <div className="btns">
                  {DATA.socials.map((s) => <Out key={s.label} className="btn" href={s.url}>{s.label} ↗</Out>)}
                </div>
              </Card>
            </div>
            <div className="reveal">
              <form ref={formRef} className="card" onSubmit={send}>

                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  aria-label="Your name"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  aria-label="Your email"
                  required
                />

                <textarea
                  name="message"
                  rows="4"
                  placeholder="Your message"
                  aria-label="Your message"
                  required
                />

                <button
                  className="btn fill"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send message"}
                </button>

                {status && <p className="form-status">{status}</p>}

              </form>
            </div>
          </div>
        </Section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {DATA.name}. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );

}