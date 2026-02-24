import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react"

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
    <section id="contact" className="scroll-mt-24 px-6 py-24 lg:py-32 bg-card/30">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-sm text-primary">05</span>
          <h2 className="text-sm font-medium uppercase tracking-widest text-foreground">
            Contact
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="mb-10">
          <h3 className="text-2xl font-bold text-foreground lg:text-3xl text-balance">
            {"Travaillons ensemble."}
          </h3>
          <p className="mt-3 text-muted-foreground leading-relaxed max-w-md">
            {"Vous avez un projet data, une opportunite, ou simplement envie d'echanger ? Je suis toujours ouvert a la discussion."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="group flex flex-col items-center gap-3 rounded-xl border border-border/50 bg-background/50 p-6 text-center transition-all duration-300 hover:border-primary/30 hover:bg-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <link.icon className="h-5 w-5" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-medium text-foreground">{link.label}</span>
                <span className="text-[11px] text-muted-foreground">{link.subtitle}</span>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/40 transition-all group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>

        <footer className="mt-20 border-t border-border pt-8 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <p className="text-xs text-muted-foreground">
            {"Concu et developpe par Fallou DIAW"}
          </p>
          <p className="text-xs text-muted-foreground/50">
            2025
          </p>
        </footer>
      </div>
    </section>
  )
}
