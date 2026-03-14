import { AnimatedTitle, AnimatedSection } from "@/components/animated/AnimatedSection";
import { title, textLeft } from "@/components/animated/animations";

interface SectionTitleProps {
    badge?: string;
    title: string;
    description?: string;
}

export function TitleSection({badge, title, description}: SectionTitleProps) {
    return (
        <div className="mb-10">
        {/* Renderiza o span apenas se a prop 'badge' existir */}
        {badge && (
            <span className="text-primary font-bold tracking-widest uppercase text-sm">
            {badge}
            </span>
        )}

        <AnimatedTitle variants={textLeft} className="font-display text-4xl font-extrabold mt-2 text-slate-900 dark:text-white">
            {title}
        </AnimatedTitle>

        {/* Elemento de design padrão */}
        <AnimatedSection variants={textLeft}>
          <div className="h-1 w-25 mt-2 bg-primary rounded-full"></div>
          <div className="h-1 w-10 mt-2 bg-primary rounded-full"></div>
        </AnimatedSection>

        {/* Renderiza a descrição apenas se a prop 'description' existir */}
        {description && (
            <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl text-lg leading-relaxed">
            {description}
            </p>
        )}
    </div>
    )
}