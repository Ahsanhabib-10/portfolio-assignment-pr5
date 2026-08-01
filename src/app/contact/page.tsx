// src/app/contact/page.tsx
import React from 'react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E293B] font-sans antialiased selection:bg-[#A16207]/20 selection:text-[#1E293B] overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}} />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#FAF8F5]/80 border-b border-[#E5E7EB]/60">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <a href="/" className="font-serif text-2xl font-bold tracking-tight text-[#1E293B]">
            Ahsan Habib<span className="text-[#A16207]">.</span>
          </a>
          <div className="hidden lg:flex items-center gap-10 text-xs font-medium uppercase tracking-[0.2em] text-[#64748B]">
            <a href="/" className="hover:text-[#1E293B] transition-colors">Home</a>
            <a href="/about" className="hover:text-[#1E293B] transition-colors">About</a>
            <a href="/services" className="hover:text-[#1E293B] transition-colors">Services</a>
            <a href="/stack" className="hover:text-[#1E293B] transition-colors">Stack</a>
            <a href="/contact" className="text-[#1E293B] font-semibold">Contact</a>
          </div>
          <a href="/contact" className="px-6 py-3 rounded-full bg-[#1E293B] text-[#FAF8F5] text-xs font-medium uppercase tracking-widest hover:bg-[#A16207] transition-all">
            Inquire
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-44 pb-32 px-8 max-w-5xl mx-auto">
        <div className="text-center space-y-12 p-16 sm:p-24 rounded-[3rem] bg-white border border-[#E5E7EB] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#A16207]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-6 relative z-10">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">04 / Initiate Collaboration</span>
            <h1 className="font-serif text-4xl sm:text-7xl font-normal text-[#1E293B] tracking-tight">
              Let's Build Something Extraordinary
            </h1>
            <p className="text-[#64748B] text-lg font-light max-w-2xl mx-auto leading-relaxed">
              Ready to integrate world-class artificial intelligence architecture into your enterprise? Let's discuss your vision.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 relative z-10 pt-4">
            <a
              href="mailto:contact@ahsanhabib.dev"
              className="px-10 py-5 rounded-full bg-[#1E293B] text-[#FAF8F5] text-xs font-medium uppercase tracking-widest hover:bg-[#A16207] transition-all duration-300 shadow-md"
            >
              Book Consultation
            </a>
            <a
              href="mailto:contact@ahsanhabib.dev"
              className="px-10 py-5 rounded-full bg-[#FAF8F5] border border-[#E5E7EB] text-[#1E293B] text-xs font-medium uppercase tracking-widest hover:border-[#1E293B] transition-all duration-300"
            >
              contact@ahsanhabib.dev
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-16 bg-white border-t border-[#E5E7EB] px-8 text-center text-xs uppercase tracking-[0.2em] text-[#64748B]">
        <p>© {new Date().getFullYear()} Ahsan Habib. All rights reserved.</p>
      </footer>
    </div>
  );
}