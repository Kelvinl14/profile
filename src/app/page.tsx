'use client'

import { CardProject } from "@/components/card-project";
import { TitleSection } from "./title-section";
import { Card, CardTech } from "@/components/card"
import ProfileImg from "@/components/profile-img";
import { downloadPDF } from "@/utils/profile-pdf";

export default function Home() {
  return (
    <div>
      <main className="flex gradient-mesh">
        <section id="home" className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 items-center gap-12">
          <div className="order-2 md:order-1 space-y-8">
            <h1 className="text-6xl md:text-8xl font-display font-bold">Hi, I`m <span className="text-primary">Kelvyn</span></h1>
            <p className="text-2xl font-semibold">Full stack developer crafting high-performance digital experiences with precision and minimalism.</p>
            <div className="flex gap-8">
              <button className="text-lg font-semibold bg-primary px-8 py-2 rounded-full hover:shadow-lg hover:shadow-primary/20 transition-all hover:-translate-y-1">
                View Projects
              </button>
              <button className="px-8 py-3.5 border border-slate-300 dark:border-slate-700 font-semibold rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-all">
                Let's Talky 
              </button>
            </div>
          </div>
          
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative w-full max-w-md aspect-square">
              <div className="absolute inset-0 bg-primary/10 rounded-[3rem] rotate-6"></div>
              <div className="absolute inset-0 rounded-[3rem] border-2 border-primary/20 -rotate-4"></div>
              <div className="flex justify-center">
                <ProfileImg/>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Seção de Projetos */}
      <section id="projects" className="py-24 bg-white dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <TitleSection
                title="Projects"
              />
            </div>
            <div>
              <button className="p-2 cursor-pointer hover:bg-slate-900/10 dark:hover:bg-slate-50/10 rounded-full">
                <i className="las la-angle-left la-2x"></i>
              </button>
              <button className="p-2 cursor-pointer hover:bg-slate-900/10 dark:hover:bg-slate-50/10 rounded-full">
                <i className="las la-angle-right la-2x"></i>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <CardProject
             src="https://media.licdn.com/dms/image/v2/D4D2DAQFtpflVHDe33Q/profile-treasury-image-shrink_800_800/B4DZlsab.FH0AY-/0/1758460494557?e=1773601200&v=beta&t=wkwKuM0R7kSyTJv_gK7L9J2hShmh_3ld80DY-tNr5S4"
             src_alt="CuraSys-pro API"
             title="CuraSys-pro API"
             technologies={["Python", "API REST", "Flesk", "Docker", "PostgreSQL", "Postman"]}
             description="API desenvolvida com Flask para fins de estudo e aprimoramento em back-end. Implementa rotas, autenticação, integração com banco de dados e testes com Postman"
             link="https://github.com/Kelvinl14/CuraSys-pro-API"
            />
            <CardProject
              title="Systock"
              description="Um sistema de armazenamento de produtos em estoque, com total reatriabilidade das movimentações de estoque."
              src_alt="System of stock"
              src="https://res.cloudinary.com/ddqtboh9f/image/upload/v1771022492/Captura_de_tela_2025-12-13_124030_orllk9.png"
              technologies={["React", "next js", "FastAPI", "postgreesql"]}
              link="https://github.com/Kelvinl14/Systock"
            />
            <CardProject
              title="V Semana da Computação"
              description="O projeto foi criado com foco na apresentação do evento ao usuário com design moderno e responsivo."
              src_alt="V Semana da Computação"
              src="https://media.licdn.com/dms/image/v2/D4D2DAQFpmmKM2g4wOQ/profile-treasury-image-shrink_1920_1920/B4DZdQOqsoHAAg-/0/1749397712394?e=1773601200&v=beta&t=8UT5S8Aj3vmHWrVRxpN8lLKPLrGtmHkpOvj_3j9Txzc"
              technologies={["TypeScript", "Tailwind CSS", "Vite", "Git", "GitHub"]}
              link="https://www.semanacomputacao.com.br/"
            />
          </div>
        </div>  
      </section>
      {/* Seção Sobre min */}
      <section id="about" className="py-24 ">
        <div className="max-w-7xl mx-auto px-6">
          <TitleSection
            title="About"
          />
          <div className="grid gap-18 md:grid-cols-2">
            <div className="grid gap-8">
              <p>
                Olá! Eu sou o Kelvyn, estudante de Ciência da Computação no Instituto Federal do Maranhão (IFMA), Campus Caxias. Minha paixão é criar soluções que integrem bom front-end, UX agradável, e back-ends robustos, e estou sempre aprendendo para crescer em ambos os lados do desenvolvimento.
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
                  title="Segurity"
                  description="agaga, shsrh, sdhs"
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
      {/* Footer */}
      <section id="footer" className="pt-24 bg-white dark:bg-slate-950 transition-colors">
        <footer className="py-12 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-slate-500 dark:text-slate-400 text-sm">
                              © 2026 Kelvyn. All rights reserved.
                          </div>
          <div className="flex gap-8">
          <a className="text-slate-400 hover:text-primary transition-colors" href="#">GitHub</a>
          <a className="text-slate-400 hover:text-primary transition-colors" href="#">LinkedIn</a>
          <a className="text-slate-400 hover:text-primary transition-colors" href="#">Twitter</a>
          <a className="text-slate-400 hover:text-primary transition-colors" href="#">Instagram</a>
          </div>
          </div>
        </footer>
      </section>
    </div>
  );
}
