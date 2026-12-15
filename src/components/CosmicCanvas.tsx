import React, { useEffect, useRef } from 'react';

interface CosmicCanvasProps {
  isMerged: boolean;
  isLetterOpen: boolean;
  onMerge: () => void;
  onSeparate: () => void;
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  speed: number;
  phase: number;
}

interface HeartPoint {
  x: number;
  y: number;
  z: number;
  hue: string;
  size: number;
}

interface RoseParticle {
  theta: number;
  phi: number;
  layer: number;
  radiusFactor: number;
  color: string;
  size: number;
  phase: number;
}

interface FloatingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rot: number;
  vRot: number;
  swayPhase: number;
  color: string;
}

interface TrailDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface MultilingualWhisper {
  text: string;
  angle: number;
  ringRatio: number;
  speed: number;
  phase: number;
}

const WHISPERS: MultilingualWhisper[] = [
  { text: 'I love you', angle: 0.3, ringRatio: 0.36, speed: 0.04, phase: 0 },
  { text: 'Te amo', angle: 1.4, ringRatio: 0.44, speed: -0.03, phase: 1.2 },
  { text: "Je t'aime", angle: 2.5, ringRatio: 0.39, speed: 0.035, phase: 2.4 },
  { text: 'Ti amo', angle: 3.6, ringRatio: 0.47, speed: -0.025, phase: 3.1 },
  { text: '사랑해', angle: 4.7, ringRatio: 0.35, speed: 0.03, phase: 4.5 },
  { text: '愛してる', angle: 5.5, ringRatio: 0.45, speed: -0.032, phase: 5.2 },
  { text: 'Ich liebe dich', angle: 0.9, ringRatio: 0.49, speed: 0.022, phase: 2.0 },
  { text: 'अम्मा ❤️', angle: 2.9, ringRatio: 0.42, speed: -0.028, phase: 0.8 },
];

