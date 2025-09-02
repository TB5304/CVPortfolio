import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV = ['Home', 'About', 'Projects', 'Skills', 'Experience', 'Education', 'Journey', 'Contact'];

const projectsSample = [
  {
    id: 'Neura',
    title: 'NeuraAPI — Request Monitor',
    image: 'https://picsum.photos/800/600?random=1',
    short: 'Spring Boot dependency to capture & expose API metrics.',
    details: 'NeuraAPI logs requests, simulates auto-scaling behaviors, and ships Prometheus metrics. (Replace this text with your project details.)',
    tags: ['Java', 'Spring Boot', 'Prometheus'],
    github: 'https://github.com/yourgithub/neuraapi',
    demo: '#'
  },

{
  id: 'Patient',
  title: 'Patient Management Backend System',
  image: 'https://picsum.photos/800/600?random=4', // replace with your project screenshot later
  short: 'Spring Boot microservices for scalable healthcare workflows.',
  details: 'Developed patient, billing, analytics, and auth services using Spring Boot microservices with DDD. Integrated Spring Cloud Config, Eureka, and Gateway, enabled async flows with Apache Kafka, and containerized services with Docker Compose.',
  tags: ['Spring Boot', 'Kafka', 'Docker'],
  github: 'https://github.com/yourgithub/patient-management', // replace with your repo link
  demo: '#'
}

];

const skills = {
  Backend: ['Java', 'Spring Boot', 'Microservices', 'REST', 'gRPC', 'Kafka', 'Redis'],
  DevOps: ['Docker', 'Kubernetes', 'CI/CD', 'Prometheus', 'Grafana', 'Spring Cloud'],
  Data: ['SQL', 'Snowflake', 'Pandas', 'Streamlit', 'Data Visualization']
};

const experience = [
  {
    company: 'Tata Consultancy Services (TCS)',
    title: 'Java Backend Developer',
    period: 'Sep 2023 — Present',
    bullets: [
      'Developed and maintained scalable Java Spring Boot microservices for BFSI applications.',
      'Integrated Apache Kafka for asynchronous workflows and Redis for caching, improving throughput & latency.',
      'Optimized complex SQL/Oracle queries, reducing response times by ~30%.',
      'Implemented secure authentication & authorization with JWT/OAuth2 and role-based access.',
      'Containerized services using Docker, orchestrated with Kubernetes, and deployed via CI/CD pipelines.',
      'Collaborated with cross-functional teams to deliver high-quality backend systems.'
    ],
    link: 'https://www.tcs.com/'
  },
  {
    company: 'Our Broking',
    title: 'Python Development Intern',
    period: 'Feb 2023 — Aug 2023',
    bullets: [
      'Developed modules to scan PDF files using OCR (pytesseract + pdf2image) for stock market keywords and classify them as useful or not.',
      'Designed and tested algorithmic trading logics to support automated strategies.',
      'Worked with XTS MarketData & Interactive API for terminal integration and performed API corrections.',
      'Contributed to backend development for multiple web features, integrating REST APIs and automation scripts.',
      'Utilized tools such as NumPy, Pandas, Streamlit, Scikit-learn, Requests, urllib, and Selenium for development and data analysis.'
    ],
    link: '#'
  }
];



