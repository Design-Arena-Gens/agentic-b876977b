const levers = [
  {
    name: "المياه المعاد تدويرها",
    value: "78٪",
    detail: "معالجة ثلاثية المراحل تقلل الاعتماد على المياه الجوفية بمقدار 4.2 مليون م³ سنويًا.",
  },
  {
    name: "البصمة الكربونية",
    value: "-28٪",
    detail: "التكامل مع الطاقة الشمسية وطاقة الرياح يقلص الانبعاثات مقارنة بخط الأساس 2021.",
  },
  {
    name: "معدل السلامة",
    value: "0.14",
    detail: "نظام إنذار مبكر للحوادث المحتملة يقلص معدل الحوادث الجسيمة لكل 200 ألف ساعة عمل.",
  },
];

const roadmap = [
  {
    phase: "المرحلة 01",
    title: "رقمنة الحفر",
    actions: "أجهزة استشعار حفر، ربط حفارات Cat بحوسبة طرفية، نظام مراقبة لحظي.",
  },
  {
    phase: "المرحلة 02",
    title: "أتمتة النقل",
    actions: "تحكم شبه ذاتي للشاحنات، دمج توجيه بالذكاء الاصطناعي، إدارة طاقة هجينة.",
  },
  {
    phase: "المرحلة 03",
    title: "نموذج المنجم الذكي",
    actions: "ツ Twin رقمي، تحسين التوقعات، جدولة ذاتية للصيانة والإنتاج بالتعاون مع الموردين.",
  },
];

export function SustainabilitySection() {
  return (
    <section
      id="sustainability"
      className="rounded-3xl border border-white/10 bg-[rgba(13,20,42,0.9)] p-8 shadow-[var(--shadow)]"
    >
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="flex-1">
          <h2 className="text-2xl font-semibold text-white">استدامة مبنية على البيانات</h2>
          <p className="mt-3 text-sm text-white/70">
            يتم دمج التحليلات التنبؤية مع إدارة الطاقة والمياه عبر لوحة تحكم واحدة لتعزيز الامتثال البيئي وخفض التكاليف.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {levers.map((lever) => (
              <div
                key={lever.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  {lever.name}
                </p>
                <p className="mt-3 text-3xl font-bold text-white">{lever.value}</p>
                <p className="mt-2 text-xs leading-5 text-white/50">{lever.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 rounded-3xl border border-dashed border-white/12 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">خارطة طريق التحول</h3>
          <p className="mt-1 text-xs text-white/60">
            ثلاث مراحل متتالية لتطبيق منصة التعدين الذكي عبر المنجم، المصنع، والميناء.
          </p>
          <ol className="mt-5 space-y-4 text-sm text-white/70">
            {roadmap.map((item) => (
              <li
                key={item.phase}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px]">
                    {item.phase}
                  </span>
                  <span>{item.title}</span>
                </div>
                <p className="mt-3 leading-6 text-white/70">{item.actions}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
