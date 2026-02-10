"use client"
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- TYPES ---
type Product = { id: number; name: string; price: number; image: string; category: string; stock: number };

export default function SamarHyperStore() {
  const [currentPage, setCurrentPage] = useState<'home' | 'store' | 'cart' | 'admin'>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const initial = [
      { id: 1, name: "Neon Core V1", price: 1200, image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f", category: "Hardware", stock: 5 },
      { id: 2, name: "Zenith Pods", price: 450, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e", category: "Audio", stock: 12 },
      { id: 3, name: "Void Display", price: 2900, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf", category: "Optics", stock: 3 },
    ];
    setProducts(initial);
  }, []);

  const addToCart = (p: Product) => setCart([...cart, p]);
  const removeFromCart = (index: number) => setCart(cart.filter((_, i) => i !== index));

  return (
    <div className="min-h-screen text-white overflow-hidden font-sans relative bg-black">
      {/* ULTRA RGB BACKGROUND */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-red-500/30 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute top-10 right-0 w-[600px] h-[600px] bg-green-500/30 rounded-full blur-[140px] animate-pulse delay-200"></div>
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-blue-500/30 rounded-full blur-[140px] animate-pulse delay-500"></div>
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-fuchsia-500/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
      </div>

      {/* Navbar */}
      <Navbar 
        active={currentPage} 
        setPage={setCurrentPage} 
        cartCount={cart.length} 
        isAdmin={isAdmin}
      />

      {/* Pages */}
      <main className="pt-32 px-4 md:px-6 pb-12 max-w-7xl mx-auto min-h-screen overflow-y-auto">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && <HeroSection key="home" setPage={setCurrentPage} />}
          {currentPage === 'store' && <StorePage key="store" products={products} addToCart={addToCart} />}
          {currentPage === 'cart' && <CartPage key="cart" cart={cart} remove={removeFromCart} setPage={setCurrentPage} />}
          {currentPage === 'admin' && (
            <AdminGate 
              isAdmin={isAdmin} 
              setIsAdmin={setIsAdmin} 
              products={products} 
              setProducts={setProducts} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/923001234567"  // <-- apna WhatsApp number yahan lagao
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[9999] w-16 h-16 rounded-full bg-gradient-to-br from-green-400 via-lime-400 to-green-600 flex items-center justify-center shadow-[0_0_35px_rgba(0,255,0,0.7)] hover:scale-110 transition-transform"
      >
        <svg viewBox="0 0 32 32" className="w-8 h-8 fill-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
          <path d="M16 .5C7.44.5.5 7.44.5 16c0 2.8.73 5.54 2.12 7.95L.37 31.5l7.7-2.03A15.41 15.41 0 0016 31.5c8.56 0 15.5-6.94 15.5-15.5S24.56.5 16 .5zm0 28.2c-2.46 0-4.87-.66-6.97-1.92l-.5-.3-4.56 1.2 1.22-4.45-.33-.51A12.67 12.67 0 013.3 16c0-7 5.7-12.7 12.7-12.7S28.7 9 28.7 16 23 28.7 16 28.7zm6.87-9.52c-.37-.18-2.18-1.08-2.52-1.2-.34-.12-.59-.18-.84.18-.25.37-.96 1.2-1.18 1.44-.22.25-.44.28-.81.1-.37-.18-1.57-.58-3-1.85-1.1-1-1.85-2.23-2.07-2.6-.22-.37-.02-.57.17-.75.17-.17.37-.44.56-.66.18-.22.25-.37.37-.62.12-.25.06-.47-.03-.66-.09-.18-.84-2.03-1.15-2.78-.3-.72-.6-.62-.84-.63l-.72-.01c-.25 0-.66.1-1 .47-.34.37-1.31 1.28-1.31 3.13s1.34 3.64 1.53 3.9c.18.25 2.64 4.03 6.4 5.65.9.39 1.6.62 2.14.79.9.29 1.72.25 2.37.15.72-.11 2.18-.89 2.49-1.75.31-.86.31-1.6.22-1.75-.1-.15-.34-.25-.72-.43z"/>
        </svg>
      </a>
    </div>
  );
}

// --- COMPONENTS ---

function Navbar({ active, setPage, cartCount, isAdmin }: any) {
  return (
    <motion.nav 
      initial={{ y: -140, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] w-[95%] max-w-6xl"
    >
      <div className="relative bg-black/60 backdrop-blur-3xl border border-white/10 rounded-3xl p-4 flex justify-between items-center shadow-[0_0_60px_rgba(0,255,255,0.25)] overflow-hidden">
        {/* RGB Border Glow */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-red-500 via-green-500 to-blue-500 opacity-40 blur-xl animate-pulse"></div>

        <div className="relative flex items-center gap-4 px-4 cursor-pointer z-10" onClick={() => setPage('home')}>
          <div className="w-10 h-10 bg-gradient-to-br from-red-500 via-green-500 to-blue-500 rounded-xl rotate-45 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.6)]">
            <div className="w-3 h-3 bg-black rounded-sm" />
          </div>
          <span className="font-black tracking-widest uppercase italic text-sm text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 animate-pulse">
            Samar.V
          </span>
        </div>

        <div className="relative flex items-center gap-1 bg-black/70 p-1 rounded-2xl border border-white/5 z-10 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          {['home', 'store', 'admin'].map((item) => (
            <button
              key={item}
              onClick={() => setPage(item)}
              className={`px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                active === item
                  ? 'bg-gradient-to-r from-red-400 via-green-400 to-blue-400 text-black shadow-[0_0_25px_rgba(0,255,255,0.6)]'
                  : 'hover:bg-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <button 
          onClick={() => setPage('cart')}
          className={`relative flex items-center gap-3 px-5 py-2 rounded-2xl transition-all z-10 ${
            active === 'cart'
              ? 'bg-gradient-to-r from-red-400 via-green-400 to-blue-400 text-black font-black shadow-[0_0_30px_rgba(255,0,255,0.6)]'
              : 'bg-white/10 hover:bg-white/20'
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-widest">Vault</span>
          <span className="bg-black text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-md shadow-[0_0_10px_rgba(255,255,255,0.4)]">
            {cartCount}
          </span>
        </button>
      </div>
    </motion.nav>
  );
}

function HeroSection({ setPage }: any) {
  return (
    <motion.section 
      initial={{ opacity: 0, scale: 0.85 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 1.1 }}
      className="h-[75vh] flex flex-col items-center justify-center text-center relative"
    >
      <h2 className="text-[13vw] font-black italic tracking-tighter leading-none uppercase mb-10 drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-green-500 to-blue-500 animate-pulse">
          Future
        </span>{" "}
        <span className="text-white">Unbound</span>
      </h2>

      <button 
        onClick={() => setPage('store')}
        className="group relative px-14 py-7 font-black uppercase text-xs tracking-[0.4em] rounded-full overflow-hidden bg-black border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.3)]"
      >
        <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 animate-pulse">
          Enter Store Protocol
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-red-400 via-green-400 to-blue-400 opacity-20 group-hover:opacity-40 transition-opacity" />
        <div className="absolute inset-0 blur-xl bg-gradient-to-r from-red-400 via-green-400 to-blue-400 opacity-30 group-hover:opacity-60 transition-opacity" />
      </button>
    </motion.section>
  );
}

function StorePage({ products, addToCart }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -40 }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
    >
      {products.map((p: any) => (
        <div key={p.id} className="group relative bg-black/70 border border-white/10 rounded-[2.5rem] p-7 hover:border-green-400/60 transition-all overflow-hidden shadow-[0_0_35px_rgba(0,255,255,0.2)]">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-green-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />

          <div className="relative aspect-square rounded-2xl overflow-hidden mb-7 z-10 shadow-[0_0_25px_rgba(255,255,255,0.2)]">
            <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
          </div>

          <div className="relative flex justify-between items-start mb-5 z-10">
            <div>
              <p className="text-[11px] text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 font-bold uppercase tracking-widest mb-1 animate-pulse">
                {p.category}
              </p>
              <h3 className="text-2xl font-black uppercase">{p.name}</h3>
            </div>
            <p className="text-3xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-green-400 to-red-400 animate-pulse">
              ${p.price}
            </p>
          </div>

          <button 
            onClick={() => addToCart(p)}
            className="relative w-full py-5 bg-black border border-white/10 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all z-10 overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] group-hover:border-green-400"
          >
            <span className="relative z-10">Add to Asset Vault</span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-400 via-green-400 to-blue-400 opacity-0 group-hover:opacity-30 transition-opacity" />
          </button>
        </div>
      ))}
    </motion.div>
  );
}

function CartPage({ cart, remove, setPage }: any) {
  const total = cart.reduce((acc: number, item: any) => acc + item.price, 0);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto">
      <h2 className="text-6xl font-black italic uppercase mb-14 border-b border-white/10 pb-8 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 animate-pulse">
        Your Vault
      </h2>

      {cart.length === 0 ? (
        <div className="text-center py-24 border-2 border-dashed border-white/10 rounded-3xl bg-black/60 shadow-[0_0_30px_rgba(255,255,255,0.15)]">
          <p className="text-zinc-500 uppercase tracking-widest text-sm mb-8">The vault is empty</p>
          <button onClick={() => setPage('store')} className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 font-bold uppercase text-[11px] underline animate-pulse">
            Back to Store
          </button>
        </div>
      ) : (
        <div className="space-y-7">
          {cart.map((item: any, i: number) => (
            <div key={i} className="flex items-center gap-7 bg-black/70 p-5 rounded-2xl border border-white/10 hover:border-green-400/60 transition-all shadow-[0_0_20px_rgba(0,255,255,0.2)]">
              <img src={item.image} className="w-24 h-24 rounded-xl object-cover shadow-[0_0_20px_rgba(255,255,255,0.2)]" />
              <div className="flex-1">
                <h4 className="font-bold uppercase text-lg">{item.name}</h4>
                <p className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 font-mono text-lg animate-pulse">
                  ${item.price}
                </p>
              </div>
              <button onClick={() => remove(i)} className="text-red-400 hover:text-red-500 text-xs font-bold uppercase px-5 py-2 border border-red-500/30 rounded-xl hover:bg-red-500/10 transition-all">
                Remove
              </button>
            </div>
          ))}

          <div className="pt-10 mt-10 border-t border-white/10 flex justify-between items-end">
            <div>
              <p className="text-zinc-500 text-[11px] uppercase font-bold tracking-widest">Total Valuation</p>
              <p className="text-7xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-green-400 to-red-400 animate-pulse">
                ${total}
              </p>
            </div>
            <button className="relative px-12 py-6 bg-black border border-white/10 font-black uppercase text-xs rounded-xl overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:border-green-400 transition-all">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 animate-pulse">
                Checkout Protocol
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-400 via-green-400 to-blue-400 opacity-30 blur-xl" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}

/* ---------------- ADMIN LOGIN GATE ---------------- */

function AdminGate({ isAdmin, setIsAdmin, products, setProducts }: any) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const ADMIN_PASSWORD = "admin123"; // 🔐 Change here if needed

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      setError('');
    } else {
      setError('❌ Incorrect password');
    }
  };

  if (!isAdmin) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-md mx-auto mt-24 bg-black/70 border border-white/10 p-9 rounded-[2.5rem] shadow-[0_0_40px_rgba(255,255,255,0.25)] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-green-500/20 to-blue-500/20 blur-xl" />
        <h2 className="relative text-3xl font-black uppercase mb-7 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 animate-pulse">
          Admin Access
        </h2>
        <input
          type="password"
          placeholder="Enter Admin Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="relative w-full bg-black/80 border border-white/10 p-4 rounded-xl outline-none focus:border-green-400 transition-all mb-5 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        />
        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
        <button
          onClick={handleLogin}
          className="relative w-full py-5 bg-black border border-white/10 font-black uppercase text-[11px] tracking-[0.35em] rounded-xl overflow-hidden hover:border-green-400 transition-all shadow-[0_0_25px_rgba(255,255,255,0.25)]"
        >
          <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 animate-pulse">
            Authenticate
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-red-400 via-green-400 to-blue-400 opacity-30 blur-xl" />
        </button>
      </motion.div>
    );
  }

  return <AdminPage products={products} setProducts={setProducts} setIsAdmin={setIsAdmin} />;
}

/* ---------------- ADMIN PANEL ---------------- */

function AdminPage({ products, setProducts, setIsAdmin }: any) {
  const [newProd, setNewProd] = useState({ name: '', price: '', image: '', category: 'Hardware' });

  const addProduct = () => {
    if(!newProd.name || !newProd.price) return;
    setProducts([...products, { ...newProd, id: Date.now(), price: Number(newProd.price), stock: 10 }]);
    setNewProd({ name: '', price: '', image: '', category: 'Hardware' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-14">
      <div className="relative bg-black/70 p-9 rounded-[2.5rem] border border-white/10 h-fit overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.25)]">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-green-500/20 to-blue-500/20 blur-xl" />
        <h3 className="relative text-3xl font-black uppercase mb-9 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 animate-pulse">
          System Entry
        </h3>

        <div className="relative space-y-5 z-10">
          <input 
            placeholder="Asset Name" 
            className="w-full bg-black/80 border border-white/10 p-4 rounded-xl outline-none focus:border-green-400 transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            value={newProd.name} onChange={e => setNewProd({...newProd, name: e.target.value})}
          />
          <input 
            placeholder="Valuation (Price)" 
            className="w-full bg-black/80 border border-white/10 p-4 rounded-xl outline-none focus:border-green-400 transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            value={newProd.price} onChange={e => setNewProd({...newProd, price: e.target.value})}
          />
          <input 
            placeholder="Image Source URL" 
            className="w-full bg-black/80 border border-white/10 p-4 rounded-xl outline-none focus:border-green-400 transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            value={newProd.image} onChange={e => setNewProd({...newProd, image: e.target.value})}
          />
          <button 
            onClick={addProduct}
            className="relative w-full py-6 bg-black border border-white/10 font-black uppercase text-[11px] tracking-[0.35em] rounded-xl overflow-hidden hover:border-green-400 transition-all shadow-[0_0_25px_rgba(255,255,255,0.25)]"
          >
            <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 animate-pulse">
              Authorize Entry
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-400 via-green-400 to-blue-400 opacity-30 blur-xl" />
          </button>

          <button
            onClick={() => setIsAdmin(false)}
            className="w-full py-3 text-red-400 hover:text-red-500 text-xs font-bold uppercase tracking-widest mt-4"
          >
            Logout Admin
          </button>
        </div>
      </div>

      <div className="space-y-5">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-[0.5em] mb-4">Live Assets</h3>
        {products.map((p: any) => (
          <div key={p.id} className="flex justify-between items-center bg-black/70 p-5 rounded-xl border border-white/10 hover:border-green-400/60 transition-all shadow-[0_0_20px_rgba(0,255,255,0.2)]">
            <div className="flex items-center gap-5">
              <img src={p.image} className="w-12 h-12 rounded-lg object-cover shadow-[0_0_15px_rgba(255,255,255,0.2)]" />
              <p className="text-base font-bold uppercase">{p.name}</p>
            </div>
            <button 
              onClick={() => setProducts(products.filter((x: any) => x.id !== p.id))}
              className="text-red-400/60 hover:text-red-500 text-[11px] font-bold uppercase px-3 py-2 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition-all"
            >
              Terminate
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}