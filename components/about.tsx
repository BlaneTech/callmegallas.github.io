export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16 lg:py-24">
      <h3 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only mb-8">
        A propos
      </h3>
      <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
        <p>
          {"Professionnel des donnees avec une double competence en "}
          <span className="text-foreground font-medium">{"ingenierie"}</span>
          {" et "}
          <span className="text-foreground font-medium">{"analyse"}</span>
          {". J'ai une experience confirmee dans la gestion, l'automatisation et la valorisation de donnees a grande echelle."}
        </p>
        <p>
          {"A l'aise sur l'ensemble de la chaine de valeur de la donnee \u2014 de la collecte a la visualisation en passant par le traitement \u2014 je concois des "}
          <span className="text-foreground font-medium">{"solutions fiables et automatisees"}</span>
          {" pour faciliter le suivi et la prise de decision."}
        </p>
        <p>
          {"Mon quotidien : centraliser des donnees multi-sources, construire des pipelines ETL robustes, et creer des dashboards interactifs avec "}
          <span className="text-primary font-medium">Power BI</span>
          {", "}
          <span className="text-primary font-medium">Python</span>
          {" et "}
          <span className="text-primary font-medium">SQL</span>
          {"."}
        </p>
      </div>
    </section>
  )
}
