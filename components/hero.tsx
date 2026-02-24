import { Mail, MapPin, Linkedin, Phone } from "lucide-react"

const NAV_ITEMS = [
  { label: "A propos", href: "#about" },
  { label: "Experiences", href: "#experience" },
  { label: "Competences", href: "#skills" },
  { label: "Formation", href: "#education" },
  { label: "Contact", href: "#contact" },
]

export function Hero() {
  return (
    <header className="flex flex-col justify-between py-12 lg:py-24 lg:sticky lg:top-0 lg:h-screen">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground lg:text-5xl text-balance">
          Fallou DIAW
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-primary lg:text-xl">
          Data Analyst & Engineer
        </h2>
        <p className="mt-4 max-w-xs text-muted-foreground leading-relaxed">
          {"Specialiste Power BI | De la collecte a la visualisation, je concois des solutions data fiables et automatisees."}
        </p>

        <nav className="hidden lg:block mt-16" aria-label="Navigation principale">
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group flex items-center gap-3 text-sm font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="h-px w-8 bg-muted-foreground transition-all group-hover:w-16 group-hover:bg-foreground" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex flex-col gap-3 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" />
          <span>Dakar, Senegal</span>
        </div>
        <div className="flex items-center gap-4 mt-2">
          <a
            href="mailto:falloud70@gmail.com"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Envoyer un email"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href="tel:+221784248378"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Appeler"
          >
            <Phone className="h-5 w-5" />
          </a>
          <a
            href="https://linkedin.com/in/diawfallou"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </header>
  )
}
