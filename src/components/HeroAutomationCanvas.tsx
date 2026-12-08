import { useEffect, useRef } from 'react';

type Vec3 = [number, number, number];

// Procedural multi-harmonic continental mask for realistic Earth landmasses
function isContinent(lat: number, lon: number): boolean {
  const n1 = Math.sin(lon * 1.4 + 0.6) * Math.cos(lat * 1.5 - 0.2);
  const n2 = 0.55 * Math.sin(lon * 2.8 - 1.1) * Math.sin(lat * 2.4 + 0.4);
  const n3 = 0.32 * Math.cos(lon * 4.9 + lat * 3.7);
  const n4 = 0.18 * Math.sin(lon * 8.1 - lat * 6.2);
  const polarFade = Math.abs(lat) > 1.28 ? -0.5 : 0;
  return n1 + n2 + n3 + n4 + polarFade > 0.12;
}

const LOGISTICS_HUBS = [
  { nx: 0.16, ny: 0.24, phase: 0.2, accent: false },
  { nx: 0.31, ny: 0.19, phase: 1.1, accent: true },
  { nx: 0.47, ny: 0.26, phase: 2.0, accent: false },
  { nx: 0.56, ny: 0.44, phase: 2.9, accent: true },
  { nx: 0.44, ny: 0.72, phase: 3.7, accent: false },
  { nx: 0.22, ny: 0.78, phase: 4.5, accent: true },
  { nx: 0.64, ny: 0.22, phase: 5.1, accent: false },
  { nx: 0.62, ny: 0.79, phase: 0.8, accent: false },
  { nx: 0.89, ny: 0.21, phase: 1.9, accent: true },
  { nx: 0.91, ny: 0.77, phase: 3.2, accent: false },
];

