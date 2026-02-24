import { Database, BarChart3, Workflow, ClipboardCheck, Lightbulb, Users, Target } from "lucide-react"

const SKILL_GROUPS = [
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
    items: ["dbt", "Airflow", "Pipelines de donnees", "Nettoyage automatise", "Transformation"],
  },
  {
    title: "BI & Visualisation",
    description: "Des rapports clairs et actionnables.",
    icon: BarChart3,
    items: ["Power BI", "Tableau", "Google Data Studio", "Dash", "Excel", "Google Sheets"],
  },
  {
    title: "Collecte & Qualite",
    description: "Des donnees propres, normalisees, fiables.",
    icon: ClipboardCheck,
    items: ["KoboToolbox", "Google Forms", "Normalisation", "Controle qualite"],
  },
]

const SOFT_SKILLS = [
  { label: "Esprit analytique, rigueur et souci du detail", icon: Target },
  { label: "Capacite a vulgariser les analyses et accompagner les equipes", icon: Users },
  { label: "Autonomie, sens de l'initiative et apprentissage rapide", icon: Lightbulb },
]

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#1e293b_50%,transparent)]" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            Competences
          </span>
        </div>
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl text-balance">
          Expertise technique avancee
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted-foreground">
          {"Un ensemble de competences couvrant l'integralite de la chaine de valeur data."}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="group rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card"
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
          <h3 className="text-base font-semibold text-foreground mb-5">Qualites humaines</h3>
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
