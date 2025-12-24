import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-8 pb-16 pt-20 shadow-[var(--shadow)] sm:px-12 sm:pt-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(77,175,255,0.35),transparent_65%)] blur-3xl" />
        <div className="absolute bottom-[-120px] right-[5%] h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(144,255,220,0.28),transparent_70%)] blur-3xl" />
      </div>
      <div className="mx-auto flex max-w-4xl flex-col gap-10 text-center">
        <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm font-medium text-white/80 shadow-inner backdrop-blur">
          منصة التعدين الذكي
          <span className="hidden text-[11px] uppercase tracking-[0.2em] text-white/60 sm:inline">
            Smart Mining Intelligence
          </span>
        </span>
        <h1 className="text-balance text-[clamp(1.8rem,3.2vw,3.5rem)] font-semibold leading-tight text-white">
          تحليلات تنبؤية، مراقبة لحظية، وقرارات ذاتية لتحسين سلاسل إنتاج التعدين من المنجم وحتى الميناء.
        </h1>
        <p className="mx-auto max-w-2xl text-balance text-lg text-white/70 sm:text-xl">
          اربط بيانات الحفر، الطاقة، السلامة، وسلاسل التوريد في لوحة تحكم موحدة مدعومة بالذكاء الاصطناعي للتنبؤ
          بالمخاطر، تقليل التوقف، وتحقيق الاستدامة دون التضحية بالإنتاجية.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#optimizer"
            className="inline-flex min-w-[12rem] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-8 py-3 text-base font-semibold text-black shadow-[0_18px_40px_-22px_rgba(77,175,255,0.8)] transition hover:bg-[#6fc4ff]"
          >
            تجربة خطة ذاتية
          </Link>
          <Link
            href="#insights"
            className="inline-flex min-w-[12rem] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-3 text-base font-semibold text-white transition hover:bg-white/10"
          >
            استعراض لوحة البيانات
          </Link>
        </div>
        <dl className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur"
            >
              <dt className="text-sm text-white/60">{item.title}</dt>
              <dd className="mt-2 text-2xl font-semibold text-white">{item.value}</dd>
              <p className="mt-1 text-xs text-white/60">{item.caption}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const stats = [
  {
    title: "خفض الانبعاثات",
    value: "18٪ أقل",
    caption: "تقليل استهلاك الديزل عبر توصيات الطاقة المتجددة.",
  },
  {
    title: "دقة التنبؤ",
    value: "92.4٪",
    caption: "نماذج تعلم عميق تتوقع أعطال المعدات قبل 7 أيام.",
  },
  {
    title: "وفورات سنوية",
    value: "4.6M $",
    caption: "مكاسب متراكمة في سلسلة القيمة خلال آخر 12 شهرًا.",
  },
];
