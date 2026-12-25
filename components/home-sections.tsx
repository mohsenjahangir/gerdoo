const products = [
  { name: "گردو با پوست", description: "گردوی تازه از باغ‌های سهرورد، مناسب نگهداری و مصرف روزانه.", tag: "محبوب", visual: "🌰", tone: "from-[#d8c09a] to-[#a77b4e]" },
  { name: "مغز گردو سفید", description: "مغز روشن و یکدست برای پذیرایی و مصرف باکیفیت.", tag: "درجه یک", visual: "◈", tone: "from-[#f1e5cc] to-[#c6a77a]" },
  { name: "مغز گردو معمولی", description: "خوش‌طعم و تازه؛ انتخابی کاربردی برای خانه.", tag: "روزمره", visual: "🥜", tone: "from-[#c7a078] to-[#805337]" },
  { name: "مغز گردو فسنجانی", description: "مناسب آسیاب و پخت یک فسنجان خوش‌عطر و اصیل.", tag: "آشپزی", visual: "🍲", tone: "from-[#b88b60] to-[#68452d]" },
];

const benefits = [
  ["✳", "خاستگاه مشخص", "محصولات باغ خودمان و باغداران منتخب سهرورد"],
  ["✓", "درجه‌بندی شفاف", "انتخاب بر اساس رنگ، یکدستی و میزان شکستگی"],
  ["↗", "ارسال سراسری", "ارسال سفارش‌ها به شهرهای سراسر ایران"],
  ["⚖", "وزن دلخواه", "درخواست وزن متناسب با نیاز شما"],
];

