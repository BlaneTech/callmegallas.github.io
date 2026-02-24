import { GraduationCap, Globe } from "lucide-react"

const EDUCATION = [
  {
    period: "2021 - 2022",
    title: "Certificat de specialite en Developpement Data",
    institution: "Sonatel Academy",
    location: "Dakar",
  },
  {
    period: "2018 - 2021",
    title: "Licence TDSI",
    subtitle: "Transmission de Donnees et Securite de l'Information",
    institution: "Universite Cheikh Anta DIOP",
    location: "Dakar",
  },
  {
    period: "2015 - 2018",
    title: "Baccalaureat Scientifique",
    institution: "Lycee Valdiodio NDIAYE",
    location: "Kaolack",
  },
]

const LANGUAGES = [
  { language: "Francais", level: "Natif", percent: 100 },
  { language: "Anglais", level: "Professionnel", percent: 75 },
]

const INTERESTS = [
  "Veille technologique sur les outils et tendances en data",
  "Formation continue via des certifications (RedHat OpenshiftAI)",
]

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-sm text-primary">04</span>
          <h2 className="text-sm font-medium uppercase tracking-widest text-foreground">
            Formation
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="flex flex-col gap-6">
          {EDUCATION.map((edu) => (
            <div
              key={edu.institution}
              className="group flex items-start gap-4 rounded-xl border border-border/50 bg-card/30 p-5 transition-all duration-300 hover:border-primary/20 hover:bg-card/60"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-sm font-semibold text-foreground">{edu.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground shrink-0">{edu.period}</span>
                </div>
                {edu.subtitle && (
                  <p className="text-xs text-muted-foreground mt-0.5">{edu.subtitle}</p>
                )}
                <p className="mt-1 text-sm text-primary">{edu.institution} <span className="text-muted-foreground">/ {edu.location}</span></p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-border/50 bg-card/30 p-6">
            <div className="flex items-center gap-2 mb-5">
              <Globe className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Langues</h3>
            </div>
            <div className="flex flex-col gap-4">
              {LANGUAGES.map((lang) => (
                <div key={lang.language} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{lang.language}</span>
                    <span className="text-xs text-muted-foreground">{lang.level}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-700"
                      style={{ width: `${lang.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border/50 bg-card/30 p-6">
            <h3 className="text-sm font-semibold text-foreground mb-5">{"Centres d'interet"}</h3>
            <div className="flex flex-col gap-3">
              {INTERESTS.map((interest) => (
                <div key={interest} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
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
