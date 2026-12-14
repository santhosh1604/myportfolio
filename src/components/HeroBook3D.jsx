import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BookOpen } from 'lucide-react';

function createBookCoverTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 700;
  const ctx = canvas.getContext('2d');

  // Deep navy cloth cover gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 700);
  grad.addColorStop(0, '#172638');
  grad.addColorStop(0.5, '#101B29');
  grad.addColorStop(1, '#0C141F');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 700);

  // Subtle cloth texture lines
  ctx.strokeStyle = 'rgba(255,255,255,0.025)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 700; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Outer gold foil rule
  ctx.strokeStyle = '#D1B58A';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(32, 32, 448, 636);

  // Inner thin hairline
  ctx.strokeStyle = 'rgba(209, 181, 138, 0.45)';
  ctx.lineWidth = 1;
  ctx.strokeRect(46, 46, 420, 608);

  // Top label
  ctx.fillStyle = '#B9B4A8';
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PERSONAL MONOGRAPH · VOL. I', 256, 112);

  // Decorative emblem circle
  ctx.strokeStyle = 'rgba(209, 181, 138, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(256, 200, 42, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#D1B58A';
  ctx.font = '600 36px Georgia, serif';
  ctx.fillText('S.', 256, 213);

  // Main title
  ctx.fillStyle = '#F3F0E8';
  ctx.font = '600 54px Georgia, serif';
  ctx.fillText('BEYOND', 256, 336);
  ctx.fillText('THE CODE', 256, 398);

  // Gold divider line
  ctx.strokeStyle = '#D1B58A';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(186, 434);
  ctx.lineTo(326, 434);
  ctx.stroke();

  // Subtitle
  ctx.fillStyle = '#D1B58A';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('Craft, Curiosity & Java', 256, 474);

  // Author footer
  ctx.fillStyle = '#F3F0E8';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SANTHOSH', 256, 586);
  ctx.fillStyle = '#B9B4A8';
  ctx.font = '400 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('VIJAYAWADA · B.TECH CSE', 256, 612);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createSpineTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 700;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0D1622';
  ctx.fillRect(0, 0, 128, 700);

  ctx.strokeStyle = 'rgba(209, 181, 138, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(16, 40);
  ctx.lineTo(112, 40);
  ctx.moveTo(16, 660);
  ctx.lineTo(112, 660);
  ctx.stroke();

  ctx.save();
  ctx.translate(64, 350);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#D1B58A';
  ctx.font = '600 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('S.   ·   BEYOND THE CODE', 0, 0);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createPagesTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#EDE8DC';
  ctx.fillRect(0, 0, 256, 512);

  for (let x = 4; x < 256; x += 6) {
    ctx.fillStyle = x % 12 === 0 ? 'rgba(16,27,41,0.08)' : 'rgba(255,255,255,0.4)';
    ctx.fillRect(x, 0, 1.5, 512);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function HeroBook3D({ onOpenBook }) {
  const containerRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    let animationId;
    let scene;
    let camera;

    try {
      scene = new THREE.Scene();
      const width = container.clientWidth || 400;
      const height = container.clientHeight || 460;

      camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
      camera.position.set(0, 0.65, 6.4);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Lighting setup
      const ambientLight = new THREE.AmbientLight('#F3F0E8', 0.85);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight('#FFF7E8', 1.85);
      keyLight.position.set(3.8, 5.2, 4.5);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight('#D1B58A', 1.15);
      rimLight.position.set(-4, 2.2, -3);
      scene.add(rimLight);

      const fillLight = new THREE.PointLight('#5A7B9C', 0.9, 12);
      fillLight.position.set(-2.6, -1.2, 3.2);
      scene.add(fillLight);

      // Pedestal group
      const pedestalGroup = new THREE.Group();
      pedestalGroup.position.set(0, -1.62, 0);

      const baseMat = new THREE.MeshStandardMaterial({
        color: '#19283A',
        roughness: 0.45,
        metalness: 0.25,
      });
      const goldTrimMat = new THREE.MeshStandardMaterial({
        color: '#D1B58A',
        roughness: 0.28,
        metalness: 0.78,
      });

      const lowerDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.54, 0.2, 64), baseMat);
      lowerDisc.receiveShadow = true;
      pedestalGroup.add(lowerDisc);

      const upperDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.24, 0.16, 64), baseMat);
      upperDisc.position.y = 0.17;
      upperDisc.receiveShadow = true;
      pedestalGroup.add(upperDisc);

      const goldRing = new THREE.Mesh(new THREE.TorusGeometry(1.17, 0.015, 16, 72), goldTrimMat);
      goldRing.rotation.x = Math.PI / 2;
      goldRing.position.y = 0.25;
      pedestalGroup.add(goldRing);

      // Soft contact shadow disc on pedestal top
      const shadowDiscMat = new THREE.MeshBasicMaterial({
        color: '#060B12',
        transparent: true,
        opacity: 0.42,
      });
      const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.95, 48), shadowDiscMat);
      shadowDisc.rotation.x = -Math.PI / 2;
      shadowDisc.position.y = 0.254;
      pedestalGroup.add(shadowDisc);

      scene.add(pedestalGroup);

      // Book group
      const bookGroup = new THREE.Group();
      const coverTex = createBookCoverTexture();
      const spineTex = createSpineTexture();
      const pagesTex = createPagesTexture();

      const clothMat = new THREE.MeshStandardMaterial({
        color: '#122031',
        roughness: 0.65,
        metalness: 0.12,
      });
      const frontCoverMat = new THREE.MeshStandardMaterial({
        map: coverTex,
        roughness: 0.48,
        metalness: 0.18,
      });
      const spineMat = new THREE.MeshStandardMaterial({
        map: spineTex,
        roughness: 0.55,
        metalness: 0.2,
      });
      const pagesMat = new THREE.MeshStandardMaterial({
        map: pagesTex,
        roughness: 0.85,
        metalness: 0.02,
      });

      // Book dimensions
      const bookW = 1.85;
      const bookH = 2.55;
      const coverT = 0.055;
      const blockD = 0.34;

      // Front board
      const frontBoard = new THREE.Mesh(new THREE.BoxGeometry(bookW, bookH, coverT), [
        clothMat,
        clothMat,
        clothMat,
        clothMat,
        frontCoverMat,
        clothMat,
      ]);
      frontBoard.position.z = blockD / 2 + coverT / 2;
      frontBoard.castShadow = true;
      bookGroup.add(frontBoard);

      // Back board
      const backBoard = new THREE.Mesh(new THREE.BoxGeometry(bookW, bookH, coverT), clothMat);
      backBoard.position.z = -(blockD / 2 + coverT / 2);
      backBoard.castShadow = true;
      bookGroup.add(backBoard);

      // Spine
      const spineMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, bookH, blockD + coverT * 2),
        [clothMat, spineMat, clothMat, clothMat, clothMat, clothMat]
      );
      spineMesh.position.x = -bookW / 2 - 0.015;
      spineMesh.castShadow = true;
      bookGroup.add(spineMesh);

      // Page block
      const pageBlock = new THREE.Mesh(
        new THREE.BoxGeometry(bookW - 0.08, bookH - 0.08, blockD),
        pagesMat
      );
      pageBlock.position.x = 0.02;
      bookGroup.add(pageBlock);

      // Gold ribbon bookmark peeking at bottom
      const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.36, 0.015), goldTrimMat);
      ribbon.position.set(0.28, -bookH / 2 - 0.1, 0.04);
      ribbon.rotation.z = 0.08;
      bookGroup.add(ribbon);

      bookGroup.position.set(0, 0.14, 0);
      bookGroup.rotation.set(-0.1, -0.44, 0.03);
      scene.add(bookGroup);

      // Pointer interaction state
      let targetRotX = -0.1;
      let targetRotY = -0.44;
      let isHovered = false;

      const onPointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetRotY = -0.44 + nx * 0.42;
        targetRotX = -0.1 + ny * 0.22;
      };

      const onPointerEnter = () => {
        isHovered = true;
      };
      const onPointerLeave = () => {
        isHovered = false;
        targetRotX = -0.1;
        targetRotY = -0.44;
      };

      container.addEventListener('pointermove', onPointerMove);
      container.addEventListener('pointerenter', onPointerEnter);
      container.addEventListener('pointerleave', onPointerLeave);

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || 400;
        const h = container.clientHeight || 460;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      const animate = () => {
        const t = clock.getElapsedTime();
        if (!prefersReducedMotion) {
          const floatOffset = Math.sin(t * 1.3) * 0.075;
          bookGroup.position.y = 0.14 + floatOffset;
          shadowDisc.scale.setScalar(1 - floatOffset * 0.45);
          shadowDiscMat.opacity = 0.42 - floatOffset * 0.4;

          const idleSway = isHovered ? 0 : Math.sin(t * 0.65) * 0.12;
          bookGroup.rotation.y += (targetRotY + idleSway - bookGroup.rotation.y) * 0.06;
          bookGroup.rotation.x += (targetRotX - bookGroup.rotation.x) * 0.06;
        }
        renderer.render(scene, camera);
        animationId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', handleResize);
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerenter', onPointerEnter);
        container.removeEventListener('pointerleave', onPointerLeave);
        coverTex.dispose();
        spineTex.dispose();
        pagesTex.dispose();
        renderer.dispose();
      };
    } catch {
      setWebglFailed(true);
    }
  }, []);

  return (
    <div className="relative w-full max-w-[460px] mx-auto select-none">
      {/* Decorative editorial annotations */}
      <div className="hidden sm:flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-[#B9B4A8]/75 mb-2 px-2">
        <span>FIG. 01 — MONOGRAPH</span>
        <span>CH. I – IX</span>
      </div>

      <div className="relative rounded-sm border border-[#D1B58A]/20 bg-gradient-to-b from-[#162436]/75 to-[#0D1622]/90 overflow-hidden shadow-editorial-dark">
        {/* Subtle corner markers */}
        <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-[#D1B58A]/50" />
        <span className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-[#D1B58A]/50" />
        <span className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#D1B58A]/50" />
        <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#D1B58A]/50" />

        {!webglFailed ? (
          <div
            ref={containerRef}
            onClick={onOpenBook}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenBook();
              }
            }}
            aria-label="Interactive 3D book: Beyond the Code. Click to open the digital book."
            className="w-full h-[360px] sm:h-[430px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D1B58A]"
          />
        ) : (
          <button
            type="button"
            onClick={onOpenBook}
            className="w-full h-[360px] sm:h-[430px] flex flex-col items-center justify-center p-8 text-center group"
          >
            <div className="w-44 h-60 bg-[#101B29] border-2 border-[#D1B58A]/70 rounded-r-sm shadow-2xl flex flex-col items-center justify-between p-5 group-hover:-translate-y-1.5 transition-transform">
              <span className="text-[9px] font-mono tracking-[0.2em] text-[#B9B4A8]">VOL. I</span>
              <div>
                <span className="block font-serif text-xl text-[#F3F0E8] tracking-wide">BEYOND</span>
                <span className="block font-serif text-xl text-[#F3F0E8] tracking-wide">THE CODE</span>
                <span className="block mt-2 text-xs italic font-serif text-[#D1B58A]">Santhosh</span>
              </div>
              <BookOpen className="w-4 h-4 text-[#D1B58A]" aria-hidden="true" />
            </div>
          </button>
        )}

        {/* Bottom Interactive Hint Bar */}
        <button
          type="button"
          onClick={onOpenBook}
          className="w-full px-5 py-3.5 border-t border-[#D1B58A]/15 bg-[#101B29]/85 hover:bg-[#26394B]/60 transition-colors flex items-center justify-between text-left"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#D1B58A]">
            Open Digital Book
          </span>
          <span className="text-xs text-[#B9B4A8] flex items-center gap-1.5">
            <span>9 Chapters</span>
            <span aria-hidden="true">→</span>
          </span>
        </button>
      </div>

      {/* Subtle pedestal caption */}
      <p className="mt-2.5 text-center text-[11px] font-mono tracking-[0.14em] text-[#B9B4A8]/70">
        Move cursor to tilt · Click to read Beyond the Code
      </p>
    </div>
  );
}
