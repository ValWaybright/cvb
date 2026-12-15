function StatBadges({ carte }) {
    const stats = [
    ["Niv.", carte.niveau],
    ["Rang", carte.rang],
    ["Lien", carte.lien],
    ].filter(([ , value]) => value);

     if (stats.length === 0) return null;
    return (
    <div className="flex flex-wrap gap-1.5">
      {stats.map(([label, value]) => (
        <span
          key={label}
          className="rounded-md bg-neutral-900 px-2 py-0.5 text-[11px] font-semibold text-white"
        >
          {label} {value}
        </span>
      ))}
    </div>
  );
}
export default StatBadges;