import { motion } from 'framer-motion';

export function BrandStory() {
  return (
    <section id="about" className="py-40 bg-brand-navy relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-copper/5 to-transparent blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true, margin: "-200px" }}
          className="max-w-5xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white mb-12 leading-[1.1]">
            WE DON'T JUST MAKE SOUND.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-light to-brand-copper/80">
              WE ENGINEER EXPERIENCES.
            </span>
          </h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl text-white/70 font-light leading-relaxed max-w-3xl mx-auto"
          >
            Our focus is singular: to erase the boundary between you and your music. 
            Through relentless innovation in acoustic engineering and industrial design, 
            we create instruments that deliver pure, unadulterated emotion.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
