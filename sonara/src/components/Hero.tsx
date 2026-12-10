import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const modelY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const modelScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const modelOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-dark perspective-1000"
    >
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(11,16,32,1)_0%,rgba(5,7,13,1)_100%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-copper/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex flex-col gap-6 text-center lg:text-left"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-none drop-shadow-2xl">
            HEAR <br /> THE FUTURE.
          </h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-lg mx-auto lg:mx-0 font-light">
            Precision engineered sound. Designed for those who listen differently.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 justify-center lg:justify-start">
            <a 
              href="#headphones"
              className="px-8 py-4 bg-white text-brand-dark font-semibold rounded-full hover:bg-white/90 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] inline-flex justify-center"
            >
              Explore Collection
            </a>
            <a 
              href="#technology"
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-semibold rounded-full hover:bg-white/5 hover:border-brand-copper/50 transition-all inline-flex justify-center"
            >
              Discover the Technology
            </a>
          </div>
        </motion.div>

        {/* Hero 3D Model Presentation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotateY: -16 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.3, ease: 'easeOut' }}
          style={{ y: modelY, scale: modelScale, opacity: modelOpacity }}
          className="relative flex justify-center items-center h-[50vh] lg:h-[80vh] transform-style-3d"
        >
          <motion.div
            animate={{
              y: [-12, 12, -12],
              rotateX: [4, -4, 4],
              rotateY: [-4, 4, -4],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full relative flex items-center justify-center transform-style-3d"
          >
            {/* Clean assembled flagship render */}
            <img
              src="/frames/headphone-assembled.png"
              alt="Sonara Flagship Headphone Model"
              className="w-full h-full object-contain drop-shadow-[0_0_60px_rgba(195,117,80,0.28)] [mask-image:radial-gradient(ellipse_78%_80%_at_50%_50%,black_58%,transparent_100%)]"
              style={{ transform: 'translateZ(50px)' }}
            />
            {/* Subtle holographic sweep */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-copper/15 to-transparent h-1/4 w-full animate-[scan_3.5s_ease-in-out_infinite] mix-blend-overlay pointer-events-none" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
