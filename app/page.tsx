export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-center justify-center px-[5%]">
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-amber-500">Sedan 2008</p>
          <h1 className="mb-6 font-serif text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">Wok House</h1>
          <p className="mb-8 text-lg text-neutral-300 leading-relaxed">Den bästa asiatiska upplevelsen i Hässleholm. Lunchbuffé, mongolisk buffé och sushi – för alla som gillar god mat.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="/meny" className="rounded-sm bg-amber-700 px-7 py-3 text-base font-semibold text-white transition-all hover:bg-amber-600">Se vår meny</a>
            <a href="/kontakt" className="rounded-sm border border-neutral-600 px-7 py-3 text-base font-semibold text-white transition-all hover:border-white">Boka bord</a>
          </div>
        </div>
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1555126634-323283e090fa?w=1400" className="h-full w-full object-cover" alt="Asiatisk mat" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/40" />
        </div>
      </section>

      {/* Höjdpunkter */}
      <section className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1312px]">
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-amber-500">Vårt utbud</p>
            <h2 className="mb-5 font-serif text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">Något för alla smaker</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                title: "Lunchbuffé",
                desc: "Vardagar 11–15 och lördagar 12–15. Välj fritt mellan asiatiska varmrätter, sushi, sallad och svensk husmanskost. Kaffe och efterrätt ingår.",
                img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
              },
              {
                title: "Mongolisk buffé",
                desc: "Fredagar och lördagar 17–20:30. Plocka dina råvaror och såser – våra kockar tillagar allt framför dig. 235 kr per person.",
                img: "https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?w=600",
              },
              {
                title: "Sushi & À la carte",
                desc: "Handgjord sushi, klassiska asiatiska rätter och vårrullar. Avnjut på plats eller beställ för avhämtning.",
                img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600",
              },
            ].map((item, i) => (
              <div key={i} className="group overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900">
                <div className="h-56 overflow-hidden">
                  <img src={item.img} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="mb-2 font-serif text-xl font-bold">{item.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Om oss */}
      <section className="bg-neutral-900 px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid grid-cols-1 gap-x-20 gap-y-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-amber-500">Vår historia</p>
              <h2 className="mb-5 font-serif text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">En del av Hässleholm sedan 2008</h2>
              <p className="mb-4 text-neutral-400 leading-relaxed">Wok House grundades med en enkel vision – att erbjuda Hässleholms invånare autentisk asiatisk mat i en varm och välkomnande miljö.</p>
              <p className="mb-8 text-neutral-400 leading-relaxed">Vår rymliga och mysiga restauranglokal på Första Avenyn erbjuder det perfekta stället att koppla av med familj, vänner och kollegor. Vi har ett noggrant utvalt sortiment av viner och ölsorter som kompletterar maten.</p>
              <a href="/om" className="inline-flex items-center text-amber-500 font-medium hover:text-amber-400 transition-colors">
                Läs mer om oss
                <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="relative min-h-[400px] overflow-hidden rounded-lg">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800" className="absolute inset-0 h-full w-full object-cover" alt="Restaurangens interiör" />
            </div>
          </div>
        </div>
      </section>

      {/* Öppettider */}
      <section className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-amber-500">Välkommen in</p>
              <h2 className="mb-8 font-serif text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">Öppettider</h2>
              <div className="space-y-4">
                {[
                  { day: "Måndag – Torsdag", hours: "11:00 – 21:00" },
                  { day: "Fredag", hours: "11:00 – 22:00" },
                  { day: "Lördag", hours: "12:00 – 22:00" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-neutral-800 pb-4">
                    <span className="text-neutral-300">{item.day}</span>
                    <span className="font-medium">{item.hours}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-neutral-500">OBS! Mellanstängt 15:00 – 17:00 varje dag.</p>
              <p className="mt-2 text-sm text-neutral-500">Mongolisk buffé: fredagar & lördagar 17:00 – 20:30 (235 kr)</p>
            </div>
            <div className="relative min-h-[400px] overflow-hidden rounded-lg">
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800" className="absolute inset-0 h-full w-full object-cover" alt="Mat" />
            </div>
          </div>
        </div>
      </section>

      {/* Recensioner */}
      <section className="bg-neutral-900 px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1312px]">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-amber-500">Recensioner</p>
            <h2 className="font-serif text-3xl font-bold tracking-tight md:text-4xl">Vad våra gäster säger</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { text: "En trevlig och familjevänlig restaurang! Ett måste om man vill ha en trevlig kväll i Hässleholm.", author: "Restaurangportalen" },
              { text: "Mycket god mat och bra service. Man känner sig verkligen välkommen.", author: "Restaurangportalen" },
              { text: "Otroligt god mat, stora portioner och bra personal.", author: "Restaurangportalen" },
            ].map((review, i) => (
              <div key={i} className="rounded-lg border border-neutral-800 bg-neutral-950 p-8">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="h-5 w-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-4 text-neutral-300 italic leading-relaxed">"{review.text}"</p>
                <p className="text-sm text-neutral-500">– {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-5 font-serif text-3xl font-bold tracking-tight md:text-4xl">Boka bord eller beställ mat</h2>
          <p className="mb-8 text-neutral-400 leading-relaxed">Ring oss på 0451 - 820 00 eller besök oss på Första Avenyn 12 i Hässleholm.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="tel:045182000" className="rounded-sm bg-amber-700 px-7 py-3 text-base font-semibold text-white transition-all hover:bg-amber-600">Ring oss</a>
            <a href="/meny" className="rounded-sm border border-neutral-600 px-7 py-3 text-base font-semibold text-white transition-all hover:border-white">Se menyn</a>
          </div>
        </div>
      </section>
    </main>
  );
}