import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Calendar, Clock, FileText, HelpCircle, Pill } from 'lucide-react';
import { useCareBridge } from '../../context/CareBridgeContext';

export const HeroStoryCharacter3D: React.FC = () => {
  const { motionPaused, t } = useCareBridge();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (webglFailed) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;

    try {
      const width = host.clientWidth || 380;
      const height = host.clientHeight || 300;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(0, 0.7, 7.2);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      host.innerHTML = '';
      host.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 1.3));
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
      keyLight.position.set(4, 7, 6);
      scene.add(keyLight);

      const tealFill = new THREE.PointLight(0x0d9488, 1.1, 16);
      tealFill.position.set(-4, 1, 4);
      scene.add(tealFill);

      const stage = new THREE.Group();
      scene.add(stage);

      // Soft circular home rug / pedestal
      const rug = new THREE.Mesh(
        new THREE.CylinderGeometry(1.7, 1.8, 0.12, 36),
        new THREE.MeshPhysicalMaterial({ color: 0xccfbf1, roughness: 0.6 })
      );
      rug.position.y = -1.38;
      stage.add(rug);

      // Stylized 3D Character (Patient at Home)
      const character = new THREE.Group();
      stage.add(character);

      const skinMat = new THREE.MeshPhysicalMaterial({ color: 0xf4c7a1, roughness: 0.45 });
      const sweaterMat = new THREE.MeshPhysicalMaterial({ color: 0x0d9488, roughness: 0.4 });
      const pantsMat = new THREE.MeshPhysicalMaterial({ color: 0x1e293b, roughness: 0.5 });
      const hairMat = new THREE.MeshPhysicalMaterial({ color: 0x334155, roughness: 0.6 });

      // Legs
      const legGeo = new THREE.CapsuleGeometry(0.16, 0.55, 8, 16);
      const leftLeg = new THREE.Mesh(legGeo, pantsMat);
      leftLeg.position.set(-0.24, -0.9, 0);
      const rightLeg = new THREE.Mesh(legGeo, pantsMat);
      rightLeg.position.set(0.24, -0.9, 0);
      character.add(leftLeg, rightLeg);

      // Torso (cozy sweater)
      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 0.65, 12, 24), sweaterMat);
      torso.position.set(0, -0.1, 0);
      character.add(torso);

      // Head + Hair + Friendly Eyes
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.85, 0);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 24), skinMat);
      const hair = new THREE.Mesh(
        new THREE.SphereGeometry(0.395, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.55),
        hairMat
      );
      hair.rotation.x = -0.2;
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
      const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 12), eyeMat);
      leftEye.position.set(-0.13, 0.02, 0.35);
      const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 12), eyeMat);
      rightEye.position.set(0.13, 0.02, 0.35);
      headGroup.add(head, hair, leftEye, rightEye);
      character.add(headGroup);

      // Left Arm + 3D Pill Bottle
      const armGeo = new THREE.CapsuleGeometry(0.12, 0.5, 8, 16);
      const leftArm = new THREE.Mesh(armGeo, sweaterMat);
      leftArm.position.set(-0.62, 0.0, 0.2);
      leftArm.rotation.z = 0.45;
      leftArm.rotation.x = -0.55;
      character.add(leftArm);

      const bottleGroup = new THREE.Group();
      const bottleBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.17, 0.38, 20),
        new THREE.MeshPhysicalMaterial({ color: 0xd97706, roughness: 0.25, clearcoat: 0.7 })
      );
      const bottleCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.19, 0.19, 0.1, 20),
        new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.2 })
      );
      bottleCap.position.y = 0.22;
      const bottleLabel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.175, 0.175, 0.18, 20),
        new THREE.MeshBasicMaterial({ color: 0xfef3c7 })
      );
      bottleGroup.add(bottleBody, bottleCap, bottleLabel);
      bottleGroup.position.set(-0.82, -0.05, 0.58);
      bottleGroup.rotation.z = 0.2;
      character.add(bottleGroup);

      // Right Arm + Discharge Papers
      const rightArm = new THREE.Mesh(armGeo, sweaterMat);
      rightArm.position.set(0.62, 0.0, 0.2);
      rightArm.rotation.z = -0.45;
      rightArm.rotation.x = -0.55;
      character.add(rightArm);

      const paperGroup = new THREE.Group();
      const sheetMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.4 });
      const sheet1 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.58, 0.02), sheetMat);
      const sheet2 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.58, 0.02), sheetMat);
      sheet2.position.set(0.05, -0.03, -0.03);
      sheet2.rotation.z = -0.14;
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.04, 0.025),
        new THREE.MeshBasicMaterial({ color: 0x0d9488 })
      );
      stripe.position.set(0, 0.15, 0.01);
      paperGroup.add(sheet2, sheet1, stripe);
      paperGroup.position.set(0.84, -0.02, 0.58);
      paperGroup.rotation.y = -0.35;
      paperGroup.rotation.x = -0.25;
      character.add(paperGroup);

      // Floating 3D Storytelling Icons (?, Clock, Calendar)
      const createQuestionMark = (color: number) => {
        const g = new THREE.Group();
        const mat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.25, clearcoat: 0.6 });
        const arc = new THREE.Mesh(
          new THREE.TorusGeometry(0.18, 0.055, 12, 28, Math.PI * 1.35),
          mat
        );
        arc.rotation.z = -0.35;
        arc.position.y = 0.1;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.16, 12), mat);
        stem.position.set(0, -0.06, 0);
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), mat);
        dot.position.set(0, -0.24, 0);
        g.add(arc, stem, dot);
        return g;
      };

      const q1 = createQuestionMark(0xd97706);
      q1.position.set(-1.38, 1.15, 0.3);
      stage.add(q1);

      const q2 = createQuestionMark(0x0d9488);
      q2.scale.setScalar(0.8);
      q2.position.set(1.42, 1.28, -0.1);
      stage.add(q2);

      // Floating 3D Clock
      const clockGroup = new THREE.Group();
      const clockFace = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.07, 28),
        new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.2 })
      );
      clockFace.rotation.x = Math.PI / 2;
      const clockRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.04, 12, 32),
        new THREE.MeshPhysicalMaterial({ color: 0x0d9488, roughness: 0.25 })
      );
      const hand1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.035, 0.16, 0.03),
        new THREE.MeshBasicMaterial({ color: 0x0f172a })
      );
      hand1.position.set(0, 0.07, 0.045);
      const hand2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.035, 0.03),
        new THREE.MeshBasicMaterial({ color: 0xd97706 })
      );
      hand2.position.set(0.05, 0, 0.045);
      clockGroup.add(clockFace, clockRim, hand1, hand2);
      clockGroup.position.set(-1.68, 0.25, 0.45);
      stage.add(clockGroup);

      // Floating 3D Calendar
      const calGroup = new THREE.Group();
      const calCard = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.48, 0.06),
        new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.3 })
      );
      const calHeader = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.14, 0.07),
        new THREE.MeshBasicMaterial({ color: 0x0d9488 })
      );
      calHeader.position.y = 0.17;
      calGroup.add(calCard, calHeader);
      calGroup.position.set(1.68, 0.32, 0.45);
      stage.add(calGroup);

      const onResize = () => {
        if (!host || !renderer) return;
        const w = host.clientWidth || 380;
        const h = host.clientHeight || 300;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const renderLoop = () => {
        const elapsed = clock.getElapsedTime();
        stage.rotation.y += (pointer.current.x * 0.25 - stage.rotation.y) * 0.06;
        stage.rotation.x += (-pointer.current.y * 0.1 - stage.rotation.x) * 0.06;

        if (!motionPaused) {
          // Gentle idle breathing
          const breath = 1 + Math.sin(elapsed * 2.0) * 0.02;
          torso.scale.set(breath, 1, breath);
          headGroup.rotation.z = Math.sin(elapsed * 1.1) * 0.06;
          headGroup.rotation.y = Math.sin(elapsed * 0.7) * 0.12;

          // Floating storytelling icons
          q1.position.y = 1.15 + Math.sin(elapsed * 1.6) * 0.14;
          q1.rotation.y = Math.sin(elapsed * 0.9) * 0.35;
          q2.position.y = 1.28 + Math.cos(elapsed * 1.5) * 0.12;
          q2.rotation.y = -Math.sin(elapsed * 0.8) * 0.35;

          clockGroup.position.y = 0.25 + Math.sin(elapsed * 1.3 + 1.1) * 0.12;
          clockGroup.rotation.y = Math.sin(elapsed * 0.7) * 0.25;

          calGroup.position.y = 0.32 + Math.cos(elapsed * 1.3 + 0.5) * 0.12;
          calGroup.rotation.y = -Math.sin(elapsed * 0.7) * 0.25;
        }

        renderer?.render(scene, camera);
        frameId = requestAnimationFrame(renderLoop);
      };
      renderLoop();

      return () => {
        window.removeEventListener('resize', onResize);
        cancelAnimationFrame(frameId);
        renderer?.dispose();
      };
    } catch {
      setWebglFailed(true);
    }
  }, [webglFailed, motionPaused]);

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center">
      <div
        onPointerMove={(e) => {
          if (motionPaused) return;
          const r = e.currentTarget.getBoundingClientRect();
          pointer.current = {
            x: ((e.clientX - r.left) / r.width) * 2 - 1,
            y: ((e.clientY - r.top) / r.height) * 2 - 1,
          };
        }}
        onPointerLeave={() => {
          pointer.current = { x: 0, y: 0 };
        }}
        className="relative flex h-[280px] w-full items-center justify-center rounded-3xl border border-teal-800/10 bg-white/75 shadow-sm backdrop-blur-sm sm:h-[310px]"
      >
        {!webglFailed ? (
          <div ref={hostRef} className="h-full w-full" aria-label={t.home.caption} />
        ) : (
          <div className="gentle-float flex items-center gap-4 text-[#0D9488]">
            <Pill className="h-10 w-10 text-[#D97706]" />
            <HelpCircle className="h-12 w-12" />
            <FileText className="h-10 w-10" />
            <Clock className="h-9 w-9 text-[#0F172A]" />
            <Calendar className="h-9 w-9 text-[#0D9488]" />
          </div>
        )}
      </div>
      <p className="mt-2.5 text-sm font-medium text-slate-600">{t.home.caption}</p>
    </div>
  );
};
