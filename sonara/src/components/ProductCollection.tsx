import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const products = [
  {
    id: "sonara-one",
    category: "HEADPHONES",
    name: "Sonara One",
    desc: "Flagship over-ear headphone",
    price: 499,
    image: "/frames/headphone-assembled.png"
  },
  {
    id: "sonara-buds",
    category: "EARBUDS",
    name: "Sonara Buds Pro",
    desc: "Premium wireless earbuds",
    price: 249,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "sonara-base",
    category: "SOUND SYSTEMS",
    name: "Sonara Base",
    desc: "Premium desktop speaker",
    price: 699,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800&auto=format&fit=crop"
  }
];

export function ProductCollection() {
  const { addToCart } = useCart();

  return (
    <section id="headphones" className="py-32 bg-brand-dark">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-20 text-white tracking-tight">THE COLLECTION</h2>
        
        <div className="flex flex-col gap-32">
          {products.map((product, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="w-full md:w-1/2 relative group aspect-square md:aspect-[4/3] overflow-hidden rounded-2xl bg-brand-navy border border-white/5 flex items-center justify-center p-12">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full relative"
                  >
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className={`w-full h-full object-contain drop-shadow-2xl ${
                        product.id === 'sonara-one'
                          ? '[mask-image:radial-gradient(ellipse_80%_82%_at_50%_50%,black_58%,transparent_100%)]'
                          : 'mix-blend-screen'
                      }`}
                    />
                  </motion.div>
                </div>
                
                <div className="w-full md:w-1/2 flex flex-col items-start gap-4">
                  <span className="text-brand-copper font-mono text-sm tracking-widest">{product.category}</span>
                  <h3 className="text-4xl md:text-5xl font-bold text-white">{product.name}</h3>
                  <p className="text-xl text-white/60 font-light">{product.desc}</p>
                  <p className="text-2xl text-white font-medium mt-4">${product.price}</p>
                  <button 
                    onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image })}
                    className="mt-8 px-8 py-4 border border-white/20 text-white rounded-full hover:bg-white hover:text-brand-dark transition-colors duration-300 font-semibold"
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
