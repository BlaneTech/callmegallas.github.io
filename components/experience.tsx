const EXPERIENCES = [
  {
    period: "03/2025 - Present",
    role: "Data Analyst / Data Engineer",
    company: "ACCEL-TECH",
    location: "Dakar",
    tasks: [
      "Centralisation et harmonisation de donnees multi-sources.",
      "Developpement de pipelines automatises pour l'integration et le traitement de donnees.",
      "Conception de dashboards interactifs (Power BI, Tableau, Excel, Dash).",
      "Collaboration avec les equipes metiers pour des solutions data adaptees.",
    ],
    tags: ["Power BI", "Tableau", "Python", "ETL", "Dash"],
  },
  {
    period: "07/2023 - 02/2025",
    role: "Analyste de donnees",
    company: "Groupe KIRENE",
    location: "Dakar",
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
    location: "Dakar",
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
    <section id="experience" className="scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-sm text-primary">02</span>
          <h2 className="text-sm font-medium uppercase tracking-widest text-foreground">
            Parcours
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="flex flex-col gap-12">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.company}
              className="group rounded-xl border border-border/50 bg-card/30 p-6 transition-all duration-300 hover:border-primary/20 hover:bg-card/60 lg:p-8"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-primary">{exp.company} <span className="text-muted-foreground">/ {exp.location}</span></p>
                </div>
                <span className="font-mono text-xs text-muted-foreground shrink-0">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-5 flex flex-col gap-2">
                {exp.tasks.map((task, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                    {task}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
