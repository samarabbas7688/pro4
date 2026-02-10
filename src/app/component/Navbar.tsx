import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="fixed top-0 w-full z-[100] glass px-10 py-6 flex justify-between items-center">
          <Link href="/" className="text-2xl font-black italic tracking-tighter">SAMAR<span className="text-cyan-400">.V</span></Link>
          <div className="flex gap-10 text-[10px] font-bold uppercase tracking-widest">
            <Link href="/store" className="hover:text-cyan-400 transition-colors">Market</Link>
            <Link href="/cart" className="hover:text-cyan-400 transition-colors">Vault</Link>
            <Link href="/admin" className="opacity-40 hover:opacity-100">Access</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}