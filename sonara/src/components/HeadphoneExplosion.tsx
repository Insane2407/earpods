import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function HeadphoneExplosion() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Zoom into the scene
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 1.2]);
  
  // Rotate the whole model for a 3D feel
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 10, -5]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 20, -10]);

  // Slices: We divide the provided image into multiple structural layers
  // Left side pieces
  const leftOuterX = useTransform(scrollYProgress, [0.2, 0.8], [0, -400]);
  const leftOuterZ = useTransform(scrollYProgress, [0.2, 0.8], [0, 100]);
  const leftOuterRotY = useTransform(scrollYProgress, [0.2, 0.8], [0, -30]);

  const leftInnerX = useTransform(scrollYProgress, [0.2, 0.8], [0, -200]);
  const leftInnerZ = useTransform(scrollYProgress, [0.2, 0.8], [0, 50]);

  // Right side pieces
  const rightOuterX = useTransform(scrollYProgress, [0.2, 0.8], [0, 400]);
  const rightOuterZ = useTransform(scrollYProgress, [0.2, 0.8], [0, 100]);
  const rightOuterRotY = useTransform(scrollYProgress, [0.2, 0.8], [0, 30]);

  const rightInnerX = useTransform(scrollYProgress, [0.2, 0.8], [0, 200]);
  const rightInnerZ = useTransform(scrollYProgress, [0.2, 0.8], [0, 50]);

  // Top/Headband
  const topY = useTransform(scrollYProgress, [0.2, 0.8], [0, -250]);
  const topZ = useTransform(scrollYProgress, [0.2, 0.8], [0, 150]);
  const topRotX = useTransform(scrollYProgress, [0.2, 0.8], [0, 20]);

  // Bottom elements
  const bottomY = useTransform(scrollYProgress, [0.2, 0.8], [0, 150]);
  const bottomZ = useTransform(scrollYProgress, [0.2, 0.8], [0, -50]);

  // Core/Internals
  const coreScale = useTransform(scrollYProgress, [0.2, 0.8], [1, 1.5]);
  const coreOpacity = useTransform(scrollYProgress, [0.5, 1], [0, 1]);

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-brand-navy">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden perspective-1000">
        
        {/* The 3D Scene */}
        <motion.div 
          style={{ scale, rotateX, rotateY }}
          className="relative w-full max-w-5xl aspect-square md:aspect-video flex items-center justify-center transform-style-3d"
        >
          {/* Abstract Core Element (Reveals internally) */}
          <motion.div
            style={{ opacity: coreOpacity, scale: coreScale }}
            className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none transform-style-3d"
          >
            <div className="relative w-96 h-96 flex items-center justify-center">
              <div className="absolute w-full h-full border-[1px] border-brand-copper/30 rounded-full animate-[spin_10s_linear_infinite]" />
              <div className="absolute w-64 h-64 border-[2px] border-brand-copper/50 rounded-full border-dashed animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute w-32 h-32 bg-brand-copper/20 rounded-full blur-2xl" />
              <div className="absolute w-16 h-16 bg-white shadow-[0_0_80px_30px_rgba(195,117,80,0.6)] rounded-full" />
            </div>
          </motion.div>

          {/* Sliced Image Layers to mimic 3D Parts */}
          
          {/* Top Headband */}
          <motion.div
            style={{ y: topY, z: topZ, rotateX: topRotX }}
            className="absolute inset-0 flex items-center justify-center z-20"
          >
            <div className="w-full h-full" style={{ clipPath: 'polygon(20% 0, 80% 0, 80% 30%, 20% 30%)' }}>
              <img src="/exploded-parts.png" alt="Headband" className="w-full h-full object-contain" />
            </div>
          </motion.div>

          {/* Left Outer Earcup */}
          <motion.div
            style={{ x: leftOuterX, z: leftOuterZ, rotateY: leftOuterRotY }}
            className="absolute inset-0 flex items-center justify-center z-30"
          >
            <div className="w-full h-full" style={{ clipPath: 'polygon(0 15%, 35% 15%, 35% 85%, 0 85%)' }}>
              <img src="/exploded-parts.png" alt="Left Outer" className="w-full h-full object-contain drop-shadow-2xl" />
            </div>
          </motion.div>

          {/* Left Inner Drivers */}
          <motion.div
            style={{ x: leftInnerX, z: leftInnerZ }}
            className="absolute inset-0 flex items-center justify-center z-15"
          >
            <div className="w-full h-full" style={{ clipPath: 'polygon(15% 30%, 40% 30%, 40% 70%, 15% 70%)' }}>
              <img src="/exploded-parts.png" alt="Left Inner" className="w-full h-full object-contain brightness-150" />
            </div>
          </motion.div>

          {/* Right Outer Earcup */}
          <motion.div
            style={{ x: rightOuterX, z: rightOuterZ, rotateY: rightOuterRotY }}
            className="absolute inset-0 flex items-center justify-center z-30"
          >
            <div className="w-full h-full" style={{ clipPath: 'polygon(65% 15%, 100% 15%, 100% 85%, 65% 85%)' }}>
              <img src="/exploded-parts.png" alt="Right Outer" className="w-full h-full object-contain drop-shadow-2xl" />
            </div>
          </motion.div>

          {/* Right Inner Drivers */}
          <motion.div
            style={{ x: rightInnerX, z: rightInnerZ }}
            className="absolute inset-0 flex items-center justify-center z-15"
          >
            <div className="w-full h-full" style={{ clipPath: 'polygon(60% 30%, 85% 30%, 85% 70%, 60% 70%)' }}>
              <img src="/exploded-parts.png" alt="Right Inner" className="w-full h-full object-contain brightness-150" />
            </div>
          </motion.div>

          {/* Bottom Cables/Acc */}
          <motion.div
            style={{ y: bottomY, z: bottomZ }}
            className="absolute inset-0 flex items-center justify-center z-10"
          >
            <div className="w-full h-full" style={{ clipPath: 'polygon(30% 80%, 70% 80%, 70% 100%, 30% 100%)' }}>
              <img src="/exploded-parts.png" alt="Bottom Parts" className="w-full h-full object-contain" />
            </div>
          </motion.div>

          {/* Center Hub */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-25"
          >
            <div className="w-full h-full" style={{ clipPath: 'polygon(40% 30%, 60% 30%, 60% 80%, 40% 80%)' }}>
              <img src="/exploded-parts.png" alt="Center Hub" className="w-full h-full object-contain" />
            </div>
          </motion.div>
          
        </motion.div>
        
        {/* Dynamic labels fading in at the end of explosion */}
        <motion.div 
          style={{ opacity: coreOpacity }}
          className="absolute inset-0 pointer-events-none flex items-center justify-center z-50"
        >
          <div className="relative w-full max-w-6xl h-full">
            {/* Label Left */}
            <div className="absolute left-[5%] top-[30%] text-right bg-brand-dark/50 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <div className="text-brand-copper font-mono text-sm tracking-widest mb-1">01 / ACOUSTIC SHELL</div>
              <div className="text-white font-bold text-xl">Aerospace Aluminum</div>
            </div>
            {/* Label Right */}
            <div className="absolute right-[5%] top-[70%] text-left bg-brand-dark/50 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <div className="text-brand-copper font-mono text-sm tracking-widest mb-1">02 / NEURAL CORE</div>
              <div className="text-white font-bold text-xl">S1 Bionic Chip</div>
            </div>
            {/* Label Top */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[15%] text-center bg-brand-dark/50 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <div className="text-brand-copper font-mono text-sm tracking-widest mb-1">03 / COMFORT BAND</div>
              <div className="text-white font-bold text-xl">Memory Foam Matrix</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