export function HeroSection() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#faf8f3]">
      <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-0 h-[34rem] w-[34rem] rounded-full bg-[#eee4d3]/70 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:pt-16 md:grid-cols-[1.02fr_.98fr] md:gap-8 md:pb-24 md:pt-20">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd1bb] bg-white/70 px-4 py-2 text-xs font-medium text-[#806342] shadow-sm">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#65734b]" />
            خاستگاه گردوی اصیل؛ سهرورد، زنجان
          </div>
          <h1 className="mt-7 max-w-2xl text-[2.55rem] font-black leading-[1.55] tracking-tight text-[#302016] sm:text-5xl md:text-[3.65rem] md:leading-[1.45]">
            طعم اصالت،
            <span className="block text-[#8b6239]">در هر دانه گردو</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-9 text-[#796d5e] sm:text-base">
            گردو و مغز گردوی باکیفیت از باغ خودمان و باغداران منتخب سهرورد؛ با درجه‌بندی شفاف و امکان انتخاب وزن، برای خانه‌های سراسر ایران.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#products" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#55351f] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#55351f]/15 transition hover:-translate-y-0.5 hover:bg-[#735033]">
              مشاهده محصولات <span aria-hidden="true" className="mr-2">←</span>
            </a>
            <a href="#quality" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#cdbb9e] bg-white/60 px-7 py-3.5 text-sm font-bold text-[#55351f] transition hover:bg-[#f0e9dc]">
              راهنمای درجه‌بندی
            </a>
          </div>
          <div className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-x-reverse divide-[#e7ded0] border-t border-[#e7ded0] pt-6">
            <div className="pl-3">
              <strong className="block text-lg font-black text-[#55351f] sm:text-xl">سهرورد</strong>
              <span className="mt-1 block text-[11px] text-[#8a7b68] sm:text-xs">خاستگاه محصولات</span>
            </div>
            <div className="px-4">
              <strong className="block text-lg font-black text-[#55351f] sm:text-xl">۳ درجه</strong>
              <span className="mt-1 block text-[11px] text-[#8a7b68] sm:text-xs">انتخاب کیفیت</span>
            </div>
            <div className="pr-3">
              <strong className="block text-lg font-black text-[#55351f] sm:text-xl">سراسر ایران</strong>
              <span className="mt-1 block text-[11px] text-[#8a7b68] sm:text-xs">محدوده ارسال</span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[530px]">
          <div className="absolute -inset-5 rounded-[2.5rem] border border-[#e5dac8] sm:-inset-7" />
          <div className="relative min-h-[390px] overflow-hidden rounded-[2rem] bg-[#302016] shadow-2xl shadow-[#55351f]/15 sm:min-h-[490px]">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_70%_28%,rgba(201,164,106,0.28),transparent_35%),linear-gradient(145deg,#68452d_0%,#302016_58%,#21170f_100%)]" />
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#d8bd91]/25" />
            <div aria-hidden="true" className="absolute -right-8 top-12 h-56 w-56 rounded-full border border-[#d8bd91]/20" />
            <div className="absolute inset-x-7 top-7 flex items-center justify-between text-[10px] tracking-[.28em] text-[#e8d8bd]/70 sm:inset-x-9 sm:top-9">
              <span>GERDOO</span><span>EST. SAHRORD</span>
            </div>
            <div className="absolute inset-0 flex items-center justify-center px-5 pt-5">
              <svg viewBox="0 0 360 360" role="img" aria-labelledby="walnut-title" className="h-[min(76vw,350px)] w-[min(76vw,350px)] max-w-full drop-shadow-[0_24px_28px_rgba(0,0,0,0.28)]">
                <title id="walnut-title">نقش گرافیکی یک گردوی طبیعی</title>
                <defs>
                  <linearGradient id="walnut-shell" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#d7b17b" />
                    <stop offset=".48" stopColor="#9b6b3f" />
                    <stop offset="1" stopColor="#5a3822" />
                  </linearGradient>
                  <linearGradient id="walnut-light" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#f2dfbd" />
                    <stop offset="1" stopColor="#b98a57" />
                  </linearGradient>
                </defs>
                <path d="M180 48C151 21 112 37 96 66C62 66 40 101 54 133C28 163 48 201 72 211C66 249 99 278 130 267C149 300 178 299 180 272C182 299 211 300 230 267C261 278 294 249 288 211C312 201 332 163 306 133C320 101 298 66 264 66C248 37 209 21 180 48Z" fill="url(#walnut-shell)" stroke="#e4c99e" strokeWidth="3" />
                <path d="M180 53C163 83 165 111 180 132C160 151 151 178 165 201C147 225 151 251 180 272C209 251 213 225 195 201C209 178 200 151 180 132C195 111 197 83 180 53Z" fill="url(#walnut-light)" opacity=".95" />
                <path d="M94 83C119 75 132 93 126 116C111 132 113 151 133 164C118 184 125 205 145 214C132 235 146 253 164 260M266 83C241 75 228 93 234 116C249 132 247 151 227 164C242 184 235 205 215 214C228 235 214 253 196 260" fill="none" stroke="#57361f" strokeWidth="9" strokeLinecap="round" opacity=".7" />
                <path d="M180 57V270M76 137C96 125 108 137 108 154M284 137C264 125 252 137 252 154M89 207C110 194 122 210 119 228M271 207C250 194 238 210 241 228" fill="none" stroke="#f0d8b2" strokeWidth="3" strokeLinecap="round" opacity=".55" />
              </svg>
            </div>
            <div className="absolute bottom-7 right-7 left-7 flex items-end justify-between border-t border-white/15 pt-5 sm:bottom-9 sm:right-9 sm:left-9">
              <div>
                <span className="block text-[10px] tracking-[.2em] text-[#d8bd91]">FROM THE ORCHARDS OF</span>
                <strong className="mt-2 block text-xl font-bold text-[#faf3e8]">سهرورد، زنجان</strong>
              </div>
              <span className="rounded-full border border-[#d8bd91]/40 px-3 py-2 text-[10px] text-[#e8d8bd]">طبیعی · اصیل</span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-2 rounded-2xl border border-[#e8ddc8] bg-white px-4 py-3 shadow-xl sm:-left-5 sm:px-5">
            <span className="block text-[10px] text-[#927b5c]">از باغ تا خانه</span>
            <strong className="mt-1 block text-sm text-[#55351f]">با انتخاب کیفیت دلخواه</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BenefitsSection() {
  return <section className="border-y border-[#e9e1d4] bg-[#f2eee5]"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 px-5 py-9 md:grid-cols-4">{benefits.map(([icon,title,desc])=><div key={title} className="text-center"><span className="text-2xl text-[#8b6239]">{icon}</span><h2 className="mt-3 text-sm font-bold">{title}</h2><p className="mt-2 text-xs leading-6 text-[#817565]">{desc}</p></div>)}</div></section>;
}

export function ProductsSection() {
  return <section id="products" className="mx-auto max-w-7xl px-5 py-20 md:py-24">
    <div className="mb-12 text-center"><span className="text-[10px] font-bold tracking-[.25em] text-[#98764c]">GERDOO COLLECTION</span><h2 className="mt-3 text-3xl font-black">محصولات ما</h2><p className="mt-4 text-sm leading-7 text-[#817565]">محصول مورد نظرتان را انتخاب کنید؛ قیمت و موجودی هر درجه هنگام سفارش اعلام می‌شود.</p></div>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.map((p,i)=><article key={p.name} className="group overflow-hidden rounded-[1.6rem] border border-[#eae2d6] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${p.tone}`}><div className="absolute inset-5 rounded-full border border-white/30"/><div className="absolute inset-10 rounded-full border border-white/20"/><span className="relative text-7xl text-white drop-shadow-lg transition duration-300 group-hover:scale-110">{p.visual}</span><span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-2 text-[10px] font-bold text-[#806342]">{p.tag}</span></div>
      <div className="p-5"><h3 className="text-base font-bold">{p.name}</h3><p className="mt-3 min-h-12 text-xs leading-6 text-[#8a7b68]">{p.description}</p><div className="mt-5 flex items-center justify-between border-t border-[#f0ebe3] pt-4"><span className="text-xs font-bold text-[#8b6239]">استعلام قیمت</span><a href="#contact" className="text-xs font-bold text-[#55351f] hover:underline">درخواست اطلاعات ←</a></div></div>
    </article>)}</div>
  </section>;
}

export function QualitySection() {
  const grades = [{name:"درجه یک",desc:"رنگ روشن‌تر، اندازه و یکدستی بالاتر؛ مناسب انتخاب ممتاز."},{name:"درجه دو",desc:"کیفیت متعادل با تفاوت طبیعی در رنگ و اندازه."},{name:"درجه سه | اقتصادی",desc:"گزینه‌ای اقتصادی برای مصارف روزمره و آشپزی."}];
  return <section id="quality" className="bg-[#55351f] px-5 py-20 text-[#faf8f3]"><div className="mx-auto max-w-7xl text-center"><span className="text-[10px] tracking-[.25em] text-[#d8bd91]">OUR QUALITY</span><h2 className="mt-3 text-3xl font-black">کیفیت، انتخاب شماست</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#e1d5c5]">محصولات بر اساس رنگ، اندازه، یکدستی، میزان شکستگی و تازگی درجه‌بندی می‌شوند.</p><div className="mt-10 grid gap-4 md:grid-cols-3">{grades.map((g,i)=><article key={g.name} className="rounded-2xl border border-white/15 bg-white/[.06] p-7"><span className="text-3xl text-[#d8bd91]">{["✦","✧","◇"][i]}</span><h3 className="mt-3 text-lg font-bold">{g.name}</h3><p className="mt-3 text-xs leading-7 text-[#e1d5c5]">{g.desc}</p></article>)}</div></div></section>;
}

export function StorySection() {
  return <section id="story" className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-24"><div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#e9e0d0] to-[#c9b18d]"><div className="absolute inset-6 rounded-full border border-[#55351f]/20"/><span className="text-8xl text-[#55351f]">♧</span><span className="absolute bottom-7 text-xs font-bold tracking-[.2em] text-[#55351f]">SAHRORD · ZANJAN</span></div><div><span className="text-[10px] font-bold tracking-[.25em] text-[#98764c]">OUR STORY</span><h2 className="mt-3 text-3xl font-black leading-relaxed">داستان ما از سهرورد آغاز می‌شود</h2><p className="mt-5 text-sm leading-9 text-[#796d5e]">GERDOO از علاقه به محصول باکیفیت و اصالت یک منطقه شکل گرفته است. ما محصولات باغ خودمان را در کنار محصولات منتخب باغداران سهرورد عرضه می‌کنیم؛ با تمرکز بر تازگی، شفافیت در کیفیت و احترام به مشتری.</p><p className="mt-4 text-sm font-bold text-[#806342]">از باغ‌های سهرورد تا خانه‌های ایران.</p></div></section>;
}
