import { Database, BarChart3, Workflow, ClipboardCheck, Users, Brain } from "lucide-react"

const SKILL_GROUPS = [
  {
    title: "Langages & Bases de donnees",
    icon: Database,
    items: ["SQL", "Python", "PostgreSQL", "MySQL", "Trino", "DuckDB", "MongoDB"],
  },
  {
    title: "ETL & Automatisation",
    icon: Workflow,
    items: ["dbt", "Airflow", "Pipelines de donnees", "Nettoyage automatise", "Transformation"],
  },
  {
    title: "BI & DataViz",
    icon: BarChart3,
    items: ["Power BI", "Tableau", "Google Data Studio", "Dash", "Excel", "Google Sheets"],
  },
  {
    title: "Collecte & Structuration",
    icon: ClipboardCheck,
    items: ["KoboToolbox", "Google Forms", "Normalisation", "Controle qualite"],
  },
]

const SOFT_SKILLS = [
  { icon: Brain, label: "Esprit analytique, rigueur et souci du detail" },
  { icon: Users, label: "Capacite a vulgariser les analyses et accompagner les equipes" },
  { icon: Workflow, label: "Autonomie, sens de l'initiative et apprentissage rapide" },
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only mb-8">
        Competences
      </h3>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.title}
            className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/30"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10">
                <group.icon className="h-4 w-4 text-primary" />
              </div>
              <h4 className="text-sm font-semibold text-foreground">{group.title}</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h4 className="text-sm font-semibold text-foreground mb-4">Soft Skills</h4>
        <div className="flex flex-col gap-3">
          {SOFT_SKILLS.map((skill) => (
            <div key={skill.label} className="flex items-start gap-3">
              <skill.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="text-sm text-muted-foreground leading-relaxed">{skill.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
