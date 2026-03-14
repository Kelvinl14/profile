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
        <div className="group relative overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex flex-col h-full">
            <div className="aspect-video overflow-hidden">
                <img alt={src_alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={src}/>
            </div>
            <div className="p-6 flex flex-col flex-1">
                <div className="flex-1">
                    {/* Tecnologias */}
                    {technologies && technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                            {technologies.map((tech, index) => (
                                <span key={index} translate="no" className="px-2 py-1 bg-slate-200 dark:bg-slate-700 text-[10px] font-bold uppercase rounded whitespace-nowrap">{tech}</span>
                            ))}
                        </div>
                    )
                    }
                    
                    {/* Labels */}
                    <h3 className="font-display text-xl font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">{description}</p>
                </div>

                {/* Link */}
                {link && (
                    <div className="mt-auto">
                        <a className="inline-flex items-center text-sm font-semibold text-primary group-hover:underline" href={link} target="_blank">
                            View Details <span 
                            translate="no"
                            className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                        </a>
                    </div>
                    
                )}
            </div> 
        </div>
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
