const ITEMS = [
  "Yönetim Bilişim Sistemleri",
  "Yazılım & Teknoloji",
  "Veri Analitiği",
  "İş Zekası",
  "Kariyer Zirveleri",
  "Öğrenci Projeleri",
  "YBS Dergi",
  "Mezun Ağı",
];

export default function MarqueeStrip() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="w-full overflow-hidden bg-red-700 text-white py-3 border-y border-red-800 select-none">
      <div className="animate-marquee">
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 px-4 text-xs sm:text-sm font-semibold tracking-wider uppercase whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
