import { Cloud, Database, BarChart3, Workflow, ClipboardCheck, Lightbulb, Users, Target } from "lucide-react"

const SKILL_GROUPS = [
  {
    title: "Cloud & Stockage",
    description: "Un socle analytique commun et évolutif.",
    icon: Cloud,
    items: ["GCP", "BigQuery", "Cloud SQL"],
  },
  {
    title: "Langages & BDD",
    description: "Les fondations de tout projet data solide.",
    icon: Database,
    items: ["SQL", "Python", "PostgreSQL", "MySQL", "Trino", "DuckDB", "MongoDB"],
  },
  {
    title: "ETL & Automatisation",
    description: "Des pipelines fiables et reproductibles.",
    icon: Workflow,
    items: ["dbt", "Airflow", "Prefect", "Spark", "SSIS", "Power Query"],
  },
  {
    title: "BI & Visualisation",
    description: "Des rapports clairs et actionnables.",
    icon: BarChart3,
    items: ["Power BI", "Tableau", "DAX", "Superset", "Dash", "Looker Studio", "Excel", "Google Sheets"],
  },
  {
    title: "Collecte & Qualité",
    description: "Des données propres, normalisées, fiables.",
    icon: ClipboardCheck,
    items: ["KoboToolbox", "Google Forms", "Normalisation", "Contrôle qualité"],
  },
]

const SOFT_SKILLS = [
  { label: "Esprit analytique, rigueur et souci du détail", icon: Target },
  { label: "Capacité à vulgariser les analyses et à accompagner les équipes", icon: Users },
  { label: "Autonomie, sens de l'initiative et apprentissage rapide", icon: Lightbulb },
]

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#1e293b_50%,transparent)]" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            Compétences
          </span>
        </div>
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl text-balance">
          Expertise technique
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted-foreground">
          {"Des compétences qui couvrent toute la chaîne de valeur data."}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {SKILL_GROUPS.map((group, i) => (
            <div
              key={group.title}
              className={`group rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:col-span-2" : ""}`}
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <group.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{group.title}</h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">{group.description}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-secondary/50 px-2.5 py-1 text-xs text-secondary-foreground transition-all hover:border-primary/20 hover:text-primary hover:bg-primary/5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-border bg-card/50 p-6">
          <h3 className="text-base font-semibold text-foreground mb-5">Qualités humaines</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {SOFT_SKILLS.map((skill) => (
              <div key={skill.label} className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <skill.icon className="h-4 w-4" />
                </div>
                <span className="text-sm text-muted-foreground leading-relaxed">{skill.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
