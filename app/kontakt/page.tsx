export default function Kontakt() {
  return (
    <main>
      <section className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-12 lg:gap-x-20">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-amber-500">Kontakt</p>
              <h1 className="mb-5 font-serif text-4xl font-bold tracking-tight md:text-5xl">Hör av dig</h1>
              <p className="mb-8 text-neutral-400 leading-relaxed">Boka bord, beställ avhämtning eller ställ en fråga.</p>
              <form className="grid grid-cols-1 gap-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-neutral-300">Namn</label>
                  <input type="text" className="w-full rounded-sm border border-neutral-700 bg-neutral-900 p-3 text-white outline-none focus:border-amber-600" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-neutral-300">E-post</label>
                  <input type="email" className="w-full rounded-sm border border-neutral-700 bg-neutral-900 p-3 text-white outline-none focus:border-amber-600" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-neutral-300">Meddelande</label>
                  <textarea placeholder="Skriv ditt meddelande..." className="min-h-[180px] w-full rounded-sm border border-neutral-700 bg-neutral-900 p-3 text-white outline-none focus:border-amber-600" />
                </div>
                <button type="submit" className="rounded-sm bg-amber-700 px-7 py-3 text-base font-semibold text-white hover:bg-amber-600">Skicka</button>
              </form>
            </div>
            <div className="flex flex-col gap-8">
              <div className="h-[300px] overflow-hidden rounded-lg md:h-full md:min-h-[400px]">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2222!2d13.7658!3d56.159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTbCsDA5JzMyLjQiTiAxM8KwNDUnNTcuMCJF!5e0!3m2!1ssv!2sse!4v1" className="h-full w-full border-0" allowFullScreen loading="lazy" />
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-lg border border-neutral-800 p-6">
                  <h3 className="mb-1 font-bold">Telefon</h3>
                  <a href="tel:045182000" className="text-sm text-amber-500">0451 - 820 00</a>
                </div>
                <div className="rounded-lg border border-neutral-800 p-6">
                  <h3 className="mb-1 font-bold">Adress</h3>
                  <p className="text-sm text-neutral-400">Första Avenyn 12, 281 31 Hässleholm</p>
                </div>
                <div className="rounded-lg border border-neutral-800 p-6">
                  <h3 className="mb-1 font-bold">Öppettider</h3>
                  <p className="text-sm text-neutral-400">Mån–Tor: 11–21</p>
                  <p className="text-sm text-neutral-400">Fre: 11–22, Lör: 12–22</p>
                </div>
                <div className="rounded-lg border border-neutral-800 p-6">
                  <h3 className="mb-1 font-bold">Avhämtning</h3>
                  <p className="text-sm text-neutral-400">Ring och beställ så förbereder vi din mat.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}