import React, { useEffect, useRef, useState } from 'react';
import spideyLongShoot from '../assets/images/spidey_long_shoot.png';
import spideyDiveDown from '../assets/images/spidey_dive_down.png';
import spideySwingMid from '../assets/images/spidey_swing_mid.png';
import spideyClimbUp from '../assets/images/spidey_climb_up.png';
import spideySoarUp from '../assets/images/spidey_soar_up.png';
import spideyPendulumDown from '../assets/images/spidey_pendulum_down.png';
import spideyGlideForward from '../assets/images/spidey_glide_forward.png';

interface SpideyPose {
  id: string;
  src: string;
  w: number;
  h: number;
  // Normalized hand attachment point in [0..1] of image box
  handX: number;
  handY: number;
  direction: 'up' | 'down';
  // True if artwork already faces/reaches RIGHT (so flip horizontally when target anchor is on LEFT)
  facesRight: boolean;
}

const DOWN_POSES: SpideyPose[] = [
  { id: 'swing_mid', src: spideySwingMid, w: 122, h: 140, handX: 0.62, handY: 0.08, direction: 'down', facesRight: true },
  { id: 'dive_down', src: spideyDiveDown, w: 86, h: 186, handX: 0.09, handY: 0.90, direction: 'down', facesRight: false },
  { id: 'pendulum_down', src: spideyPendulumDown, w: 108, h: 175, handX: 0.14, handY: 0.12, direction: 'down', facesRight: false },
  { id: 'glide_forward', src: spideyGlideForward, w: 146, h: 84, handX: 0.95, handY: 0.60, direction: 'down', facesRight: true },
];

const UP_POSES: SpideyPose[] = [
  { id: 'soar_up', src: spideySoarUp, w: 108, h: 152, handX: 0.88, handY: 0.08, direction: 'up', facesRight: true },
  { id: 'climb_up', src: spideyClimbUp, w: 136, h: 126, handX: 0.95, handY: 0.14, direction: 'up', facesRight: true },
  { id: 'long_shoot', src: spideyLongShoot, w: 152, h: 133, handX: 0.96, handY: 0.05, direction: 'up', facesRight: true },
];

interface SwingState {
  phase: 'idle' | 'shooting' | 'swinging';
  phaseStart: number;
  direction: 'up' | 'down';
  pose: SpideyPose;
  swingSide: 1 | -1; // 1 = anchor on right corridor, -1 = anchor on left corridor
  // Start position of Spider-Man when throwing web
  startX: number;
  startY: number;
  // Long web anchor pinned in document coordinates (so it stays stuck on the page element!)
  anchorDocX: number;
  anchorDocY: number;
  // End destination position of Spider-Man after swinging along the long web
  endX: number;
  endY: number;
  // Current interpolated Spider-Man center position
  curX: number;
  curY: number;
  shootLen: number;
}

