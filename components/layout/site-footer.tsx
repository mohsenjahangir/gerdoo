const footerLinks = [
  { href: "#products", label: "محصولات" },
  { href: "#quality", label: "درجه‌بندی کیفیت" },
  { href: "#story", label: "درباره GERDOO" },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-[#302016] text-[#f7f1e7]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-16">
        <div>
          <a href="#top" className="inline-flex items-center gap-3" aria-label="GERDOO، صفحه اصلی">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a46a]/50 bg-[#55351f] text-lg font-semibold">G</span>
            <span className="text-xl font-black tracking-[0.18em]">GERDOO</span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-8 text-[#d0c2ae]">
            گردو و مغز گردو با اصالت سهرورد؛ انتخابی باکیفیت از باغ خودمان و باغداران منتخب منطقه، برای خانه‌های سراسر ایران.
          </p>
          <p className="mt-4 text-xs tracking-wide text-[#c9a46a]">از باغ‌های سهرورد تا خانه‌های ایران</p>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">دسترسی سریع</h2>
          <ul className="mt-5 space-y-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-[#d0c2ae] transition hover:text-white">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">با ما در ارتباط باشید</h2>
          <p className="mt-5 text-sm leading-8 text-[#d0c2ae]">
            خاستگاه محصولات: سهرورد، استان زنجان
            <br />
            ارسال سفارش به سراسر ایران
          </p>
          <a href="#products" className="mt-3 inline-flex text-xs font-semibold text-[#d8bd91] transition hover:text-white">
            مشاهده محصولات و ثبت درخواست <span className="mr-2" aria-hidden="true">←</span>
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-center text-[11px] text-[#b8a995] sm:px-6 md:flex-row md:items-center md:justify-between md:text-right lg:px-8">
          <p>© {new Date().getFullYear()} GERDOO. تمامی حقوق محفوظ است.</p>
          <p>گردوی اصیل سهرورد، با احترام به طبیعت و کیفیت</p>
        </div>
      </div>
    </footer>
  );
}
