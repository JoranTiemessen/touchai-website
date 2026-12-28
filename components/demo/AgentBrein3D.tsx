"use client";

// Hero (demo): een brein van puntjes in de huisstijl. Binnenin lopen drie agents met
// een laptop langs het werk; bij rood werk stoppen ze, klappen de laptop open en typen;
// het afgehandelde werk vliegt als lichtje het brein uit. Alles uit eigen vormen.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const RUIS = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const KLEUR = {
  blauw: new THREE.Color("#4A8EBB"),
  donkerblauw: new THREE.Color("#2A5E83"),
  nacht: new THREE.Color("#0B1220"),
  licht: new THREE.Color("#9FCAE3"),
  rood: new THREE.Color("#C2413F"),
};

function mat(c: THREE.Color, e = 0) {
  return new THREE.MeshStandardMaterial({ color: c, roughness: 0.38, metalness: 0.05, emissive: c, emissiveIntensity: e });
}

function maakAgent(soort: 0 | 1 | 2) {
  const g = new THREE.Group();
  const lijf = new THREE.Group();
  const hoofd = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.44, 0.5, 4, 0.12), mat(KLEUR.blauw));
  hoofd.position.y = 0.78;
  const vizier = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.25, 0.06, 3, 0.05), mat(KLEUR.nacht));
  vizier.position.set(0, 0.78, 0.25);
  const ogen = new THREE.Group();
  for (const x of [-0.1, 0.1]) {
    const oog = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.11, 0.03, 2, 0.03), mat(KLEUR.licht, 1.4));
    oog.position.set(x, 0.79, 0.285);
    ogen.add(oog);
  }
  const romp = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.28, 0.32, 3, 0.08), mat(KLEUR.donkerblauw));
  romp.position.y = 0.4;
  const steel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.16), mat(KLEUR.donkerblauw));
  steel.position.y = 1.08;
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), mat(KLEUR.licht, 2));
  lamp.position.y = 1.18;
  lijf.add(hoofd, vizier, ogen, romp, steel, lamp);

  // laptop voor de buik: scharnier aan de verre rand, scherm kijkt naar de agent
  const laptop = new THREE.Group();
  laptop.position.set(0, 0.5, 0.36);
  const basis = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.035, 0.28, 2, 0.012), mat(new THREE.Color("#CBD5E1")));
  laptop.add(basis);
  const scharnier = new THREE.Group();
  scharnier.position.set(0, 0.018, 0.14);
  const schermGeo = new RoundedBoxGeometry(0.42, 0.28, 0.02, 2, 0.01);
  schermGeo.translate(0, 0.14, 0);
  const scherm = new THREE.Mesh(schermGeo, mat(new THREE.Color("#94A3B8")));
  const gloedMat = new THREE.MeshBasicMaterial({ color: KLEUR.licht, transparent: true, opacity: 0 });
  const gloed = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.22), gloedMat);
  gloed.position.set(0, 0.14, -0.012);
  gloed.rotation.y = Math.PI;
  scharnier.add(scherm, gloed);
  laptop.add(scharnier);
  lijf.add(laptop);

  const beenGeo = new RoundedBoxGeometry(0.1, 0.26, 0.12, 2, 0.04);
  beenGeo.translate(0, -0.13, 0);
  const benen = [-0.09, 0.09].map((x) => {
    const b = new THREE.Mesh(beenGeo, mat(new THREE.Color("#1D3F57")));
    b.position.set(x, 0.27, 0);
    g.add(b);
    return b;
  });
  // armpjes: links onder de laptop, rechts met het eigen voorwerp
  const armGeo = new RoundedBoxGeometry(0.08, 0.24, 0.1, 2, 0.035);
  armGeo.translate(0, -0.12, 0);
  const armMat = mat(KLEUR.donkerblauw);
  const armL = new THREE.Group();
  armL.position.set(-0.25, 0.52, 0);
  armL.add(new THREE.Mesh(armGeo, armMat));
  armL.rotation.x = -0.9;
  const armR = new THREE.Group();
  armR.position.set(0.25, 0.52, 0);
  armR.add(new THREE.Mesh(armGeo, armMat));
  lijf.add(armL, armR);

  const hand = new THREE.Group();
  hand.position.set(0, -0.26, 0.02);
  hand.scale.setScalar(1.9);
  armR.add(hand);
  const stoom: THREE.Mesh[] = [];
  if (soort === 0) {
    // koffiemok met stoom
    const mok = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.15, 20), mat(new THREE.Color("#FFFFFF")));
    const koffie = new THREE.Mesh(new THREE.CircleGeometry(0.066, 20), mat(new THREE.Color("#6B4226")));
    koffie.rotation.x = -Math.PI / 2;
    koffie.position.y = 0.066;
    const oor = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.012, 8, 16), mat(new THREE.Color("#FFFFFF")));
    oor.position.set(0.08, 0, 0);
    const logo = new THREE.Mesh(new THREE.CircleGeometry(0.03, 16), mat(KLEUR.blauw));
    logo.position.set(0, 0, 0.073);
    const mokGroep = new THREE.Group();
    mokGroep.add(mok, koffie, oor, logo);
    mokGroep.position.set(0, -0.02, 0.07);
    hand.add(mokGroep);
    for (let i = 0; i < 3; i++) {
      const w = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }));
      w.position.set(0, 0.1, 0.07);
      hand.add(w);
      stoom.push(w);
    }
  } else if (soort === 1) {
    // stapel mappen
    const kleuren = ["#4A8EBB", "#F2C14E", "#C2413F"];
    kleuren.forEach((k, i) => {
      const map = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.035, 0.26, 2, 0.01), mat(new THREE.Color(k)));
      map.position.set((i - 1) * 0.012, i * 0.038, 0.1);
      map.rotation.y = (i - 1) * 0.12;
      hand.add(map);
    });
    const papier = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.012, 0.24, 1, 0.004), mat(new THREE.Color("#FFFFFF")));
    papier.position.set(0, 0.12, 0.1);
    hand.add(papier);
    hand.rotation.x = 0.9; // stapel plat houden
  } else {
    // vergrootglas
    const glas = new THREE.Group();
    const rand = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.018, 10, 28), mat(new THREE.Color("#1D3F57")));
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.085, 24), new THREE.MeshStandardMaterial({ color: KLEUR.licht, transparent: true, opacity: 0.45, roughness: 0.05, side: THREE.DoubleSide }));
    const steel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.14, 10), mat(new THREE.Color("#F2C14E")));
    steel.position.y = -0.155;
    glas.add(rand, lens, steel);
    glas.position.set(0, 0.06, 0.12);
    hand.add(glas);
  }

  g.add(lijf);
  return { g, lijf, benen, lamp, ogen, scharnier, gloedMat, armL, armR, hand, stoom, soort };
}

