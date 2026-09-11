interface CardProjectPropts {
    src?: string;
    src_alt: string;
    technologies?: string[];
    title: string;
    description: string;
    link?: string
}

export function CardProject({src, src_alt, title, description, technologies, link}: CardProjectPropts) {
    return (
        <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="aspect-video overflow-hidden">
                <img alt={src_alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={src}/>
            </div>
            <div className="flex flex-1 flex-col p-6">
                <div className="flex-1">
                    {/* Tecnologias */}
                    {technologies && technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                            {technologies.map((tech, index) => (
                                <span key={index} translate="no" className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-primary whitespace-nowrap">{tech}</span>
                            ))}
                        </div>
                    )
                    }
                    
                    {/* Labels */}
                    <h3 className="mb-2 font-display text-xl font-extrabold text-slate-950 transition-colors group-hover:text-primary dark:text-white">{title}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
                </div>

                {/* Link */}
                {link && (
                    <div className="mt-auto">
                        <a className="inline-flex items-center text-sm font-bold text-primary hover:underline" href={link} target="_blank" rel="noreferrer">
                            Ver projeto <span 
                            translate="no"
                            className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                        </a>
                    </div>
                    
                )}
            </div> 
        </article>
    )
}

import * as React from "react"



function Card({className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
        data-slot="card"
        className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm"
        {...props}
    />
    )
}



export {
  Card,
}
