function Stat({icon, children}) {
return (
    <div className="flex items-center gap-1.5 text-xs text-neutral-600">
      <span className="flex h-5 w-5 flex-none items-center justify-center rounded-md bg-neutral-100 text-neutral-500">
        {icon}
      </span>
      <span className="truncate">{children}</span>
    </div>
  );
}
export default Stat;