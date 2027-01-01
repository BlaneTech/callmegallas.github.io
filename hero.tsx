import Image from "next/image"
import { Mail, ArrowRight, BarChart3, Database, Workflow, Cloud } from "lucide-react"

const BADGES = [
  { label: "Power BI", icon: BarChart3 },
  { label: "dbt & Airflow", icon: Workflow },
  { label: "Python & SQL", icon: Database },
  { label: "GCP & BigQuery", icon: Cloud },
]

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center px-6 pt-20 pb-12">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-primary/8 blur-[120px]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-[linear-gradient(90deg,transparent,#1e293b_50%,transparent)]" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
        {/* Left: Text content */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary">
              Lead BI chez LAfricaMobile
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
            {"De la donnée brute à la "}
            <span className="text-primary">décision</span>
            {"."}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">
            {"Lead BI et Data & Analytics Engineer basé à Dakar. Je conçois des pipelines de données et des tableaux de bord fiables, au service des équipes métier."}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {BADGES.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2 text-xs text-muted-foreground"
              >
                <badge.icon className="h-3.5 w-3.5 text-primary" />
                {badge.label}
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:bg-primary/90"
            >
              <Mail className="h-4 w-4" />
              Me contacter
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-200 hover:bg-secondary hover:border-primary/30"
            >
              Voir mon parcours
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right: Profile photo */}
        <div className="relative flex shrink-0 items-center justify-center">
          <div className="absolute -inset-4 rounded-2xl bg-primary/5 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-2">
            <Image
              src="/images/profile.png"
              alt="Portrait de Fallou DIAW"
              width={380}
              height={380}
              className="rounded-xl object-cover"
              priority
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-border/50 bg-card/90 backdrop-blur-sm p-3">
              <p className="text-sm font-semibold text-foreground">Fallou DIAW</p>
              <p className="text-xs text-muted-foreground">Lead BI | Data & Analytics Engineer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
