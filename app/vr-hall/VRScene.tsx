"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const tours = [
  ["Лаборатория Солнечной системы", "Изучение орбит, масштаба и движения планет через 3D-сцену."],
  ["AR-модель мозга", "Виртуальный проход по нейронным связям, памяти и зонам внимания."],
  ["Древняя Кызылорда", "Образовательный тур по истории, культуре и географии региона."]
];

export function VRScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeTour, setActiveTour] = useState(tours[0]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const colors = [0x0ea5e9, 0x14b8a6, 0x6366f1, 0x10b981];
    for (let index = 0; index < 16; index += 1) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 0.8, 0.04),
        new THREE.MeshBasicMaterial({ color: colors[index % colors.length], transparent: true, opacity: 0.68, wireframe: index % 2 === 0 })
      );
      const angle = (index / 16) * Math.PI * 2;
      mesh.position.set(Math.cos(angle) * 2.2, Math.sin(angle * 1.5), Math.sin(angle) * 1.2);
      mesh.rotation.set(angle, angle * 0.4, angle * 0.2);
      group.add(mesh);
    }

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.65, 1),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, wireframe: true, transparent: true, opacity: 0.72 })
    );
    group.add(core);

    function resize() {
      if (!mount) return;
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
    }

    window.addEventListener("resize", resize);
    renderer.setAnimationLoop((time) => {
      group.rotation.y = time / 4500;
      core.rotation.x = time / 1600;
      renderer.render(scene, camera);
    });

    return () => {
      window.removeEventListener("resize", resize);
      renderer.setAnimationLoop(null);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
      <section className="glass overflow-hidden rounded-lg">
        <div ref={mountRef} className="h-[560px] w-full" />
      </section>
      <aside className="glass grid content-start gap-4 rounded-lg p-5">
        <p className="text-sm font-black uppercase text-teal-700">VR/AR зал</p>
        <h2 className="text-3xl font-black">{activeTour[0]}</h2>
        <p className="text-slate-600">{activeTour[1]}</p>
        <div className="grid gap-3">
          {tours.map((tour) => (
            <button
              key={tour[0]}
              className={`rounded-lg border px-4 py-3 text-left font-black ${
                tour[0] === activeTour[0] ? "border-sky-300 bg-sky-600/15" : "border-slate-200 bg-slate-50"
              }`}
              onClick={() => setActiveTour(tour)}
              type="button"
            >
              {tour[0]}
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
