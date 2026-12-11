import { cartes, external, holidayDates, holidayTitle } from "@/lib/content";

const holidayMenu = cartes.find((c) => c.id === "fetes");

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
      {holidayMenu && (
        <a
          href={holidayMenu.pdf}
          {...external(holidayMenu.pdf)}
          className={`inline-flex items-center gap-2 rounded-full bg-cream font-medium text-carrot transition-colors hover:bg-olive hover:text-cream ${compact ? "mt-3 px-4 py-2 text-xs" : "mt-4 px-6 py-3 text-sm"}`}
        >
          Voir la {holidayMenu.label.charAt(0).toLowerCase() + holidayMenu.label.slice(1)} ↗
        </a>
      )}
    </aside>
  );
}
