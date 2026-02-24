import { Briefcase, ArrowUpRight } from "lucide-react"

const EXPERIENCES = [
  {
    period: "03/2025 - Present",
    role: "Data Analyst / Data Engineer",
    company: "ACCEL-TECH",
    location: "Dakar, Senegal",
    description: "Centralisation des donnees multi-sources et conception de solutions data completes.",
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
    location: "Dakar, Senegal",
    description: "Gestion des donnees commerciales et creation de rapports BI a grande echelle.",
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
    description: "Integration de donnees multi-sources et automatisation des processus de data wrangling.",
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
    <section id="experience" className="relative scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#1e293b_50%,transparent)]" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            Experiences
          </span>
        </div>
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl text-balance">
          Mon parcours professionnel
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted-foreground">
          {"Des experiences variees qui m'ont permis de maitriser l'ensemble de la chaine data."}
        </p>

        <div className="mt-14 flex flex-col gap-6">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.company}
              className="group rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card lg:p-8"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary mt-0.5">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {exp.role}
                    </h3>
                    <p className="flex items-center gap-1.5 text-sm text-primary">
                      {exp.company}
                      <ArrowUpRight className="h-3 w-3" />
                      <span className="text-muted-foreground">{exp.location}</span>
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">{exp.description}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg border border-border bg-secondary/50 px-3 py-1 font-mono text-xs text-muted-foreground">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-5 ml-14 flex flex-col gap-2">
                {exp.tasks.map((task, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                    {task}
                  </li>
                ))}
              </ul>

              <div className="mt-5 ml-14 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-primary/20 bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary"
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
