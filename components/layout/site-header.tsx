"use client";

import { useState } from "react";

const navigation = [
  { href: "#products", label: "محصولات" },
  { href: "#quality", label: "درجه‌بندی کیفیت" },
  { href: "#story", label: "داستان GERDOO" },
  { href: "#contact", label: "ارتباط با ما" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a href="#main-content" className="sr-only z-[100] rounded-md bg-[#f7f1e7] px-4 py-3 text-[#302016] focus:not-sr-only focus:fixed focus:right-4 focus:top-4">
        رفتن به محتوای اصلی
      </a>
      <div className="bg-[#302016] text-[#f7f1e7]">
        <p className="mx-auto max-w-7xl px-4 py-2 text-center text-[11px] tracking-wide sm:text-xs">
          از باغ‌های سهرورد تا خانه‌های ایران
        </p>
      </div>

      <header className="sticky top-0 z-50 border-b border-[#e9e1d4] bg-[#faf8f3]/95 shadow-[0_3px_18px_rgba(48,32,22,0.035)] backdrop-blur-md">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="group flex shrink-0 items-center gap-3" aria-label="GERDOO، صفحه اصلی">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a46a]/50 bg-[#55351f] text-lg font-semibold text-[#f7f1e7] shadow-sm transition group-hover:bg-[#6b482d]">
              G
            </span>
            <span className="leading-tight">
              <span className="block text-[19px] font-black tracking-[0.17em] text-[#55351f]">GERDOO</span>
              <span className="mt-1 block text-[10px] tracking-wide text-[#88765f]">گردو | اصالت سهرورد</span>
            </span>
          </a>

          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="relative py-2 text-[13px] font-medium text-[#655746] transition hover:text-[#55351f] after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-[#9b7549] after:transition-transform hover:after:scale-x-100">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <a href="#contact" className="rounded-full border border-[#d9cbb5] px-4 py-2.5 text-xs font-semibold text-[#684a2e] transition hover:border-[#55351f] hover:bg-[#f1eadf]">
              راهنمای سفارش
            </a>
            <a href="#products" className="rounded-full bg-[#55351f] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#6b482d] hover:shadow-md">
              مشاهده محصولات
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd4c3] text-[#55351f] transition hover:bg-[#f0e9dc] lg:hidden"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="text-xl leading-none" aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" aria-label="ناوبری موبایل" className="border-t border-[#e9e1d4] bg-[#faf8f3] px-4 py-3 shadow-lg lg:hidden">
            <div className="mx-auto grid max-w-7xl gap-1">
              {navigation.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm text-[#655746] transition hover:bg-[#f0e9dc] hover:text-[#55351f]">
                  {item.label}
                </a>
              ))}
              <a href="#products" onClick={() => setMenuOpen(false)} className="mt-2 rounded-xl bg-[#55351f] px-4 py-3 text-center text-sm font-bold text-white">
                مشاهده محصولات
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
