import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export function FinalCTA() {
  const { addToCart } = useCart();

  const handleShop = () => {
    addToCart({
      id: "sonara-one",
      name: "Sonara One",
      price: 499,
      image: "/frames/headphone-assembled.png"
    });
  };

  return (
    <section className="py-40 bg-brand-dark relative overflow-hidden flex items-center justify-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-copper/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <img 
            src="/frames/headphone-assembled.png" 
            alt="Sonara Headphone" 
            className="w-72 h-52 md:w-[440px] md:h-72 mx-auto object-contain drop-shadow-[0_0_50px_rgba(195,117,80,0.3)] mb-12 [mask-image:radial-gradient(ellipse_78%_80%_at_50%_50%,black_58%,transparent_100%)]"
          />
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-none">
            YOUR WORLD.<br />YOUR SOUND.
          </h2>
          <p className="text-xl md:text-2xl text-white/70 font-light max-w-2xl mx-auto">
            Experience audio without compromise.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <button 
            onClick={handleShop}
            className="px-10 py-5 bg-white text-brand-dark font-bold text-lg rounded-full hover:bg-brand-copper hover:text-white transition-colors duration-300"
          >
            Shop Headphones
          </button>
          <a 
            href="#headphones"
            className="px-10 py-5 bg-transparent border border-white/20 text-white font-bold text-lg rounded-full hover:bg-white/5 transition-colors duration-300 inline-block"
          >
            Explore All Products
          </a>
        </motion.div>
      </div>
    </section>
  );
}
