const insights = [
  {
    title: "معدل العرقلة في خطوط الطحن",
    value: "1.7٪",
    trend: "+0.4٪ هذا الأسبوع",
    insight: "ارتباط مباشر مع تقلب رطوبة الخام بنسبة 12٪ في منطقة الشمال.",
    tone: "alert",
  },
  {
    title: "توافر المعدات الثقيلة",
    value: "96.3٪",
    trend: "-1.2٪ نتيجة صيانة حفار RH340",
    insight: "الموديل RH340 يحتاج جدولة تشخيصية أعمق قبل موسم الأمطار.",
    tone: "positive",
  },
  {
    title: "كفاءة استهلاك الطاقة",
    value: "82 ك.و/طن",
    trend: "-6٪ مقابل المتوسط السنوي",
    insight: "دمج توربينات الرياح في محطة الشحن الرابعة خفّض الاستهلاك بشكل ملحوظ.",
    tone: "positive",
  },
  {
    title: "مخزون الحواجز الواقية",
    value: "38 ساعة متبقية",
    trend: "حدّ تحذيري",
    insight: "مطلوب إعادة تزويد فوري قبل رحلة النقل القادمة من الميناء.",
    tone: "alert",
  },
];

export function InsightsGrid() {
  return (
    <section
      id="insights"
      className="grid grid-cols-1 gap-5 md:grid-cols-2"
      aria-labelledby="insights-heading"
    >
      <header className="md:col-span-2">
        <h2 id="insights-heading" className="text-2xl font-semibold text-white">
          المقاييس الأساسية في الزمن الحقيقي
        </h2>
        <p className="mt-2 text-sm text-white/60">
          محرك الذكاء يراقب أكثر من 120 مدخلًا تشغيلًا ويربطها بنماذج تنبؤية لتوفير رؤية تشغيلية شاملة.
        </p>
      </header>
      {insights.map((item) => (
        <article
          key={item.title}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[rgba(15,22,46,0.85)] px-6 py-6 shadow-[var(--shadow)] transition hover:translate-y-[-2px]"
        >
          <div
            className={`absolute inset-x-0 top-0 h-1.5 ${
              item.tone === "positive" ? "bg-gradient-to-r from-[#34d399] to-[#6fffb7]" : "bg-gradient-to-r from-[#f97316] via-[#fb7185] to-[#facc15]"
            }`}
          />
          <div className="pt-4">
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-4 text-3xl font-bold text-white">{item.value}</p>
            <p
              className={`mt-1 text-xs font-medium ${
                item.tone === "positive" ? "text-[#6fffb7]" : "text-[#fda4af]"
              }`}
            >
              {item.trend}
            </p>
            <p className="mt-5 text-sm leading-6 text-white/70">{item.insight}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
