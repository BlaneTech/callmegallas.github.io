import { Briefcase, ArrowUpRight } from "lucide-react"

const EXPERIENCES = [
  {
    period: "03/2026 - Présent",
    role: "Lead BI",
    company: "LAfricaMobile",
    location: "Dakar, Sénégal",
    description: "Pilotage de la chaîne data et BI d'un acteur télécom, dans un environnement à forte volumétrie.",
    tasks: [
      "Conception et maintenance de pipelines de données en Python sur GCP.",
      "Ingestion quotidienne de données transactionnelles (SMS, airtime), financières et commerciales.",
      "Centralisation dans BigQuery et modélisation avec dbt, pour des indicateurs fiables et cohérents.",
      "Orchestration des flux avec Airflow et Prefect.",
      "Recueil des besoins métier et traduction en KPI clairs et partagés.",
      "Conception de tableaux de bord Power BI pour suivre l'activité et éclairer les décisions.",
    ],
    tags: ["GCP", "BigQuery", "Cloud SQL", "dbt", "Airflow", "Prefect", "Python", "Power BI"],
  },
  {
    period: "03/2025 - 02/2026",
    role: "Data Engineer / Data Analyst",
    company: "ACCEL TECH",
    location: "Dakar, Sénégal",
    description: "Solutions data de bout en bout, de la centralisation des sources à la visualisation.",
    tasks: [
      "Centralisation et harmonisation de données multi-sources.",
      "Développement de pipelines automatisés d'intégration et de traitement.",
      "Conception de tableaux de bord interactifs avec Power BI, Superset, Tableau et Dash.",
      "Collaboration avec les équipes métier pour adapter les solutions à leurs besoins.",
    ],
    tags: ["Python", "SQL", "DuckDB", "Power BI", "Superset", "Tableau", "Dash", "Red Hat"],
  },
  {
    period: "07/2023 - 02/2025",
    role: "Analyste de données",
    company: "Groupe Kirène",
    location: "Sénégal",
    description: "Gestion des données commerciales et création de rapports BI à grande échelle.",
    tasks: [
      "Intégration et gestion de données commerciales et clients à grande échelle.",
      "Mise en place et optimisation de pipelines ETL.",
      "Création de rapports Power BI pour suivre les performances marketing et commerciales.",
      "Collecte et supervision de données terrain avec KoboToolbox.",
      "Formation et accompagnement des équipes à l'usage des données.",
    ],
    tags: ["Power BI", "SQL", "KoboToolbox", "Excel"],
  },
  {
    period: "10/2022 - 04/2023",
    role: "Data Analyst (stage)",
    company: "Baamtu Technologies",
    location: "Dakar, Sénégal",
    description: "Intégration de données multi-sources et automatisation de leur préparation.",
    tasks: [
      "Intégration et nettoyage de données issues d'API, de fichiers et de bases.",
      "Automatisation de la préparation des données avec des scripts Python.",
      "Analyses et visualisations pour la prise de décision.",
    ],
    tags: ["Python", "SQL", "SSIS", "Tableau", "Power BI"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#1e293b_50%,transparent)]" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            Expériences
          </span>
        </div>
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl text-balance">
          Mon parcours professionnel
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted-foreground">
          {"Des expériences variées, sur l'ensemble de la chaîne data."}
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
                <span className="ml-14 shrink-0 self-start lg:ml-0 rounded-lg border border-border bg-secondary/50 px-3 py-1 font-mono text-xs text-muted-foreground">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-5 sm:ml-14 flex flex-col gap-2">
                {exp.tasks.map((task, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                    {task}
                  </li>
                ))}
              </ul>

              <div className="mt-5 sm:ml-14 flex flex-wrap gap-2">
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
