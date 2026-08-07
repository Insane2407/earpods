import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, CreditCard, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';

export function OrderModal() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, totalPrice, clearCart } = useCart();
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');

  const handleClose = () => {
    setIsCartOpen(false);
    setTimeout(() => setCheckoutStep('cart'), 300); // reset after close animation
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('success');
    setTimeout(() => {
      clearCart();
    }, 500);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-brand-dark/80 backdrop-blur-sm z-[100]"
          />

          {/* Modal/Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-navy border-l border-white/10 shadow-2xl z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {checkoutStep === 'success' ? (
                  <CheckCircle className="text-green-400" />
                ) : (
                  <ShoppingBag />
                )}
                {checkoutStep === 'cart' && 'Your Cart'}
                {checkoutStep === 'checkout' && 'Checkout'}
                {checkoutStep === 'success' && 'Order Confirmed'}
              </h2>
              <button onClick={handleClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6">
              <AnimatePresence mode="wait">
                {checkoutStep === 'cart' && (
                  <motion.div
                    key="cart"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col gap-6"
                  >
                    {items.length === 0 ? (
                      <div className="text-center py-12 text-white/50">
                        <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-20" />
                        <p>Your cart is empty.</p>
                      </div>
                    ) : (
                      items.map((item) => (
                        <div key={item.id} className="flex gap-4 items-center bg-brand-dark/50 p-4 rounded-xl border border-white/5">
                          <img src={item.image} alt={item.name} className="w-20 h-20 object-contain rounded-md mix-blend-lighten" />
                          <div className="flex-1">
                            <h4 className="font-bold">{item.name}</h4>
                            <p className="text-brand-copper">${item.price}</p>
                          </div>
                          <div className="flex items-center gap-3 bg-white/5 rounded-full px-3 py-1">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="hover:text-brand-copper"><Minus className="w-4 h-4" /></button>
                            <span className="text-sm w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="hover:text-brand-copper"><Plus className="w-4 h-4" /></button>
                          </div>
                        </div>
                      ))
                    )}
                  </motion.div>
                )}

                {checkoutStep === 'checkout' && (
                  <motion.form
                    key="checkout"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    onSubmit={handleCheckout}
                    className="flex flex-col gap-4"
                  >
                    <div>
                      <label className="block text-sm text-white/50 mb-1">Full Name</label>
                      <input required type="text" className="w-full bg-brand-dark border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-copper transition-colors" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm text-white/50 mb-1">Email</label>
                      <input required type="email" className="w-full bg-brand-dark border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-copper transition-colors" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm text-white/50 mb-1">Shipping Address</label>
                      <textarea required className="w-full bg-brand-dark border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-copper transition-colors resize-none" rows={3} placeholder="123 Audio Street..." />
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <label className="block text-sm text-white/50 mb-1 flex items-center gap-2"><CreditCard className="w-4 h-4" /> Card Details</label>
                      <input required type="text" className="w-full bg-brand-dark border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-copper transition-colors mb-2" placeholder="0000 0000 0000 0000" />
                      <div className="flex gap-2">
                        <input required type="text" className="w-1/2 bg-brand-dark border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-copper transition-colors" placeholder="MM/YY" />
                        <input required type="text" className="w-1/2 bg-brand-dark border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-copper transition-colors" placeholder="CVC" />
                      </div>
                    </div>
                  </motion.form>
                )}

                {checkoutStep === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center py-20"
                  >
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-green-400" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Order Successful!</h3>
                    <p className="text-white/60 mb-8">Thank you for your purchase. Your premium audio experience awaits.</p>
                    <button 
                      onClick={handleClose}
                      className="px-8 py-3 bg-white text-brand-dark rounded-full font-bold hover:bg-brand-copper hover:text-white transition-colors"
                    >
                      Continue Shopping
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Summary */}
            {items.length > 0 && checkoutStep !== 'success' && (
              <div className="p-6 border-t border-white/10 bg-brand-dark/30">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-white/60">Total</span>
                  <span className="text-2xl font-bold text-white">${totalPrice}</span>
                </div>
                {checkoutStep === 'cart' ? (
                  <button 
                    onClick={() => setCheckoutStep('checkout')}
                    className="w-full py-4 bg-white text-brand-dark font-bold rounded-full hover:bg-brand-copper hover:text-white transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <button 
                    onClick={(e) => {
                      const form = document.querySelector('form');
                      if (form?.checkValidity()) {
                        handleCheckout(e as any);
                      } else {
                        form?.reportValidity();
                      }
                    }}
                    className="w-full py-4 bg-brand-copper text-white font-bold rounded-full hover:bg-brand-copper/80 transition-colors shadow-[0_0_20px_rgba(195,117,80,0.3)]"
                  >
                    Pay ${totalPrice}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
