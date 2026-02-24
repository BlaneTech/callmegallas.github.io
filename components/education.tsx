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

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-primary mb-10 flex items-center gap-4">
        <span className="hidden lg:inline">04</span>
        <span className="hidden lg:block h-px w-8 bg-primary/30" />
        <span>Formation</span>
        <span className="flex-1 h-px bg-border lg:hidden" />
      </h3>

      <div className="flex flex-col gap-0">
        {EDUCATION.map((edu, idx) => (
          <div key={edu.institution} className="group relative">
            {idx < EDUCATION.length - 1 && (
              <div className="absolute left-[11px] top-[20px] bottom-0 w-px bg-border" />
            )}
            <div className="relative flex gap-5 pb-10">
              <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 mt-0.5">
                <GraduationCap className="h-3 w-3 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-mono text-muted-foreground tracking-wider">
                  {edu.period}
                </p>
                <h4 className="mt-1.5 text-sm font-semibold text-foreground leading-snug">
                  {edu.title}
                </h4>
                {edu.subtitle && (
                  <p className="text-xs text-muted-foreground mt-0.5">{edu.subtitle}</p>
                )}
                <p className="mt-1 text-sm text-primary">{edu.institution}</p>
                <p className="text-xs text-muted-foreground">{edu.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-border bg-card/50 p-6">
        <div className="flex items-center gap-2 mb-5">
          <Globe className="h-4 w-4 text-primary" />
          <h4 className="text-sm font-semibold text-foreground">Langues</h4>
        </div>
        <div className="flex flex-col gap-4">
          {LANGUAGES.map((lang) => (
            <div key={lang.language} className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{lang.language}</span>
                <span className="text-xs text-muted-foreground">{lang.level}</span>
              </div>
              <div className="h-1 w-full rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${lang.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
