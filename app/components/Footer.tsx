export const Footer = () => {
  return (
    <footer className="bg-neutral-950 px-[5%] py-12 md:py-16">
      <div className="mx-auto max-w-[1312px]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 font-serif text-xl text-white">Wok House</h3>
            <p className="text-neutral-400 leading-relaxed">En mysig restaurang i Hässleholm med asiatisk mat sedan 2008.</p>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-white">Öppettider</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li className="flex justify-between"><span>Måndag – Torsdag</span><span>11:00 – 21:00</span></li>
              <li className="flex justify-between"><span>Fredag</span><span>11:00 – 22:00</span></li>
              <li className="flex justify-between"><span>Lördag</span><span>12:00 – 22:00</span></li>
              <li className="text-xs text-neutral-500 pt-1">Mellanstängt 15:00 – 17:00 varje dag</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold text-white">Kontakt</h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>Första Avenyn 12, 281 31 Hässleholm</li>
              <li><a href="tel:045182000" className="hover:text-white">0451 - 820 00</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-neutral-800 pt-8 text-center text-sm text-neutral-600">
          © 2025 Wok House. Alla rättigheter förbehållna.
        </div>
      </div>
    </footer>
  );
};