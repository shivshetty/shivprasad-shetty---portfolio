/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Mail, 
  Phone, 
  ChevronRight, 
  Database, 
  Cloud, 
  Code2, 
  BrainCircuit, 
  Users, 
  Layout,
  Award,
  GraduationCap,
  Briefcase,
  Terminal,
  LucideIcon
} from "lucide-react";
import { RESUME_DATA } from "./constants";

interface SectionHeaderProps {
  title: string;
  icon: LucideIcon;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, icon: Icon }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
      <Icon size={24} />
    </div>
    <h2 className="text-2xl font-display font-bold text-zinc-100 uppercase tracking-wider">{title}</h2>
    <div className="flex-1 h-px bg-zinc-800 ml-4"></div>
  </div>
);

interface SkillBadgeProps {
  name: string;
}

const SkillBadge: React.FC<SkillBadgeProps> = ({ name }) => (
  <span className="px-3 py-1 text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-full hover:border-emerald-500/50 hover:text-emerald-400 transition-colors cursor-default">
    {name}
  </span>
);

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation / Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/5 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="font-display font-bold text-xl tracking-tighter text-zinc-100">
            S<span className="text-emerald-500">.</span>SHETTY
          </div>
          <div className="flex gap-6 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-emerald-400 transition-colors">About</a>
            <a href="#experience" className="hover:text-emerald-400 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-emerald-400 transition-colors">Skills</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-24">
        {/* Hero Section */}
        <section id="about" className="pt-12">
          <div className="grid lg:grid-template-columns-[1.5fr_1fr] gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Available for Senior Leadership Roles
              </div>
              <h1 className="text-6xl md:text-7xl font-display font-bold text-zinc-100 leading-[0.9] mb-6 tracking-tighter">
                {RESUME_DATA.name.split(' ').map((word, i) => (
                  <span key={i} className={"block"}>{word}</span>
                ))}
              </h1>
              <p className="text-xl text-zinc-400 max-w-xl mb-8 font-light leading-relaxed">
                {RESUME_DATA.summary[0]}
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href={`mailto:${RESUME_DATA.email}`}
                  className="px-6 py-3 bg-emerald-500 text-zinc-950 font-bold rounded-lg hover:bg-emerald-400 transition-all flex items-center gap-2 group"
                >
                  <Mail size={18} />
                  Send an Email
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a className="flex items-center gap-4 px-6 py-3 glass rounded-lg text-zinc-300" href={`tel:${RESUME_DATA.contact}`}  >
                  <Phone size={18} className="text-emerald-400"   />
                  <span className="font-mono text-sm" title="Call Me">{RESUME_DATA.contact}</span>
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}              
              className="relative hidden md:block"
            >
             {/*
              <div className="aspect-square glass rounded-3xl overflow-hidden relative p-8 flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent"></div>
                
                 
                <div className="relative z-10 " >
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Core Metrics</span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">SR-TECH-LEAD // 2026</span>
                  </div>

                  <div className="space-y-6">
                    {[
                      { label: ".NET ENTERPRISE", val: 95 },
                      { label: "SQL OPTIMIZATION", val: 92 },
                      { label: "AZURE CI/CD", val: 88 },
                      { label: "AI/GENAI RAG", val: 75 },
                    ].map((stat, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                          <span>{stat.label}</span>
                          <span className="text-emerald-500">{stat.val}%</span>
                        </div>
                        <div className="h-1 w-full bg-zinc-800/50 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${stat.val}%` }}
                            transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                            className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400"
                          ></motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div> 
                

          
                <div className="relative z-10 mt-8 p-4 bg-black/40 rounded-xl border border-white/5 font-mono text-[10px] space-y-1">
                  <div className="text-emerald-500/50 flex justify-between">
                    <span>{">"} INITIALIZING_AGENTIC_WORKFLOW</span>
                    <span className="text-zinc-600">OK</span>
                  </div>
                  <div className="text-emerald-500/50 flex justify-between">
                    <span>{">"} DEPLOYING_AZURE_FUNCTIONS</span>
                    <span className="text-zinc-600">OK</span>
                  </div>
                  <div className="text-emerald-500/50 flex justify-between">
                    <span>{">"} OPTIMIZING_SQL_INDEXES</span>
                    <span className="text-emerald-400 animate-pulse">RUNNING</span>
                  </div>
                </div>
                
              </div>

              */}
              

              {/* Decorative elements
              <div className="absolute -top-4 -right-4 grid grid-cols-4 gap-2 opacity-20">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                ))}
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl"></div>
               */}
            </motion.div>

            
          </div>
        </section>

        {/* Tech Stack Marquee */}
        {/* 
        <section className="py-12 border-y border-white/5 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap gap-12 items-center">
            {[...RESUME_DATA.skills.programming, ...RESUME_DATA.skills.cloudDevOps, ...RESUME_DATA.skills.database, ...RESUME_DATA.skills.aiData].map((skill, i) => (
              <div key={i} className="flex items-center gap-3 text-zinc-500 font-display font-medium text-2xl uppercase tracking-tighter">
                <span className="text-emerald-500/30">/</span>
                {skill}
              </div>
            ))}
            {[...RESUME_DATA.skills.programming, ...RESUME_DATA.skills.cloudDevOps, ...RESUME_DATA.skills.database, ...RESUME_DATA.skills.aiData].map((skill, i) => (
              <div key={i + 100} className="flex items-center gap-3 text-zinc-500 font-display font-medium text-2xl uppercase tracking-tighter">
                <span className="text-emerald-500/30">/</span>
                {skill}
              </div>
            ))}
          </div>
        </section>
        */}

        {/* Skills Section */}
        <section id="skills">
          <SectionHeader title="Technical Expertise" icon={Code2} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 glass rounded-2xl hover:border-emerald-500/30 transition-all group">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="text-emerald-400" size={20} />
                <h3 className="font-display font-bold text-zinc-100">Development</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {RESUME_DATA.skills.programming.map(s => <SkillBadge key={s} name={s} />)}
                {RESUME_DATA.skills.web.map(s => <SkillBadge key={s} name={s} />)}
              </div>
            </div>
            <div className="p-6 glass rounded-2xl hover:border-emerald-500/30 transition-all group">
              <div className="flex items-center gap-3 mb-4">
                <Cloud className="text-emerald-400" size={20} />
                <h3 className="font-display font-bold text-zinc-100">Cloud & DevOps</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {RESUME_DATA.skills.cloudDevOps.map(s => <SkillBadge key={s} name={s} />)}
              </div>
            </div>
            <div className="p-6 glass rounded-2xl hover:border-emerald-500/30 transition-all group">
              <div className="flex items-center gap-3 mb-4">
                <Database className="text-emerald-400" size={20} />
                <h3 className="font-display font-bold text-zinc-100">Data & DB</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {RESUME_DATA.skills.database.map(s => <SkillBadge key={s} name={s} />)}
              </div>
            </div>
            <div className="p-6 glass rounded-2xl hover:border-emerald-500/30 transition-all group">
              <div className="flex items-center gap-3 mb-4">
                <BrainCircuit className="text-emerald-400" size={20} />
                <h3 className="font-display font-bold text-zinc-100">AI & Analytics</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {RESUME_DATA.skills.aiData.map(s => <SkillBadge key={s} name={s} />)}
              </div>
            </div>
            <div className="p-6 glass rounded-2xl hover:border-emerald-500/30 transition-all group">
              <div className="flex items-center gap-3 mb-4">
                <Users className="text-emerald-400" size={20} />
                <h3 className="font-display font-bold text-zinc-100">Leadership</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {RESUME_DATA.skills.leadership.map(s => <SkillBadge key={s} name={s} />)}
              </div>
            </div>
            <div className="p-6 glass rounded-2xl hover:border-emerald-500/30 transition-all group">
              <div className="flex items-center gap-3 mb-4">
                <Layout className="text-emerald-400" size={20} />
                <h3 className="font-display font-bold text-zinc-100">Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {RESUME_DATA.skills.web.map(s => <SkillBadge key={s} name={s} />)}
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <SectionHeader title="Professional Journey" icon={Briefcase} />
          <div className="space-y-12">
            {RESUME_DATA.experience.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l border-zinc-800 group"
              >
                <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-zinc-800 group-hover:bg-emerald-500 transition-colors"></div>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-display font-bold text-zinc-100">{exp.project}</h3>
                    <div className="flex items-center gap-2 text-emerald-400 font-mono text-sm">
                      <span>{exp.company}</span>
                      <span className="text-zinc-600">•</span>
                      <span>{exp.role}</span>
                    </div>
                  </div>
                  <div className="text-sm font-mono text-zinc-500 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800">
                    {exp.duration}
                  </div>
                </div>
                <ul className="space-y-3">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex gap-3 text-zinc-400 leading-relaxed">
                      <ChevronRight size={16} className="text-emerald-500 shrink-0 mt-1" />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education & Certs */}
        <div className="grid md:grid-cols-2 gap-12">
          <section>
            <SectionHeader title="Certifications" icon={Award} />
            <div className="space-y-4">
              {RESUME_DATA.certifications.map((cert, i) => (
                <div key={i} className="p-4 glass rounded-xl flex items-center gap-4 group hover:border-emerald-500/30 transition-all">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
                    <Award size={20} />
                  </div>
                  <span className="text-zinc-300 font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </section>
          <section>
            <SectionHeader title="Education" icon={GraduationCap} />
            <div className="space-y-4">
              {RESUME_DATA.education.map((edu, i) => (
                <div key={i} className="p-4 glass rounded-xl flex flex-col gap-1 group hover:border-emerald-500/30 transition-all">
                  <span className="text-zinc-100 font-bold font-display">{edu.degree}</span>
                  <span className="text-zinc-400 text-sm">{edu.institution}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Contact Section */}
        <section id="contact" className="py-24 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Mail size={120} />
            </div>
            <h2 className="text-4xl font-display font-bold text-zinc-100 mb-6">Let's build something scalable.</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto mb-10 text-lg">
              Currently exploring new opportunities in Senior Technical Leadership, AI-enabled architectures, and Enterprise .NET systems.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href={`mailto:${RESUME_DATA.email}`}
                className="px-8 py-4 bg-emerald-500 text-zinc-950 font-bold rounded-xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2"
              >
                <Mail size={20} />
                Send an Email
              </a>
              <a 
                href={`tel:${RESUME_DATA.contact}`}
                className="px-8 py-4 glass text-zinc-100 font-bold rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <Phone size={20} className="text-emerald-400" />
                Call Me
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 text-center text-zinc-500 text-sm font-mono">
        <div className="max-w-6xl mx-auto px-6">
          <p>© {new Date().getFullYear()} {RESUME_DATA.name}.</p>
          <div className="mt-4 flex justify-center gap-6">
            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> .NET Core</span>
            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div> Azure DevOps</span>
            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> GenAI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
