// src/components/Navbar.tsx
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#FAF8F5]/80 border-b border-[#E5E7EB]/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <Link 
          href="/" 
          className="font-serif text-2xl font-bold tracking-tight text-[#1E293B]"
        >
          Ahsan Habib<span className="text-[#A16207]">.</span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-10 text-xs font-medium uppercase tracking-[0.2em] text-[#64748B]">
          <Link href="/" className="hover:text-[#1E293B] transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-[#1E293B] transition-colors">
            About
          </Link>
          <Link href="/services" className="hover:text-[#1E293B] transition-colors">
            Services
          </Link>
          <Link href="/stack" className="hover:text-[#1E293B] transition-colors">
            Stack
          </Link>
          <Link href="/contact" className="hover:text-[#1E293B] transition-colors">
            Contact
          </Link>
        </nav>

        {/* Action Button */}
        <div>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-full bg-[#1E293B] text-[#FAF8F5] text-xs font-medium uppercase tracking-widest hover:bg-[#A16207] transition-all shadow-sm"
          >
            Inquire
          </Link>
        </div>
      </div>
    </header>
  );
}