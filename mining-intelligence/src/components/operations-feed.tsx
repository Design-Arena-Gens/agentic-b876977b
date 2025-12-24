const activities = [
  {
    time: "09:20",
    zone: "منطقة الحفر 12",
    title: "ضبط عمق الحفر",
    detail: "تم تعديل عمق الحفر تلقائيًا بمقدار 18 سم استجابة لتقارير استشعار الجيوفيزياء.",
    impact: "توفير 6 دقائق/حفرة",
    tone: "positive",
  },
  {
    time: "10:15",
    zone: "محطة الرَّشح",
    title: "تنبؤ بزيادة درجة الحرارة",
    detail: "الذكاء الاصطناعي يتوقع ارتفاع درجة حرارة المحلول إلى 68°C خلال ساعتين.",
    impact: "إشعار فريق الصيانة الوقائية",
    tone: "alert",
  },
  {
    time: "11:05",
    zone: "أسطول النقل",
    title: "إعادة توزيع الشاحنات",
    detail: "تحليل المسارات يقترح مسارًا مختلطًا يقلل المسافة بنسبة 9٪.",
    impact: "تخفيض استهلاك الديزل 2,1 ألف لتر/يوم",
    tone: "positive",
  },
  {
    time: "12:40",
    zone: "مركز المراقبة",
    title: "انحراف في بيانات السلامة",
    detail: "ارتفاع مؤشرات التعب لطاقم الوردية B إلى 72٪.",
    impact: "تفعيل بروتوكول تبديل وردية مبكر",
    tone: "alert",
  },
];

export function OperationsFeed() {
  return (
    <section
      id="operations"
      className="overflow-hidden rounded-3xl border border-white/10 bg-[rgba(15,22,46,0.85)] shadow-[var(--shadow)]"
    >
      <header className="border-b border-white/10 px-8 py-6">
        <h2 className="text-2xl font-semibold text-white">ذكاء تشغيلي لحظي</h2>
        <p className="mt-2 text-sm text-white/60">
          الأحداث الميدانية يتم تحليلها في غضون 1.4 ثانية لاقتراح ردود فعل مدعومة بالبيانات.
        </p>
      </header>
      <ul className="divide-y divide-white/5">
        {activities.map((activity) => (
          <li
            key={activity.title}
            className="grid grid-cols-[auto,1fr] items-start gap-6 px-8 py-6 hover:bg-white/5"
          >
            <div className="flex min-w-[4.5rem] flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-center text-xs font-semibold text-white/70">
              <span>{activity.time}</span>
              <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.3em]">
                {activity.zone}
              </span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-semibold text-white">{activity.title}</h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    activity.tone === "positive"
                      ? "bg-[#0f5132]/50 text-[#90ffdc]"
                      : "bg-[#5b1b21]/50 text-[#fda4af]"
                  }`}
                >
                  {activity.impact}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-white/70">{activity.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
