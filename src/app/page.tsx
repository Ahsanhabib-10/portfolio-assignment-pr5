// src/app/page.tsx
import React from 'react';

export default function LuxuryEditorialPortfolio() {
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
    },
    {
      title: "Large Language Models",
      desc: "Customizing and fine-tuning state-of-the-art LLMs for specific proprietary domain applications."
    },
    {
      title: "Generative AI",
      desc: "Crafting bespoke synthesis frameworks for rich multimedia, text, and data generation ecosystems."
    },
    {
      title: "Workflow Automation",
      desc: "Engineering interconnected data pipelines that bridge disparate enterprise applications seamlessly."
    },
    {
      title: "Strategic Consulting",
      desc: "Guiding executive leadership through AI adoption roadmaps, risk assessment, and technical feasibility."
    }
  ];

  const projects = [
    {
      title: "Aura Cognitive Core",
      desc: "Enterprise multi-agent automation suite reducing manual operational overhead by 88% across global logistics.",
      category: "Autonomous Systems",
      tag: "Flagship"
    },
    {
      title: "Synthetix LLM Platform",
      desc: "Production-grade generative AI application suite featuring secure vector embeddings and sub-second retrieval.",
      category: "Generative Architecture",
      tag: "Enterprise"
    },
    {
      title: "OmniPrompt Engine",
      desc: "Deterministic prompt engineering environment maximizing token efficiency and eliminating model hallucination.",
      category: "Language Modeling",
      tag: "Infrastructure"
    },
    {
      title: "Nexus Workflow Hub",
      desc: "Real-time intelligent workflow orchestrator linking CRM pipelines directly with custom-tuned AI models.",
      category: "Business Automation",
      tag: "Integration"
    },
    {
      title: "Vanguard Intelligence",
      desc: "Autonomous financial analysis platform processing millions of market indicators through custom neural loops.",
      category: "Fintech AI",
      tag: "High Scale"
    },
    {
      title: "Apex Copilot Systems",
      desc: "Domain-specific conversational assistant deployed for instantaneous executive knowledge retrieval.",
      category: "Conversational AI",
      tag: "UX Design"
    }
  ];

  const techStack = [
    "Python", "TypeScript", "JavaScript", "React", "Next.js", 
    "Tailwind CSS", "Node.js", "FastAPI", "OpenAI", "Gemini", 
    "Claude", "LangChain", "Docker", "GitHub", "Vercel"
  ];

  const processes = [
    { step: "01", name: "Discover", desc: "Deep architectural auditing and strategic alignment with enterprise goals." },
    { step: "02", name: "Design", desc: "Crafting bespoke interaction models, data schemas, and cognitive workflows." },
    { step: "03", name: "Develop", desc: "Rigorous engineering with Next.js 15, TypeScript, and state-of-the-art AI tooling." },
    { step: "04", name: "Optimize", desc: "Fine-tuning prompt structures, reducing latency, and maximizing deterministic accuracy." },
    { step: "05", name: "Deploy", desc: "Seamless production rollout with robust containerization and monitoring." },
    { step: "06", name: "Support", desc: "Continuous iteration, model updates, and scaling infrastructure oversight." }
  ];

  const statistics = [
    { value: "120+", label: "AI Workflows Deployed" },
    { value: "4 Years", label: "Engineering Excellence" },
    { value: "15+", label: "Advanced Technologies" },
    { value: "99.9%", label: "System Reliability" }
  ];

  const testimonials = [
    {
      quote: "Ahsan brought an editorial precision and architectural mastery to our AI infrastructure that completely redefined our operational efficiency.",
      author: "Lord Alistair Sterling",
      title: "Managing Director, Sterling Capital"
    },
    {
      quote: "The clarity of thought and execution in prompt engineering and agent workflows is unlike anything we have experienced before.",
      author: "Genevieve du Pont",
      title: "Chief Technology Officer, Lumina Global"
    }
  ];

  const faqs = [
    {
      q: "What distinguishes your AI engineering methodology?",
      a: "Every system is custom-architected for deterministic reliability, high-performance execution, and seamless human-AI collaboration, moving far beyond generic wrapper templates."
    },
    {
      q: "How do you ensure data security and privacy in AI implementations?",
      a: "We deploy enterprise-grade isolation, zero-data-retention API policies, and localized secure vector embeddings to guarantee absolute confidentiality."
    },
    {
      q: "What is the typical timeline for an enterprise AI integration?",
      a: "Engagements range from rapid two-week cognitive prototypes to comprehensive multi-month architectural transformations."
    },
    {
      q: "Do you provide ongoing maintenance after deployment?",
      a: "Yes. Our support framework ensures continuous model evaluation, prompt refinement, and scaling oversight as your business evolves."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E293B] font-sans antialiased selection:bg-[#A16207]/20 selection:text-[#1E293B] overflow-x-hidden">
      
      {/* Google Fonts Import for Playfair Display & Inter */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}} />

      {/* Sticky Transparent Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#FAF8F5]/80 border-b border-[#E5E7EB]/60 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <a href="#" className="font-serif text-2xl font-bold tracking-tight text-[#1E293B]">
            Ahsan Habib<span className="text-[#A16207]">.</span>
          </a>
          
          <div className="hidden lg:flex items-center gap-10 text-xs font-medium uppercase tracking-[0.2em] text-[#64748B]">
            <a href="#about" className="hover:text-[#1E293B] transition-colors">About</a>
            <a href="#expertise" className="hover:text-[#1E293B] transition-colors">Expertise</a>
            <a href="#projects" className="hover:text-[#1E293B] transition-colors">Projects</a>
            <a href="#stack" className="hover:text-[#1E293B] transition-colors">Stack</a>
            <a href="#process" className="hover:text-[#1E293B] transition-colors">Process</a>
            <a href="#contact" className="hover:text-[#1E293B] transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden sm:inline-flex px-6 py-3 rounded-full bg-[#1E293B] text-[#FAF8F5] text-xs font-medium uppercase tracking-widest hover:bg-[#A16207] transition-all duration-300 shadow-sm"
            >
              Resume
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section - Split Screen */}
      <header className="relative pt-44 pb-32 lg:pt-56 lg:pb-40 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Massive Editorial Typography */}
          <div className="lg:col-span-7 space-y-10">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-[#E5E7EB] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#A16207] animate-pulse" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#64748B] font-medium">
                Artificial Intelligence Engineer
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-[#1E293B] leading-[1.05]">
              Designing <span className="italic font-light text-[#A16207]">Intelligent</span> Digital Experiences
            </h1>

            <p className="text-lg sm:text-xl text-[#64748B] font-light max-w-2xl leading-relaxed">
              I build premium AI-powered applications, intelligent automation systems, AI agents, custom software and modern digital experiences that help businesses automate operations, improve productivity and accelerate growth.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <a
                href="#projects"
                className="px-8 py-4 rounded-full bg-[#1E293B] text-[#FAF8F5] text-xs font-medium uppercase tracking-widest hover:bg-[#A16207] transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-8 py-4 rounded-full bg-white border border-[#E5E7EB] text-[#1E293B] text-xs font-medium uppercase tracking-widest hover:border-[#1E293B] transition-all duration-300 shadow-sm"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Side: Premium Abstract 3D Artwork via Gradients & Glass */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full aspect-square max-w-[460px] rounded-[2.5p_rem] bg-white border border-[#E5E7EB] p-8 shadow-2xl overflow-hidden group">
              {/* Floating Gradient Blobs */}
              <div className="absolute top-[-20%] right-[-20%] w-[300px] h-[300px] rounded-full bg-gradient-to-br from-[#A16207]/30 to-[#7C3AED]/20 blur-3xl animate-pulse" />
              <div className="absolute bottom-[-20%] left-[-20%] w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-[#0F766E]/20 to-[#A16207]/20 blur-3xl animate-pulse delay-1000" />
              
              {/* Glass Layers */}
              <div className="relative z-10 w-full h-full rounded-3xl bg-white/60 backdrop-blur-2xl border border-white/80 p-8 flex flex-col justify-between shadow-xl">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1E293B] flex items-center justify-center text-white font-serif text-lg font-bold">
                    A
                  </div>
                  <p className="text-xs uppercase tracking-widest text-[#A16207] font-semibold">Ahsan Habib</p>
                  <p className="font-serif text-2xl text-[#1E293B] leading-snug">AI Automation & Prompt Specialist</p>
                </div>

                <div className="space-y-4 pt-6 border-t border-[#E5E7EB]/80">
                  <div className="flex items-center justify-between text-xs text-[#64748B]">
                    <span>Architecture</span>
                    <span className="font-medium text-[#1E293B]">Next.js 15 & TS</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#64748B]">
                    <span>Core Engine</span>
                    <span className="font-medium text-[#1E293B]">Neural Agents</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#64748B]">
                    <span>Status</span>
                    <span className="inline-flex items-center gap-1.5 text-[#0F766E] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F766E] animate-ping" />
                      Operational
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* Diagonal Section Divider */}
      <div className="relative h-24 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[#FAF8F5]" style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }} />
      </div>

      {/* About Section - Editorial Two-Column */}
      <section id="about" className="py-32 bg-white px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            <div className="lg:col-span-5 space-y-6 sticky top-32">
              <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">01 / Biography</span>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#1E293B] leading-tight">
                The intersection of rigorous engineering and elite aesthetic design.
              </h2>
              <div className="w-16 h-[1px] bg-[#A16207]" />
            </div>

            <div className="lg:col-span-7 space-y-12 text-[#64748B] text-lg font-light leading-relaxed">
              <div className="space-y-6">
                <h3 className="font-serif text-2xl text-[#1E293B] font-normal">Professional Story</h3>
                <p>
                  Operating at the vanguard of artificial intelligence engineering, I craft bespoke technological solutions that marry supreme computational power with understated luxury and elegance. My practice bridges complex neural systems with refined, intuitive digital interfaces.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#E5E7EB]">
                <div className="space-y-3">
                  <h4 className="font-serif text-xl text-[#1E293B]">Mission</h4>
                  <p className="text-sm">
                    To architect autonomous intelligence systems that elevate human capability, streamline enterprise operations, and set a new standard for software craftsmanship.
                  </p>
                </div>
                <div className="space-y-3">
                  <h4 className="font-serif text-xl text-[#1E293B]">Vision</h4>
                  <p className="text-sm">
                    A digital ecosystem where artificial intelligence operates with silent, infallible precision—feeling less like machinery and more like natural intuition.
                  </p>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-[#FAF8F5] border border-[#E5E7EB] space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#A16207] font-semibold">Personal Philosophy</span>
                <blockquote className="font-serif text-xl italic text-[#1E293B] leading-snug">
                  "Simplicity is not the absence of clutter, it is the mastery of consequence. Every line of code and every prompt token must serve a profound purpose."
                </blockquote>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Expertise Section */}
      <section id="expertise" className="py-32 bg-[#FAF8F5] px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">02 / Competencies</span>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#1E293B]">Featured Expertise</h2>
            <p className="text-[#64748B] font-light">Comprehensive mastery across modern artificial intelligence paradigms.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertiseItems.map((item, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-3xl bg-white border border-[#E5E7EB] shadow-sm hover:shadow-xl hover:border-[#A16207]/40 transition-all duration-500 transform hover:-translate-y-1 flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <span className="text-xs font-mono text-[#A16207]">0{idx + 1}</span>
                  <h3 className="font-serif text-2xl font-normal text-[#1E293B] group-hover:text-[#A16207] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#64748B] font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E5E7EB]/60 flex items-center justify-between text-xs text-[#64748B] uppercase tracking-widest">
                  <span>Specialized</span>
                  <span className="text-[#1E293B] font-medium group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Projects Showcase Section */}
      <section id="projects" className="py-32 bg-white px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E5E7EB] pb-12">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">03 / Portfolio</span>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#1E293B]">Selected Works</h2>
            </div>
            <p className="text-[#64748B] font-light max-w-md">
              Enterprise-grade applications engineered with uncompromising attention to performance, security, and aesthetic restraint.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {projects.map((project, idx) => (
              <div 
                key={idx}
                className="group p-10 rounded-[2.5rem] bg-[#FAF8F5] border border-[#E5E7EB] hover:border-[#1E293B] transition-all duration-500 flex flex-col justify-between space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="px-4 py-1.5 rounded-full bg-white border border-[#E5E7EB] text-xs uppercase tracking-widest text-[#A16207] font-medium">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-[#64748B]">{project.tag}</span>
                  </div>

                  {/* Large Image Placeholder with Gradient Art */}
                  <div className="w-full aspect-[16/9] rounded-2xl bg-gradient-to-br from-[#1E293B] via-[#0F766E] to-[#7C3AED] relative overflow-hidden flex items-center justify-center p-8 shadow-inner">
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="text-center relative z-10 space-y-2">
                      <p className="font-serif text-3xl text-white tracking-tight">{project.title}</p>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/80">Interactive Architecture</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-serif text-3xl font-normal text-[#1E293B]">
                      {project.title}
                    </h3>
                    <p className="text-[#64748B] text-base font-light leading-relaxed">
                      {project.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E5E7EB] flex items-center justify-between text-xs uppercase tracking-widest font-medium">
                  <a href="#contact" className="text-[#1E293B] hover:text-[#A16207] transition-colors flex items-center gap-2">
                    Live Demo <span>↗</span>
                  </a>
                  <a href="#contact" className="text-[#64748B] hover:text-[#1E293B] transition-colors flex items-center gap-2">
                    GitHub Source <span>→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="stack" className="py-32 bg-[#FAF8F5] px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">04 / Technology</span>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#1E293B]">Technical Arsenal</h2>
            <p className="text-[#64748B] font-light">Built upon a foundation of industry-leading frameworks and intelligent infrastructure.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
            {techStack.map((tech, idx) => (
              <div 
                key={idx}
                className="px-8 py-5 rounded-2xl bg-white border border-[#E5E7EB] text-[#1E293B] text-sm font-medium tracking-wide shadow-sm hover:border-[#A16207] hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
              >
                {tech}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-32 bg-white px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">05 / Methodology</span>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#1E293B]">Engineering Process</h2>
            <p className="text-[#64748B] font-light">A meticulous, step-by-step roadmap from conceptualization to global deployment.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processes.map((proc, idx) => (
              <div 
                key={idx}
                className="p-10 rounded-3xl bg-[#FAF8F5] border border-[#E5H7EB] space-y-6 relative overflow-hidden group hover:border-[#A16207] transition-all duration-300"
              >
                <div className="font-serif text-5xl text-[#A16207]/30 font-light">{proc.step}</div>
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl font-normal text-[#1E293B]">{proc.name}</h3>
                  <p className="text-[#64748B] text-sm font-light leading-relaxed">{proc.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 bg-[#1E293B] text-[#FAF8F5] px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {statistics.map((stat, idx) => (
            <div key={idx} className="space-y-3">
              <p className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-[#A16207]">
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-[0.25em] text-[#64748B] font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-[#FAF8F5] px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">06 / Endorsements</span>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#1E293B]">Client Perspectives</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {testimonials.map((test, idx) => (
              <div 
                key={idx}
                className="p-12 rounded-[2.5rem] bg-white border border-[#E5E7EB] shadow-sm flex flex-col justify-between space-y-8"
              >
                <blockquote className="font-serif text-xl italic text-[#1E293B] leading-relaxed">
                  "{test.quote}"
                </blockquote>
                <div className="pt-6 border-t border-[#E5E7EB]">
                  <p className="font-serif text-lg font-normal text-[#1E293B]">{test.author}</p>
                  <p className="text-xs uppercase tracking-widest text-[#64748B] font-medium pt-1">{test.title}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-white px-8">
        <div className="max-w-4xl mx-auto space-y-20">
          
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">07 / Inquiries</span>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#1E293B]">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-3xl bg-[#FAF8F5] border border-[#E5E7EB] space-y-3"
              >
                <h3 className="font-serif text-xl font-normal text-[#1E293B]">{faq.q}</h3>
                <p className="text-[#64748B] text-sm font-light leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Contact CTA Section */}
      <section id="contact" className="py-36 bg-[#FAF8F5] px-8 border-t border-[#E5E7EB]">
        <div className="max-w-5xl mx-auto text-center space-y-12 p-16 sm:p-24 rounded-[3rem] bg-white border border-[#E5E7EB] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#A16207]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-6 relative z-10">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A16207] font-semibold">Initiate Collaboration</span>
            <h2 className="font-serif text-4xl sm:text-7xl font-normal text-[#1E293B] tracking-tight">
              Let's Build Something Extraordinary
            </h2>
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
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* Minimal Elegant Footer */}
      <footer className="py-16 bg-white border-t border-[#E5E7EB] px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-xs uppercase tracking-[0.2em] text-[#64748B]">
          <p>© {new Date().getFullYear()} Ahsan Habib. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <a href="#about" className="hover:text-[#1E293B] transition-colors">Privacy</a>
            <a href="#about" className="hover:text-[#1E293B] transition-colors">Terms</a>
            <a href="#contact" className="hover:text-[#1E293B] transition-colors">Inquire</a>
          </div>
        </div>
      </footer>

    </div>
  );
}