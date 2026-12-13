import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Ambient3DBackgroundProps {
  motionPaused: boolean;
}

export const Ambient3DBackground: React.FC<Ambient3DBackgroundProps> = ({ motionPaused }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    if (motionPaused) return;
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        46,
        window.innerWidth / window.innerHeight,
        0.1,
        100
      );
      camera.position.set(0, 0, 14.5);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 1.1));
      const keyLight = new THREE.DirectionalLight(0x0d9488, 0.9);
      keyLight.position.set(5, 8, 8);
      scene.add(keyLight);

      // 1. Calming 3D Heartbeat Pulse Wave
      const segs = 90;
      const pulsePts: THREE.Vector3[] = [];
      for (let i = 0; i <= segs; i++) {
        pulsePts.push(new THREE.Vector3(((i / segs) - 0.5) * 24, 0, -3.2));
      }
      const waveGeo = new THREE.BufferGeometry().setFromPoints(pulsePts);
      const waveMat = new THREE.LineBasicMaterial({
        color: 0x0d9488,
        transparent: true,
        opacity: 0.22,
      });
      scene.add(new THREE.Line(waveGeo, waveMat));

      // Secondary softer mint echo wave
      const echoGeo = new THREE.BufferGeometry().setFromPoints(
        pulsePts.map((p) => p.clone().setZ(-4.2))
      );
      const echoMat = new THREE.LineBasicMaterial({
        color: 0x5eead4,
        transparent: true,
        opacity: 0.26,
      });
      scene.add(new THREE.Line(echoGeo, echoMat));

      // 2. Floating Soft-Lit Glass Spheres
      const glassTeal = new THREE.MeshPhysicalMaterial({
        color: 0x0d9488,
        transparent: true,
        opacity: 0.1,
        roughness: 0.15,
        clearcoat: 1.0,
      });
      const glassMint = new THREE.MeshPhysicalMaterial({
        color: 0xa7f3d0,
        transparent: true,
        opacity: 0.18,
        roughness: 0.2,
        clearcoat: 0.9,
      });

      const spheres = [
        { mesh: new THREE.Mesh(new THREE.SphereGeometry(1.5, 28, 28), glassMint), x: -7.2, y: 3.2, z: -5, s: 0.35, p: 0 },
        { mesh: new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 24), glassTeal), x: 7.4, y: 2.8, z: -4.5, s: 0.3, p: 1.8 },
        { mesh: new THREE.Mesh(new THREE.SphereGeometry(1.8, 28, 28), glassMint), x: 6.2, y: -3.5, z: -6, s: 0.25, p: 3.1 },
        { mesh: new THREE.Mesh(new THREE.SphereGeometry(1.25, 24, 24), glassTeal), x: -6.0, y: -3.1, z: -4, s: 0.32, p: 4.5 },
      ];
      spheres.forEach((sp) => {
        sp.mesh.position.set(sp.x, sp.y, sp.z);
        scene.add(sp.mesh);
      });

      // 3. Gentle Healing Particles
      const particleCount = 70;
      const pPositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        pPositions[i * 3] = (Math.random() - 0.5) * 24;
        pPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        pPositions[i * 3 + 2] = -2 - Math.random() * 6;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0x0d9488,
        size: 0.11,
        transparent: true,
        opacity: 0.28,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      const onResize = () => {
        if (!renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const animate = () => {
        const t = clock.getElapsedTime();

        const posA = waveGeo.getAttribute('position') as THREE.BufferAttribute;
        const posB = echoGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const x = (u - 0.5) * 24;
          const phase = ((u * 2.0 - t * 0.2) % 1 + 1) % 1;
          let y = Math.sin(u * 6 + t * 0.7) * 0.22;
          const d = Math.abs(phase - 0.5);
          if (d < 0.08) {
            y += Math.sin(((0.08 - d) / 0.08) * Math.PI) * 1.15;
          }
          posA.setXYZ(i, x, y - 0.6, -3.2);
          posB.setXYZ(i, x, y * 0.7 - 0.9, -4.2);
        }
        posA.needsUpdate = true;
        posB.needsUpdate = true;

        spheres.forEach((sp) => {
          sp.mesh.position.y = sp.y + Math.sin(t * sp.s + sp.p) * 0.45;
          sp.mesh.position.x = sp.x + Math.cos(t * sp.s * 0.7 + sp.p) * 0.25;
        });

        const partAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let py = partAttr.getY(i) + 0.008;
          if (py > 7) py = -7;
          partAttr.setY(i, py);
        }
        partAttr.needsUpdate = true;

        renderer?.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        window.removeEventListener('resize', onResize);
        cancelAnimationFrame(frameId);
        waveGeo.dispose();
        echoGeo.dispose();
        pGeo.dispose();
        spheres.forEach((s) => s.mesh.geometry.dispose());
        renderer?.dispose();
      };
    } catch {
      setWebglReady(false);
    }
  }, [motionPaused]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute -top-28 -left-28 h-[520px] w-[520px] rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(236,253,245,0.95) 0%, rgba(250,249,246,0) 70%)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 h-[480px] w-[480px] rounded-full opacity-65 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(13,148,136,0.14) 0%, rgba(248,250,252,0) 70%)',
        }}
      />
      {!motionPaused && webglReady && <div ref={mountRef} className="absolute inset-0" />}
      <div className="absolute inset-0 bg-[#FAF9F6]/35" />
    </div>
  );
};
