function DetailRow({ icon, label, value }) {
  if (!value) return null;

  return (
    <div className="flex items-start gap-2.5 py-2.5">
      <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-md bg-neutral-100 text-neutral-500">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-neutral-400">
          {label}
        </p>
        <p className="text-sm leading-relaxed text-neutral-800">{value}</p>
      </div>
    </div>
  );
}
export default DetailRow;