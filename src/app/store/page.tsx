"use client"
import { useState, useEffect } from 'react';

export default function Store() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('s_prods');
    if (saved) setProducts(JSON.parse(saved));
  }, []);

  const addToCart = (p: any) => {
    const cart = JSON.parse(localStorage.getItem('s_cart') || '[]');
    localStorage.setItem('s_cart', JSON.stringify([...cart, p]));
    alert("Asset Captured!");
  };

  return (
    <div className="pt-32 px-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      {products.map((p: any) => (
        <div key={p.id} className="glass p-6 rounded-3xl group">
          <img src={p.image} className="w-full h-80 object-cover rounded-2xl mb-6 grayscale group-hover:grayscale-0 transition-all" />
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold uppercase">{p.name}</h3>
            <p className="text-cyan-400 font-black italic text-xl">${p.price}</p>
          </div>
          <button onClick={() => addToCart(p)} className="w-full mt-6 py-4 rgb-bg text-white font-black uppercase text-[10px] rounded-xl">Add to Vault</button>
        </div>
      ))}
    </div>
  );
}