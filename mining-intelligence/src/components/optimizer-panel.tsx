'use client';

import { useMemo, useState } from "react";

type ScenarioKey = "low" | "balanced" | "aggressive";

const scenarioPresets: Record<
  ScenarioKey,
  { oreGrade: number; renewables: number; automation: number }
> = {
  low: { oreGrade: 62, renewables: 22, automation: 45 },
  balanced: { oreGrade: 65, renewables: 35, automation: 68 },
  aggressive: { oreGrade: 68, renewables: 55, automation: 90 },
};

const scenarioLabels: Record<ScenarioKey, string> = {
  low: "تشغيل محفوف بالمخاطر",
  balanced: "تشغيل متوازن",
  aggressive: "تحول ذاتي بالكامل",
};

export function OptimizerPanel() {
  const [oreGrade, setOreGrade] = useState(65);
  const [renewables, setRenewables] = useState(35);
  const [automation, setAutomation] = useState(68);

  const forecast = useMemo(() => {
    const throughput = oreGrade * 1.8 + automation * 0.9;
    const co2 = 420 - renewables * 3.1 - automation * 0.6;
    const recovery = 72 + oreGrade * 0.28 + automation * 0.1;
    const costPerTon = 18 - automation * 0.04 - renewables * 0.02 + (70 - oreGrade) * 0.09;

    return {
      throughput: Math.round(throughput),
      co2: Math.max(120, Math.round(co2)),
      recovery: Math.min(96, Number(recovery.toFixed(1))),
      costPerTon: Math.max(9.6, Number(costPerTon.toFixed(2))),
      roi: (automation * 0.28 + renewables * 0.22 + oreGrade * 0.45).toFixed(1),
    };
  }, [automation, oreGrade, renewables]);

  const applyPreset = (key: ScenarioKey) => {
    const preset = scenarioPresets[key];
    setOreGrade(preset.oreGrade);
    setRenewables(preset.renewables);
    setAutomation(preset.automation);
  };

  return (
    <section
      id="optimizer"
      className="overflow-hidden rounded-3xl border border-white/10 bg-[rgba(15,22,46,0.9)] shadow-[var(--shadow)]"
      aria-labelledby="optimizer-heading"
    >
      <div className="border-b border-white/10 px-8 py-7">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 id="optimizer-heading" className="text-2xl font-semibold text-white">
              محاكاة ذاتية لتحسين الإنتاج
            </h2>
            <p className="mt-1 text-sm text-white/60">
              قم بتعديل المتغيرات لمعرفة التأثير اللحظي على الإنتاجية، الانبعاثات، وتكلفة الطن الواحدة.
            </p>
          </div>
          <div className="flex gap-2 text-xs font-semibold text-white/80">
            {(Object.keys(scenarioPresets) as ScenarioKey[]).map((scenario) => (
              <button
                key={scenario}
                onClick={() => applyPreset(scenario)}
                className="rounded-full border border-white/15 bg-white/10 px-4 py-2 transition hover:bg-white/20"
              >
                {scenarioLabels[scenario]}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
        <div className="border-b border-white/10 px-8 py-8 md:border-b-0 md:border-e">
          <h3 className="text-lg font-semibold text-white">مدخلات التشغيل</h3>
          <div className="mt-6 space-y-6">
            <InputSlider
              label="نسبة خام الحديد الممتاز (Fe)"
              value={oreGrade}
              onChange={setOreGrade}
              min={58}
              max={72}
              suffix="%"
            />
            <InputSlider
              label="الطاقة المتجددة في المزيج التشغيلي"
              value={renewables}
              onChange={setRenewables}
              min={10}
              max={70}
              suffix="%"
            />
            <InputSlider
              label="أتمتة المعدات الميدانية"
              value={automation}
              onChange={setAutomation}
              min={20}
              max={100}
              suffix="%"
            />
          </div>
          <p className="mt-6 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-xs leading-5 text-white/70">
            توصية سريعة: تشير النماذج إلى أن {renewables >= 40 ? "مستوى الطاقة الحالي مستدام" : "زيادة الطاقة المتجددة إلى 40٪"}
            مع الحفاظ على درجة خام {oreGrade}% سيعزز مؤشر الاستدامة بنسبة 12٪ خلال الربع القادم.
          </p>
        </div>
        <div className="px-8 py-8">
          <h3 className="text-lg font-semibold text-white">التوقعات في الزمن الحقيقي</h3>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <MetricCard
              label="معدل الإنتاج"
              value={`${forecast.throughput} ألف طن/يوم`}
              hint="يشمل الحفر، النقل، والمعالجة."
            />
            <MetricCard
              label="انبعاثات ثاني أكسيد الكربون"
              value={`${forecast.co2} طن/اليوم`}
              hint="مقارنة خط الأساس 2023."
              tone="alert"
            />
            <MetricCard
              label="نسبة الاسترداد"
              value={`${forecast.recovery}٪`}
              hint="استرجاع المادة الخام في وحدات التعويم."
            />
            <MetricCard
              label="التكلفة لكل طن"
              value={`${forecast.costPerTon} $`}
              hint="تكلفة شاملة بما في ذلك الطاقة والصيانة."
            />
          </div>
          <div className="mt-7 rounded-3xl border border-white/10 bg-white/5 px-5 py-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-white/60">العائد المتوقع بعد 6 أشهر</p>
                <p className="mt-2 text-3xl font-bold text-white">
                  {forecast.roi}% <span className="text-xs font-medium text-white/50">ROI</span>
                </p>
              </div>
              <div className="flex w-full flex-1 flex-col gap-2 text-xs text-white/60 sm:w-auto">
                <ProgressBar label="تحسين السلامة" value={automation * 0.6} tone="positive" />
                <ProgressBar label="كفاءة الطاقة" value={renewables * 1.1} tone="positive" />
                <ProgressBar label="الجاهزية اللوجستية" value={oreGrade * 0.9} tone="warning" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type ProgressTone = "positive" | "warning";

function ProgressBar({
  label,
  value,
  tone = "positive",
}: {
  label: string;
  value: number;
  tone?: ProgressTone;
}) {
  const width = Math.min(100, Math.round(value));
  const color =
    tone === "positive"
      ? "bg-gradient-to-r from-[#34d399] via-[#55f4c4] to-[#90ffdc]"
      : "bg-gradient-to-r from-[#f97316] to-[#fb7185]";

  return (
    <div>
      <p className="mb-1 inline-flex w-full items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
        {label}
        <span>{width}%</span>
      </p>
      <div className="h-2.5 rounded-full bg-white/10">
        <div className={`h-2.5 rounded-full ${color}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  hint,
  tone = "neutral",
}: {
  label: string;
  value: string;
  hint: string;
  tone?: "neutral" | "alert";
}) {
  const accent =
    tone === "alert"
      ? "bg-gradient-to-r from-[#fb7185] via-[#f97316] to-[#facc15]"
      : "bg-gradient-to-r from-[#4dafff] via-[#6fc4ff] to-[#90ffdc]";

  return (
    <div className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-white/5 p-5">
      <span className={`h-1 w-16 rounded-full ${accent}`} />
      <p className="text-sm font-semibold text-white/70">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-xs text-white/50">{hint}</p>
    </div>
  );
}

function InputSlider({
  label,
  suffix,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  suffix?: string;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block text-sm">
      <div className="flex items-center justify-between text-white/70">
        <span>{label}</span>
        <span className="text-white">
          {value}
          {suffix ? ` ${suffix}` : ""}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 h-2 w-full appearance-none rounded-full bg-white/10 accent-[#4dafff]"
      />
      <div className="mt-1 flex justify-between text-[11px] text-white/40">
        <span>
          {min}
          {suffix ?? ""}
        </span>
        <span>
          {max}
          {suffix ?? ""}
        </span>
      </div>
    </label>
  );
}
