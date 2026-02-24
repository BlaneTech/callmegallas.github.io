export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16 lg:py-24">
      <div className="flex items-center gap-4 mb-10 lg:hidden">
        <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
          A propos
        </h3>
        <div className="flex-1 h-px bg-border" />
      </div>

      <h3 className="sr-only lg:not-sr-only text-xs font-medium uppercase tracking-[0.2em] text-primary mb-10 hidden lg:flex items-center gap-4">
        <span>01</span>
        <span className="h-px w-8 bg-primary/30" />
        <span>A propos</span>
      </h3>

      <div className="flex flex-col gap-5 text-muted-foreground leading-relaxed">
        <p className="text-lg lg:text-xl font-serif text-foreground leading-relaxed">
          {"Professionnel des donnees, je construis le pont entre les chiffres bruts et les decisions strategiques."}
        </p>
        <p>
          {"Avec une double competence en "}
          <span className="text-foreground font-medium">{"ingenierie"}</span>
          {" et "}
          <span className="text-foreground font-medium">{"analyse de donnees"}</span>
          {", j'ai une experience confirmee dans la gestion, l'automatisation et la valorisation de donnees a grande echelle."}
        </p>
        <p>
          {"A l'aise sur l'ensemble de la chaine de valeur de la donnee \u2014 de la collecte a la visualisation en passant par le traitement \u2014 je concois des solutions fiables et automatisees pour faciliter le suivi et la prise de decision."}
        </p>

        <div className="mt-4 grid grid-cols-3 gap-6">
          <div className="flex flex-col">
            <span className="text-2xl lg:text-3xl font-serif font-semibold text-primary">3+</span>
            <span className="text-xs text-muted-foreground mt-1">{"Annees d'experience"}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl lg:text-3xl font-serif font-semibold text-primary">10+</span>
            <span className="text-xs text-muted-foreground mt-1">Outils maitrises</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl lg:text-3xl font-serif font-semibold text-primary">3</span>
            <span className="text-xs text-muted-foreground mt-1">Entreprises</span>
          </div>
        </div>
      </div>
    </section>
  )
}
