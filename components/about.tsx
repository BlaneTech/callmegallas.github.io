import { TrendingUp, Users, Zap } from "lucide-react"

const STATS = [
  { value: "3+", label: "Annees d'experience", icon: TrendingUp },
  { value: "10+", label: "Outils maitrises", icon: Zap },
  { value: "3", label: "Entreprises accompagnees", icon: Users },
]

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#1e293b_50%,transparent)]" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            A propos
          </span>
        </div>
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl text-balance">
          Professionnel des donnees, je construis le pont entre{" "}
          <span className="text-primary">les chiffres bruts</span> et les{" "}
          <span className="text-primary">decisions strategiques</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-muted-foreground">
          {"Avec une double competence en ingenierie et analyse de donnees, j'accompagne les entreprises dans la gestion, l'automatisation et la valorisation de leurs donnees a grande echelle. De la collecte a la visualisation, je concois des solutions fiables et automatisees."}
        </p>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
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
