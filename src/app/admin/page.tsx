"use client"
import { useState, useEffect } from 'react';

export default function Admin() {
  const [isAuth, setIsAuth] = useState(false);
  const [pass, setPass] = useState('');
  const [prods, setProds] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', image: '' });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('s_prods') || '[]');
    setProds(saved);
  }, []);

  const handleAdd = () => {
    const newList: any = [...prods, { ...form, id: Date.now() }];
    setProds(newList);
    localStorage.setItem('s_prods', JSON.stringify(newList));
    setForm({ name: '', price: '', image: '' });
  };

  const deleteProd = (id: number) => {
    const newList = prods.filter((p: any) => p.id !== id);
    setProds(newList);
    localStorage.setItem('s_prods', JSON.stringify(newList));
  };

  if (!isAuth) return (
    <div className="h-screen flex items-center justify-center">
      <input 
        type="password" placeholder="Enter Security Key" 
        className="bg-transparent border-b-2 border-white text-3xl text-center outline-none"
        onKeyDown={(e) => e.key === 'Enter' && (e.currentTarget.value === 'samar8977' ? setIsAuth(true) : alert("Wrong!"))}
      />
    </div>
  );

  return (
    <div className="pt-32 px-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
      <div className="glass p-10 rounded-3xl">
        <h2 className="text-2xl font-black mb-8 italic">ADD NEW ASSET</h2>
        <div className="space-y-4">
          <input className="w-full bg-black/50 p-4 rounded-xl" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input className="w-full bg-black/50 p-4 rounded-xl" placeholder="Price" value={form.price} onChange={e=>setForm({...form, price:e.target.value})} />
          <input className="w-full bg-black/50 p-4 rounded-xl" placeholder="Image URL" value={form.image} onChange={e=>setForm({...form, image:e.target.value})} />
          <button onClick={handleAdd} className="w-full py-4 rgb-bg font-bold rounded-xl">AUTHORIZE ENTRY</button>
        </div>
      </div>
      <div className="space-y-4">
        <h2 className="text-xl font-bold opacity-50 uppercase">Active Inventory</h2>
        {prods.map((p: any) => (
          <div key={p.id} className="glass p-4 rounded-xl flex justify-between items-center">
            <span>{p.name}</span>
            <button onClick={() => deleteProd(p.id)} className="text-red-500 font-bold">TERMINATE</button>
          </div>
        ))}
      </div>
    </div>
  );
}