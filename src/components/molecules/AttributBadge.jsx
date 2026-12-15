import { IconTerre, IconEau, IconFeu, IconVent, IconLumiere, IconTenebres, IconDivin } from '../atoms/Icons';

const ATTRIBUTS = {
    TERRE: {
        label: 'Terre',
        Icon: IconTerre,
        color: 'bg-[#A3B18A]',
    },
    EAU: {
        label: 'Eau',
        Icon: IconEau,
        color: 'bg-[#5DADE2]',
    },
    FEU: {
        label: 'Feu',
        Icon: IconFeu,
        color: 'bg-[#F1948A]',
    },
    AIR: {
        label: 'Air',
        Icon: IconVent,
        color: 'bg-[#85C1E9]',
    },
    LUMIERE: {
        label: 'Lumière',
        Icon: IconLumiere,
        color: 'bg-[#F7DC6F]',
    },
    TENEBRE: {
        label: 'Ténèbres',
        Icon: IconTenebres,
        color: 'bg-[#5D4037]',
    },
    DIVIN: {
        label: 'Divin',
        Icon: IconDivin,
        color: 'bg-[#F7DC6F]',
    }
}

function AttributBadge({ attribut, className = "", iconClassName = "h-4 w-4" }) {
    const attr = ATTRIBUTS[attribut.toUpperCase()];
    if (!attr) {
        return null;
    }
    const {Icon, label} = attr;
    return (
        <span
      title={label}
      className={`flex items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-neutral-700 shadow-sm backdrop-blur ${className}`}
    >
      <Icon className={iconClassName} />
      <span className="sr-only">{label}</span>
    </span>
    );
}

export default AttributBadge;