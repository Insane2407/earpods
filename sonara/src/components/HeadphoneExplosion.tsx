import { useEffect, useRef, useState, useCallback } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion';

const TOTAL_FRAMES = 12;

const FRAME_URLS = Array.from(
  { length: TOTAL_FRAMES },
  (_, idx) => `/frames/seq-${String(idx + 1).padStart(2, '0')}.png`
);

interface TeardownStage {
  id: string;
  range: [number, number];
  tag: string;
  title: string;
  subtitle: string;
  calloutPosition: 'left' | 'right';
}

const TEARDOWN_STAGES: TeardownStage[] = [
  {
    id: 'chassis',
    range: [0, 0.16],
    tag: '01 / ACOUSTIC ARCHITECTURE',
    title: 'Aerospace Aluminum Shell',
    subtitle: 'CNC-milled monocoque cups engineered for zero unwanted resonance.',
    calloutPosition: 'left',
  },
  {
    id: 'cushions',
    range: [0.16, 0.34],
    tag: '02 / MAGNETIC SEAL',
    title: 'Memory Foam Cushions',
    subtitle: 'Acoustically tuned lambskin-weave pads snap cleanly into place.',
    calloutPosition: 'right',
  },
  {
    id: 'chambers',
    range: [0.34, 0.52],
    tag: '03 / DUAL-CHAMBER ISOLATION',
    title: 'Damping Rings & Baffles',
    subtitle: 'Multi-layer acoustic diffusers isolate mid and high frequencies.',
    calloutPosition: 'left',
  },
  {
    id: 'drivers',
    range: [0.52, 0.70],
    tag: '04 / TRANSDUCER ARRAY',
    title: '40mm Beryllium Drivers',
    subtitle: 'Custom ultra-light diaphragms deliver distortion-free clarity.',
    calloutPosition: 'right',
  },
  {
    id: 'core',
    range: [0.70, 0.86],
    tag: '05 / NEURAL ENGINE',
    title: 'S1 Bionic Audio Core',
    subtitle: '48,000 samples per second adaptive ANC and spatial head tracking.',
    calloutPosition: 'left',
  },
  {
    id: 'matrix',
    range: [0.86, 1.01],
    tag: '06 / FULL EXPLODED MATRIX',
    title: '42 Precision Components',
    subtitle: 'Every screw, suspension ring, and coil tuned as one instrument.',
    calloutPosition: 'right',
  },
];

function smoothstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

