import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function SpeakerSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const waveScale1 = useTransform(scrollYProgress, [0.3, 0.7], [1, 2]);
  const waveOpacity1 = useTransform(scrollYProgress, [0.3, 0.7], [0.5, 0]);

  const waveScale2 = useTransform(scrollYProgress, [0.4, 0.8], [1, 2.5]);
  const waveOpacity2 = useTransform(scrollYProgress, [0.4, 0.8], [0.3, 0]);

  return (
    <section ref={containerRef} id="speakers" className="py-40 bg-black relative overflow-hidden flex items-center justify-center min-h-screen">
      {/* Sound Waves */}
      <motion.div 
        style={{ scale: waveScale1, opacity: waveOpacity1 }}
        className="absolute w-[600px] h-[600px] border border-white/20 rounded-full"
      />
      <motion.div 
        style={{ scale: waveScale2, opacity: waveOpacity2 }}
        className="absolute w-[800px] h-[800px] border border-brand-copper/20 rounded-full"
      />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter mb-8">
            FILL THE ROOM.
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative w-full max-w-2xl mx-auto aspect-square flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000&auto=format&fit=crop" 
            alt="Speaker" 
            className="w-full h-full object-cover rounded-full mix-blend-screen opacity-80"
          />
        </motion.div>
      </div>
    </section>
  );
}
