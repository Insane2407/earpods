import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function HeadphoneShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  const features = [
    "40mm Precision Drivers",
    "Adaptive ANC",
    "40 Hours Battery",
    "Spatial Audio",
    "Bluetooth 5.3",
    "Premium Memory Foam",
    "Ultra-lightweight frame"
  ];

  return (
    <section ref={containerRef} className="py-40 bg-brand-navy relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-brand-copper/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3" />
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        {/* Large Product Image */}
        <motion.div 
          style={{ y: imgY }}
          className="relative h-[60vh] lg:h-[80vh] flex items-center justify-center"
        >
          <img 
            src="/headphone.png" 
            alt="Flagship Headphone" 
            className="w-full h-full object-contain drop-shadow-[0_0_60px_rgba(195,117,80,0.2)]"
          />
        </motion.div>

        {/* Features list */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-black text-white leading-none mb-6">
              PURE SOUND.<br />ZERO DISTRACTION.
            </h2>
            <p className="text-xl text-white/60 font-light">
              Every detail engineered for the absolute purist.
            </p>
          </motion.div>

          <div className="flex flex-col gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                viewport={{ once: true, margin: "-50px" }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-[1px] bg-brand-copper" />
                <span className="text-2xl font-light text-white">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
