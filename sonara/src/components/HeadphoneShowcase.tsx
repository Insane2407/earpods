import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function HeadphoneShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const imgScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.94, 1.04, 0.98]);

  const features = [
    '40mm Precision Drivers',
    'Adaptive ANC',
    '40 Hours Battery',
    'Spatial Audio',
    'Bluetooth 5.3',
    'Premium Memory Foam',
    'Ultra-lightweight frame',
  ];

  return (
    <section ref={containerRef} className="py-36 bg-brand-navy relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-brand-copper/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3" />

      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-14 items-center">
        {/* High-Resolution Panoramic Exploded Render */}
        <motion.div
          style={{ y: imgY, scale: imgScale }}
          className="lg:col-span-7 relative flex items-center justify-center"
        >
          <img
            src="/frames/headphone-exploded-hd.png"
            alt="Sonara Flagship Headphone Exploded Architecture"
            className="w-full h-auto object-contain drop-shadow-[0_0_60px_rgba(195,117,80,0.22)] [mask-image:radial-gradient(ellipse_82%_82%_at_50%_50%,black_60%,transparent_100%)]"
          />
        </motion.div>

        {/* Features list */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="text-5xl md:text-6xl xl:text-7xl font-black text-white leading-none mb-6">
              PURE SOUND.
              <br />
              ZERO DISTRACTION.
            </h2>
            <p className="text-xl text-white/60 font-light">
              Every detail engineered for the absolute purist.
            </p>
          </motion.div>

          <div className="flex flex-col gap-5">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                viewport={{ once: true, margin: '-50px' }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-[1px] bg-brand-copper" />
                <span className="text-xl md:text-2xl font-light text-white">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
