import { Mail, Phone, Linkedin, MapPin, ArrowUpRight } from "lucide-react"

const LINKS = [
  {
    label: "falloud70@gmail.com",
    href: "mailto:falloud70@gmail.com",
    icon: Mail,
    subtitle: "Envoyez-moi un email",
  },
  {
    label: "+221 78 424 83 78",
    href: "tel:+221784248378",
    icon: Phone,
    subtitle: "Appelez-moi directement",
  },
  {
    label: "linkedin.com/in/diawfallou",
    href: "https://linkedin.com/in/diawfallou",
    icon: Linkedin,
    subtitle: "Connectons-nous",
    external: true,
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#1e293b_50%,transparent)]" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-center">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            Contact
          </span>
        </div>
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl text-balance">
          Travaillons ensemble
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted-foreground">
          {"Vous avez un projet data, une opportunité, ou simplement envie d'échanger ? Je suis toujours ouvert à la discussion."}
        </p>

        <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-border bg-card/50 p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Basé à Dakar, Sénégal</p>
              <p className="text-xs text-muted-foreground">Disponible en remote et sur site</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between rounded-xl border border-border bg-secondary/30 p-4 transition-all duration-300 hover:border-primary/30 hover:bg-secondary/60"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <link.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{link.label}</p>
                    <p className="text-xs text-muted-foreground">{link.subtitle}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <a
              href="mailto:falloud70@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-200 hover:bg-primary/90"
            >
              <Mail className="h-4 w-4" />
              Discuter maintenant
            </a>
          </div>
        </div>

        <footer className="mt-20 flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-bold">
              FD
            </div>
            <span className="text-sm font-medium text-foreground">Fallou DIAW</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {"Conçu et développé avec soin. \u00A9 2027"}
          </p>
        </footer>
      </div>
    </section>
  )
}
