function QuantiteBadge({ quantite }) {
    if (!(quantite > 1)) return null;
     return (
    <span className="mt-1.5 inline-block rounded-full border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-[11px] font-semibold text-neutral-700">
      ×{quantite} exemplaire{quantite > 1 ? "s" : ""}
    </span>
  );
}
export default QuantiteBadge;