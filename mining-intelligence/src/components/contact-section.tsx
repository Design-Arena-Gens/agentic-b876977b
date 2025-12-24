export function ContactSection() {
  return (
    <section
      id="contact"
      className="rounded-3xl border border-white/10 bg-[rgba(15,22,46,0.88)] p-8 shadow-[var(--shadow)]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr,1fr]">
        <div>
          <h2 className="text-2xl font-semibold text-white">التكامل خلال 6 أسابيع</h2>
          <p className="mt-3 text-sm text-white/60">
            فريقنا الهندسي يدعم الربط مع أنظمة SCADA، التخطيط، والمستودعات اللوجستية لضمان الانتقال السلس نحو
            تشغيل يعتمد على الذكاء الاصطناعي.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-white/70 sm:grid-cols-2">
            <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              ✔️ تكامل مع بيانات الحساسات ومراقبة المعدات.
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              ✔️ إعداد شاشات تحكم في الزمن الحقيقي وتطبيقات ميدانية.
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              ✔️ تدريب الكوادر وتوطين الخوارزميات في الموقع.
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              ✔️ دعم على مدار الساعة وقياس العائد الاستثماري.
            </li>
          </ul>
        </div>
        <form className="rounded-3xl border border-white/10 bg-white/5 px-6 py-6 text-sm text-white/80">
          <p className="text-base font-semibold text-white">طلب عرض توضيحي مباشر</p>
          <p className="mt-1 text-xs text-white/60">
            شاركنا معلوماتك وسنقوم بالاتصال خلال 24 ساعة لتجهيز نموذج بيانات مخصص.
          </p>
          <label className="mt-4 block">
            <span className="text-xs font-semibold text-white/70">الاسم الكامل</span>
            <input
              type="text"
              className="mt-1 w-full rounded-xl border border-white/15 bg-[rgba(7,12,28,0.6)] px-3 py-2 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#4dafff]"
              placeholder="الاسم كما سيظهر في التقارير"
            />
          </label>
          <label className="mt-4 block">
            <span className="text-xs font-semibold text-white/70">البريد الإلكتروني المهني</span>
            <input
              type="email"
              className="mt-1 w-full rounded-xl border border-white/15 bg-[rgba(7,12,28,0.6)] px-3 py-2 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#4dafff]"
              placeholder="example@company.com"
              dir="ltr"
            />
          </label>
          <label className="mt-4 block">
            <span className="text-xs font-semibold text-white/70">أولوية التحسين</span>
            <select
              className="mt-1 w-full rounded-xl border border-white/15 bg-[rgba(7,12,28,0.6)] px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#90ffdc]"
            >
              <option>خفض الانبعاثات</option>
              <option>زيادة الإنتاجية</option>
              <option>سلامة القوى العاملة</option>
              <option>تحسين اللوجستيك</option>
            </select>
          </label>
          <label className="mt-4 block">
            <span className="text-xs font-semibold text-white/70">رسالة مختصرة</span>
            <textarea
              rows={3}
              className="mt-1 w-full rounded-xl border border-white/15 bg-[rgba(7,12,28,0.6)] px-3 py-2 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#4dafff]"
              placeholder="أخبرنا عن التحديات الحالية في منجمك"
            />
          </label>
          <button
            type="submit"
            className="mt-5 w-full rounded-full bg-[linear-gradient(135deg,#4dafff,#90ffdc)] px-6 py-3 text-sm font-bold text-black transition hover:opacity-90"
          >
            إرسال الطلب
          </button>
        </form>
      </div>
    </section>
  );
}
