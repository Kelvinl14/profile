'use client'

import { CardProject } from "@/components/card-project";
import { TitleSection } from "./title-section";
import { Card, CardTech } from "@/components/card"
import ProfileImg from "@/components/profile-img";
import { downloadPDF } from "@/utils/profile-pdf";
import projects from "@/data/projects.json"
import { Project } from "@/types/projects"
import ProjectsCarousel from "@/components/ProjectsCarousel"
import { AnimatedSection, AnimatedTitle } from "@/components/animated/AnimatedSection"
import { container, item, title, fadeUp, textLeft, containerRoute } from "@/components/animated/animations"

export default function Home() {
  return (
    <div>
      <main className="flex gradient-mesh">
        <AnimatedSection className="max-w-7x1 mx-auto" variants={fadeUp}>
        <section id="home" className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 items-center gap-12">
          <div className="order-2 md:order-1 space-y-8">
            <AnimatedTitle variants={title} className="text-6xl md:text-8xl font-display font-bold">
              Hi, I`m <span className="text-primary">Kelvyn</span>
            </AnimatedTitle>
            
            <AnimatedSection variants={textLeft}>
              <p className="text-2xl font-semibold">Full stack developer crafting high-performance digital experiences with precision and minimalism.</p>
            </AnimatedSection>
            <div className="flex gap-8">
              <button className="text-lg font-semibold bg-primary px-8 py-2 rounded-full hover:shadow-lg hover:shadow-primary/20 transition-all hover:-translate-y-1">
                View Projects
              </button>
              <button className="px-8 py-3.5 border border-slate-300 dark:border-slate-700 font-semibold rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-all">
                Let's Talky 
              </button>
            </div>
          </div>
          
          <AnimatedSection variants={containerRoute} className="order-1 md:order-2 flex justify-center">
            <div className="relative w-full max-w-md aspect-square">
              <div className="absolute inset-0 bg-primary/10 rounded-[3rem] rotate-6"></div>
              <div className="absolute inset-0 rounded-[3rem] border-2 border-primary/20 -rotate-4"></div>
              <div className="flex justify-center">
                <ProfileImg/>
              </div>
            </div>
          </AnimatedSection>
        </section>
        </AnimatedSection>
      </main>
      {/* Seção de Projetos */}
      <section id="projects" className="py-24 bg-white dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <TitleSection
                title="Projects"
              />
            </div>
          </div>

          <div className="mb-12">
            <ProjectsCarousel projects={projects} />
          </div>

        </div>  
      </section>
      {/* Seção Sobre min */}
      <AnimatedSection variants={container}>
      <section id="about" className="py-24 ">
        <div className="max-w-7xl mx-auto px-6">
          <TitleSection
            title="About"
          />
          <div className="grid gap-18 md:grid-cols-2">
            <div className="grid gap-8">
              <p>
                Hello! I’m Kelvyn, a computer science student at the Federal Institute of Maranhão (IFMA), Caxias Campus. My passion is creating solutions that combine solid front-end development, a pleasant user experience, and robust back-ends, and I’m always learning to improve my skills on both sides of development.
              </p>
              <div className="grid gap-8 sm:grid-cols-2">
                <CardTech
                  title="Frontend"
                  description="React, Next.js, TypeScript"
                  icon="las la-code"
                />
                <CardTech
                  title="Backend"
                  description="Python, PostgreSQL, MongoDB, API Rest"
                  icon="las la-terminal text-primary"
                />
                 <CardTech
                  title="UI/UX"
                  description="Figma, Tailwind, Design Systems"
                  icon="las la-palette text-primary"
                />
                <CardTech
                  title="Security"
                  description="Autenticação JWT, OAuth, CORS"
                  icon="las la-shield-alt"
                />
              </div>
            </div>
            <div className="my-auto">
              <Card
                title="Current Focus"
                description="The main projects I'm working on"
                badge="eve"
                cards={[{title: "SaaS Dashboard", describe: "Building a analytics tool for developers."}, {title: "Open Source", describe: "Contributing to Tailwind components."}]}
              />
            </div>
            <button className="flex items-center gap-3 font-bold group cursor-pointer" onClick={() => downloadPDF("/Profile.pdf")}>
              <span className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <i className="las la-download la-2x"></i>
              </span>
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </section>
      </AnimatedSection>
      {/* Footer */}
      <AnimatedSection variants={item}>
      <section id="footer" className="pt-24 bg-white dark:bg-slate-950 transition-colors">
        <footer className="py-12 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-slate-500 dark:text-slate-400 text-sm">
                              © 2026 Kelvyn. All rights reserved.
                          </div>
          <div className="flex gap-8">
          <a className="text-slate-400 hover:text-primary transition-colors" href="https://github.com/Kelvinl14" target="_blank">GitHub</a>
          <a className="text-slate-400 hover:text-primary transition-colors" href="https://www.linkedin.com/in/kelvyn-le%C3%B4ncio-andrade-lima-11701b282/" target="_blank">LinkedIn</a>
          <a className="text-slate-400 hover:text-primary transition-colors" href="https://mail.google.com/mail/u/0/?view=cm&fs=1&to=kermerlima10@gmail.com" target="_blank">Email</a>
          <a className="text-slate-400 hover:text-primary transition-colors" href="https://www.instagram.com/kelvyn.andrade/" target="_blank">Instagram</a>
          </div>
          </div>
        </footer>
      </section>
      </AnimatedSection>
    </div>
  );
}