
const products = [
  {
    name: "گردو با پوست",
    description: "گردوی تازه و باکیفیت از باغ‌های سهرورد",
    price: "استعلام قیمت",
    icon: "🌰",
    tag: "محصول محبوب",
  },
  {
    name: "مغز گردو سفید",
    description: "رنگ روشن، یکدست و کیفیت ممتاز",
    price: "استعلام قیمت",
    icon: "🤍",
    tag: "درجه یک",
  },
  {
    name: "مغز گردو معمولی",
    description: "تازه، خوش‌طعم و مناسب مصرف روزانه",
    price: "استعلام قیمت",
    icon: "🥜",
    tag: "تازه و طبیعی",
  },
  {
    name: "مغز گردو مخصوص فسنجان",
    description: "انتخابی عالی برای یک فسنجان اصیل",
    price: "استعلام قیمت",
    icon: "🍲",
    tag: "مناسب آشپزی",
  },
];

const benefits = [
  ["🌳", "خاستگاه سهرورد", "از باغ خودمان و باغداران منطقه"],
  ["✓", "تضمین کیفیت", "مطابق مشخصات اعلام‌شده محصول"],
  ["📦", "ارسال به سراسر ایران", "با پست پیشتاز و تیپاکس"],
  ["⚖️", "خرید به وزن دلخواه", "انتخاب وزن متناسب با نیاز شما"],
];

