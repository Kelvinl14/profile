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

        <h2 className="font-display text-4xl font-extrabold mt-2 text-slate-900 dark:text-white">
            {title}
        </h2>

        {/* Elemento de design padrão */}
        <div className="h-1 w-25 mt-2 bg-primary rounded-full"></div>
        <div className="h-1 w-10 mt-2 bg-primary rounded-full"></div>

        {/* Renderiza a descrição apenas se a prop 'description' existir */}
        {description && (
            <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl text-lg leading-relaxed">
            {description}
            </p>
        )}
    </div>
    )
}