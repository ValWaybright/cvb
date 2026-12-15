import { IconTrash, IconHash, IconLayers, IconStack } from "../atoms/Icons";
import AttributBadge from "../molecules/AttributBadge";
import CarteImage from "../molecules/CarteImage";
import QuantiteBadge from "../molecules/QuantiteBadge";
import Stat from "../molecules/Stat";
import StatBadges from "../molecules/StatBadges";
import { getTypes } from "../../utils/carte";

function CarteCard({ carte, deleting, onSelect, onDelete }) {
  const types = getTypes(carte);

  return (
    <div
      onClick={() => onSelect(carte)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(carte);
        }
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[22px] border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_24px_-16px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_20px_32px_-16px_rgba(0,0,0,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
    >
      
      <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-neutral-100 bg-neutral-50">
        <CarteImage
          key={carte.image_url}
          src={carte.image_url}
          alt={carte.nom}
          className="h-full w-full object-cover"
          fallbackClassName="h-7 w-7 text-neutral-300"
        />

        <AttributBadge
          attribut={carte.attribut}
          className="absolute right-2.5 top-2.5 h-7 w-7"
          iconClassName="h-3.5 w-3.5"
        />

        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(carte.id);
          }}
          disabled={deleting}
          aria-label={`Supprimer ${carte.nom}`}
          className="absolute left-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-neutral-500 opacity-0 shadow-sm backdrop-blur transition hover:border-neutral-900 hover:text-neutral-900 focus-visible:opacity-100 group-hover:opacity-100 disabled:opacity-60"
        >
          {deleting ? (
            <span className="h-3 w-3 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900" />
          ) : (
            <IconTrash className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="truncate text-sm font-semibold text-neutral-900">{carte.nom}</h3>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-neutral-400">
            <IconHash className="h-3 w-3" />
            {carte.reference}
          </p>
          <QuantiteBadge quantite={carte.quantite} />
        </div>

        {types && <Stat icon={<IconLayers className="h-3 w-3" />}>{types}</Stat>}

        <StatBadges carte={carte} />

        {carte.effet && (
          <p className="line-clamp-3 border-t border-neutral-100 pt-2.5 text-xs leading-relaxed text-neutral-500">
            <IconStack className="mr-1 inline h-3 w-3 -translate-y-px text-neutral-400" />
            {carte.effet}
          </p>
        )}
      </div>
    </div>
  );
}
export default CarteCard;