export default function Om() {
  return (
    <main>
      <section className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid grid-cols-1 gap-x-20 gap-y-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-amber-500">Vår historia</p>
              <h1 className="mb-5 font-serif text-4xl font-bold tracking-tight md:text-5xl">Om Wok House</h1>
              <p className="mb-4 text-neutral-400 leading-relaxed">Sedan 2008 har Wok House varit en del av Hässleholms restaurangscen. Vi startade med en enkel idé – att erbjuda autentisk asiatisk mat av hög kvalitet i en varm och inbjudande miljö.</p>
              <p className="mb-4 text-neutral-400 leading-relaxed">Vår rymliga lokal på Första Avenyn rymmer allt från romantiska middagar till stora familjesammankomster. Vi tror på att god mat skapar gemenskap och minnen.</p>
              <p className="text-neutral-400 leading-relaxed">Med ett noggrant utvalt sortiment av viner och ölsorter, och en meny som sträcker sig från klassisk wok till handgjord sushi, finns det något för alla hos oss.</p>
            </div>
            <div className="relative min-h-[400px] overflow-hidden rounded-lg">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800" className="absolute inset-0 h-full w-full object-cover" alt="Wok House interiör" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-900 px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1312px]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-5 font-serif text-3xl font-bold tracking-tight md:text-4xl">Våra specialiteter</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { title: "Mongolisk buffé", desc: "Vår stolthet. Välj dina egna råvaror och såser, och se kockarna tillaga din rätt framför dina ögon. En upplevelse utöver det vanliga.", price: "235 kr" },
              { title: "Lunchbuffé", desc: "Varje vardag och lördag bjuder vi på en generös buffé med asiatiska rätter, sushi, sallad och svensk husmanskost.", price: "Se aktuellt pris" },
              { title: "Sushi", desc: "Handgjord sushi med färska ingredienser. Från klassisk Shake Maki till California Rolls – det finns något för alla.", price: "Från 95 kr" },
            ].map((item, i) => (
              <div key={i} className="rounded-lg border border-neutral-800 p-8">
                <h3 className="mb-2 font-serif text-xl font-bold">{item.title}</h3>
                <p className="mb-4 text-sm text-neutral-400 leading-relaxed">{item.desc}</p>
                <span className="text-amber-500 font-medium">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-5 font-serif text-3xl font-bold tracking-tight md:text-4xl">Välkommen till oss</h2>
          <p className="mb-8 text-neutral-400 leading-relaxed">Vi finns på Första Avenyn 12 i Hässleholm. Boka bord eller kom förbi – vi ser fram emot att välkomna dig!</p>
          <a href="/kontakt" className="rounded-sm bg-amber-700 px-7 py-3 text-base font-semibold text-white transition-all hover:bg-amber-600">Kontakta oss</a>
        </div>
      </section>
    </main>
  );
}