const EXPERIENCES = [
  {
    period: "03/2025 - Present",
    role: "Data Analyst / Data Engineer",
    company: "ACCEL-TECH",
    location: "Dakar, Senegal",
    tasks: [
      "Centralisation et harmonisation de donnees multi-sources.",
      "Developpement de pipelines automatises pour l'integration et le traitement de donnees.",
      "Conception de dashboards interactifs (Power BI, Tableau, Excel, Dash).",
      "Collaboration avec les equipes metiers pour des solutions data adaptees a leurs besoins.",
    ],
    tags: ["Power BI", "Tableau", "Python", "ETL", "Dash"],
  },
  {
    period: "07/2023 - 02/2025",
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
    period: "10/2022 - 04/2023",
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
      <h3 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only mb-8">
        Experiences
      </h3>
      <div className="flex flex-col gap-12">
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.company}
            className="group relative flex flex-col gap-1 rounded-lg p-4 -mx-4 transition-colors hover:bg-secondary/50"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              {exp.period}
            </p>
            <h4 className="mt-1 text-foreground font-medium leading-snug">
              {exp.role}
              <span className="text-primary">{" \u00B7 "}</span>
              <span className="text-primary">{exp.company}</span>
            </h4>
            <p className="text-xs text-muted-foreground">{exp.location}</p>
            <ul className="mt-3 flex flex-col gap-2">
              {exp.tasks.map((task, i) => (
                <li
                  key={i}
                  className="relative pl-4 text-sm text-muted-foreground leading-relaxed before:absolute before:left-0 before:top-2 before:h-1 before:w-1 before:rounded-full before:bg-primary"
                >
                  {task}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