export const CosmicCanvas: React.FC<CosmicCanvasProps> = ({
  isMerged,
  isLetterOpen,
  onMerge,
  onSeparate,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stateRef = useRef({
    isMerged,
    isLetterOpen,
    youX: 0,
    youY: 0,
    meX: 0,
    meY: 0,
    dragging: null as 'you' | 'me' | null,
    mergeProgress: isMerged ? 1 : 0,
    bloomProgress: isMerged ? 1 : 0,
    heartSpin: 0,
    roseSpin: 0,
    initialized: false,
    width: 0,
    height: 0,
    reducedMotion: false,
    autoAttract: false,
  });

  useEffect(() => {
    stateRef.current.isMerged = isMerged;
    if (!isMerged && stateRef.current.initialized) {
      const { width, height } = stateRef.current;
      stateRef.current.youX = width * 0.25;
      stateRef.current.youY = height * 0.5;
      stateRef.current.meX = width * 0.75;
      stateRef.current.meY = height * 0.5;
      stateRef.current.autoAttract = false;
    }
  }, [isMerged]);

  useEffect(() => {
    stateRef.current.isLetterOpen = isLetterOpen;
  }, [isLetterOpen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    stateRef.current.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!stateRef.current.initialized) {
        stateRef.current.youX = w * 0.25;
        stateRef.current.youY = h * 0.5;
        stateRef.current.meX = w * 0.75;
        stateRef.current.meY = h * 0.5;
        stateRef.current.initialized = true;
      } else {
        // Keep orbs proportionally clamped inside viewport on resize
        stateRef.current.youX = Math.min(Math.max(stateRef.current.youX, 40), w - 40);
        stateRef.current.youY = Math.min(Math.max(stateRef.current.youY, 60), h - 60);
        stateRef.current.meX = Math.min(Math.max(stateRef.current.meX, 40), w - 40);
        stateRef.current.meY = Math.min(Math.max(stateRef.current.meY, 60), h - 60);
      }
      stateRef.current.width = w;
      stateRef.current.height = h;
    };

    resize();
    window.addEventListener('resize', resize);

    // Stars
    const stars: Star[] = Array.from({ length: 150 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.35,
      baseAlpha: Math.random() * 0.55 + 0.2,
      speed: Math.random() * 1.4 + 0.6,
      phase: Math.random() * Math.PI * 2,
    }));

    // 3D parametric heart cloud (inspired by 00:08-00:11)
    const heartPoints: HeartPoint[] = [];
    for (let i = 0; i < 680; i++) {
      const t = Math.random() * Math.PI * 2;
      const shell = 0.72 + Math.random() * 0.34;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      const hz = (Math.random() - 0.5) * 9 * (1 - Math.abs(Math.cos(t)) * 0.35);
      const isPink = Math.random() > 0.45;
      heartPoints.push({
        x: hx * shell,
        y: hy * shell,
        z: hz,
        hue: isPink ? 'rgba(255, 130, 185, 0.9)' : 'rgba(255, 45, 78, 0.92)',
        size: Math.random() * 1.7 + 0.7,
      });
    }

    // 3D blooming crimson rose / flower particle cloud (layered botanical petals)
    const roseParticles: RoseParticle[] = [];
    const totalLayers = 7;
    for (let layer = 0; layer < totalLayers; layer++) {
      const petalsInLayer = 5 + layer;
      const count = 90 + layer * 24;
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2 + layer * 0.45;
        const rWave = 0.72 + 0.28 * Math.cos(petalsInLayer * theta);
        const phi = 0.22 + (layer / totalLayers) * 0.95 + (Math.random() - 0.5) * 0.14;
        const palette = [
          'rgba(255, 36, 68, 0.85)',
          'rgba(225, 29, 72, 0.82)',
          'rgba(251, 113, 133, 0.78)',
          'rgba(255, 182, 193, 0.65)',
        ];
        roseParticles.push({
          theta,
          phi,
          layer,
          radiusFactor: rWave * (0.28 + (layer / totalLayers) * 0.85),
          color: palette[Math.floor(Math.random() * palette.length)],
          size: Math.random() * 1.8 + 0.8,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    // Floating crimson petals / embers
    const petals: FloatingPetal[] = Array.from({ length: 64 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.65 + 0.25),
      size: Math.random() * 5 + 3,
      alpha: Math.random() * 0.55 + 0.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.025,
      swayPhase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.3 ? '255, 42, 75' : '255, 138, 172',
    }));

    const trailDots: TrailDot[] = [];
    let prevMeX = stateRef.current.meX;
    let prevMeY = stateRef.current.meY;
    let prevYouX = stateRef.current.youX;
    let prevYouY = stateRef.current.youY;

    // Two-finger pull-apart detection
    let pinchStartDist: number | null = null;
    const activeTouches = new Map<number, { x: number; y: number }>();

    const onPointerDown = (e: PointerEvent) => {
      activeTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (stateRef.current.isMerged) {
        if (activeTouches.size === 2 && !stateRef.current.isLetterOpen) {
          const pts = Array.from(activeTouches.values());
          pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        }
        return;
      }

      const dYou = Math.hypot(e.clientX - stateRef.current.youX, e.clientY - stateRef.current.youY);
      const dMe = Math.hypot(e.clientX - stateRef.current.meX, e.clientY - stateRef.current.meY);
      const hitRadius = 72;

      if (dMe <= hitRadius && dMe <= dYou) {
        stateRef.current.dragging = 'me';
        canvas.setPointerCapture(e.pointerId);
      } else if (dYou <= hitRadius) {
        stateRef.current.dragging = 'you';
        canvas.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (activeTouches.has(e.pointerId)) {
        activeTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      if (stateRef.current.isMerged) {
        if (activeTouches.size === 2 && pinchStartDist !== null && !stateRef.current.isLetterOpen) {
          const pts = Array.from(activeTouches.values());
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (dist - pinchStartDist > 65) {
            pinchStartDist = null;
            onSeparate();
          }
        }
        return;
      }

      if (stateRef.current.dragging === 'me') {
        stateRef.current.meX = e.clientX;
        stateRef.current.meY = e.clientY;
      } else if (stateRef.current.dragging === 'you') {
        stateRef.current.youX = e.clientX;
        stateRef.current.youY = e.clientY;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      activeTouches.delete(e.pointerId);
      if (activeTouches.size < 2) pinchStartDist = null;

      if (stateRef.current.dragging) {
        stateRef.current.dragging = null;
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 0.016;
      const { width: w, height: h } = stateRef.current;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const minDim = Math.min(w, h);

      // Update merge/bloom progress smoothly
      if (stateRef.current.isMerged) {
        stateRef.current.mergeProgress += (1 - stateRef.current.mergeProgress) * 0.07;
        stateRef.current.bloomProgress += (1 - stateRef.current.bloomProgress) * 0.032;
      } else {
        stateRef.current.mergeProgress += (0 - stateRef.current.mergeProgress) * 0.08;
        stateRef.current.bloomProgress += (0 - stateRef.current.bloomProgress) * 0.08;
      }

      const bp = stateRef.current.bloomProgress;

      // 1. Background fill — deep space transitioning to warm dark crimson atmosphere
      ctx.fillStyle = '#020206';
      ctx.fillRect(0, 0, w, h);

      if (bp > 0.01) {
        const bgGrad = ctx.createRadialGradient(cx, cy * 1.04, 10, cx, cy, Math.max(w, h) * 0.72);
        bgGrad.addColorStop(0, `rgba(115, 8, 28, ${0.46 * bp})`);
        bgGrad.addColorStop(0.45, `rgba(52, 4, 15, ${0.5 * bp})`);
        bgGrad.addColorStop(1, 'rgba(4, 1, 3, 0)');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Twinkling stars
      for (const s of stars) {
        const twinkle = stateRef.current.reducedMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * s.speed + s.phase);
        ctx.fillStyle = `rgba(255, 240, 245, ${s.baseAlpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Concentric orbital cosmic rings
      ctx.save();
      ctx.translate(cx, cy);
      const ringRadii = [0.18, 0.27, 0.36, 0.45, 0.56];
      ringRadii.forEach((ratio, idx) => {
        ctx.beginPath();
        if (idx % 2 === 1) {
          ctx.setLineDash([4, 9]);
        } else {
          ctx.setLineDash([]);
        }
        ctx.strokeStyle =
          bp > 0.1
            ? `rgba(255, 160, 185, ${0.065 + bp * 0.03})`
            : 'rgba(255, 255, 255, 0.055)';
        ctx.lineWidth = 1;
        ctx.arc(0, 0, minDim * ratio, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.restore();

      // 4. Subtle distant multilingual "I love you" whispers in outer orbit when merged
      if (bp > 0.25 && !stateRef.current.isLetterOpen) {
        ctx.save();
        ctx.font = '300 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (const wh of WHISPERS) {
          const ang = wh.angle + (stateRef.current.reducedMotion ? 0 : time * wh.speed);
          const rx = cx + Math.cos(ang) * (minDim * wh.ringRatio * 1.12);
          const ry = cy + Math.sin(ang) * (minDim * wh.ringRatio * 0.92);
          const pulse = 0.65 + 0.35 * Math.sin(time * 0.9 + wh.phase);
          ctx.fillStyle = `rgba(255, 195, 215, ${0.13 * bp * pulse})`;
          ctx.fillText(wh.text, rx, ry);
        }
        ctx.restore();
      }

      // 5. Soul proximity & merge physics
      if (!stateRef.current.isMerged) {
        // Gentle idle float when not dragging
        if (!stateRef.current.dragging && !stateRef.current.reducedMotion) {
          stateRef.current.youY += Math.sin(time * 1.6) * 0.22;
          stateRef.current.meY += Math.cos(time * 1.4) * 0.22;
        }

        const dx = stateRef.current.meX - stateRef.current.youX;
        const dy = stateRef.current.meY - stateRef.current.youY;
        const dist = Math.hypot(dx, dy);
        const initialDist = Math.max(w * 0.5, 220);
        const proximity = Math.max(0, Math.min(1, 1 - dist / initialDist));

        // Magnetic pull when very close
        if (dist < 140 && !stateRef.current.dragging) {
          stateRef.current.youX += dx * 0.04;
          stateRef.current.youY += dy * 0.04;
          stateRef.current.meX -= dx * 0.04;
          stateRef.current.meY -= dy * 0.04;
        }

        if (dist < 54) {
          stateRef.current.isMerged = true;
          onMerge();
        }

        // Emit comet trail for ME & sparkle trail for YOU
        const meSpeed = Math.hypot(stateRef.current.meX - prevMeX, stateRef.current.meY - prevMeY);
        const youSpeed = Math.hypot(stateRef.current.youX - prevYouX, stateRef.current.youY - prevYouY);

        for (let i = 0; i < (meSpeed > 1 ? 4 : 1); i++) {
          trailDots.push({
            x: stateRef.current.meX + (Math.random() - 0.5) * 14,
            y: stateRef.current.meY + (Math.random() - 0.5) * 14,
            vx: (prevMeX - stateRef.current.meX) * 0.12 + (Math.random() - 0.5) * 0.8,
            vy: (prevMeY - stateRef.current.meY) * 0.12 + (Math.random() - 0.5) * 0.8,
            life: 1,
            maxLife: 1,
            color: '255, 38, 72',
            size: Math.random() * 2.4 + 1,
          });
        }

        for (let i = 0; i < (youSpeed > 1 ? 3 : 2); i++) {
          const ang = Math.random() * Math.PI * 2;
          const rad = Math.random() * 24 + 6;
          trailDots.push({
            x: stateRef.current.youX + Math.cos(ang) * rad,
            y: stateRef.current.youY + Math.sin(ang) * rad,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            life: 1,
            maxLife: 1,
            color: '255, 130, 195',
            size: Math.random() * 1.9 + 0.6,
          });
        }

        prevMeX = stateRef.current.meX;
        prevMeY = stateRef.current.meY;
        prevYouX = stateRef.current.youX;
        prevYouY = stateRef.current.youY;

        // Draw trail dots
        for (let i = trailDots.length - 1; i >= 0; i--) {
          const d = trailDots[i];
          d.x += d.vx;
          d.y += d.vy;
          d.life -= 0.032;
          if (d.life <= 0) {
            trailDots.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `rgba(${d.color}, ${d.life * 0.72})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size * d.life, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw forming 3D particle heart around midpoint as souls approach (00:08-00:10)
        if (proximity > 0.18) {
          const midX = (stateRef.current.youX + stateRef.current.meX) * 0.5;
          const midY = (stateRef.current.youY + stateRef.current.meY) * 0.5;
          stateRef.current.heartSpin += 0.018;
          const cosY = Math.cos(stateRef.current.heartSpin);
          const sinY = Math.sin(stateRef.current.heartSpin);
          const heartScale = (minDim * 0.0085) * (0.65 + proximity * 0.55);
          const alphaFactor = Math.min(1, (proximity - 0.18) * 1.45);

          ctx.save();
          ctx.globalAlpha = alphaFactor;
          for (const pt of heartPoints) {
            const rx = pt.x * cosY - pt.z * sinY;
            const rz = pt.x * sinY + pt.z * cosY;
            const persp = 180 / (180 + rz);
            const sx = midX + rx * heartScale * persp;
            const sy = midY + pt.y * heartScale * persp;
            ctx.fillStyle = pt.hue;
            ctx.beginPath();
            ctx.arc(sx, sy, pt.size * persp, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Draw YOU orb (pink halo)
        const drawOrb = (
          ox: number,
          oy: number,
          label: string,
          coreColor: string,
          glowRgb: string,
          labelColor: string
        ) => {
          const grad = ctx.createRadialGradient(ox, oy, 2, ox, oy, 52);
          grad.addColorStop(0, '#ffffff');
          grad.addColorStop(0.22, coreColor);
          grad.addColorStop(0.55, `rgba(${glowRgb}, 0.38)`);
          grad.addColorStop(1, `rgba(${glowRgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(ox, oy, 52, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
          ctx.letterSpacing = '0.2em';
          ctx.textAlign = 'center';
          ctx.fillStyle = labelColor;
          ctx.fillText(label, ox, oy - 34);
          ctx.restore();
        };

        drawOrb(stateRef.current.youX, stateRef.current.youY, 'YOU', '#ff70c8', '255, 112, 200', '#ff99d6');
        drawOrb(stateRef.current.meX, stateRef.current.meY, 'ME', '#ff2442', '255, 36, 66', '#ff5972');
      } else {
        // MERGED STATE: Blooming 3D crimson flower/rose + rotating heart vortex + floating petals
        stateRef.current.roseSpin += stateRef.current.reducedMotion ? 0 : 0.0065;
        stateRef.current.heartSpin += stateRef.current.reducedMotion ? 0 : 0.011;

        // Ambient blooming core glow
        const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, minDim * 0.48 * bp);
        coreGrad.addColorStop(0, `rgba(255, 80, 110, ${0.42 * bp})`);
        coreGrad.addColorStop(0.35, `rgba(210, 18, 52, ${0.28 * bp})`);
        coreGrad.addColorStop(0.7, `rgba(110, 6, 26, ${0.14 * bp})`);
        coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, minDim * 0.5, 0, Math.PI * 2);
        ctx.fill();

        // 3D Blooming Rose / Flower particle sculpture
        const cosR = Math.cos(stateRef.current.roseSpin);
        const sinR = Math.sin(stateRef.current.roseSpin);
        const tilt = 0.42; // slight upward 3D viewing tilt
        const cosT = Math.cos(tilt);
        const sinT = Math.sin(tilt);
        const maxRoseRadius = minDim * 0.29 * (0.25 + 0.75 * bp);

        ctx.save();
        ctx.globalAlpha = 0.78 * bp;
        for (const p of roseParticles) {
          // Petal unfurl angle based on bloomProgress
          const unfurl = p.phi * (0.25 + 0.75 * bp);
          const rad = maxRoseRadius * p.radiusFactor;
          const x3 = rad * Math.sin(unfurl) * Math.cos(p.theta);
          const z3 = rad * Math.sin(unfurl) * Math.sin(p.theta);
          const y3 = -rad * Math.cos(unfurl) * 0.68 + rad * 0.22;

          // Rotate around Y
          const rx = x3 * cosR - z3 * sinR;
          const rz1 = x3 * sinR + z3 * cosR;
          // Tilt around X
          const ry = y3 * cosT - rz1 * sinT;
          const rz = y3 * sinT + rz1 * cosT;

          const persp = 420 / (420 + rz);
          const sx = cx + rx * persp;
          const sy = cy + ry * persp;

          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(sx, sy, p.size * persp, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Outer subtle rotating 3D heart aura (from 00:11)
        const cosH = Math.cos(stateRef.current.heartSpin);
        const sinH = Math.sin(stateRef.current.heartSpin);
        const heartScale = minDim * 0.0155 * (0.8 + 0.2 * bp);
        ctx.save();
        ctx.globalAlpha = 0.28 * bp;
        for (let i = 0; i < heartPoints.length; i += 2) {
          const pt = heartPoints[i];
          const rx = pt.x * cosH - pt.z * sinH;
          const rz = pt.x * sinH + pt.z * cosH;
          const persp = 260 / (260 + rz);
          const sx = cx + rx * heartScale * persp;
          const sy = cy + pt.y * heartScale * persp;
          ctx.fillStyle = pt.hue;
          ctx.beginPath();
          ctx.arc(sx, sy, pt.size * persp * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Floating glowing crimson petals & embers rising (00:12-00:15)
        for (const petal of petals) {
          if (!stateRef.current.reducedMotion) {
            petal.y += (petal.vy / h) * 1.45;
            petal.x += (petal.vx / w) + Math.sin(time * 1.2 + petal.swayPhase) * 0.0004;
            petal.rot += petal.vRot;
            if (petal.y < -0.05) {
              petal.y = 1.05;
              petal.x = Math.random();
            }
          }

          const px = petal.x * w;
          const py = petal.y * h;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(petal.rot);
          ctx.fillStyle = `rgba(${petal.color}, ${petal.alpha * bp})`;
          ctx.shadowColor = `rgba(${petal.color}, 0.75)`;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.ellipse(0, 0, petal.size, petal.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    };
  }, [onMerge, onSeparate]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 w-full h-full touch-none select-none cursor-grab active:cursor-grabbing"
    />
  );
};
