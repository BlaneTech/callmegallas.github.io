import Image from "next/image"
import { Mail, Linkedin, Phone, MapPin, ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative flex flex-col items-center text-center">
        <div className="relative mb-8">
          <div className="absolute -inset-2 rounded-full bg-primary/20 blur-md" />
          <Image
            src="/images/profile.png"
            alt="Fallou DIAW"
            width={160}
            height={160}
            className="relative h-32 w-32 rounded-full object-cover ring-2 ring-primary/30 lg:h-40 lg:w-40"
            priority
          />
        </div>

        <div className="flex items-center gap-2 mb-4">
          <MapPin className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Dakar, Senegal
          </span>
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl text-balance">
          Fallou{" "}
          <span className="text-primary">DIAW</span>
        </h1>

        <p className="mt-4 text-lg text-muted-foreground lg:text-xl">
          Data Analyst & Data Engineer
        </p>

        <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground/80">
          {"De la collecte a la visualisation, je concois des solutions data fiables et automatisees pour transformer les donnees brutes en decisions strategiques."}
        </p>

        <div className="mt-8 flex items-center gap-4">
          <a
            href="mailto:falloud70@gmail.com"
            className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:brightness-110"
          >
            <Mail className="h-4 w-4" />
            Me contacter
          </a>
          <a
            href="https://linkedin.com/in/diawfallou"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/50 text-muted-foreground transition-all duration-200 hover:border-primary/30 hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="tel:+221784248378"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/50 text-muted-foreground transition-all duration-200 hover:border-primary/30 hover:text-primary"
            aria-label="Telephone"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-10 flex flex-col items-center gap-2 text-muted-foreground/40 transition-colors hover:text-muted-foreground"
        aria-label="Defiler vers le bas"
      >
        <span className="text-[10px] uppercase tracking-widest">Explorer</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  )
}
