type MenuItem = {
  name: string;
  desc?: string;
  price: string;
};

type MenuCategory = {
  title: string;
  items: MenuItem[];
};

const menuData: MenuCategory[] = [
  {
    title: "Förrätter",
    items: [
      { name: "Vegetariska vårrullar (6 små)", price: "50 kr" },
      { name: "Vårrullar (2 stora)", price: "55 kr" },
      { name: "Kyckling- & champinjonsoppa", price: "55 kr" },
      { name: "Pekingsoppa", price: "60 kr" },
      { name: "Tom Yam Goong soppa", price: "60 kr" },
      { name: "Grönsakssoppa", price: "55 kr" },
    ],
  },
  {
    title: "Sushi",
    items: [
      { name: "Sushi 1", desc: "2 lax, 2 jätteräkor & Shake Maki", price: "135 kr" },
      { name: "Sushi 2", desc: "2 lax, 2 jätteräkor, 1 ägg, 1 surimi & halv Shake Maki", price: "135 kr" },
      { name: "Sushi 3 (Vegetarisk)", desc: "2 tofu, 2 äggrullar, 2 avokado & halv vegetarisk maki", price: "120 kr" },
      { name: "Shake Maki", desc: "Sjögräsrullar med gurka & lax", price: "95 kr" },
      { name: "California Roll", desc: "Surimi, gurka & avokado", price: "95 kr" },
      { name: "Vegetarisk Maki", desc: "Tofu, gurka & avokado", price: "95 kr" },
    ],
  },
  {
    title: "Övriga rätter",
    items: [
      { name: "P2 – Stekt ris", desc: "Med kyckling, fläsk & räkor", price: "140 kr" },
      { name: "T4 – Stekta nudlar", desc: "Med kyckling, biff & räkor", price: "140 kr" },
      { name: "K3 – Nasi Goreng", desc: "Stekt ris med kyckling, fläsk, räkor & curry", price: "140 kr" },
      { name: "3M – 3 små rätter", desc: "Friterade räkor, biff med bambuskott & wokad kyckling med cashewnötter", price: "145 kr" },
      { name: "4M – 4 små rätter", desc: "3 små rätter + friterad fläsk med sötsur sås", price: "155 kr" },
    ],
  },
  {
    title: "Buffé",
    items: [
      { name: "Lunchbuffé", desc: "Vardagar 11–15, lördagar 12–15. Asiatiska varmrätter, sushi, sallad, husmanskost, kaffe & efterrätt.", price: "Se aktuellt pris" },
      { name: "Mongolisk buffé", desc: "Fredagar & lördagar 17–20:30. Välj råvaror och såser – kockarna tillagar framför dig.", price: "235 kr" },
    ],
  },
];

export default function Meny() {
  return (
    <main>
      <section className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1312px]">
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-amber-500">Meny</p>
            <h1 className="mb-5 font-serif text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">Vår meny</h1>
            <p className="text-neutral-400 leading-relaxed">Autentisk asiatisk mat lagad med kärlek. Allergier? Ring oss gärna på 0451 - 820 00.</p>
          </div>
          <div className="space-y-16">
            {menuData.map((category, i) => (
              <div key={i}>
                <h2 className="mb-8 font-serif text-2xl font-bold border-b border-neutral-800 pb-4">{category.title}</h2>
                <div className="space-y-6">
                  {category.items.map((item, j) => (
                    <div key={j} className="flex items-baseline justify-between gap-4">
                      <div>
                        <h3 className="font-medium">{item.name}</h3>
                        {item.desc && <p className="mt-1 text-sm text-neutral-500">{item.desc}</p>}
                      </div>
                      <span className="shrink-0 text-amber-500 font-medium">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-900 px-[5%] py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-5 font-serif text-3xl font-bold tracking-tight md:text-4xl">Vill du beställa?</h2>
          <p className="mb-8 text-neutral-400">Ring oss för att beställa avhämtning eller boka bord.</p>
          <a href="tel:045182000" className="rounded-sm bg-amber-700 px-7 py-3 text-base font-semibold text-white transition-all hover:bg-amber-600">0451 - 820 00</a>
        </div>
      </section>
    </main>
  );
}