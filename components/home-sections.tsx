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
    <section id="top" className="relative overflow-hidden bg-[#f7f1e7]">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#e8dcc8]/70 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:py-16 md:grid-cols-[1fr_1.05fr] md:gap-14 md:py-20">
        <div className="relative z-10 order-2 md:order-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d9c8ae] bg-[#fffdf9] px-4 py-2 text-xs font-medium text-[#806342]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#65734b]" />
            گردوی اصیل سهرورد · زنجان
          </div>
          <h1 className="mt-7 max-w-xl text-[2.45rem] font-black leading-[1.55] tracking-tight text-[#382719] sm:text-5xl md:text-[3.6rem] md:leading-[1.45]">
            عطر و طعم طبیعت،
            <span className="block text-[#8b6239]">در هر دانه گردو</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-9 text-[#766957] sm:text-base">
            گردو و مغز گردوی باکیفیت از باغ خودمان و باغداران منتخب سهرورد؛ با درجه‌بندی روشن و امکان انتخاب وزن، برای خانه‌های سراسر ایران.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#products" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#55351f] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#55351f]/15 transition hover:-translate-y-0.5 hover:bg-[#735033]">
              دیدن محصولات <span aria-hidden="true" className="mr-2">←</span>
            </a>
            <a href="#quality" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#cdbb9e] bg-[#fffdf9] px-7 py-3.5 text-sm font-bold text-[#55351f] transition hover:bg-[#eee5d7]">
              آشنایی با درجه‌بندی
            </a>
          </div>
          <div className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-x-reverse divide-[#dfd2bf] border-t border-[#dfd2bf] pt-6">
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
              <span className="mt-1 block text-[11px] text-[#8a7b68] sm:text-xs">ارسال سراسری</span>
            </div>
          </div>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-[620px] md:order-2">
          <div className="absolute -inset-3 rounded-[2rem] border border-[#dfd1bb] sm:-inset-5" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] bg-[#dfd1bb] shadow-2xl shadow-[#55351f]/15 sm:rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1769255484429-9e52f3fd69dd?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=85&w=1800"
              alt="کاسه‌ای از گردوهای تازه روی سطح چوبی"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2b1c12]/65 via-transparent to-[#2b1c12]/5" />
            <div className="absolute right-5 top-5 rounded-full border border-white/60 bg-[#fffdf4]/90 px-4 py-2 text-[11px] font-bold text-[#55351f] shadow-sm sm:right-7 sm:top-7">
              طبیعی و خوش‌طعم
            </div>
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white sm:inset-x-8 sm:bottom-8">
              <div>
                <span className="block text-[10px] tracking-[.22em] text-white/75">FROM SAHRORD, ZANJAN</span>
                <strong className="mt-2 block text-xl font-bold sm:text-2xl">از باغ تا خانه</strong>
              </div>
              <span className="rounded-full border border-white/50 bg-black/15 px-3 py-2 text-[10px] backdrop-blur-sm">GERDOO</span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-2 rounded-2xl border border-[#e5d9c7] bg-[#fffdf9] px-4 py-3 shadow-xl sm:-left-5 sm:px-5">
            <span className="block text-[10px] text-[#927b5c]">انتخاب با اطمینان</span>
            <strong className="mt-1 block text-sm text-[#55351f]">درجه‌بندی شفاف کیفیت</strong>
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
