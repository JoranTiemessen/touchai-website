"use client";

// 3D-scène voor de hero (demo): acht stappen op een zwevend platform, rood werk dat
// binnenkomt, drie agents die de route lopen en het werk overnemen. Alles uit
// primitieve vormen in de huisstijl; geen foto's, geen gegenereerde beelden.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const STAPPEN = [
  { lb: "Aanvraag", hand: true },
  { lb: "Offerte", hand: true },
  { lb: "Akkoord", hand: false },
  { lb: "Inplannen", hand: false },
  { lb: "Uitvoeren", hand: false },
  { lb: "Factuur", hand: true },
  { lb: "Betaling", hand: true },
  { lb: "Opvolging", hand: true },
];

const KLEUR = {
  blauw: new THREE.Color("#4A8EBB"),
  donkerblauw: new THREE.Color("#2A5E83"),
  nacht: new THREE.Color("#0B1220"),
  licht: new THREE.Color("#9FCAE3"),
  rood: new THREE.Color("#C2413F"),
  sokkel: new THREE.Color("#EDF1F5"),
};

type Taak = { mesh: THREE.Mesh; staat: "rood" | "over" | "weg"; t: number; wacht: number };

function maakAgent() {
  const g = new THREE.Group();
  const mat = (c: THREE.Color, e = 0) =>
    new THREE.MeshStandardMaterial({ color: c, roughness: 0.38, metalness: 0.05, emissive: c, emissiveIntensity: e });

  const lijf = new THREE.Group();
  const hoofd = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.44, 0.5, 4, 0.12), mat(KLEUR.blauw));
  hoofd.position.y = 0.78;
  hoofd.castShadow = true;
  const vizier = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.25, 0.06, 3, 0.05), mat(KLEUR.nacht));
  vizier.position.set(0, 0.78, 0.25);
  const oogGeo = new RoundedBoxGeometry(0.08, 0.11, 0.03, 2, 0.03);
  const ogen = new THREE.Group();
  for (const x of [-0.1, 0.1]) {
    const oog = new THREE.Mesh(oogGeo, mat(KLEUR.licht, 1.4));
    oog.position.set(x, 0.79, 0.285);
    ogen.add(oog);
  }
  const romp = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.28, 0.32, 3, 0.08), mat(KLEUR.donkerblauw));
  romp.position.y = 0.4;
  romp.castShadow = true;
  const steel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.16), mat(KLEUR.donkerblauw));
  steel.position.y = 1.08;
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), mat(KLEUR.licht, 2));
  lamp.position.y = 1.18;
  lijf.add(hoofd, vizier, ogen, romp, steel, lamp);

  const beenGeo = new RoundedBoxGeometry(0.1, 0.26, 0.12, 2, 0.04);
  beenGeo.translate(0, -0.13, 0);
  const benen = [-0.09, 0.09].map((x) => {
    const b = new THREE.Mesh(beenGeo, mat(new THREE.Color("#1D3F57")));
    b.position.set(x, 0.27, 0);
    b.castShadow = true;
    g.add(b);
    return b;
  });
  g.add(lijf);
  return { g, lijf, benen, lamp, ogen };
}

