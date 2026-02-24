import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react"

const LINKS = [
  {
    label: "falloud70@gmail.com",
    href: "mailto:falloud70@gmail.com",
    icon: Mail,
  },
  {
    label: "+221 78 424 83 78",
    href: "tel:+221784248378",
    icon: Phone,
  },
  {
    label: "linkedin.com/in/diawfallou",
    href: "https://linkedin.com/in/diawfallou",
    icon: Linkedin,
    external: true,
  },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only mb-8">
        Contact
      </h3>

      <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
        {"Vous souhaitez discuter d'un projet, d'une collaboration, ou simplement echanger ? N'hesitez pas a me contacter."}
      </p>

      <div className="flex flex-col gap-4">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="group flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <link.icon className="h-4 w-4 text-primary" />
            <span>{link.label}</span>
            {link.external && (
              <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
            )}
          </a>
        ))}
      </div>

      <div className="mt-16 border-t border-border pt-8">
        <p className="text-xs text-muted-foreground">
          {"Concu et developpe par Fallou DIAW"}
        </p>
      </div>
    </section>
  )
}
