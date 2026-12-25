"use client";

import { useState } from "react";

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

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-[#302016] px-4 py-2 text-center text-xs text-[#f7f1e7]">از باغ‌های سهرورد تا خانه‌های ایران</div>
      <header className="sticky top-0 z-40 border-b border-[#e9e1d4] bg-[#faf8f3]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-3" aria-label="GERDOO صفحه اصلی">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#55351f] text-2xl text-white">G</span>
            <span><span className="block text-xl font-black tracking-[.16em] text-[#55351f]">GERDOO</span><span className="block text-[10px] text-[#8a765f]">گردو | اصالت سهرورد</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#products" className="hover:text-[#8b6239]">محصولات</a><a href="#quality" className="hover:text-[#8b6239]">درجه‌بندی</a><a href="#story" className="hover:text-[#8b6239]">داستان ما</a><a href="#contact" className="hover:text-[#8b6239]">ارتباط</a>
          </nav>
          <a href="#products" className="hidden rounded-full bg-[#55351f] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#735033] sm:inline-flex">مشاهده محصولات</a>
          <button type="button" className="rounded-lg border border-[#dfd4c3] px-3 py-2 text-sm md:hidden" aria-expanded={open} aria-label="باز کردن منو" onClick={() => setOpen(!open)}>{open ? "بستن" : "منو"}</button>
        </div>
        {open && <nav className="grid gap-1 border-t border-[#e9e1d4] px-5 py-3 text-sm md:hidden"><a className="py-2" href="#products" onClick={() => setOpen(false)}>محصولات</a><a className="py-2" href="#quality" onClick={() => setOpen(false)}>درجه‌بندی</a><a className="py-2" href="#story" onClick={() => setOpen(false)}>داستان ما</a><a className="py-2" href="#contact" onClick={() => setOpen(false)}>ارتباط با ما</a></nav>}
      </header>
    </>
  );
}

export function HeroSection() {
  return <section id="top" className="relative overflow-hidden">
    <div className="absolute -left-24 top-8 h-80 w-80 rounded-full bg-[#e8ddc8]/50 blur-3xl" />
    <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.05fr_.95fr] md:py-24">
      <div>
        <span className="inline-flex rounded-full border border-[#d8c8ac] px-4 py-2 text-xs text-[#806342]">گردوی اصیل از سهرورد، زنجان</span>
        <h1 className="mt-7 text-4xl font-black leading-[1.65] md:text-6xl">طعم اصالت،<br/><span className="text-[#8b6239]">در هر دانه گردو</span></h1>
        <p className="mt-5 max-w-xl text-sm leading-9 text-[#796d5e] md:text-base">گردو و مغز گردوی باکیفیت از باغ خودمان و باغداران منتخب سهرورد؛ با انتخاب درجه و وزن دلخواه، برای خانه‌های سراسر ایران.</p>
        <div className="mt-8 flex flex-wrap gap-3"><a href="#products" className="rounded-full bg-[#55351f] px-7 py-4 text-sm font-bold text-white hover:bg-[#735033]">دیدن محصولات</a><a href="#story" className="rounded-full border border-[#cdbb9e] px-7 py-4 text-sm font-bold text-[#55351f] hover:bg-[#f0e9dc]">آشنایی با GERDOO</a></div>
        <div className="mt-10 flex gap-8 border-t border-[#e7ded0] pt-6"><div><strong className="block text-xl text-[#55351f]">سهرورد</strong><span className="text-xs text-[#8a7b68]">خاستگاه محصولات</span></div><div><strong className="block text-xl text-[#55351f]">۳ درجه</strong><span className="text-xs text-[#8a7b68]">انتخاب کیفیت</span></div><div><strong className="block text-xl text-[#55351f]">سراسر ایران</strong><span className="text-xs text-[#8a7b68]">محدوده ارسال</span></div></div>
      </div>
      <div className="relative mx-auto flex aspect-square w-full max-w-[490px] items-center justify-center">
        <div className="absolute inset-3 rounded-full border border-[#d8c8ac]"/><div className="absolute inset-12 rounded-full border border-[#e8ddc8]"/><div className="absolute inset-20 rounded-full bg-[#eee4d3]"/>
        <div className="relative flex h-60 w-60 items-center justify-center rounded-full bg-gradient-to-br from-[#a77b4e] via-[#55351f] to-[#302016] shadow-2xl md:h-72 md:w-72"><span className="text-8xl text-[#f4e7d0] md:text-9xl">G</span><span className="absolute bottom-12 text-[10px] tracking-[.3em] text-[#e9d8bd]">FROM SAHRORD</span></div>
        <div className="absolute bottom-10 right-0 rounded-2xl border border-[#e8ddc8] bg-white/95 p-4 shadow-lg"><span className="text-xs text-[#927b5c]">خاستگاه اصالت</span><strong className="mt-1 block text-sm text-[#55351f]">سهرورد، زنجان</strong></div>
        <div className="absolute left-0 top-14 rounded-full bg-[#65734b] px-5 py-3 text-xs font-bold text-white shadow-lg">طبیعی و تازه</div>
      </div>
    </div>
  </section>;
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

export function SiteFooter() {
  return <footer id="contact" className="bg-[#302016] px-5 py-12 text-[#f7f1e7]"><div className="mx-auto grid max-w-7xl gap-9 md:grid-cols-3"><div><div className="text-2xl font-black tracking-[.2em]">GERDOO</div><p className="mt-4 max-w-xs text-sm leading-8 text-[#c9bba7]">گردو و مغز گردو با اصالت سهرورد؛ برای سراسر ایران.</p></div><div><h2 className="font-bold">دسترسی سریع</h2><div className="mt-4 flex flex-col gap-3 text-sm text-[#c9bba7]"><a href="#products">محصولات</a><a href="#story">داستان ما</a><a href="#quality">درجه‌بندی کیفیت</a></div></div><div><h2 className="font-bold">ارتباط با ما</h2><p className="mt-4 text-sm leading-8 text-[#c9bba7]">سهرورد، استان زنجان<br/>راه‌های ارتباطی و ثبت سفارش به‌زودی فعال می‌شوند.</p></div></div><div className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-5 text-center text-xs text-[#aFA08c]">© GERDOO — تمامی حقوق محفوظ است.</div></footer>;
}
