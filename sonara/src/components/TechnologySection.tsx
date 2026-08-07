import { motion } from 'framer-motion';

export function TechnologySection() {
  const technologies = [
    { title: "Adaptive Noise Cancellation", desc: "Real-time environment adaptation." },
    { title: "Spatial Audio", desc: "360-degree immersive soundstage." },
    { title: "AI Sound Optimization", desc: "Custom EQ adjustments on the fly." },
    { title: "Low-Latency Wireless", desc: "Zero delay for gaming and video." },
    { title: "Lossless Audio", desc: "Studio quality over the air." },
    { title: "Multi-device Connectivity", desc: "Seamless switching between screens." }
  ];

  return (
    <section id="technology-grid" className="py-32 bg-brand-navy">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">THE SCIENCE OF SOUND</h2>
          <p className="text-white/60 text-lg">Pushing the boundaries of what's possible.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-brand-dark p-8 rounded-2xl border border-white/5 hover:border-brand-copper/30 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-full bg-brand-copper/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <div className="w-3 h-3 rounded-full bg-brand-copper" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{tech.title}</h3>
              <p className="text-white/50 font-light">{tech.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
