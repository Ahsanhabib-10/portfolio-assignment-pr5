// src/app/about/page.tsx
import React from 'react';

export default function AboutPage() {
  const expertiseItems = [
    {
      title: "AI Engineering",
      desc: "Architecting high-performance intelligent backends, neural pipelines, and scalable cognitive infrastructure."
    },
    {
      title: "Automation Systems",
      desc: "Replacing repetitive operational friction with autonomous, self-healing digital workflows."
    },
    {
      title: "Prompt Engineering",
      desc: "Mastering deterministic model interactions, constraint enforcement, and zero-shot optimization."
    },
    {
      title: "AI Agents",
      desc: "Deploying multi-agent reasoning networks capable of executing complex long-horizon enterprise tasks."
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
            <a href="/about" className="text-[#1E293B] font-semibold">About</a>
            <a href="/services" className="hover:text-[#1E293B] transition-colors">Services</a>
            <a href="/stack" className="hover:text-[#1E293B] transition-colors">Stack</a>
            <a href="/contact" className="hover:text-[#1E293B] transition-colors">Contact</a>
          </div>
          <a href="/contact" className="px-6 py-3 rounded-full bg-[#1E293B] text-[#FAF8F5] text-xs font-medium uppercase tracking-widest hover:bg-[#A16207] transition-all">
            Inquire
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-44 pb-32 px-8 max-w-7xl mx-auto space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-6 sticky top-32">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">01 / Biography</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1E293B] leading-tight">
              The intersection of rigorous engineering and elite aesthetic design.
            </h1>
            <div className="w-16 h-[1px] bg-[#A16207]" />
          </div>

          <div className="lg:col-span-7 space-y-12 text-[#64748B] text-lg font-light leading-relaxed">
            <div className="space-y-6">
              <h2 className="font-serif text-2xl text-[#1E293B] font-normal">Professional Story</h2>
              <p>
                Operating at the vanguard of artificial intelligence engineering, I craft bespoke technological solutions that marry supreme computational power with understated luxury and elegance. My practice bridges complex neural systems with refined, intuitive digital interfaces.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#E5E7EB]">
              <div className="space-y-3">
                <h3 className="font-serif text-xl text-[#1E293B]">Mission</h3>
                <p className="text-sm">
                  To architect autonomous intelligence systems that elevate human capability, streamline enterprise operations, and set a new standard for software craftsmanship.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="font-serif text-xl text-[#1E293B]">Vision</h3>
                <p className="text-sm">
                  A digital ecosystem where artificial intelligence operates with silent, infallible precision—feeling less like machinery and more like natural intuition.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#E5E7EB] space-y-4 shadow-sm">
              <span className="text-xs uppercase tracking-widest text-[#A16207] font-semibold">Personal Philosophy</span>
              <blockquote className="font-serif text-xl italic text-[#1E293B] leading-snug">
                "Simplicity is not the absence of clutter, it is the mastery of consequence. Every line of code and every prompt token must serve a profound purpose."
              </blockquote>
            </div>
          </div>
        </div>

        {/* Competencies Grid */}
        <div className="space-y-12 pt-16 border-t border-[#E5E7EB]">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">Core Pillars</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1E293B]">Specialized Competencies</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertiseItems.map((item, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-white border border-[#E5E7EB] shadow-sm space-y-4">
                <span className="text-xs font-mono text-[#A16207]">0{idx + 1}</span>
                <h3 className="font-serif text-xl text-[#1E293B]">{item.title}</h3>
                <p className="text-sm text-[#64748B] font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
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