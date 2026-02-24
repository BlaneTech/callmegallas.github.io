export function About() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-sm text-primary">01</span>
          <h2 className="text-sm font-medium uppercase tracking-widest text-foreground">
            A propos
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-xl font-medium leading-relaxed text-foreground lg:text-2xl text-balance">
            {"Professionnel des donnees, je construis le pont entre les chiffres bruts et les decisions strategiques."}
          </p>
          <p className="text-muted-foreground leading-relaxed">
            {"Avec une double competence en "}
            <span className="text-foreground">{"ingenierie"}</span>
            {" et "}
            <span className="text-foreground">{"analyse de donnees"}</span>
            {", j'ai une experience confirmee dans la gestion, l'automatisation et la valorisation de donnees a grande echelle."}
          </p>
          <p className="text-muted-foreground leading-relaxed">
            {"A l'aise sur l'ensemble de la chaine de valeur de la donnee \u2014 de la collecte a la visualisation en passant par le traitement \u2014 je concois des solutions fiables et automatisees pour faciliter le suivi et la prise de decision."}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-12">
          <div className="flex flex-col items-center text-center">
            <span className="text-3xl font-bold text-primary lg:text-4xl">3+</span>
            <span className="mt-2 text-xs text-muted-foreground uppercase tracking-wider">
              {"Annees d'exp."}
            </span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-3xl font-bold text-primary lg:text-4xl">10+</span>
            <span className="mt-2 text-xs text-muted-foreground uppercase tracking-wider">
              Outils
            </span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-3xl font-bold text-primary lg:text-4xl">3</span>
            <span className="mt-2 text-xs text-muted-foreground uppercase tracking-wider">
              Entreprises
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
