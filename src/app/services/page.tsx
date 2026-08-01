// src/app/services/page.tsx
import React from 'react';

export default function ServicesPage() {
  const services = [
    {
      title: "AI Engineering & Architecture",
      desc: "Architecting high-performance intelligent backends, neural pipelines, and scalable cognitive infrastructure."
    },
    {
      title: "Autonomous Automation Systems",
      desc: "Replacing repetitive operational friction with autonomous, self-healing digital workflows."
    },
    {
      title: "Advanced Prompt Engineering",
      desc: "Mastering deterministic model interactions, constraint enforcement, and zero-shot optimization."
    },
    {
      title: "Multi-Agent Networks",
      desc: "Deploying multi-agent reasoning networks capable of executing complex long-horizon enterprise tasks."
    },
    {
      title: "Large Language Model Tuning",
      desc: "Customizing and fine-tuning state-of-the-art LLMs for specific proprietary domain applications."
    },
    {
      title: "Generative AI Ecosystems",
      desc: "Crafting bespoke synthesis frameworks for rich multimedia, text, and data generation."
    }
  ];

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
            <a href="/services" className="text-[#1E293B] font-semibold">Services</a>
            <a href="/stack" className="hover:text-[#1E293B] transition-colors">Stack</a>
            <a href="/contact" className="hover:text-[#1E293B] transition-colors">Contact</a>
          </div>
          <a href="/contact" className="px-6 py-3 rounded-full bg-[#1E293B] text-[#FAF8F5] text-xs font-medium uppercase tracking-widest hover:bg-[#A16207] transition-all">
            Inquire
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-44 pb-32 px-8 max-w-7xl mx-auto space-y-20">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">02 / Offerings</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#1E293B]">Professional Services</h1>
          <p className="text-[#64748B] font-light">Comprehensive mastery across modern artificial intelligence paradigms and automation engineering.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item, idx) => (
            <div 
              key={idx}
              className="p-10 rounded-3xl bg-white border border-[#E5E7EB] shadow-sm hover:shadow-xl hover:border-[#A16207]/40 transition-all duration-500 transform hover:-translate-y-1 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <span className="text-xs font-mono text-[#A16207]">0{idx + 1}</span>
                <h2 className="font-serif text-2xl font-normal text-[#1E293B] group-hover:text-[#A16207] transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-[#64748B] font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5E7EB]/60 flex items-center justify-between text-xs text-[#64748B] uppercase tracking-widest">
                <span>Enterprise Grade</span>
                <a href="/contact" className="text-[#1E293B] font-medium group-hover:translate-x-1 transition-transform">Inquire →</a>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-16 bg-white border-t border-[#E5E7EB] px-8 text-center text-xs uppercase tracking-[0.2em] text-[#64748B]">
        <p>© {new Date().getFullYear()} Ahsan Habib. All rights reserved.</p>
      </footer>
    </div>
  );
}