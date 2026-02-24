import Image from "next/image"
import { Mail, MapPin, Linkedin, Phone, ArrowDown } from "lucide-react"

const NAV_ITEMS = [
  { label: "A propos", href: "#about" },
  { label: "Parcours", href: "#experience" },
  { label: "Expertise", href: "#skills" },
  { label: "Formation", href: "#education" },
  { label: "Contact", href: "#contact" },
]

export function Hero() {
  return (
    <header className="flex flex-col justify-between py-12 lg:py-24 lg:sticky lg:top-0 lg:h-screen">
      <div>
        <div className="relative mb-8 h-28 w-28 lg:h-36 lg:w-36">
          <div className="absolute -inset-1 rounded-full bg-primary/20" />
          <Image
            src="/images/profile.png"
            alt="Fallou DIAW"
            width={144}
            height={144}
            className="relative rounded-full object-cover ring-2 ring-primary/40"
            priority
          />
        </div>

        <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary mb-3">
          Data Analyst & Engineer
        </p>
        <h1 className="text-4xl font-serif font-semibold tracking-tight text-foreground lg:text-6xl text-balance leading-[1.1]">
          Fallou
          <br />
          <span className="text-primary">DIAW</span>
        </h1>
        <p className="mt-6 max-w-xs text-muted-foreground leading-relaxed text-sm">
          {"De la collecte a la visualisation, je concois des solutions data fiables et automatisees pour transformer les donnees en decisions."}
        </p>

        <nav className="hidden lg:block mt-14" aria-label="Navigation principale">
          <ul className="flex flex-col gap-5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition-all duration-300 hover:text-foreground"
                >
                  <span className="h-px w-6 bg-muted-foreground/40 transition-all duration-300 group-hover:w-14 group-hover:bg-primary" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-primary" />
          <span>Dakar, Senegal</span>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="mailto:falloud70@gmail.com"
            className="text-muted-foreground transition-all duration-300 hover:text-primary hover:-translate-y-0.5"
            aria-label="Envoyer un email"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="tel:+221784248378"
            className="text-muted-foreground transition-all duration-300 hover:text-primary hover:-translate-y-0.5"
            aria-label="Appeler"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href="https://linkedin.com/in/diawfallou"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-all duration-300 hover:text-primary hover:-translate-y-0.5"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
        <a
          href="#about"
          className="mt-4 hidden lg:flex items-center gap-2 text-xs text-muted-foreground/50 animate-bounce"
          aria-label="Defiler vers le bas"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  )
}