export default function AgentBrein3D({ className = "" }: { className?: string }) {
  const houder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = houder.current;
    if (!el) return;
    const stil = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    // kleinere schermen: lagere resolutie, scheelt de telefoon veel rekenwerk
    const pr = Math.min(window.devicePixelRatio, window.innerWidth < 1024 ? 1.5 : 2);
    renderer.setPixelRatio(pr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 3.0, 14.5);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8e6f1, 1.7));
    const zon = new THREE.DirectionalLight(0xffffff, 2.0);
    zon.position.set(-4, 8, 6);
    scene.add(zon);

    const wereld = new THREE.Group();
    scene.add(wereld);

    // het brein: puntjes op een bol, vervormd door ruis
    const N = 16000, R = 2.55;
    const pos = new Float32Array(N * 3);
    const willek = new Float32Array(N);
    const gulden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = gulden * i;
      pos.set([Math.cos(th) * r, y, Math.sin(th) * r], i * 3);
      willek[i] = Math.random();
    }
    const bolGeo = new THREE.BufferGeometry();
    bolGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    bolGeo.setAttribute("aWillek", new THREE.BufferAttribute(willek, 1));
    const bolMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTijd: { value: 0 }, uR: { value: R }, uPr: { value: pr }, uLicht: { value: KLEUR.licht }, uDonker: { value: KLEUR.donkerblauw } },
      vertexShader: RUIS + /* glsl */ `
        uniform float uTijd; uniform float uR; uniform float uPr;
        attribute float aWillek;
        varying float vDiepte; varying float vW;
        void main(){
          vec3 n = normalize(position);
          float golf = snoise(n * 1.3 + vec3(uTijd * 0.12)) * 0.16 + snoise(n * 3.0 - vec3(uTijd * 0.2)) * 0.04;
          // een lichte groef in het midden, zoals twee hersenhelften
          float groef = -0.22 * exp(-pow(n.x * 9.0, 2.0)) * (0.6 + 0.4 * n.y);
          vec3 p = n * uR * (1.0 + golf + groef);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vDiepte = clamp((-mv.z - 11.0) / 5.5, 0.0, 1.0);
          vW = aWillek;
          gl_PointSize = (1.1 + aWillek * 0.9) * uPr * (13.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uLicht; uniform vec3 uDonker;
        varying float vDiepte; varying float vW;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          if (dot(c, c) > 0.25) discard;
          vec3 kleur = mix(uDonker, uLicht, vDiepte * 0.8);
          float a = mix(0.9, 0.22, vDiepte) * (0.65 + 0.35 * vW);
          gl_FragColor = vec4(kleur, a);
        }`,
    });
    const brein = new THREE.Points(bolGeo, bolMat);
    wereld.add(brein);

    // zachte gloed in het midden
    const kern = new THREE.Mesh(
      new THREE.SphereGeometry(2.0, 32, 32),
      new THREE.MeshBasicMaterial({ color: KLEUR.licht, transparent: true, opacity: 0.08, depthWrite: false })
    );
    wereld.add(kern);

    // binnenin: zwevend werkvlak met het werk in een kring
    const vlak = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.75, 0.1, 64), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }));
    vlak.position.y = -0.9;
    wereld.add(vlak);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.025, 8, 96), mat(KLEUR.licht, 0.6));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.83;
    wereld.add(ring);

    type Taak = { mesh: THREE.Mesh; hoek: number; staat: "rood" | "bezig" | "vlucht" | "weg"; t: number; wacht: number; vonk: THREE.Mesh };
    // Het werk als stukjes van een bedrijf: mail, factuur, agenda, chat en betaling.
    const wit = mat(new THREE.Color("#FFFFFF"), 0.25);
    const streep = (b: number, h: number, x: number, y: number, rz = 0) => {
      const d = new THREE.Mesh(new RoundedBoxGeometry(b, h, 0.02, 1, Math.min(b, h) / 2.2), wit);
      d.position.set(x, y, 0.032);
      d.rotation.z = rz;
      return d;
    };
    const maakIcoon = (i: number, mt: THREE.MeshStandardMaterial) => {
      let m: THREE.Mesh;
      if (i === 0) { // mail
        m = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.25, 0.05, 2, 0.03), mt);
        m.add(streep(0.21, 0.025, -0.085, 0.045, -0.55), streep(0.21, 0.025, 0.085, 0.045, 0.55));
      } else if (i === 1) { // factuur
        m = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.34, 0.05, 2, 0.03), mt);
        m.add(streep(0.15, 0.025, -0.02, 0.09), streep(0.15, 0.025, -0.02, 0.03), streep(0.1, 0.025, -0.045, -0.03), streep(0.08, 0.035, 0.05, -0.1));
      } else if (i === 2) { // agenda
        m = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.3, 0.05, 2, 0.03), mt);
        m.add(streep(0.28, 0.06, 0, 0.1));
        for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) m.add(streep(0.045, 0.045, -0.08 + k * 0.08, -0.0 - r * 0.075));
      } else if (i === 3) { // chat
        m = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.24, 0.05, 3, 0.08), mt);
        const staart = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.1, 3), mt);
        staart.position.set(-0.09, -0.14, 0);
        staart.rotation.z = Math.PI;
        m.add(staart);
        for (let k = 0; k < 3; k++) m.add(streep(0.045, 0.045, -0.07 + k * 0.07, 0));
      } else { // betaling
        m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 32), mt);
        m.rotation.x = Math.PI / 2;
        const binnen = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 32), wit);
        binnen.position.y = 0.03;
        binnen.rotation.x = Math.PI / 2;
        m.add(binnen);
        const icoon = new THREE.Group();
        icoon.add(m);
        return { m, wrap: icoon };
      }
      return { m, wrap: m };
    };
    const taken: Taak[] = [0, 1, 2, 3, 4].map((i) => {
      const hoek = (i / 5) * Math.PI * 2 + 0.3;
      const mt = new THREE.MeshStandardMaterial({ color: KLEUR.rood.clone(), emissive: KLEUR.rood.clone(), emissiveIntensity: 0.2, roughness: 0.35, transparent: true });
      const { wrap } = maakIcoon(i, mt);
      const m = wrap as THREE.Mesh;
      (m as unknown as { material: THREE.Material }).material = mt;
      m.position.set(Math.cos(hoek) * 1.62, -0.62, Math.sin(hoek) * 1.62);
      wereld.add(m);
      const vonk = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), new THREE.MeshBasicMaterial({ color: KLEUR.licht, transparent: true, opacity: 0 }));
      wereld.add(vonk);
      return { mesh: m, hoek, staat: "rood", t: 0, wacht: 0, vonk };
    });

    const agents = [0, 2.1, 4.2].map((hoek, i) => {
      const a = maakAgent(i as 0 | 1 | 2);
      a.g.scale.setScalar(0.72);
      wereld.add(a.g);
      return { ...a, hoek, werkt: -1, werkT: 0 };
    });

    const zetMaat = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    zetMaat();
    const ro = new ResizeObserver(zetMaat);
    ro.observe(el);

    const muis = { x: 0, y: 0 };
    const opMuis = (e: PointerEvent) => {
      muis.x = (e.clientX / window.innerWidth) * 2 - 1;
      muis.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", opMuis, { passive: true });
    let zichtbaar = true;
    const io = new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting; }, { threshold: 0.01 });
    io.observe(el);

    const klok = new THREE.Clock();
    let tijd = 0, raf = 0;
    const hoekVerschil = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

    const stap = (dt: number) => {
      tijd += dt;
      bolMat.uniforms.uTijd.value = tijd;
      brein.rotation.y = tijd * 0.06;
      wereld.rotation.y += (muis.x * 0.35 - wereld.rotation.y) * 0.04;
      wereld.rotation.x += (muis.y * 0.12 - wereld.rotation.x) * 0.04;
      wereld.position.y = Math.sin(tijd * 0.8) * 0.05;
      camera.lookAt(0, -0.35, 0);

      for (const a of agents) {
        if (a.werkt < 0) {
          a.hoek += dt * 0.32;
          // rood werk vlakbij? stoppen en aan de slag
          for (let i = 0; i < taken.length; i++) {
            const tk = taken[i];
            if (tk.staat === "rood" && Math.abs(hoekVerschil(a.hoek, tk.hoek)) < 0.05 && !agents.some((b) => b.werkt === i)) {
              a.werkt = i; a.werkT = 0; tk.staat = "bezig"; break;
            }
          }
        } else {
          a.werkT += dt;
          if (a.werkT > 1.6) {
            const tk = taken[a.werkt];
            tk.staat = "vlucht"; tk.t = 0;
            a.werkt = -1;
          }
        }
        const r = 1.25;
        a.g.position.set(Math.cos(a.hoek) * r, -0.84, Math.sin(a.hoek) * r);
        const werkend = a.werkt >= 0;
        // lopen: kijkrichting langs de kring; werken: naar het werk toe (naar buiten)
        const doelRot = werkend ? Math.atan2(Math.cos(a.hoek), Math.sin(a.hoek)) : Math.atan2(-Math.sin(a.hoek), Math.cos(a.hoek));
        a.g.rotation.y += hoekVerschil(doelRot, a.g.rotation.y) * 0.15;
        const fase = tijd * 9 + a.hoek * 10;
        const zwaai = werkend ? 0 : Math.sin(fase) * 0.5;
        a.benen[0].rotation.x = zwaai;
        a.benen[1].rotation.x = -zwaai;
        a.lijf.position.y = werkend ? Math.abs(Math.sin(tijd * 22)) * 0.012 : Math.abs(Math.sin(fase)) * 0.035;
        // laptop open bij werken, dicht bij lopen
        const doelScharnier = werkend ? 0.28 : -Math.PI / 2 + 0.05;
        a.scharnier.rotation.x += (doelScharnier - a.scharnier.rotation.x) * 0.18;
        a.gloedMat.opacity += ((werkend ? 0.6 + Math.sin(tijd * 14) * 0.25 : 0) - a.gloedMat.opacity) * 0.2;
        (a.lamp.material as THREE.MeshStandardMaterial).emissiveIntensity = werkend ? 2.5 + Math.sin(tijd * 12) : 1.2 + Math.sin(tijd * 3) * 0.6;
        a.ogen.scale.y = (tijd + a.hoek) % 4.2 < 0.12 ? 0.15 : 1;
        // armen: rechts zwaait mee bij lopen; bij werken typen beide handen
        const armDoel = werkend ? -0.95 + Math.sin(tijd * 24) * 0.08 : -0.55 + Math.sin(fase) * 0.25;
        a.armR.rotation.x += (armDoel - a.armR.rotation.x) * 0.2;
        a.armL.rotation.x = werkend ? -0.95 + Math.sin(tijd * 24 + 1.5) * 0.08 : -0.9;
        if (a.soort === 2) a.hand.rotation.z = werkend ? 0 : Math.sin(tijd * 2.2) * 0.5; // zoeken
        if (a.soort === 0) a.hand.rotation.x = -a.armR.rotation.x - 0.0; // mok rechtop
        a.stoom.forEach((w, k) => {
          const f = (tijd * 0.6 + k / 3) % 1;
          w.position.set(Math.sin(f * 6 + k) * 0.02, 0.09 + f * 0.22, 0.07);
          (w.material as THREE.MeshBasicMaterial).opacity = 0.55 * (1 - f);
          w.scale.setScalar(0.7 + f * 1.1);
        });
      }

      for (const tk of taken) {
        const m = tk.mesh;
        const mt = m.material as THREE.MeshStandardMaterial;
        const vm = tk.vonk.material as THREE.MeshBasicMaterial;
        if (tk.staat === "rood" || tk.staat === "bezig") {
          m.position.y = -0.62 + Math.sin(tijd * 2 + tk.hoek) * 0.04;
          m.rotation.y += dt * (tk.staat === "bezig" ? 2.5 : 0.6);
          const doel = tk.staat === "bezig" ? KLEUR.blauw : KLEUR.rood;
          mt.color.lerp(doel, tk.staat === "bezig" ? 0.04 : 0.1);
          mt.emissive.lerp(doel, tk.staat === "bezig" ? 0.04 : 0.1);
          mt.opacity = Math.min(1, mt.opacity + dt * 2);
          m.scale.setScalar(Math.min(1, m.scale.x + dt * 3));
        } else if (tk.staat === "vlucht") {
          tk.t += dt;
          // het werk wordt een lichtje en vliegt het brein uit
          m.scale.setScalar(Math.max(0.01, 1 - tk.t * 3));
          const k = Math.min(1, tk.t / 1.6);
          const uit = new THREE.Vector3(Math.cos(tk.hoek), 0.9, Math.sin(tk.hoek)).normalize().multiplyScalar(1.6 + k * 2.6);
          tk.vonk.position.set(uit.x, -0.6 + uit.y, uit.z);
          vm.opacity = k < 0.8 ? Math.min(1, tk.t * 4) : (1 - k) * 5;
          tk.vonk.scale.setScalar(1 + Math.sin(k * Math.PI) * 0.8);
          if (tk.t > 1.6) { tk.staat = "weg"; tk.wacht = 1.5 + Math.random() * 3; vm.opacity = 0; }
        } else {
          tk.wacht -= dt;
          if (tk.wacht <= 0) {
            tk.staat = "rood";
            mt.color.copy(KLEUR.rood); mt.emissive.copy(KLEUR.rood);
            mt.opacity = 0; m.scale.setScalar(0.01);
          }
        }
      }
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(klok.getDelta(), 0.05);
      if (!zichtbaar || document.hidden) return;
      stap(dt);
      renderer.render(scene, camera);
    };
    if (stil) { stap(0.016); renderer.render(scene, camera); } else loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", opMuis);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mt = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mt)) mt.forEach((x) => x.dispose()); else mt?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={houder} className={`relative ${className}`} role="img" aria-label="Animatie: een brein van puntjes waarin agents met een laptop het rode werk overnemen" />;
}
