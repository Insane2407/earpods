import { motion } from 'framer-motion';

export function EarbudsSection() {
  const specs = [
    "24h Total Battery",
    "Active Noise Cancellation",
    "Transparency Mode",
    "Spatial Audio",
    "Wireless Charging"
  ];

  return (
    <section id="earbuds" className="py-32 bg-brand-dark relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6">
            SMALL FORM.<br />BIG SOUND.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* 3D Floating Earbuds Presentation */}
          <div className="relative h-[50vh] flex items-center justify-center perspective-1000">
            <motion.div
              animate={{ 
                y: [-15, 15, -15],
                rotateY: [-5, 5, -5],
                rotateX: [5, -5, 5]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full h-full flex items-center justify-center transform-style-3d"
            >
              {/* Glowing aura */}
              <div className="absolute w-64 h-64 bg-brand-light/10 rounded-full blur-[80px]" />
              
              <img 
                src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop" 
                alt="Earbuds" 
                className="w-[80%] h-[80%] object-cover rounded-3xl shadow-2xl mix-blend-lighten"
              />
            </motion.div>
          </div>

          {/* Specs */}
          <div className="flex flex-col gap-8">
            {specs.map((spec, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: idx * 0.1, duration: 0.5, type: "spring" }}
                viewport={{ once: true }}
                className="p-6 bg-brand-navy border border-white/5 rounded-2xl hover:border-brand-copper/50 transition-colors group"
              >
                <span className="text-2xl font-semibold text-white group-hover:text-brand-copper transition-colors">
                  {spec}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
