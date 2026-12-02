export default function MetricCard({ Icon, title, value, note, iconNote: NoteIcon }) {
  return (
    <article className="metric-card">
      <div className="flex items-center gap-3">
        <Icon className="h-7 w-7 shrink-0 text-cyan-300 sm:h-8 sm:w-8" strokeWidth={2.2} />
        <h3 className="text-xs font-medium text-slate-100 sm:text-sm">{title}</h3>
      </div>
      <p className="mt-1 whitespace-nowrap text-2xl font-bold tracking-tight sm:text-3xl">{value}</p>
      <div className="mt-1 flex items-center gap-2 text-[11px] text-sky-200 sm:text-xs">
        <NoteIcon className="h-4 w-4 shrink-0 text-cyan-300" />
        <span>{note}</span>
      </div>
    </article>
  );
}