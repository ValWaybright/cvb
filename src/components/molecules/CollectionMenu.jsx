import { NavLink } from "react-router-dom";
import {PlayingCardsIcon, AddCartIcon} from "../atoms/Icons";

const links = [
  { to: "/collection", label: "Collection", icon: PlayingCardsIcon, end: true },
  { to: "/collection/ajouter", label: "Ajouter une carte", icon: AddCartIcon },
];

function CollectionMenu() {
  return (
    <nav
      aria-label="Sous-navigation de la collection"
      className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white p-1 shadow-sm"
    >
      {links.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition " +
            (isActive
              ? "bg-neutral-900 text-white shadow-sm"
              : "text-neutral-500 hover:text-neutral-900")
          }
        >
          <Icon />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default CollectionMenu;