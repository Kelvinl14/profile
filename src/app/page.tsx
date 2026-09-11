'use client'

import { ArrowUpRight, Award, Braces, CheckCircle2, Code2, Download, Github, Layers3, Mail, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { TitleSection } from "./title-section";
import ProfileImg from "@/components/profile-img";
import { downloadPDF } from "@/utils/profile-pdf";
import projects from "@/data/projects.json";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import { AnimatedSection } from "@/components/animated/AnimatedSection";
import { fadeUp } from "@/components/animated/animations";

const skills = [
  { title: "Frontend", text: "React, Next.js, TypeScript e Tailwind CSS", icon: Code2 },
  { title: "Backend", text: "Python, Flask, FastAPI, PostgreSQL e APIs REST", icon: Braces },
  { title: "Produto", text: "Interfaces acessíveis, responsivas e orientadas à experiência", icon: Layers3 },
  { title: "Segurança", text: "JWT, OAuth, CORS e boas práticas de autenticação", icon: ShieldCheck },
];

const certificates = [
  { title: "Certificações em atualização", provider: "Cursos e formações", status: "Em breve" },
  { title: "Desenvolvimento Frontend", provider: "Trilha de estudos", status: "Em breve" },
  { title: "Tecnologias web", provider: "Aprendizado contínuo", status: "Em breve" },
];

export default function Home() {
  return (
    <main>
      <section id="home" className="hero-surface relative overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100svh-73px)] max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-[1.08fr_.92fr] md:py-28 lg:px-8">
          <AnimatedSection variants={fadeUp} className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-2 text-sm font-semibold text-primary shadow-sm dark:bg-slate-950/60"><Sparkles size={16} aria-hidden="true" /> Desenvolvedor Full Stack</div>
            <p className="mb-5 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400"><MapPin size={16} aria-hidden="true" /> Maranhão, Brasil</p>
            <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.04] tracking-[-0.045em] text-slate-950 sm:text-6xl md:text-7xl dark:text-white">Construo produtos digitais que <span className="text-primary">resolvem</span> problemas reais.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">Sou Kelvyn, estudante de Ciência da Computação e desenvolvedor focado em experiências rápidas, claras e bem construídas do início ao fim.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-teal-700">Ver projetos <ArrowUpRight size={18} aria-hidden="true" /></a>
              <a href="mailto:kermerlima10@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/70 px-6 py-3.5 font-bold text-slate-800 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-950/50 dark:text-white">Vamos conversar <Mail size={18} aria-hidden="true" /></a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-primary" /> Projetos reais</span><span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-primary" /> Código limpo</span><span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-primary" /> Design responsivo</span>
            </div>
          </AnimatedSection>
          {/* <AnimatedSection variants={fadeUp} className="relative mx-auto w-full max-w-md md:max-w-none">
            <div className="absolute -inset-5 rounded-[2.75rem] bg-primary/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/55 p-3 shadow-2xl shadow-slate-900/10 backdrop-blur dark:border-slate-700/60 dark:bg-slate-900/50">
              <ProfileImg />
              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-950/90"><p className="font-display text-lg font-extrabold text-slate-950 dark:text-white">Kelvyn Leôncio</p><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Full Stack Developer · IFMA</p></div>
            </div>
          </AnimatedSection> */}
        </div>
      </section>

      <section id="projects" className="bg-white py-24 dark:bg-slate-950 md:py-32"><div className="mx-auto max-w-7xl px-6 lg:px-8"><TitleSection badge="Portfólio" title="Projetos selecionados" description="Soluções desenvolvidas com atenção ao produto, à interface e à qualidade técnica." /><ProjectsCarousel projects={projects} /><div className="mt-10 flex justify-center"><a href="https://github.com/Kelvinl14" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-bold text-slate-700 transition hover:text-primary dark:text-slate-200"><Github size={19} aria-hidden="true" /> Explorar mais no GitHub <ArrowUpRight size={17} aria-hidden="true" /></a></div></div></section>

      <section id="about" className="bg-slate-50 py-24 dark:bg-slate-900/40 md:py-32"><div className="mx-auto max-w-7xl px-6 lg:px-8"><div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-20"><div><TitleSection badge="Sobre mim" title="Tecnologia com intenção." /><p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">Graduando em Ciência da Computação pelo IFMA, gosto de transformar boas ideias em experiências úteis. Trabalho do planejamento à entrega, unindo interfaces agradáveis a estruturas de back-end sólidas.</p><button type="button" onClick={() => downloadPDF("/Profile.pdf")} className="mt-8 inline-flex items-center gap-3 rounded-full bg-slate-900 px-5 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-primary dark:bg-white dark:text-slate-950 dark:hover:bg-primary dark:hover:text-white"><Download size={18} aria-hidden="true" /> Baixar currículo</button></div><div className="grid gap-4 sm:grid-cols-2">{skills.map(({ title, text, icon: Icon }) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950"><div className="mb-5 inline-flex rounded-xl bg-primary/10 p-3 text-primary"><Icon size={23} aria-hidden="true" /></div><h3 className="font-display text-xl font-extrabold text-slate-950 dark:text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{text}</p></article>)}</div></div></div></section>

      <section id="certifications" className="bg-white py-24 dark:bg-slate-950 md:py-32"><div className="mx-auto max-w-7xl px-6 lg:px-8"><TitleSection badge="Formação" title="Certificações" description="Uma área dedicada para reunir cursos, certificados e marcos de aprendizado." /><div className="grid gap-5 md:grid-cols-3">{certificates.map((certificate) => <article key={certificate.title} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-primary/30 dark:border-slate-800 dark:bg-slate-900/50"><div className="absolute right-0 top-0 h-20 w-20 rounded-bl-[4rem] bg-primary/10 transition group-hover:bg-primary/20" /><Award className="relative text-primary" size={28} aria-hidden="true" /><span className="mt-7 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{certificate.status}</span><h3 className="mt-4 font-display text-xl font-extrabold text-slate-950 dark:text-white">{certificate.title}</h3><p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{certificate.provider}</p></article>)}</div><p className="mt-6 text-sm text-slate-500 dark:text-slate-400">Os certificados serão adicionados nesta seção conforme forem concluídos e publicados.</p></div></section>

      <section id="contact" className="bg-slate-950 py-20 text-white md:py-24"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-end lg:px-8"><div><p className="text-sm font-bold uppercase tracking-[.18em] text-teal-300">Próximo projeto</p><h2 className="mt-3 max-w-xl font-display text-4xl font-extrabold tracking-[-.04em] sm:text-5xl">Vamos criar algo memorável?</h2></div><a href="mailto:kermerlima10@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold transition hover:-translate-y-0.5 hover:bg-teal-500">Entrar em contato <ArrowUpRight size={18} aria-hidden="true" /></a></div></section>
      <footer className="border-t border-white/10 bg-slate-950 py-8 text-slate-400"><div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-8"><p>© {new Date().getFullYear()} Kelvyn Leôncio. Todos os direitos reservados.</p><div className="flex gap-5 font-medium"><a className="transition hover:text-white" href="https://github.com/Kelvinl14" target="_blank" rel="noreferrer">GitHub</a><a className="transition hover:text-white" href="https://www.linkedin.com/in/kelvyn-le%C3%B4ncio-andrade-lima-11701b282/" target="_blank" rel="noreferrer">LinkedIn</a><a className="transition hover:text-white" href="mailto:kermerlima10@gmail.com">E-mail</a></div></div></footer>
    </main>
  );
}