export default function AgentScene3D({ className = "" }: { className?: string }) {
  const houder = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = houder.current;
    if (!el) return;
    const stil = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
    const basisCam = new THREE.Vector3(11.3, 10.2, 13.8);
    camera.position.copy(basisCam);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8e6f1, 1.6));
    const zon = new THREE.DirectionalLight(0xffffff, 2.2);
    zon.position.set(-5, 10, 6);
    zon.castShadow = true;
    zon.shadow.mapSize.set(1024, 1024);
    zon.shadow.camera.left = -7;
    zon.shadow.camera.right = 7;
    zon.shadow.camera.top = 6;
    zon.shadow.camera.bottom = -6;
    zon.shadow.radius = 6;
    zon.shadow.bias = -0.0005;
    scene.add(zon);
    const tegenlicht = new THREE.DirectionalLight(0x9fcae3, 0.9);
    tegenlicht.position.set(6, 4, -6);
    scene.add(tegenlicht);

    // zwevend platform
    const wereld = new THREE.Group();
    scene.add(wereld);
    const platform = new THREE.Mesh(
      new RoundedBoxGeometry(9.6, 0.36, 5.6, 6, 0.18),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 })
    );
    platform.position.y = -0.18;
    platform.receiveShadow = true;
    wereld.add(platform);
    const rand = new THREE.Mesh(
      new RoundedBoxGeometry(9.7, 0.06, 5.7, 4, 0.03),
      new THREE.MeshStandardMaterial({ color: KLEUR.licht, roughness: 0.4, emissive: KLEUR.licht, emissiveIntensity: 0.25 })
    );
    rand.position.y = -0.38;
    wereld.add(rand);

    // route: voorste rij links naar rechts, bocht, achterste rij terug
    const posities = [
      [-3.3, 1.3], [-1.1, 1.5], [1.1, 1.3], [3.3, 1.1],
      [3.4, -1.2], [1.1, -1.4], [-1.1, -1.2], [-3.3, -1.0],
    ].map(([x, z]) => new THREE.Vector3(x, 0, z));
    const curve = new THREE.CatmullRomCurve3(posities, true, "catmullrom", 0.4);
    const pad = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 200, 0.07, 8, true),
      new THREE.MeshStandardMaterial({ color: 0xd6e6f2, roughness: 0.6 })
    );
    pad.scale.y = 0.25;
    pad.receiveShadow = true;
    wereld.add(pad);

    // stappen met sokkels en taken
    const taken: (Taak | null)[] = [];
    const taakGeo = new RoundedBoxGeometry(0.42, 0.42, 0.42, 4, 0.1);
    const stapT = posities.map((p) => {
      // parameter op de curve die het dichtst bij de sokkel ligt
      let best = 0, d = Infinity;
      for (let i = 0; i <= 400; i++) {
        const t = i / 400;
        const dd = curve.getPointAt(t).distanceTo(p);
        if (dd < d) { d = dd; best = t; }
      }
      return best;
    });
    posities.forEach((p, i) => {
      const sokkel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.52, 0.56, 0.16, 48),
        new THREE.MeshStandardMaterial({ color: KLEUR.sokkel, roughness: 0.5 })
      );
      sokkel.position.set(p.x, 0.08, p.z);
      sokkel.receiveShadow = true;
      sokkel.castShadow = true;
      wereld.add(sokkel);
      if (STAPPEN[i].hand) {
        const m = new THREE.Mesh(
          taakGeo,
          new THREE.MeshStandardMaterial({ color: KLEUR.rood.clone(), roughness: 0.35, emissive: KLEUR.rood.clone(), emissiveIntensity: 0.15, transparent: true })
        );
        m.position.set(p.x + 0.7, 0.5, p.z - 0.15);
        m.castShadow = true;
        wereld.add(m);
        taken.push({ mesh: m, staat: "rood", t: 0, wacht: 0 });
      } else taken.push(null);
    });

    // drie agents
    const agents = [0, 1 / 3, 2 / 3].map((start) => {
      const a = maakAgent();
      a.g.scale.setScalar(1.25);
      wereld.add(a.g);
      return { ...a, t: start };
    });

    // maat
    const zetMaat = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.fov = w < 560 ? 30 : 33;
      camera.updateProjectionMatrix();
    };
    zetMaat();
    const ro = new ResizeObserver(zetMaat);
    ro.observe(el);

    // muis-parallax
    const muis = { x: 0, y: 0 };
    const opMuis = (e: PointerEvent) => {
      muis.x = (e.clientX / window.innerWidth) * 2 - 1;
      muis.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", opMuis, { passive: true });

    // alleen renderen als hij in beeld is
    let zichtbaar = true;
    const io = new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting; }, { threshold: 0.01 });
    io.observe(el);

    const v = new THREE.Vector3();
    const klok = new THREE.Clock();
    let tijd = 0;
    let raf = 0;

    const stap = (dt: number) => {
      tijd += dt;
      // platform zweeft
      wereld.position.y = Math.sin(tijd * 0.8) * 0.06;
      // camera volgt de muis zacht
      camera.position.x += (basisCam.x + muis.x * 1.2 - camera.position.x) * 0.04;
      camera.position.y += (basisCam.y - muis.y * 0.8 - camera.position.y) * 0.04;
      camera.lookAt(0.2, -1.3, 0);

      // agents lopen de route
      for (const a of agents) {
        a.t = (a.t + dt * 0.028) % 1;
        const p = curve.getPointAt(a.t);
        const r = curve.getTangentAt(a.t);
        a.g.position.set(p.x, 0.02, p.z);
        a.g.rotation.y = Math.atan2(r.x, r.z);
        const fase = tijd * 9 + a.t * 50;
        a.benen[0].rotation.x = Math.sin(fase) * 0.5;
        a.benen[1].rotation.x = -Math.sin(fase) * 0.5;
        a.lijf.position.y = Math.abs(Math.sin(fase)) * 0.04;
        (a.lamp.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.2 + Math.sin(tijd * 4 + a.t * 9) * 0.8;
        a.ogen.scale.y = (tijd + a.t * 7) % 4.2 < 0.12 ? 0.15 : 1;

        // langs een rode taak? overnemen
        stapT.forEach((st, i) => {
          const tk = taken[i];
          if (!tk || tk.staat !== "rood") return;
          const d = Math.abs(((a.t - st + 1.5) % 1) - 0.5);
          if (d < 0.012) { tk.staat = "over"; tk.t = 0; }
        });
      }

      // taken: rood -> blauw, stijgt op, verdwijnt, komt later rood terug
      taken.forEach((tk, i) => {
        if (!tk) return;
        const m = tk.mesh;
        const mat = m.material as THREE.MeshStandardMaterial;
        const basis = posities[i];
        if (tk.staat === "rood") {
          m.position.y = 0.5 + Math.sin(tijd * 2 + i) * 0.06;
          m.rotation.y += dt * 0.6;
          mat.color.lerp(KLEUR.rood, 0.1);
          mat.emissive.lerp(KLEUR.rood, 0.1);
          mat.opacity = Math.min(1, mat.opacity + dt * 2);
          const s = Math.min(1, m.scale.x + dt * 3);
          m.scale.setScalar(s);
        } else if (tk.staat === "over") {
          tk.t += dt;
          mat.color.lerp(KLEUR.blauw, 0.15);
          mat.emissive.lerp(KLEUR.blauw, 0.15);
          mat.emissiveIntensity = 0.35;
          const pop = tk.t < 0.25 ? 1 + Math.sin((tk.t / 0.25) * Math.PI) * 0.35 : 1;
          m.scale.setScalar(pop);
          if (tk.t > 0.6) {
            m.position.y += dt * 1.6;
            m.rotation.y += dt * 3;
            mat.opacity = Math.max(0, mat.opacity - dt * 1.4);
          }
          if (mat.opacity <= 0) { tk.staat = "weg"; tk.wacht = 2.5 + Math.random() * 3; }
        } else {
          tk.wacht -= dt;
          if (tk.wacht <= 0) {
            tk.staat = "rood";
            m.position.set(basis.x + 0.7, 0.5, basis.z - 0.15);
            m.scale.setScalar(0.01);
            mat.opacity = 0;
            mat.emissiveIntensity = 0.15;
          }
        }
      });

      // labels boven de sokkels
      const w = el.clientWidth, h = el.clientHeight;
      posities.forEach((p, i) => {
        const lab = labels.current[i];
        if (!lab) return;
        v.set(p.x, 0.02 + wereld.position.y, p.z + 0.78).project(camera);
        lab.style.transform = `translate(-50%, 0) translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px)`;
        const tk = taken[i];
        lab.dataset.staat = tk ? (tk.staat === "rood" ? "hand" : "agent") : "rust";
      });
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(klok.getDelta(), 0.05);
      if (!zichtbaar || document.hidden) return;
      stap(dt);
      renderer.render(scene, camera);
    };

    if (stil) {
      stap(0.016);
      renderer.render(scene, camera);
    } else loop();
    el.dataset.klaar = "1";

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", opMuis);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={houder} className={`agent-scene relative ${className}`} aria-label="Animatie: agents lopen langs de acht stappen en nemen het rode werk over" role="img">
      {STAPPEN.map((s, i) => (
        <div key={s.lb} ref={(n) => { labels.current[i] = n; }} className="agent-scene-label" data-staat={s.hand ? "hand" : "rust"}>
          {s.lb}
        </div>
      ))}
    </div>
  );
}