export default function Home() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#FAF8F3] text-[#352719]">
      {/* Announcement */}
      <div className="bg-[#55351F] px-4 py-2 text-center text-xs text-[#F7F1E7]">
        از باغ‌های سهرورد تا خانه‌های ایران
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#E9E1D4] bg-[#FAF8F3]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#55351F] text-2xl">
              🌰
            </div>
            <div>
              <div className="text-2xl font-black tracking-[0.12em] text-[#55351F]">
                GERDOO
              </div>
              <div className="text-[10px] tracking-wider text-[#8A765F]">
                گردو | اصالت سهرورد
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#" className="transition hover:text-[#9A7546]">صفحه اصلی</a>
            <a href="#products" className="transition hover:text-[#9A7546]">محصولات</a>
            <a href="#story" className="transition hover:text-[#9A7546]">داستان ما</a>
            <a href="#quality" className="transition hover:text-[#9A7546]">تضمین کیفیت</a>
            <a href="#contact" className="transition hover:text-[#9A7546]">تماس با ما</a>
          </nav>

          <a
            href="#products"
            className="rounded-full bg-[#55351F] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#735033]"
          >
            مشاهده محصولات
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -left-32 -top-20 h-96 w-96 rounded-full bg-[#E8DDC8]/40 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div className="relative z-10">
            <span className="inline-block rounded-full border border-[#D8C8AC] px-4 py-2 text-xs font-medium text-[#806342]">
              از دل طبیعت سهرورد
            </span>

            <h1 className="mt-7 text-4xl font-black leading-[1.7] md:text-6xl">
              طعم اصالت،
              <br />
              <span className="text-[#8B6239]">در هر دانه گردو</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-9 text-[#796D5E]">
              گردوی تازه و مغز گردوی باکیفیت، از باغ خودمان و باغداران
              سهرورد؛ با انتخاب کیفیت و وزن دلخواه، برای خانه‌های سراسر ایران.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-full bg-[#55351F] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#735033]"
              >
                خرید محصولات
              </a>
              <a
                href="#story"
                className="rounded-full border border-[#CDBB9E] px-8 py-4 text-sm font-bold text-[#55351F] transition hover:bg-[#F0E9DC]"
              >
                داستان GERDOO
              </a>
            </div>

            <div className="mt-12 flex gap-10 border-t border-[#E7DED0] pt-7">
              <div>
                <div className="text-2xl font-black text-[#55351F]">سهرورد</div>
                <div className="mt-1 text-xs text-[#8A7B68]">خاستگاه محصولات</div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#55351F]">۳ درجه</div>
                <div className="mt-1 text-xs text-[#8A7B68]">انتخاب کیفیت</div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#55351F]">ایران</div>
                <div className="mt-1 text-xs text-[#8A7B68]">محدوده ارسال</div>
              </div>
            </div>
          </div>

          {/* Visual hero artwork */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center">
            <div className="absolute inset-5 rounded-full border border-[#DCCDB5]" />
            <div className="absolute inset-12 rounded-full border border-[#E8DDC8]" />
            <div className="absolute inset-20 rounded-full bg-[#EDE4D5]" />
            <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-gradient-to-br from-[#88603B] via-[#55351F] to-[#302016] shadow-2xl md:h-72 md:w-72">
              <span className="text-[125px] drop-shadow-lg">🌰</span>
            </div>
            <div className="absolute bottom-12 right-0 rounded-2xl border border-[#E8DDC8] bg-white/90 p-4 shadow-lg">
              <div className="text-xs text-[#927B5C]">خاستگاه اصالت</div>
              <div className="mt-1 font-bold text-[#55351F]">سهرورد، زنجان</div>
            </div>
            <div className="absolute left-0 top-16 rounded-2xl bg-[#65734B] px-5 py-3 text-sm font-bold text-white shadow-lg">
              طبیعی و تازه
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-[#E9E1D4] bg-[#F2EEE5]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
          {benefits.map(([icon, title, description]) => (
            <div key={title} className="text-center">
              <div className="text-2xl">{icon}</div>
              <h3 className="mt-3 text-sm font-bold">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-[#817565]">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="mx-auto max-w-7xl px-5 py-24">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold tracking-widest text-[#98764C]">GERDOO COLLECTION</span>
          <h2 className="mt-4 text-3xl font-black">محصولات ما</h2>
          <p className="mt-4 text-sm leading-7 text-[#817565]">
            کیفیت مورد نظرتان را انتخاب کنید و به اندازه نیازتان سفارش دهید.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-3xl border border-[#EAE2D6] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative flex h-52 items-center justify-center bg-[#F0E9DC]">
                <span className="text-8xl transition duration-300 group-hover:scale-110">
                  {product.icon}
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-2 text-[10px] font-bold text-[#806342]">
                  {product.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{product.name}</h3>
                <p className="mt-3 min-h-12 text-xs leading-6 text-[#8A7B68]">
                  {product.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#F0EBE3] pt-5">
                  <span className="text-sm font-bold text-[#8B6239]">{product.price}</span>
                  <a href="#contact" className="text-xs font-bold text-[#55351F] hover:underline">
                    جزئیات ←
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quality */}
      <section id="quality" className="bg-[#55351F] px-5 py-20 text-[#FAF8F3]">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs tracking-widest text-[#D8BD91]">OUR QUALITY</span>
          <h2 className="mt-4 text-3xl font-black">کیفیت، انتخاب شماست</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#E1D5C5]">
            محصولات GERDOO بر اساس رنگ، اندازه، یکدستی، میزان شکستگی و تازگی
            در سه درجه کیفی عرضه می‌شوند.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {["درجه یک", "درجه دو", "درجه سه | اقتصادی"].map((grade, index) => (
              <div key={grade} className="rounded-2xl border border-white/20 bg-white/5 p-8">
                <div className="text-3xl text-[#D8BD91]">{["✦", "✧", "◇"][index]}</div>
                <h3 className="mt-4 text-xl font-bold">{grade}</h3>
                <p className="mt-3 text-xs leading-7 text-[#E1D5C5]">
                  مشخصات، تصاویر واقعی و قیمت مستقل برای هر درجه.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2">
        <div className="flex aspect-[4/3] items-center justify-center rounded-3xl bg-[#E9E0D0]">
          <span className="text-9xl">🌳</span>
        </div>
        <div>
          <span className="text-xs font-bold tracking-widest text-[#98764C]">OUR STORY</span>
          <h2 className="mt-4 text-3xl font-black leading-relaxed">
            داستان ما از سهرورد آغاز می‌شود
          </h2>
          <p className="mt-6 text-sm leading-9 text-[#796D5E]">
            GERDOO از علاقه به محصول باکیفیت و اصالت یک منطقه شکل گرفته است.
            ما محصولات باغ خودمان را در کنار محصولات منتخب باغداران سهرورد
            عرضه می‌کنیم؛ با تمرکز بر تازگی، شفافیت در کیفیت و احترام به مشتری.
          </p>
          <p className="mt-4 text-sm font-bold text-[#806342]">
            از باغ‌های سهرورد تا خانه‌های ایران.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#302016] px-5 py-14 text-[#F7F1E7]">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <div className="text-3xl font-black tracking-widest">GERDOO</div>
            <p className="mt-4 text-sm leading-8 text-[#C9BBA7]">
              گردو و مغز گردو با اصالت سهرورد؛ برای سراسر ایران.
            </p>
          </div>
          <div>
            <h3 className="font-bold">دسترسی سریع</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#C9BBA7]">
              <a href="#products">محصولات</a>
              <a href="#story">داستان ما</a>
              <a href="#quality">تضمین کیفیت</a>
            </div>
          </div>
          <div>
            <h3 className="font-bold">ارتباط با ما</h3>
            <p className="mt-5 text-sm leading-8 text-[#C9BBA7]">
              سهرورد، استان زنجان
              <br />
              تلفن و شبکه‌های اجتماعی به‌زودی
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-white/15 pt-6 text-center text-xs text-[#AFA08C]">
          © GERDOO — تمامی حقوق محفوظ است.
        </div>
      </footer>
    </main>
  );
}
