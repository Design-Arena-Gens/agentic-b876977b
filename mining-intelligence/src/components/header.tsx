import Link from "next/link";

const navigation = [
  { href: "#optimizer", label: "المحاكاة الذاتية" },
  { href: "#insights", label: "لوحة الذكاء" },
  { href: "#operations", label: "التشغيل الميداني" },
  { href: "#sustainability", label: "الاستدامة" },
];

export function Header() {
  return (
    <header className="sticky top-6 z-50 flex items-center justify-between rounded-full border border-white/10 bg-[rgba(15,22,46,0.75)] px-6 py-3 shadow-[var(--shadow)] backdrop-blur-xl">
      <Link href="#" className="flex items-center gap-3 text-white">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#4dafff,#90ffdc)] text-lg font-semibold text-black">
          AI
        </span>
        <span className="hidden text-sm font-medium tracking-wide text-white/80 sm:inline">
          نظام التعدين الذكي
        </span>
      </Link>
      <nav className="hidden items-center gap-4 text-sm font-medium text-white/70 md:flex">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-full px-3 py-1 transition hover:bg-white/10 hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Link
        href="#contact"
        className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 sm:inline-flex"
      >
        حجز جلسة مباشرة
      </Link>
    </header>
  );
}
