interface cards {
    title?: string;
    describe: string;
}

interface CardProps {
    title?: string;
    description?: string;
    cards?: cards[];
    badge?: string;
    icon?: string;
}

export function Card({title, description, cards}: CardProps) {
    return (
        <div className="rounded-md bg-primary py-6 px-8">
            {/* Title */}
            <div>
                <h1 className="font-extrabold text-2xl">{title}</h1>
                <p>{description}</p>
            </div>
            {/* Cards */}
            {cards && cards.length > 0 && (
                <div>
                    {cards?.map((card, index) => (
                        <div className="flex my-4 rounded-sm bg-slate-50 py-3 px-4" key={index}>
                            <div className="w-2 bg-primary rounded-2xl mr-4"></div>
                            <div>
                                <h1 className="dark:text-slate-950">{card.title}</h1>
                                <p className="dark:text-slate-500 text-sm">{card.describe}</p>
                            </div>
                        </div>
                    ) )}
                </div>
            )}
            
        </div>
    )
}

export function CardTech({title, description, icon}: CardProps) {
    return (
        
    <div className="">
        <div className="flex items-center gap-2 my-2">
            <i className={`${icon} text-primary la-2x`}/>
            <h1 className="text-primary text-2xl">{title}</h1>
        </div>
        <p>{description}</p>
    </div>
        
    )
}