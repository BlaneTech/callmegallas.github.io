import { ArrowUpRight } from "lucide-react"

const EXPERIENCES = [
  {
    period: "03/2025",
    periodEnd: "Aujourd'hui",
    role: "Data Analyst / Data Engineer",
    company: "ACCEL-TECH",
    location: "Dakar, Senegal",
    tasks: [
      "Centralisation et harmonisation de donnees multi-sources.",
      "Developpement de pipelines automatises pour l'integration et le traitement de donnees.",
      "Conception de dashboards interactifs (Power BI, Tableau, Excel, Dash).",
      "Collaboration avec les equipes metiers pour des solutions data adaptees.",
    ],
    tags: ["Power BI", "Tableau", "Python", "ETL", "Dash"],
  },
  {
    period: "07/2023",
    periodEnd: "02/2025",
    role: "Analyste de donnees",
    company: "Groupe KIRENE",
    location: "Dakar, Senegal",
    tasks: [
      "Gestion et integration de donnees commerciales et clients a grande echelle.",
      "Creation de rapports Power BI pour le suivi des performances marketing et commerciales.",
      "Collecte et supervision de donnees terrain via KoboToolbox.",
      "Formation et accompagnement des equipes pour valoriser l'usage des donnees.",
    ],
    tags: ["Power BI", "KoboToolbox", "SQL", "Excel"],
  },
  {
    period: "10/2022",
    periodEnd: "04/2023",
    role: "Analyste de donnees",
    company: "Baamtu Technologies",
    location: "Dakar, Senegal",
    tasks: [
      "Integration et nettoyage de donnees provenant de diverses sources (APIs, fichiers, bases).",
      "Developpement de scripts Python pour automatiser les taches de data wrangling.",
      "Production d'analyses et de visualisations destinees a la prise de decision strategique.",
    ],
    tags: ["Python", "APIs", "Data Wrangling", "DataViz"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-primary mb-10 flex items-center gap-4">
        <span className="hidden lg:inline">02</span>
        <span className="hidden lg:block h-px w-8 bg-primary/30" />
        <span>Parcours</span>
        <span className="flex-1 h-px bg-border lg:hidden" />
      </h3>

      <div className="flex flex-col gap-0">
        {EXPERIENCES.map((exp, idx) => (
          <div
            key={exp.company}
            className="group relative"
          >
            {idx < EXPERIENCES.length - 1 && (
              <div className="absolute left-[7px] top-[22px] bottom-0 w-px bg-border" />
            )}

            <div className="relative flex gap-6 pb-12">
              <div className="relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-primary bg-background transition-colors group-hover:bg-primary" />

              <div className="flex-1 -mt-0.5">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <p className="text-xs font-mono text-muted-foreground tracking-wider">
                    {exp.period} — {exp.periodEnd}
                  </p>
                </div>
                <h4 className="mt-2 text-base font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                  {exp.role}
                </h4>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-sm text-primary font-medium">{exp.company}</span>
                  <ArrowUpRight className="h-3 w-3 text-primary/50" />
                  <span className="text-xs text-muted-foreground">{exp.location}</span>
                </div>
                <ul className="mt-4 flex flex-col gap-2">
                  {exp.tasks.map((task, i) => (
                    <li
                      key={i}
                      className="relative pl-4 text-sm text-muted-foreground leading-relaxed before:absolute before:left-0 before:top-[9px] before:h-[3px] before:w-[3px] before:rounded-full before:bg-primary/60"
                    >
                      {task}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
