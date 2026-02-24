import { Database, BarChart3, Workflow, ClipboardCheck } from "lucide-react"

const SKILL_GROUPS = [
  {
    title: "Langages & BDD",
    icon: Database,
    items: ["SQL", "Python", "PostgreSQL", "MySQL", "Trino", "DuckDB", "MongoDB"],
  },
  {
    title: "ETL & Pipelines",
    icon: Workflow,
    items: ["dbt", "Airflow", "Pipelines de donnees", "Nettoyage automatise", "Transformation"],
  },
  {
    title: "BI & Visualisation",
    icon: BarChart3,
    items: ["Power BI", "Tableau", "Google Data Studio", "Dash", "Excel", "Google Sheets"],
  },
  {
    title: "Collecte & Qualite",
    icon: ClipboardCheck,
    items: ["KoboToolbox", "Google Forms", "Normalisation", "Controle qualite"],
  },
]

const SOFT_SKILLS = [
  "Esprit analytique, rigueur et souci du detail",
  "Capacite a vulgariser les analyses et accompagner les equipes",
  "Autonomie, sens de l'initiative et apprentissage rapide",
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-6 py-24 lg:py-32 bg-card/30">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-sm text-primary">03</span>
          <h2 className="text-sm font-medium uppercase tracking-widest text-foreground">
            Competences
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="group rounded-xl border border-border/50 bg-background/50 p-6 transition-all duration-300 hover:border-primary/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <group.icon className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:text-primary hover:bg-primary/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-border/50 bg-background/50 p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">Qualites humaines</h3>
          <div className="flex flex-col gap-3">
            {SOFT_SKILLS.map((skill) => (
              <div key={skill} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground leading-relaxed">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