export const SpiderManScrollWeb: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [activePose, setActivePose] = useState<SpideyPose>(DOWN_POSES[0]);
  const [viewSize, setViewSize] = useState<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  const downIdxRef = useRef<number>(0);
  const upIdxRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(typeof window !== 'undefined' ? window.scrollY : 0);
  const hideTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastShotTimeRef = useRef<number>(0);

  const swingRef = useRef<SwingState>({
    phase: 'idle',
    phaseStart: 0,
    direction: 'down',
    pose: DOWN_POSES[0],
    swingSide: 1,
    startX: 1100,
    startY: 220,
    anchorDocX: 1150,
    anchorDocY: 160,
    endX: 1080,
    endY: 360,
    curX: 1100,
    curY: 220,
    shootLen: 360,
  });

  // Direct DOM refs for silky 60fps animation without React re-render overhead
  const webStrandRef = useRef<SVGPathElement | null>(null);
  const webGlowRef = useRef<SVGPathElement | null>(null);
  const trailArcRef = useRef<SVGPathElement | null>(null);
  const splatGroupRef = useRef<SVGGElement | null>(null);
  const spideyGroupRef = useRef<SVGGElement | null>(null);
  const spideyFlipRef = useRef<SVGGElement | null>(null);
  const thwipLabelRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const onResize = () => setViewSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Pick a long-range target edge on a visible section/card so the web visibly shoots long before swinging
  const pickLongAnchor = (dir: 'up' | 'down', side: 1 | -1) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sy = window.scrollY;

    const candidates = Array.from(
      document.querySelectorAll('section h2, section h3')
    ) as HTMLElement[];

    // Shoot long toward the leading edge of scroll direction
    const idealScreenY = dir === 'down' ? vh * 0.72 : vh * 0.16;
    let bestEl: HTMLElement | null = null;
    let bestScore = Infinity;

    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      const rect = el.getBoundingClientRect();
      if (rect.width < 80 || rect.height < 18) continue;
      if (rect.bottom < 70 || rect.top > vh - 70) continue;
      const d = Math.abs(rect.top - idealScreenY);
      if (d < bestScore) {
        bestScore = d;
        bestEl = el;
      }
    }

    if (bestEl) {
      const rect = bestEl.getBoundingClientRect();
      const sx =
        side === 1
          ? Math.min(vw - 38, Math.max(vw * 0.72, rect.right - 14))
          : Math.max(38, Math.min(vw * 0.28, rect.left + 14));
      const screenY = Math.max(78, Math.min(vh - 96, dir === 'down' ? rect.bottom - 18 : rect.top + 14));
      return { docX: sx, docY: sy + screenY };
    }

    return {
      docX: side === 1 ? vw - 52 : 52,
      docY: sy + (dir === 'down' ? vh * 0.76 : vh * 0.14),
    };
  };

  useEffect(() => {
    const SHOOT_DURATION_MS = 230; // Phase 1: throw long web rapidly first
    const SWING_DURATION_MS = 560; // Phase 2: Spider-Man swings/moves along the anchored web

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInOutQuad = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    const launchNewWebThrow = (dir: 'up' | 'down', forceFlipSide = true) => {
      const now = performance.now();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const sy = window.scrollY;
      const s = swingRef.current;

      // Pick pose matching scroll direction
      let pose: SpideyPose;
      if (dir === 'up') {
        pose = UP_POSES[upIdxRef.current % UP_POSES.length];
        upIdxRef.current += 1;
      } else {
        pose = DOWN_POSES[downIdxRef.current % DOWN_POSES.length];
        downIdxRef.current += 1;
      }

      const nextSide: 1 | -1 = forceFlipSide ? (s.swingSide === 1 ? -1 : 1) : s.swingSide;
      const target = pickLongAnchor(dir, nextSide);

      // Start from current position (or side edge if idle)
      const startX =
        s.phase === 'idle'
          ? nextSide === 1
            ? vw * 0.18
            : vw * 0.82
          : s.curX;
      const startY =
        s.phase === 'idle'
          ? dir === 'down'
            ? vh * 0.24
            : vh * 0.72
          : s.curY;

      // Destination position after pulling along the long web
      const endX =
        nextSide === 1
          ? Math.max(vw * 0.76, Math.min(vw - 74, target.docX - 58))
          : Math.min(vw * 0.24, Math.max(74, target.docX + 58));
      const endY =
        dir === 'down'
          ? Math.min(vh - 108, Math.max(140, target.docY - sy - 46))
          : Math.max(116, Math.min(vh - 125, target.docY - sy + 88));

      const dist = Math.hypot(target.docX - startX, target.docY - sy - startY);

      swingRef.current = {
        phase: 'shooting',
        phaseStart: now,
        direction: dir,
        pose,
        swingSide: nextSide,
        startX,
        startY,
        anchorDocX: target.docX,
        anchorDocY: target.docY,
        endX,
        endY,
        curX: startX,
        curY: startY,
        shootLen: Math.max(240, dist),
      };

      lastShotTimeRef.current = now;
      setActivePose(pose);
      setIsVisible(true);

      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = window.setTimeout(() => {
        swingRef.current.phase = 'idle';
        setIsVisible(false);
      }, SHOOT_DURATION_MS + SWING_DURATION_MS + 460);

      startLoop();
    };

    const tick = (now: number) => {
      const s = swingRef.current;
      if (s.phase === 'idle') {
        rafRef.current = null;
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const sy = window.scrollY;
      const elapsed = now - s.phaseStart;

      const ax = Math.max(36, Math.min(vw - 36, s.anchorDocX));
      const ay = Math.max(66, Math.min(vh - 66, s.anchorDocY - sy));

      // Flip sprite horizontally if needed so its reaching/web hand faces the anchor side
      const anchorIsRight = ax >= s.curX;
      const flipSign = anchorIsRight === s.pose.facesRight ? 1 : -1;

      if (s.phase === 'shooting') {
        const t = Math.min(1, elapsed / SHOOT_DURATION_MS);
        const eased = easeOutCubic(t);

        // Spider-Man waits slightly & crouches while shooting the long web across the screen!
        s.curX = s.startX + (s.endX - s.startX) * 0.08 * eased;
        s.curY = s.startY + (s.endY - s.startY) * 0.08 * eased;

        const handLocalX = (s.pose.handX - 0.5) * s.pose.w * flipSign;
        const handLocalY = (s.pose.handY - 0.5) * s.pose.h;
        const hx = s.curX + handLocalX;
        const hy = s.curY + handLocalY;

        // Shooting tip flies quickly from wrist all the way to the distant anchor point
        const tipX = hx + (ax - hx) * eased;
        const tipY = hy + (ay - hy) * eased;
        const midX = (hx + tipX) / 2;
        const midY = (hy + tipY) / 2 - 14 * (1 - eased);

        const strandPath = `M ${hx.toFixed(1)} ${hy.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`;
        if (webStrandRef.current) webStrandRef.current.setAttribute('d', strandPath);
        if (webGlowRef.current) webGlowRef.current.setAttribute('d', strandPath);
        if (trailArcRef.current) trailArcRef.current.setAttribute('d', `M ${hx.toFixed(1)} ${hy.toFixed(1)} L ${hx.toFixed(1)} ${hy.toFixed(1)}`);

        if (splatGroupRef.current) {
          splatGroupRef.current.setAttribute(
            'transform',
            `translate(${ax.toFixed(1)}, ${ay.toFixed(1)}) scale(${(t > 0.72 ? (t - 0.72) / 0.28 : 0).toFixed(2)})`
          );
        }
        if (thwipLabelRef.current) {
          const lx = Math.max(66, Math.min(vw - 80, ax + (anchorIsRight ? -48 : 48)));
          thwipLabelRef.current.setAttribute(
            'transform',
            `translate(${lx.toFixed(1)}, ${(ay - 18).toFixed(1)}) scale(${t > 0.7 ? 1 : 0})`
          );
        }
        if (spideyGroupRef.current) {
          const aimTilt = (anchorIsRight ? 1 : -1) * (s.direction === 'down' ? 12 : -8);
          spideyGroupRef.current.setAttribute(
            'transform',
            `translate(${s.curX.toFixed(1)}, ${s.curY.toFixed(1)}) rotate(${aimTilt})`
          );
        }
        if (spideyFlipRef.current) {
          spideyFlipRef.current.setAttribute('transform', `scale(${flipSign}, 1)`);
        }

        if (t >= 1) {
          // Transition to Phase 2: Web has latched long — NOW Spider-Man swings & moves!
          s.phase = 'swinging';
          s.phaseStart = now;
          s.startX = s.curX;
          s.startY = s.curY;
        }
      } else if (s.phase === 'swinging') {
        const t = Math.min(1, elapsed / SWING_DURATION_MS);
        const eased = easeInOutQuad(t);

        // Arc pendulum curve swooping smoothly from start position to destination
        const arcLift = s.direction === 'down' ? Math.sin(eased * Math.PI) * 58 : -Math.sin(eased * Math.PI) * 46;
        s.curX = s.startX + (s.endX - s.startX) * eased;
        s.curY = s.startY + (s.endY - s.startY) * eased + arcLift;

        const tilt =
          (s.direction === 'down' ? 1 : -1) *
          (s.swingSide === 1 ? -14 + eased * 24 : 14 - eased * 24);
        const tiltRad = (tilt * Math.PI) / 180;

        const handLocalX = (s.pose.handX - 0.5) * s.pose.w * flipSign;
        const handLocalY = (s.pose.handY - 0.5) * s.pose.h;
        const hx = s.curX + handLocalX * Math.cos(tiltRad) - handLocalY * Math.sin(tiltRad);
        const hy = s.curY + handLocalX * Math.sin(tiltRad) + handLocalY * Math.cos(tiltRad);

        // Taut long web stays pinned to anchor while Spider-Man rides it across!
        const midX = (ax + hx) / 2 + s.swingSide * (18 * (1 - eased));
        const midY = (ay + hy) / 2 + 12 * (1 - eased);
        const strandPath = `M ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${hx.toFixed(1)} ${hy.toFixed(1)}`;
        if (webStrandRef.current) webStrandRef.current.setAttribute('d', strandPath);
        if (webGlowRef.current) webGlowRef.current.setAttribute('d', strandPath);

        // Motion arc trail showing the swing path
        const ctrlX = (s.startX + s.curX) / 2;
        const ctrlY = (s.startY + s.curY) / 2 + arcLift;
        if (trailArcRef.current) {
          trailArcRef.current.setAttribute(
            'd',
            `M ${s.startX.toFixed(1)} ${s.startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${s.curX.toFixed(1)} ${s.curY.toFixed(1)}`
          );
        }

        if (splatGroupRef.current) {
          splatGroupRef.current.setAttribute('transform', `translate(${ax.toFixed(1)}, ${ay.toFixed(1)}) scale(1)`);
        }
        if (thwipLabelRef.current) {
          const lx = Math.max(66, Math.min(vw - 80, ax + (anchorIsRight ? -48 : 48)));
          const labelOpacity = Math.max(0, 1 - eased * 1.15);
          thwipLabelRef.current.setAttribute(
            'transform',
            `translate(${lx.toFixed(1)}, ${(ay - 18).toFixed(1)}) scale(${labelOpacity.toFixed(2)})`
          );
        }
        if (spideyGroupRef.current) {
          spideyGroupRef.current.setAttribute(
            'transform',
            `translate(${s.curX.toFixed(1)}, ${s.curY.toFixed(1)}) rotate(${tilt.toFixed(1)})`
          );
        }
        if (spideyFlipRef.current) {
          spideyFlipRef.current.setAttribute('transform', `scale(${flipSign}, 1)`);
        }

        if (t >= 1) {
          rafRef.current = null;
          return;
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const sy = window.scrollY;
      const delta = sy - lastScrollYRef.current;
      lastScrollYRef.current = sy;
      if (Math.abs(delta) < 2) return;

      const dir: 'up' | 'down' = delta < 0 ? 'up' : 'down';
      const now = performance.now();
      const s = swingRef.current;

      // Immediately re-shoot when direction reverses or cooldown finishes
      const directionChanged = s.direction !== dir && now - lastShotTimeRef.current > 240;
      const readyForNextThrow = s.phase === 'idle' || now - lastShotTimeRef.current > 780;

      if (directionChanged || readyForNextThrow) {
        launchNewWebThrow(dir, true);
      }
    };

    const onManualZip = () => {
      launchNewWebThrow('down', true);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('spidey-web-zip', onManualZip);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('spidey-web-zip', onManualZip);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-40 pointer-events-none transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <svg
        width={viewSize.w}
        height={viewSize.h}
        viewBox={`0 0 ${viewSize.w} ${viewSize.h}`}
        className="w-full h-full overflow-visible"
      >
        <defs>
          <filter id="spideyLongWebGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="spideySpriteShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.6" />
          </filter>
          <linearGradient id="spideySwingTrail" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(56,189,248,0)" />
            <stop offset="55%" stopColor="rgba(220,38,38,0.48)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.9)" />
          </linearGradient>
        </defs>

        {/* Swing arc motion trail showing where Spider-Man launched from */}
        <path
          ref={trailArcRef}
          d="M 0 0 L 0 0"
          fill="none"
          stroke="url(#spideySwingTrail)"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />

        {/* Soft luminous web halo */}
        <path
          ref={webGlowRef}
          d="M 0 0 L 0 0"
          fill="none"
          stroke="rgba(56, 189, 248, 0.55)"
          strokeWidth="4.6"
          strokeLinecap="round"
          filter={viewSize.w >= 768 ? 'url(#spideyLongWebGlow)' : undefined}
        />

        {/* Crisp taut white shooting web strand */}
        <path
          ref={webStrandRef}
          d="M 0 0 L 0 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Web anchor splat where the long shot lands */}
        <g ref={splatGroupRef} transform="translate(-100, -100) scale(0)">
          <circle cx="0" cy="0" r="18" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.65)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="0" cy="0" r="10" fill="rgba(220,38,38,0.22)" stroke="rgba(255,255,255,0.88)" strokeWidth="1.2" />
          <line x1="-18" y1="-8" x2="18" y2="8" stroke="rgba(255,255,255,0.88)" strokeWidth="1.2" />
          <line x1="-10" y1="17" x2="10" y2="-17" stroke="rgba(255,255,255,0.88)" strokeWidth="1.2" />
          <line x1="-15" y1="12" x2="15" y2="-12" stroke="rgba(255,255,255,0.75)" strokeWidth="1" />
          <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
        </g>

        {/* Compact THWIP label */}
        <g ref={thwipLabelRef} transform="translate(-100, -100) scale(0)">
          <rect x="-26" y="-10" width="52" height="18" rx="6" fill="rgba(220,38,38,0.92)" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
          <text x="0" y="2" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="bold">
            THWIP!
          </text>
        </g>

        {/* Direction-matched Spider-Man pose sprite swinging along the web */}
        <g ref={spideyGroupRef} transform="translate(-200, -200)">
          <g ref={spideyFlipRef} filter={viewSize.w >= 768 ? 'url(#spideySpriteShadow)' : undefined}>
            <image
              href={activePose.src}
              x={-activePose.w / 2}
              y={-activePose.h / 2}
              width={activePose.w}
              height={activePose.h}
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};