export function HeadphoneExplosion() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const progressRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [displayFrame, setDisplayFrame] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.0004,
  });

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);
  const glowOpacity = useTransform(
    smoothProgress,
    [0, 0.45, 0.75, 1],
    [0.25, 0.65, 0.9, 0.45]
  );

  const drawFrame = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.clearRect(0, 0, targetW, targetH);

    // Base studio backdrop matching frame tone
    ctx.fillStyle = '#05070D';
    ctx.fillRect(0, 0, targetW, targetH);

    const clamped = Math.max(0, Math.min(1, progress));
    const exactFrame = clamped * (TOTAL_FRAMES - 1);
    const idxA = Math.floor(exactFrame);
    const idxB = Math.min(TOTAL_FRAMES - 1, idxA + 1);
    const blend = smoothstep(exactFrame - idxA);

    const imgA = imagesRef.current[idxA];
    const imgB = imagesRef.current[idxB];

    // Find a fallback image if the exact frame hasn't finished decoding yet
    const fallbackImg =
      imgA?.complete && imgA.naturalWidth > 0
        ? imgA
        : imagesRef.current.find((im) => im && im.complete && im.naturalWidth > 0) ?? null;

    if (fallbackImg) {
      const srcW = fallbackImg.naturalWidth || 960;
      const srcH = fallbackImg.naturalHeight || 640;

      // Subtle continuous breathing scale across the teardown arc
      const zoom = 1 + 0.055 * Math.sin(clamped * Math.PI);
      const fitScale = Math.min(targetW / srcW, targetH / srcH) * zoom;
      const drawW = srcW * fitScale;
      const drawH = srcH * fitScale;
      const drawX = (targetW - drawW) / 2;
      const drawY = (targetH - drawH) / 2;

      if (imgA && imgA.complete && imgA.naturalWidth > 0) {
        ctx.globalAlpha = 1;
        ctx.drawImage(imgA, drawX, drawY, drawW, drawH);
      } else {
        ctx.globalAlpha = 1;
        ctx.drawImage(fallbackImg, drawX, drawY, drawW, drawH);
      }

      if (imgB && imgB !== imgA && imgB.complete && imgB.naturalWidth > 0 && blend > 0.005) {
        ctx.globalAlpha = blend;
        ctx.drawImage(imgB, drawX, drawY, drawW, drawH);
      }
    }

    // Seamless radial studio vignette so frame edges vanish into #05070D
    ctx.globalAlpha = 1;
    const cx = targetW / 2;
    const cy = targetH / 2;
    const outerRadius = Math.max(targetW, targetH) * 0.56;
    const innerRadius = Math.min(targetW, targetH) * 0.28;
    const vignette = ctx.createRadialGradient(cx, cy, innerRadius, cx, cy, outerRadius);
    vignette.addColorStop(0, 'rgba(5, 7, 13, 0)');
    vignette.addColorStop(0.72, 'rgba(5, 7, 13, 0.18)');
    vignette.addColorStop(1, 'rgba(5, 7, 13, 0.96)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, targetW, targetH);

    ctx.restore();
  }, []);

  // Preload all 12 frames into memory
  useEffect(() => {
    let cancelled = false;

    FRAME_URLS.forEach((url, index) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[index] = img;
        setLoadedCount((prev) => prev + 1);
        if (index === 0 || Math.round(progressRef.current * (TOTAL_FRAMES - 1)) === index) {
          drawFrame(progressRef.current);
        }
      };
    });

    return () => {
      cancelled = true;
    };
  }, [drawFrame]);

  // Redraw on resize
  useEffect(() => {
    const handleResize = () => drawFrame(progressRef.current);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame]);

  // Schedule canvas updates synced with smoothProgress
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    progressRef.current = latest;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      drawFrame(latest);
    });

    const frameNum = Math.min(
      TOTAL_FRAMES,
      Math.max(1, Math.round(latest * (TOTAL_FRAMES - 1)) + 1)
    );
    setDisplayFrame((prev) => (prev !== frameNum ? frameNum : prev));

    const stageIndex = TEARDOWN_STAGES.findIndex(
      (s) => latest >= s.range[0] && latest < s.range[1]
    );
    if (stageIndex !== -1) {
      setActiveStageIdx((prev) => (prev !== stageIndex ? stageIndex : prev));
    }
  });

  const scrollToStage = (stage: TeardownStage) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = el.offsetHeight - window.innerHeight;
    const midpoint = (stage.range[0] + Math.min(stage.range[1], 1)) / 2;
    window.scrollTo({
      top: sectionTop + scrollableDistance * midpoint,
      behavior: 'smooth',
    });
  };

  const currentStage = TEARDOWN_STAGES[activeStageIdx];

  return (
    <section
      ref={containerRef}
      id="teardown"
      className="relative h-[460vh] bg-brand-dark"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Ambient Studio Glow */}
        <motion.div
          style={{ opacity: glowOpacity }}
          className="absolute w-[680px] h-[680px] rounded-full bg-brand-copper/12 blur-[140px] pointer-events-none"
        />

        {/* Subtle Top Section Telemetry */}
        <div className="absolute top-20 md:top-24 inset-x-0 z-30 pointer-events-none px-6">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-brand-copper animate-pulse" />
              <span className="text-[11px] md:text-xs font-mono tracking-[0.25em] text-white/60 uppercase">
                Sonara One // Acoustic Teardown
              </span>
            </div>
            <div className="text-[11px] md:text-xs font-mono tracking-[0.2em] text-white/50">
              FRAME{' '}
              <span className="text-brand-copper font-semibold">
                {String(displayFrame).padStart(2, '0')}
              </span>{' '}
              / {String(TOTAL_FRAMES).padStart(2, '0')}
            </div>
          </div>
        </div>

        {/* Interactive Canvas Stage */}
        <div className="relative w-full max-w-6xl h-[62vh] md:h-[74vh] px-4 md:px-12 flex items-center justify-center">
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            aria-label="Interactive scroll-driven exploded view of Sonara One headphones"
          />

          {loadedCount === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-10 h-10 rounded-full border-2 border-brand-copper/30 border-t-brand-copper animate-spin" />
            </div>
          )}
        </div>

        {/* Choreographed Engineering Callout Card */}
        <div className="absolute inset-x-0 bottom-16 md:bottom-20 z-30 pointer-events-none px-6">
          <div className="container mx-auto flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
            <div className="max-w-md w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="bg-brand-navy/75 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
                >
                  <div className="text-brand-copper font-mono text-[11px] tracking-[0.22em] mb-1.5">
                    {currentStage.tag}
                  </div>
                  <h3 className="text-white font-bold text-xl md:text-2xl tracking-tight mb-1">
                    {currentStage.title}
                  </h3>
                  <p className="text-white/65 text-sm font-light leading-relaxed">
                    {currentStage.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Stage Rail (Desktop) */}
            <div className="hidden md:flex items-center gap-2 pointer-events-auto bg-brand-navy/70 backdrop-blur-xl border border-white/10 rounded-full px-3 py-2">
              {TEARDOWN_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => scrollToStage(stage)}
                    title={stage.title}
                    className={`px-3 py-1.5 rounded-full font-mono text-[11px] tracking-wider transition-all duration-300 ${
                      isActive
                        ? 'bg-brand-copper text-white shadow-[0_0_16px_rgba(195,117,80,0.45)]'
                        : 'text-white/50 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scroll Cue at Entry */}
        <motion.div
          style={{ opacity: scrollCueOpacity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-white/50 uppercase">
            Scroll to disassemble
          </span>
          <div className="w-px h-5 bg-gradient-to-b from-brand-copper to-transparent" />
        </motion.div>

        {/* Bottom Precision Scrub Progress Bar */}
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-white/10 z-40">
          <motion.div
            style={{ scaleX: progressBarScaleX }}
            className="h-full origin-left bg-gradient-to-r from-brand-copper/60 via-brand-copper to-white"
          />
        </div>
      </div>
    </section>
  );
}
