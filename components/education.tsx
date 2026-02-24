import { GraduationCap } from "lucide-react"

const EDUCATION = [
  {
    period: "10/2021 - 09/2022",
    title: "Certificat de specialite en Developpement Data",
    institution: "Sonatel Academy",
    location: "Dakar, Senegal",
  },
  {
    period: "10/2018 - 12/2021",
    title: "Licence Transmission de Donnees et Securite de l'Information (TDSI)",
    institution: "Universite Cheikh Anta DIOP",
    location: "Dakar, Senegal",
  },
  {
    period: "10/2015 - 07/2018",
    title: "Baccalaureat Scientifique",
    institution: "Lycee Valdiodio NDIAYE",
    location: "Kaolack, Senegal",
  },
]

const LANGUAGES = [
  { language: "Francais", level: "Natif" },
  { language: "Anglais", level: "Professionnel" },
]

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only mb-8">
        Formation
      </h3>

      <div className="flex flex-col gap-8">
        {EDUCATION.map((edu) => (
          <div
            key={edu.institution}
            className="group relative flex gap-4 rounded-lg p-4 -mx-4 transition-colors hover:bg-secondary/50"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
              <GraduationCap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {edu.period}
              </p>
              <h4 className="mt-1 text-sm font-medium text-foreground leading-snug">
                {edu.title}
              </h4>
              <p className="mt-1 text-sm text-primary">{edu.institution}</p>
              <p className="text-xs text-muted-foreground">{edu.location}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h4 className="text-sm font-semibold text-foreground mb-4">Langues</h4>
        <div className="flex gap-6">
          {LANGUAGES.map((lang) => (
            <div key={lang.language} className="flex flex-col gap-1">
              <span className="text-sm font-medium text-foreground">{lang.language}</span>
              <span className="text-xs text-muted-foreground">{lang.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
