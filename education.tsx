import { GraduationCap, Globe, BookOpen } from "lucide-react"

const EDUCATION = [
  {
    period: "2021 - 2022",
    title: "Certificat de spécialité en Développement Data",
    institution: "Sonatel Academy",
    location: "Dakar",
  },
  {
    period: "2018 - 2021",
    title: "Licence TDSI",
    subtitle: "Transmission de Données et Sécurité de l'Information",
    institution: "Université Cheikh Anta DIOP",
    location: "Dakar",
  },
  {
    period: "2015 - 2018",
    title: "Baccalauréat Scientifique",
    institution: "Lycée Valdiodio NDIAYE",
    location: "Kaolack",
  },
]

const LANGUAGES = [
  { language: "Français", level: "Natif", percent: 100 },
  { language: "Anglais", level: "Professionnel", percent: 75 },
]

const INTERESTS = [
  "Veille technologique sur les outils et tendances en data",
  "Transmission : initiation de collégiens et lycéens au code avec Orange Digital Center",
]

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#1e293b_50%,transparent)]" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            Formation
          </span>
        </div>
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl text-balance">
          Parcours académique
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted-foreground">
          {"Une formation solide en data, réseaux et sécurité."}
        </p>

        {/* Steps-style education */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {EDUCATION.map((edu, index) => (
            <div
              key={edu.institution}
              className="group relative rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <span className="rounded-lg border border-border bg-secondary/50 px-2.5 py-1 font-mono text-xs text-muted-foreground">
                  {edu.period}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-foreground leading-snug">{edu.title}</h3>
              {edu.subtitle && (
                <p className="mt-1 text-xs text-muted-foreground">{edu.subtitle}</p>
              )}
              <div className="mt-3 flex items-center gap-1.5 text-sm text-primary">
                <GraduationCap className="h-3.5 w-3.5" />
                {edu.institution}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{edu.location}</p>
            </div>
          ))}
        </div>

        {/* Languages & Interests */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">Langues</h3>
            </div>
            <div className="flex flex-col gap-4">
              {LANGUAGES.map((lang) => (
                <div key={lang.language} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{lang.language}</span>
                    <span className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 text-xs text-muted-foreground">
                      {lang.level}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-700"
                      style={{ width: `${lang.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground">{"Centres d'intérêt"}</h3>
            </div>
            <div className="flex flex-col gap-3">
              {INTERESTS.map((interest) => (
                <div key={interest} className="flex items-start gap-3 rounded-lg border border-border bg-secondary/30 p-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground leading-relaxed">{interest}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
