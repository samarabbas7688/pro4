"use client"
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [isOrdered, setIsOrdered] = useState(false);

  // Sync with LocalStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('s_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  const removeFromCart = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem('s_cart', JSON.stringify(newCart));
  };

  const totalPrice = cart.reduce((acc, item) => acc + Number(item.price), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return alert("Vault is empty!");
    
    // WhatsApp Order Protocol
    const message = `Order Protocol Initialized:\n\n${cart.map(i => `- ${i.name} ($${i.price})`).join('\n')}\n\nTotal Valuation: $${totalPrice}`;
    window.open(`https://wa.me/+923000000000?text=${encodeURIComponent(message)}`);
    
    // Clear cart after order
    setIsOrdered(true);
    setCart([]);
    localStorage.removeItem('s_cart');
  };

  return (
    <div className="min-h-screen pt-32 px-6 lg:px-20 pb-20">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }}
          className="flex justify-between items-end mb-12 border-b border-white/10 pb-8"
        >
          <div>
            <h2 className="text-6xl font-black italic tracking-tighter uppercase">The Vault</h2>
            <p className="text-zinc-500 text-[10px] font-bold tracking-[0.4em] mt-2 uppercase">Stored Assets Management</p>
          </div>
          <div className="text-right">
            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Total Valuation</p>
            <p className="text-4xl font-black italic text-cyan-400">${totalPrice}</p>
          </div>
        </motion.div>

        <AnimatePresence>
          {isOrdered ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="glass p-20 rounded-[3rem] text-center border-cyan-500/50"
            >
              <h3 className="text-4xl font-black uppercase mb-4">Transfer Initiated</h3>
              <p className="text-zinc-500 tracking-widest text-sm mb-8">Please complete the transaction on WhatsApp protocol.</p>
              <Link href="/store" className="text-cyan-400 font-bold underline uppercase text-xs tracking-[0.2em]">Back to Market</Link>
            </motion.div>
          ) : cart.length === 0 ? (
            <div className="text-center py-40 border-2 border-dashed border-white/5 rounded-[3rem]">
              <p className="text-zinc-600 uppercase tracking-[0.5em] text-xs">No assets detected in vault</p>
              <Link href="/store" className="inline-block mt-8 px-10 py-4 glass rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                Browse Collection
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 100 }}
                  className="glass p-6 rounded-3xl flex flex-col sm:flex-row items-center gap-8 group hover:border-cyan-500/30 transition-all"
                >
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-black">
                    <img src={item.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                  
                  <div className="flex-1 text-center sm:text-left">
                    <h4 className="text-xl font-black uppercase italic tracking-tight">{item.name}</h4>
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Asset ID: 00{index + 1}</p>
                  </div>

                  <div className="flex items-center gap-10">
                    <p className="text-2xl font-black italic text-cyan-400">${item.price}</p>
                    <button 
                      onClick={() => removeFromCart(index)}
                      className="w-12 h-12 flex items-center justify-center rounded-full bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              ))}

              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="mt-12 p-1 rgb-bg rounded-[2.5rem]"
              >
                <button 
                  onClick={handleCheckout}
                  className="w-full py-8 bg-black rounded-[2.4rem] flex flex-col items-center justify-center hover:bg-transparent transition-all duration-500"
                >
                  <span className="text-[10px] font-black uppercase tracking-[0.8em] text-white/50 mb-2">Execute Protocol</span>
                  <span className="text-2xl font-black uppercase italic italic">Initialize Transfer</span>
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}