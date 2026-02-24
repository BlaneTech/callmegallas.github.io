import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react"

const LINKS = [
  {
    label: "falloud70@gmail.com",
    href: "mailto:falloud70@gmail.com",
    icon: Mail,
    description: "Envoyez-moi un email",
  },
  {
    label: "+221 78 424 83 78",
    href: "tel:+221784248378",
    icon: Phone,
    description: "Appelez-moi directement",
  },
  {
    label: "linkedin.com/in/diawfallou",
    href: "https://linkedin.com/in/diawfallou",
    icon: Linkedin,
    description: "Connectons-nous",
    external: true,
  },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-primary mb-10 flex items-center gap-4">
        <span className="hidden lg:inline">05</span>
        <span className="hidden lg:block h-px w-8 bg-primary/30" />
        <span>Contact</span>
        <span className="flex-1 h-px bg-border lg:hidden" />
      </h3>

      <h4 className="text-2xl lg:text-3xl font-serif text-foreground leading-snug text-balance mb-3">
        {"Travaillons ensemble."}
      </h4>
      <p className="text-muted-foreground leading-relaxed mb-10 max-w-md text-sm">
        {"Vous avez un projet data en tete, une opportunite, ou simplement envie d'echanger ? Je suis toujours ouvert a la discussion."}
      </p>

      <div className="flex flex-col gap-3">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="group flex items-center justify-between rounded-xl border border-border bg-card/50 p-4 transition-all duration-300 hover:border-primary/30 hover:bg-card"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <link.icon className="h-4 w-4 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground">{link.label}</span>
                <span className="text-xs text-muted-foreground">{link.description}</span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ))}
      </div>

      <div className="mt-20 border-t border-border pt-8 flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          {"Concu et developpe par Fallou DIAW"}
        </p>
        <p className="text-xs text-muted-foreground/50">
          2025
        </p>
      </div>
    </section>
  )
}
