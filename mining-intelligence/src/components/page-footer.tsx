export function PageFooter() {
  return (
    <footer className="mt-12 rounded-3xl border border-white/10 bg-[rgba(10,16,36,0.9)] px-6 py-5 text-xs text-white/60">
      <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-right">
        <p>
          © {new Date().getFullYear()} منصة التعدين الذكي — تحليل تنبؤي وتشغيل ذاتي مدعوم بالذكاء الاصطناعي.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] uppercase tracking-[0.3em]">
          <span>بيانات آمنة</span>
          <span>تكامل فوري</span>
          <span>استدامة</span>
        </div>
      </div>
    </footer>
  );
}