const timelineData = [
  { id: 't1', year: '2016', title: '10th Grade', details: 'Board exams completed.' },
  { id: 't2', year: '2018', title: '12th Grade', details: 'Higher secondary completed.' },
  { id: 't3', year: '2019–2023', title: 'College', details: 'Bachelors — projects in Java & data.' },
  { id: 't4', year: '2023', title: 'TCS', details: 'Joined Tata Consultancy Services (Backend).' }
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06 } })
};

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);
  const [activeTimeline, setActiveTimeline] = useState(0);
  const trackRef = useRef(null);

  // auto-center active milestone (and allow drag/scroll)
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const nodes = el.querySelectorAll('[data-milestone]');
    const node = nodes[activeTimeline];
    if (!node) return;
    const containerWidth = el.clientWidth;
    const nodeCenter = node.offsetLeft + node.clientWidth / 2;
    const target = Math.max(0, nodeCenter - containerWidth / 1.2);
    el.scrollTo({ left: target, behavior: 'smooth' });
  }, [activeTimeline]);

  // enable click-and-drag for desktop
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let isDown = false, startX = 0, scrollLeft = 0;

    const onDown = (e) => { isDown = true; startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft; el.classList.add('cursor-grabbing'); };
    const onLeave = () => { isDown = false; el.classList.remove('cursor-grabbing'); };
    const onUp = () => { isDown = false; el.classList.remove('cursor-grabbing'); };
    const onMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX);
      el.scrollLeft = scrollLeft - walk;
    };

    el.addEventListener('mousedown', onDown);
    el.addEventListener('mouseleave', onLeave);
    el.addEventListener('mouseup', onUp);
    el.addEventListener('mousemove', onMove);
    return () => {
      el.removeEventListener('mousedown', onDown);
      el.removeEventListener('mouseleave', onLeave);
      el.removeEventListener('mouseup', onUp);
      el.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#06060a] via-[#070712] to-[#050507] text-gray-200 antialiased selection:bg-indigo-500/30">
      {/* Header */}
      <header className="fixed w-full z-40 bg-black/30 backdrop-blur-sm border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center text-white font-semibold">M</div>
            <span className="hidden md:inline-block font-medium tracking-wide">Manjunath</span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            {NAV.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="text-sm hover:text-white/90 transition-colors">{n}</a>
            ))}
            <a href="#contact" className="ml-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-sm shadow-[0_6px_18px_rgba(99,102,241,0.08)]">Contact</a>
          </nav>
          <div className="md:hidden">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-md ring-1 ring-white/6">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="md:hidden border-t border-white/5 bg-black/60">
              <div className="px-6 py-4 flex flex-col gap-3">
                {NAV.map((n) => (
                  <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMobileOpen(false)} className="py-2">{n}</a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pt-20">
        {/* HERO */}
        <section id="home" className="relative max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute -left-32 top-10 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-700/20 via-fuchsia-600/10 to-transparent blur-3xl animate-[float_18s_infinite]"></div>
            <div className="absolute right-[-120px] bottom-[-60px] w-[420px] h-[420px] rounded-full bg-gradient-to-bl from-violet-700/10 via-indigo-500/5 to-transparent blur-2xl animate-[float_12s_infinite]"></div>
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="md:col-span-7 space-y-6">
            <p className="text-sm uppercase tracking-wide text-indigo-300/70">Hi, I’m</p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">Manjunath Honamore
              <span className="block text-lg md:text-xl font-medium text-indigo-300/80 mt-2">Backend Engineer · Open Source · Observability</span>
            </h1>
            <p className="max-w-xl text-gray-300/90">Backend engineer focused on building resilient systems and developer tools that simplify observability and scaling. Passionate about performance, clean APIs, and elegant engineering.</p>

            <div className="flex flex-wrap gap-3 items-center">
              <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 shadow-[0_10px_30px_rgba(99,102,241,0.08)] hover:scale-[1.01] transform transition">Contact Me
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
              <a href="/VIT_Manjunath_Java.pdf" download className="inline-flex items-center gap-2 px-4 py-2 rounded-full ring-1 ring-white/6 hover:ring-indigo-400/30 transition">Download CV
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0l-4-4m4 4l4-4M21 21H3" /></svg>
              </a>
              <div className="flex items-center gap-3 ml-2">
                <a href="https://linkedin.com/in/tb5304" className="p-2 rounded-md hover:scale-105 transition-shadow underline" aria-label="LinkedIn">LinkedIn</a>
                <a href="https://github.com/yourgithub" className="p-2 rounded-md hover:scale-105 transition-shadow underline" aria-label="GitHub">GitHub</a>
              </div>
            </div>
          </motion.div>

          {/* Portrait */}
          <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="md:col-span-5 flex justify-center md:justify-end">
            <div className="w-[320px] h-[420px] rounded-2xl overflow-hidden relative ring-1 ring-white/6 backdrop-blur-sm">
              <img src="/ImageCv.png" alt="Portrait" className="object-cover w-full h-full filter blur-[0.8px] saturate-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </motion.div>
        </section>

        {/* About */}
        <section id="about" className="max-w-6xl mx-auto px-6 py-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-6 items-start">
            <motion.div variants={fadeUp} className="md:col-span-2 bg-white/3 border border-white/4 p-6 rounded-2xl">
              <h2 className="text-2xl font-semibold mb-3">About</h2>
              <p className="text-gray-300/90 mb-4">I’m a backend-focused engineer with strong interest in observability, performance, and developer tooling. I enjoy designing simple APIs that scale and building reusable developer experiences.</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-indigo-200 mb-2">Core Skills</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li>• Java & Spring Boot</li>
                    <li>• Microservices & API design</li>
                    <li>• Observability (Prometheus, Grafana)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-indigo-200 mb-2">Tools & Flow</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li>• Docker, Kubernetes</li>
                    <li>• CI/CD pipelines</li>
                    <li>• SQL & Cloud data warehouses</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-gradient-to-br from-[#0b1020]/60 to-[#0b0710]/50 p-6 rounded-2xl border border-white/6">
              <h3 className="text-lg font-semibold mb-2">Highlights</h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-3">
                  <div className="mt-1 w-6 h-6 rounded-full bg-indigo-600/20 flex items-center justify-center">✓</div>
                  <div>
                    <div className="font-medium">Open-source dependency</div>
                    <div className="text-xs text-gray-400">NeuraAPI — API monitoring and scaling simulation</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 w-6 h-6 rounded-full bg-fuchsia-500/20 flex items-center justify-center">★</div>
                  <div>
                    <div className="font-medium">Data storytelling</div>
                    <div className="text-xs text-gray-400">Streamlit project with Snowflake & Data.gov.in</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center">⚑</div>
                  <div>
                    <div className="font-medium">Performance focus</div>
                    <div className="text-xs text-gray-400">Reduced API latencies through profiling</div>
                  </div>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </section>

        {/* Projects */}
        <section id="projects" className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-semibold mb-6">Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsSample.map((p) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative bg-white/3 border border-white/4 rounded-2xl overflow-hidden">
                <div className="relative">
                  <img src={p.image} alt={p.title} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="text-lg font-semibold">{p.title}</div>
                      <div className="text-sm text-gray-300 mt-1">{p.short}</div>
                      <div className="mt-3 flex justify-center gap-3">
                        <button onClick={() => setExpandedProject(p.id)} className="px-3 py-2 rounded-full bg-indigo-600/90 text-sm">Details</button>
                        <a href={p.github} className="px-3 py-2 rounded-full ring-1 ring-white/10 text-sm underline">GitHub</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{p.title}</h3>
                    <div className="flex gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="text-xs px-2 py-1 rounded-full bg-white/6">{t}</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 mt-3">{p.short}</p>
                </div>

                <AnimatePresence>
                  {expandedProject === p.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="p-5 border-t border-white/6 bg-gradient-to-t from-black/40">
                      <div className="flex justify-between items-start">
                        <div className="max-w-xl">
                          <div className="font-semibold mb-2">Project details</div>
                          <div className="text-sm text-gray-300">{p.details}</div>
                        </div>
                        <div>
                          <button onClick={() => setExpandedProject(null)} className="text-sm underline">Close</button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-semibold mb-6">Skills</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(skills).map(([cat, list]) => (
              <motion.div key={cat} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white/3 border border-white/4 rounded-2xl p-5">
                <h3 className="font-medium mb-3">{cat}</h3>
                <div className="flex flex-wrap gap-2">
                  {list.map((s) => (
                    <span key={s} className="text-xs px-2 py-1 rounded-full bg-gradient-to-r from-transparent to-white/3 ring-1 ring-white/6">{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-semibold mb-6">Experience</h2>
          <div className="space-y-4">
            {experience.map((e, i) => (
              <motion.div key={e.company} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="bg-white/3 border border-white/4 rounded-2xl p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-lg font-semibold">{e.title}</div>
                    <div className="text-sm text-gray-400">{e.company} • {e.period}</div>
                  </div>
                  <a href={e.link} className="text-sm underline">View work</a>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-gray-300">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <div className="mt-1">➤</div>
                      <div>{b}</div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-semibold mb-6">Education & Certifications</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white/3 border border-white/4 rounded-2xl p-5">
              <h3 className="font-semibold mb-3">Education</h3>
              <ul className="text-sm text-gray-300 space-y-3">
                <li>
                  <div className="font-medium">B.Tech — Civil Enginering</div>
                  <div className="text-xs text-gray-400">Vishwakarma Institute Of Technology, Pune • 2019 — 2023</div>
                  <div className="mt-1 text-xs">• Coursework in Civil Engineering.</div>
                </li>
              </ul>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white/3 border border-white/4 rounded-2xl p-5">
              <h3 className="font-semibold mb-3">Certifications</h3>
              <ul className="text-sm text-gray-300 space-y-2">
                <li>• AWS Certified Developer Associate</li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Journey / Timeline (no arrows; fully swipe/drag) */}
        <section id="journey" className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-semibold mb-8">Journey</h2>
          <div className="text-sm text-gray-400 mb-3">Swipe/drag horizontally. Tap a dot for details.</div>
          <div ref={trackRef} className="overflow-x-auto no-scrollbar py-6 cursor-grab active:cursor-grabbing select-none">
            <div className="relative min-w-[900px]">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-indigo-600 to-fuchsia-500 opacity-40 rounded-full" />
              <div className="flex items-center justify-between px-8 space-x-6 relative z-10">
                {timelineData.map((t, i) => (
                  <div key={t.id} data-milestone className="flex-1 min-w-[200px]">
                    <div className="flex flex-col items-center text-center">
                      <button onMouseEnter={() => setActiveTimeline(i)} onClick={() => setActiveTimeline(i)} className={`w-4 h-4 rounded-full border-2 ${i === activeTimeline ? 'bg-indigo-500 border-indigo-300' : 'bg-black border-white/20'} transition-all`} title={`${t.year} - ${t.title}`} />
                      <div className="mt-3 text-sm font-medium">{t.year}</div>
                      <div className="text-xs text-gray-400 mt-1">{t.title}</div>
                      <AnimatePresence>
                        {activeTimeline === i && (
                          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 w-[220px] bg-white/6 p-3 rounded-lg text-left shadow-lg">
                            <div className="font-semibold">{t.title}</div>
                            <div className="text-xs text-gray-200 mt-1">{t.details}</div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-4">
            {timelineData.map((_, i) => (
              <button key={i} onClick={() => setActiveTimeline(i)} className={`w-2 h-2 rounded-full ${i === activeTimeline ? 'bg-indigo-500' : 'bg-white/10'}`} />
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-gradient-to-br from-[#071026]/50 to-[#0b0710]/50 p-8 rounded-2xl border border-white/6">
              <h3 className="text-2xl font-semibold mb-2">Let's build something</h3>
              <p className="text-sm text-gray-300 mb-4">Open to full-time roles, contract work, and collaborations. I reply quickly to thoughtful messages.</p>
              <div className="space-y-3 text-sm text-gray-300">
                <div className="flex items-center gap-3"><svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M2 3h20v18H2z" /></svg><div>manjunath0honmore@gmail.com</div></div>
                <div className="flex items-center gap-3"><svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7h7l-5.5 4L20 22 12 17 4 22l1.5-9L0 9h7z" /></svg><div>Thane, MH, India</div></div>
                <div className="flex items-center gap-3 mt-4">
                  <a href="https://linkedin.com/in/tb5304" className="underline text-sm">LinkedIn</a>
                  <a href="https://github.com/TB5304" className="underline text-sm">GitHub</a>
		<a href="https://leetcode.com/u/tb5304/" className="underline text-sm">LeetCode</a>


                </div>
              </div>
            </motion.div>

            <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white/3 border border-white/4 rounded-2xl p-6">
              <label className="block text-sm text-gray-300">Your name</label>
              <input className="mt-2 w-full rounded-md p-3 bg-transparent ring-1 ring-white/6 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Jane Doe" />
              <label className="block text-sm text-gray-300 mt-4">Email</label>
              <input className="mt-2 w-full rounded-md p-3 bg-transparent ring-1 ring-white/6 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="you@domain.com" />
              <label className="block text-sm text-gray-300 mt-4">Message</label>
              <textarea className="mt-2 w-full rounded-md p-3 bg-transparent ring-1 ring-white/6 outline-none focus:ring-2 focus:ring-indigo-500" rows={5} placeholder="Let's build something..." />
              <div className="mt-4 flex justify-end">
                <button type="submit" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 hover:scale-[1.01] transition">Send
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
              </div>
            </motion.form>
          </div>
        </section>

        <footer className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-400 border-t border-white/6">
          <div className="flex items-center justify-between">
            <div>© {new Date().getFullYear()} Manjunath Honamore • All rights reserved</div>
            <div className="flex gap-4 items-center">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
