import { motion } from 'framer-motion';

export function EngineeringSection() {
  const features = [
    {
      title: "PRECISION DRIVER",
      desc: "High-resolution audio engineered for clarity.",
    },
    {
      title: "MEMORY FOAM CUSHION",
      desc: "Comfort designed for hours of listening.",
    },
    {
      title: "ALUMINUM FRAME",
      desc: "Lightweight strength with premium construction.",
    },
    {
      title: "ACTIVE NOISE CANCELLATION",
      desc: "Silence the world. Hear what matters.",
    }
  ];

  return (
    <section id="technology" className="py-32 bg-brand-dark text-white relative">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            ENGINEERED TO PERFECTION
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Every component is meticulously crafted to deliver an unparalleled listening experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="w-12 h-[1px] bg-brand-copper mb-6 group-hover:w-full transition-all duration-700 ease-out" />
              <h3 className="text-xl font-bold mb-3 tracking-wide">{feature.title}</h3>
              <p className="text-white/60 font-light leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
