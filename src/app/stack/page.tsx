// src/app/stack/page.tsx
import React from 'react';

export default function StackPage() {
  const techStack = [
    "Python", "TypeScript", "JavaScript", "React", "Next.js 15", 
    "Tailwind CSS", "Node.js", "FastAPI", "OpenAI API", "Gemini API", 
    "Claude API", "LangChain", "Docker", "GitHub Actions", "Vercel"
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
            <a href="/services" className="hover:text-[#1E293B] transition-colors">Services</a>
            <a href="/stack" className="text-[#1E293B] font-semibold">Stack</a>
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
          <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">03 / Technology</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#1E293B]">Technical Arsenal</h1>
          <p className="text-[#64748B] font-light">Built upon a foundation of industry-leading frameworks, languages, and intelligent cloud infrastructure.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {techStack.map((tech, idx) => (
            <div 
              key={idx}
              className="px-10 py-6 rounded-2xl bg-white border border-[#E5E7EB] text-[#1E293B] text-base font-medium tracking-wide shadow-sm hover:border-[#A16207] hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
            >
              {tech}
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