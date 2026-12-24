"use client";

// Klantlogo in 3D. Staat er een SVG op /logos/<slug>.svg, dan wordt die geëxtrudeerd;
// anders tijdelijk de bedrijfsnaam in 3D (plaatshouder tot het echte logo er is).
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import fontJson from "three/examples/fonts/helvetiker_bold.typeface.json";

export default function Logo3D({ slug, naam, kleur = "#4A8EBB" }: { slug: string; naam: string; kleur?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let weg = false;
    const stil = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0.6, 9);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xcfe0ee, 1.5));
    const zon = new THREE.DirectionalLight(0xffffff, 2.4);
    zon.position.set(-4, 6, 6);
    scene.add(zon);
    const rand = new THREE.DirectionalLight(0x9fcae3, 1.4);
    rand.position.set(5, 2, -4);
    scene.add(rand);

    const groep = new THREE.Group();
    scene.add(groep);
    const voor = new THREE.MeshStandardMaterial({ color: kleur, roughness: 0.3, metalness: 0.25 });
    const zij = new THREE.MeshStandardMaterial({ color: new THREE.Color(kleur).multiplyScalar(0.55), roughness: 0.45, metalness: 0.2 });

    const plaats = (geo: THREE.BufferGeometry) => {
      geo.computeBoundingBox();
      const b = geo.boundingBox!;
      const breed = b.max.x - b.min.x, hoog = b.max.y - b.min.y;
      geo.translate(-(b.min.x + breed / 2), -(b.min.y + hoog / 2), 0);
      const mesh = new THREE.Mesh(geo, [voor, zij]);
      const schaal = Math.min(5.2 / breed, 2.4 / hoog);
      mesh.scale.setScalar(schaal);
      groep.add(mesh);
    };

    const alsTekst = () => {
      const font = new FontLoader().parse(fontJson as never);
      const geo = new TextGeometry(naam, {
        font, size: 1, depth: 0.32, curveSegments: 8,
        bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.03, bevelSegments: 4,
      });
      plaats(geo);
    };

    fetch(`/logos/${slug}.svg`, { method: "GET" })
      .then((r) => (r.ok && (r.headers.get("content-type") || "").includes("svg") ? r.text() : null))
      .then((svg) => {
        if (weg) return;
        if (!svg) return alsTekst();
        const data = new SVGLoader().parse(svg);
        const svgGroep = new THREE.Group();
        // Diepte en afronding naar verhouding van het logo, zodat fijne tekst (taglines) niet dichtloopt.
        const vormen: { vorm: THREE.Shape; c: THREE.Color }[] = [];
        let minX = Infinity, maxX = -Infinity;
        for (const pad of data.paths) {
          const vulling = (pad.userData?.style?.fill as string) || kleur;
          if (vulling === "none") continue;
          const c = new THREE.Color(vulling);
          // Heel donkere kleuren worden onder het licht bijna zwart: iets optillen, tint blijft gelijk.
          const hsl = { h: 0, s: 0, l: 0 };
          c.getHSL(hsl);
          if (hsl.l < 0.16) c.setHSL(hsl.h, hsl.s, 0.16);
          for (const vorm of SVGLoader.createShapes(pad)) {
            for (const pt of vorm.getPoints()) { minX = Math.min(minX, pt.x); maxX = Math.max(maxX, pt.x); }
            vormen.push({ vorm, c });
          }
        }
        const breedte = Math.max(1, maxX - minX);
        for (const { vorm, c } of vormen) {
          const mVoor = new THREE.MeshStandardMaterial({ color: c, roughness: 0.32, metalness: 0.2 });
          const mZij = new THREE.MeshStandardMaterial({ color: c.clone().multiplyScalar(0.6), roughness: 0.45, metalness: 0.15 });
          const g = new THREE.ExtrudeGeometry(vorm, {
            depth: breedte * 0.014, bevelEnabled: true, bevelThickness: breedte * 0.0015, bevelSize: breedte * 0.0006, bevelSegments: 3, curveSegments: 12,
          });
          svgGroep.add(new THREE.Mesh(g, [mVoor, mZij]));
        }
        svgGroep.scale.y = -1; // SVG-y loopt omlaag
        const box = new THREE.Box3().setFromObject(svgGroep);
        const maat = box.getSize(new THREE.Vector3());
        const midden = box.getCenter(new THREE.Vector3());
        const schaal = Math.min(6.4 / maat.x, 3.0 / maat.y);
        const houder = new THREE.Group();
        svgGroep.position.sub(midden);
        houder.add(svgGroep);
        houder.scale.setScalar(schaal);
        groep.add(houder);
      })
      .catch(() => !weg && alsTekst());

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

    // zacht meedraaien met de muis boven de kaart
    const doel = { x: 0, y: 0 };
    const kaart = el.closest("[data-case]") as HTMLElement | null;
    const opMuis = (e: PointerEvent) => {
      const r = (kaart || el).getBoundingClientRect();
      doel.x = ((e.clientX - r.left) / r.width - 0.5) * 0.9;
      doel.y = ((e.clientY - r.top) / r.height - 0.5) * 0.5;
    };
    const uit = () => { doel.x = 0; doel.y = 0; };
    kaart?.addEventListener("pointermove", opMuis);
    kaart?.addEventListener("pointerleave", uit);

    let zichtbaar = false;
    const io = new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);

    const klok = new THREE.Clock();
    let t = 0, raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(klok.getDelta(), 0.05);
      if (!zichtbaar || document.hidden) return;
      t += dt;
      const draai = stil ? 0 : Math.sin(t * 0.7) * 0.32;
      groep.rotation.y += (draai + doel.x - groep.rotation.y) * 0.06;
      groep.rotation.x += (doel.y * 0.6 - groep.rotation.x) * 0.06;
      groep.position.y = stil ? 0 : Math.sin(t * 1.2) * 0.08;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      weg = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      kaart?.removeEventListener("pointermove", opMuis);
      kaart?.removeEventListener("pointerleave", uit);
      groep.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); const mt = m.material as THREE.Material | THREE.Material[] | undefined; if (Array.isArray(mt)) mt.forEach((x) => x.dispose()); else mt?.dispose(); });
      voor.dispose();
      zij.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [slug, naam, kleur]);

  return <div ref={ref} className="h-full w-full" role="img" aria-label={`Logo van ${naam}`} />;
}
