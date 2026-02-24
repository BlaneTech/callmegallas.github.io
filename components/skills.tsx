import { Database, BarChart3, Workflow, ClipboardCheck, Users, Brain, Lightbulb } from "lucide-react"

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
  { icon: Brain, label: "Esprit analytique, rigueur et souci du detail" },
  { icon: Users, label: "Capacite a vulgariser les analyses et accompagner les equipes" },
  { icon: Lightbulb, label: "Autonomie, sens de l'initiative et apprentissage rapide" },
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-primary mb-10 flex items-center gap-4">
        <span className="hidden lg:inline">03</span>
        <span className="hidden lg:block h-px w-8 bg-primary/30" />
        <span>Expertise</span>
        <span className="flex-1 h-px bg-border lg:hidden" />
      </h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.title}
            className="group rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <group.icon className="h-4 w-4 text-primary" />
              </div>
              <h4 className="text-sm font-semibold text-foreground">{group.title}</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-md bg-secondary px-2.5 py-1 text-xs text-secondary-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-border bg-card/50 p-6">
        <h4 className="text-sm font-semibold text-foreground mb-5">Qualites humaines</h4>
        <div className="flex flex-col gap-4">
          {SOFT_SKILLS.map((skill) => (
            <div key={skill.label} className="flex items-start gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 mt-0.5">
                <skill.icon className="h-3 w-3 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground leading-relaxed">{skill.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