export function HeroAutomationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hostEl = canvas.parentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = hostEl?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();

    const ro = new ResizeObserver(resize);
    if (hostEl) ro.observe(hostEl);

    // Cursor tracking state for interactive freight radar & route connections
    const pointer = {
      targetX: width * 0.62,
      targetY: height * 0.48,
      x: width * 0.62,
      y: height * 0.48,
      targetStrength: 0,
      strength: 0,
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!hostEl) return;
      const r = hostEl.getBoundingClientRect();
      pointer.targetX = e.clientX - r.left;
      pointer.targetY = e.clientY - r.top;
      pointer.targetStrength = 1;
      if (prefersReducedMotion) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
        pointer.strength = 1;
      }
    };

    const onPointerLeave = () => {
      pointer.targetStrength = 0;
      if (prefersReducedMotion) {
        pointer.strength = 0;
      }
    };

    if (hostEl) {
      hostEl.addEventListener('pointermove', onPointerMove, { passive: true });
      hostEl.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    // 1. Dense surface points for continents
    const landPoints: Vec3[] = [];
    const totalSamples = 3200;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalSamples; i++) {
      const y = 1 - (i / (totalSamples - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;
      const lat = Math.asin(Math.max(-1, Math.min(1, y)));
      const lon = Math.atan2(z, x);
      if (isContinent(lat, lon)) {
        landPoints.push([x, y, z]);
      }
    }

    // 2. Outer polygonal geodesic wireframe cage around the globe
    const cageVerts: Vec3[] = [];
    const cageSamples = 42;
    for (let i = 0; i < cageSamples; i++) {
      const y = 1 - (i / (cageSamples - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      cageVerts.push([Math.cos(theta) * rAtY, y, Math.sin(theta) * rAtY]);
    }
    const cageEdges: [number, number][] = [];
    for (let i = 0; i < cageVerts.length; i++) {
      for (let j = i + 1; j < cageVerts.length; j++) {
        const d = Math.hypot(
          cageVerts[i][0] - cageVerts[j][0],
          cageVerts[i][1] - cageVerts[j][1],
          cageVerts[i][2] - cageVerts[j][2]
        );
        if (d < 0.78) {
          cageEdges.push([i, j]);
        }
      }
    }

    // 3. Ambient floating dots around the right/sky
    const ambientDots = Array.from({ length: 75 }, () => ({
      x: 0.35 + Math.random() * 0.65,
      y: Math.random(),
      r: 0.8 + Math.random() * 1.6,
      alpha: 0.2 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
    }));

    const startTime = performance.now();
    let lastTime = startTime;
    let rafId = 0;

    const rotateY = ([x, y, z]: Vec3, a: number): Vec3 => {
      const c = Math.cos(a);
      const s = Math.sin(a);
      return [x * c - z * s, y, x * s + z * c];
    };

    const rotateX = ([x, y, z]: Vec3, a: number): Vec3 => {
      const c = Math.cos(a);
      const s = Math.sin(a);
      return [x, y * c - z * s, y * s + z * c];
    };

    const render = (now: number) => {
      const elapsedSec = (now - startTime) * 0.001;
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;

      if (!prefersReducedMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.16;
        pointer.y += (pointer.targetY - pointer.y) * 0.16;
        pointer.strength += (pointer.targetStrength - pointer.strength) * 0.12;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const isCompact = width < 768;
      const globeR = isCompact
        ? Math.min(width * 0.45, 220)
        : Math.min(Math.max(width * 0.28, 260), 400);
      const cx = isCompact ? width * 0.72 : width * 0.78;
      const cy = isCompact ? height * 0.6 : height * 0.54;

      const normPx = width > 0 ? (pointer.x / width - 0.5) * pointer.strength : 0;
      const normPy = height > 0 ? (pointer.y / height - 0.5) * pointer.strength : 0;

      // Smooth 360-degree rotation + subtle interactive tilt toward cursor
      const yaw = (prefersReducedMotion ? -0.35 : -0.75 - elapsedSec * 0.09) + normPx * 0.18;
      const pitch = 0.24 - normPy * 0.14;

      // 1. Deep blue atmospheric aura behind the globe
      const aura = ctx.createRadialGradient(cx, cy, globeR * 0.55, cx, cy, globeR * 1.45);
      aura.addColorStop(0, 'rgba(19, 104, 246, 0.34)');
      aura.addColorStop(0.55, 'rgba(19, 104, 246, 0.12)');
      aura.addColorStop(1, 'rgba(6, 21, 63, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, globeR * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // 2. Globe Ocean Sphere
      const sphereGrad = ctx.createRadialGradient(
        cx - globeR * 0.3,
        cy - globeR * 0.25,
        globeR * 0.1,
        cx,
        cy,
        globeR
      );
      sphereGrad.addColorStop(0, '#0f3c9c');
      sphereGrad.addColorStop(0.55, '#092469');
      sphereGrad.addColorStop(1, '#05143d');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, globeR, 0, Math.PI * 2);
      ctx.fill();

      // Subtle rim light on sphere edge
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, globeR, 0, Math.PI * 2);
      ctx.stroke();

      // 3. Glowing Continent Landmasses (brighten near cursor spotlight)
      const spotR = 240;
      for (const pt of landPoints) {
        const r = rotateX(rotateY(pt, yaw), pitch);
        if (r[2] < 0) continue;

        const depth = r[2];
        const sx = cx + r[0] * globeR;
        const sy = cy - r[1] * globeR;

        let boost = 0;
        if (pointer.strength > 0.02) {
          const dCursor = Math.hypot(sx - pointer.x, sy - pointer.y);
          if (dCursor < spotR) {
            boost = (1 - dCursor / spotR) * pointer.strength;
          }
        }

        const alpha = Math.min(0.95, 0.22 + depth * 0.62 + boost * 0.35);
        ctx.fillStyle =
          boost > 0.45
            ? `rgba(147, 215, 255, ${alpha.toFixed(2)})`
            : `rgba(56, 152, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.4 + depth * 1.35 + boost * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Outer Polygonal Geodesic Wireframe Mesh
      const cageR = globeR * 1.1;
      const projCage = cageVerts.map((v) => {
        const r = rotateX(rotateY(v, yaw * 0.85), pitch);
        return {
          sx: cx + r[0] * cageR,
          sy: cy - r[1] * cageR,
          z: r[2],
        };
      });

      ctx.lineWidth = 0.8;
      for (const [i, j] of cageEdges) {
        const a = projCage[i];
        const b = projCage[j];
        if (a.z < -0.25 && b.z < -0.25) continue;
        const midX = (a.sx + b.sx) * 0.5;
        const midY = (a.sy + b.sy) * 0.5;
        const distFromCenter = Math.hypot(midX - cx, midY - cy);
        const centerFade = Math.max(0.15, Math.min(1, (distFromCenter - 55) / 85));
        const avgZ = (a.z + b.z) * 0.5;
        let boost = 0;
        if (pointer.strength > 0.02) {
          const dCursor = Math.hypot(midX - pointer.x, midY - pointer.y);
          if (dCursor < spotR) boost = (1 - dCursor / spotR) * pointer.strength;
        }
        const alpha =
          Math.max(0.04, Math.min(0.45, (avgZ + 0.4) * 0.16 + boost * 0.28)) * centerFade;
        ctx.strokeStyle = `rgba(96, 185, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Glowing vertices on the wireframe cage
      for (const v of projCage) {
        if (v.z < -0.15) continue;
        let boost = 0;
        if (pointer.strength > 0.02) {
          const dCursor = Math.hypot(v.sx - pointer.x, v.sy - pointer.y);
          if (dCursor < spotR) boost = (1 - dCursor / spotR) * pointer.strength;
        }
        const alpha = Math.max(0.2, Math.min(0.95, (v.z + 0.3) * 0.65 + boost * 0.35));
        ctx.fillStyle =
          boost > 0.4
            ? `rgba(242, 101, 47, ${alpha.toFixed(2)})`
            : `rgba(147, 215, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(v.sx, v.sy, 2.1 + boost * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Ambient floating dots
      for (const d of ambientDots) {
        if (!prefersReducedMotion) {
          d.x += d.vx * dt * 4;
          d.y += d.vy * dt * 4;
          if (d.x < 0.35 || d.x > 1) d.vx *= -1;
          if (d.y < 0 || d.y > 1) d.vy *= -1;
        }
        const tw = 0.6 + 0.4 * Math.sin(elapsedSec * 0.25 + d.phase);
        ctx.fillStyle = `rgba(147, 197, 253, ${(d.alpha * tw).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Interactive Logistics / EDI Routing Network & Cursor Radar
      if (pointer.strength > 0.01) {
        const s = pointer.strength;
        const routeRadius = isCompact ? 190 : 280;

        // Subtle dual-tone logistics radar aura centered on cursor
        const radarAura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          8,
          pointer.x,
          pointer.y,
          routeRadius
        );
        radarAura.addColorStop(0, `rgba(242, 101, 47, ${(0.16 * s).toFixed(3)})`);
        radarAura.addColorStop(0.28, `rgba(56, 189, 248, ${(0.14 * s).toFixed(3)})`);
        radarAura.addColorStop(0.65, `rgba(19, 104, 246, ${(0.07 * s).toFixed(3)})`);
        radarAura.addColorStop(1, 'rgba(19, 104, 246, 0)');
        ctx.fillStyle = radarAura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, routeRadius, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby front-hemisphere globe vertices to cursor as live freight telemetry lines
        const activeTargets: { x: number; y: number; dist: number; accent: boolean }[] = [];

        for (const hub of LOGISTICS_HUBS) {
          const hx =
            hub.nx * width +
            (prefersReducedMotion ? 0 : Math.sin(elapsedSec * 0.45 + hub.phase) * 10);
          const hy =
            hub.ny * height +
            (prefersReducedMotion ? 0 : Math.cos(elapsedSec * 0.38 + hub.phase) * 8);
          const dist = Math.hypot(hx - pointer.x, hy - pointer.y);
          if (dist < routeRadius) {
            activeTargets.push({ x: hx, y: hy, dist, accent: hub.accent });
          }
        }

        let globeLinks = 0;
        for (const v of projCage) {
          if (v.z < 0.05 || globeLinks >= 4) continue;
          const dist = Math.hypot(v.sx - pointer.x, v.sy - pointer.y);
          if (dist < routeRadius * 0.85) {
            activeTargets.push({ x: v.sx, y: v.sy, dist, accent: globeLinks % 2 === 0 });
            globeLinks++;
          }
        }

        // Draw curved freight route arcs + animated shipment/data packets toward cursor
        for (let idx = 0; idx < activeTargets.length; idx++) {
          const t = activeTargets[idx];
          const weight = (1 - t.dist / routeRadius) * s;
          if (weight <= 0.03) continue;

          const midX = (pointer.x + t.x) * 0.5;
          const midY = (pointer.y + t.y) * 0.5 - Math.min(44, t.dist * 0.16);

          ctx.save();
          ctx.strokeStyle = t.accent
            ? `rgba(242, 101, 47, ${(weight * 0.68).toFixed(2)})`
            : `rgba(56, 189, 248, ${(weight * 0.62).toFixed(2)})`;
          ctx.lineWidth = 1.2 + weight * 0.7;
          ctx.setLineDash([5, 5]);
          ctx.lineDashOffset = prefersReducedMotion ? 0 : -elapsedSec * 24;
          ctx.beginPath();
          ctx.moveTo(t.x, t.y);
          ctx.quadraticCurveTo(midX, midY, pointer.x, pointer.y);
          ctx.stroke();
          ctx.restore();

          // Animated cargo/telemetry packet moving along the quadratic curve
          if (!prefersReducedMotion) {
            const u = (elapsedSec * 0.55 + idx * 0.23) % 1;
            const inv = 1 - u;
            const px = inv * inv * t.x + 2 * inv * u * midX + u * u * pointer.x;
            const py = inv * inv * t.y + 2 * inv * u * midY + u * u * pointer.y;

            ctx.fillStyle = t.accent
              ? `rgba(242, 101, 47, ${Math.min(1, weight * 1.4).toFixed(2)})`
              : `rgba(147, 215, 255, ${Math.min(1, weight * 1.4).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(px, py, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }

          // Node dot when spotlight illuminates it
          ctx.fillStyle = t.accent
            ? `rgba(242, 101, 47, ${Math.min(1, weight * 1.3).toFixed(2)})`
            : `rgba(56, 189, 248, ${Math.min(1, weight * 1.3).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(t.x, t.y, 3 + weight * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Rotating telemetry radar ring centered on cursor
        ctx.save();
        ctx.translate(pointer.x, pointer.y);
        if (!prefersReducedMotion) {
          ctx.rotate(elapsedSec * 0.45);
        }
        ctx.strokeStyle = `rgba(56, 189, 248, ${(0.45 * s).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.strokeStyle = `rgba(242, 101, 47, ${(0.55 * s).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      if (hostEl) {
        hostEl.removeEventListener('pointermove', onPointerMove);
        hostEl.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-globe-canvas" aria-hidden="true" />;
}
