import { holidayDates, holidayTitle } from "@/lib/content";

// Encadré mis en avant pour les horaires exceptionnels des fêtes.
export default function HolidayNotice({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <aside
      aria-label={holidayTitle}
      className={`rounded-2xl bg-carrot text-cream ${compact ? "px-4 py-3" : "px-5 py-4 sm:px-6 sm:py-5"} ${className}`}
    >
      <p className={`tracking-[0.2em] uppercase opacity-85 ${compact ? "text-[0.65rem]" : "text-xs"}`}>
        {holidayTitle}
      </p>
      <ul className={`mt-2 ${compact ? "space-y-0.5 text-sm" : "flex flex-col gap-1 font-serif text-2xl sm:flex-row sm:gap-8 sm:text-3xl"}`}>
        {holidayDates.map((d) => (
          <li key={d.date}>
            <span className="font-semibold">{d.date}</span> · {d.status}
          </li>
        ))}
      </ul>
    </aside>
  );
}
