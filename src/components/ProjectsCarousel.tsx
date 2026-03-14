"use client"

import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { useCallback } from "react"
import { CardProject } from "@/components/card-project"
import { Project } from "@/types/projects"
import { useMediaQuery } from "./carousel-mobile"

interface Props {
  projects: Project[]
}

export default function ProjectsCarousel({ projects }: Props) {

  const isMobile = useMediaQuery("(max-width: 768px)")

  const autoplay = Autoplay({
    delay: 4000,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
  })

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: isMobile ? "start" : "center",
    loop: true,
    dragFree: true,
  }, [autoplay])

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext()
  }, [emblaApi])

  return (
    <div>

      <div className="flex justify-end gap-2 mb-8">
        <button
          onClick={scrollPrev}
          className="p-2 hover:bg-slate-900/10 dark:hover:bg-slate-50/10 rounded-full lg:hidden"
        >
          <i className="las la-angle-left la-2x"></i>
        </button>

        <button
          onClick={scrollNext}
          className="p-2 hover:bg-slate-900/10 dark:hover:bg-slate-50/10 rounded-full lg:hidden"
        >
          <i className="las la-angle-right la-2x"></i>
        </button>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-8">

          {projects.map((project) => (
            <div
              key={project.id}
              className="pl-8 flex-[0_0_85%] md:flex-[0_0_50%] lg:flex-[0_0_33%]"
            >
              <CardProject
                src={project.image}
                src_alt={project.image_alt}
                title={project.title}
                technologies={project.technologies}
                description={project.description}
                link={project.link}
              />
            </div>
          ))}

        </div>
      </div>

    </div>
  )
}