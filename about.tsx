import { TrendingUp, Users, Zap } from "lucide-react"

const PIPELINE = [
  { step: "Ingestion", tools: "Python, Cloud SQL" },
  { step: "Stockage", tools: "BigQuery" },
  { step: "Transformation", tools: "dbt" },
  { step: "Restitution", tools: "Power BI" },
]

const STATS = [
  { value: "4 ans", label: "D'expérience dans la data", icon: TrendingUp },
  { value: "10+", label: "Outils maîtrisés", icon: Zap },
  { value: "4", label: "Entreprises", icon: Users },
]

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#1e293b_50%,transparent)]" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            À propos
          </span>
        </div>
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl text-balance">
          Professionnel des données, je construis le pont entre{" "}
          <span className="text-primary">les chiffres bruts</span> et les{" "}
          <span className="text-primary">décisions stratégiques</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-muted-foreground">
          {"Aujourd'hui Lead BI chez LAfricaMobile, je travaille dans un environnement télécom à forte volumétrie. J'y réunis données transactionnelles, financières et commerciales dans un socle unique, de la collecte à la visualisation."}
        </p>

        <div className="mt-14 rounded-xl border border-border bg-card/50 p-6 lg:p-8">
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-4 sm:gap-0">
            {PIPELINE.map((item, i) => (
              <li key={item.step} className="relative flex items-center gap-4 sm:flex-col sm:gap-3 sm:text-center">
                {i < PIPELINE.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[5px] top-1/2 h-[calc(100%+1.5rem)] w-px bg-primary/40 sm:left-1/2 sm:top-[5px] sm:h-px sm:w-full"
                  />
                )}
                <span aria-hidden="true" className="relative h-[11px] w-[11px] shrink-0 rounded-full bg-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.step}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{item.tools}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Le tout orchestré avec Airflow et Prefect.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card/50 p-8 text-center transition-all duration-300 hover:border-primary/30 hover:bg-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <stat.icon className="h-5 w-5" />
              </div>
              <span className="text-3xl font-bold text-foreground">{stat.value}</span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
