import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import{ Svg, IconEdit, IconTrash, IconImageOff, IconLayers,
    IconHash, IconStack, IconInbox, IconClose, IconText, IconTerre, IconEau, IconFeu, IconVent, 
    IconLumiere, IconTenebres, IconDivin} from "../atoms/Icons";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4242";



const ATTRIBUTS = {
  TERRE: { label: "Terre", Icon: IconTerre },
  EAU: { label: "Eau", Icon: IconEau },
  FEU: { label: "Feu", Icon: IconFeu },
  VENT: { label: "Vent", Icon: IconVent },
  LUMIERE: { label: "Lumière", Icon: IconLumiere },
  TENEBRES: { label: "Ténèbres", Icon: IconTenebres },
  DIVIN: { label: "Divin", Icon: IconDivin },
};

function AttributBadge({ attribut, className = "", iconClassName = "h-4 w-4" }) {
  const attr = ATTRIBUTS[attribut?.toUpperCase()];
  if (!attr) return null;
  const { Icon, label } = attr;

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

function CarteImage({ src, alt, className, fallbackClassName }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <IconImageOff className={fallbackClassName} />;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function StatBadges({ carte }) {
  const stats = [
    ["Niv.", carte.niveau],
    ["Rang", carte.rang],
    ["Lien", carte.lien],
  ].filter(([, value]) => value);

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

function QuantiteBadge({ quantite }) {
  if (!(quantite > 0)) return null;

  return (
    <span className="mt-1.5 inline-block rounded-full border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-[11px] font-semibold text-neutral-700">
      ×{quantite} exemplaire{quantite > 1 ? "s" : ""}
    </span>
  );
}

function Stat({ icon, children }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-neutral-600">
      <span className="flex h-5 w-5 flex-none items-center justify-center rounded-md bg-neutral-100 text-neutral-500">
        {icon}
      </span>
      <span className="truncate">{children}</span>
    </div>
  );
}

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

const getTypes = (carte) =>
  [carte.type1, carte.type2, carte.type3, carte.type4].filter(Boolean).join(" / ");

// ---- Modal de détail ----

function CarteModal({ carte, onClose, onDelete, deleting }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!carte) return;

    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [carte, onClose]);

  if (!carte) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="carte-modal-title"
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-[26px] border border-neutral-200 bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative flex h-56 flex-none items-center justify-center overflow-hidden border-b border-neutral-100 bg-neutral-50 p-4 sm:h-72">
          <CarteImage
            key={carte.image_url}
            src={carte.image_url}
            alt={carte.nom}
            className="h-full w-full object-contain"
            fallbackClassName="h-9 w-9 text-neutral-300"
          />

          <AttributBadge
            attribut={carte.attribut}
            className="absolute right-4 top-4 h-9 w-9"
            iconClassName="h-[18px] w-[18px]"
          />

          <button
            onClick={onClose}
            aria-label="Fermer"
            className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-neutral-600 shadow-sm backdrop-blur transition hover:border-neutral-900 hover:text-neutral-900"
          >
            <IconClose className="h-4 w-4" />
          </button>
        </div>

        {/* Contenu */}
        <div className="overflow-y-auto px-6 py-5 sm:px-8 sm:py-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3
                id="carte-modal-title"
                className="truncate text-xl font-bold tracking-tight text-neutral-900"
              >
                {carte.nom}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-neutral-400">
                <IconHash className="h-3 w-3" />
                {carte.reference}
              </p>
              <QuantiteBadge quantite={carte.quantite} />
            </div>

            <div className="flex-none">
              <StatBadges carte={carte} />
            </div>
          </div>

          <div className="mt-3 divide-y divide-neutral-100 border-t border-neutral-100">
            <DetailRow
              icon={<IconLayers className="h-3.5 w-3.5" />}
              label="Types"
              value={getTypes(carte)}
            />
            <DetailRow
              icon={<IconText className="h-3.5 w-3.5" />}
              label="Description"
              value={carte.description}
            />
            <DetailRow
              icon={<IconStack className="h-3.5 w-3.5" />}
              label="Effet"
              value={carte.effet && <span className="whitespace-pre-line">{carte.effet}</span>}
            />
          </div>
        </div>

        {/* Footer (un seul) */}
        <div className="flex flex-none items-center justify-between gap-3 border-t border-neutral-100 px-6 py-4 sm:px-8">
          <button
            onClick={onClose}
            className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-600 transition hover:border-neutral-900 hover:text-neutral-900"
          >
            Fermer
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate(`/collection/modifier/${carte.id}`)}
              className="flex items-center gap-1.5 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold text-neutral-700 transition hover:border-neutral-900 hover:text-neutral-900"
            >
              <IconEdit className="h-3.5 w-3.5" />
              Modifier
            </button>

            <button
              onClick={() => onDelete(carte.id)}
              disabled={deleting}
              className="flex items-center gap-1.5 rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-700 disabled:opacity-40"
            >
              {deleting ? (
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              ) : (
                <IconTrash className="h-3.5 w-3.5" />
              )}
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- Carte dans la grille ----

function CarteCard({ carte, deleting, onSelect, onDelete }) {
  const types = getTypes(carte);

  return (
    <div
      onClick={() => onSelect(carte)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        // Ignore les touches venant des boutons enfants (ex : supprimer)
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(carte);
        }
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-[22px] border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_24px_-16px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_20px_32px_-16px_rgba(0,0,0,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
    >
      {/* Image */}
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

      {/* Contenu */}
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

// ---- Page ----

function GalerieCartes() {
  const [cartes, setCartes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [selectedCarte, setSelectedCarte] = useState(null);

  const closeModal = useCallback(() => setSelectedCarte(null), []);

  const loadCartes = useCallback(async (signal) => {
    try {
      const res = await fetch(`${API_URL}/api/cartes`, { signal });
      if (!res.ok) throw new Error(`Erreur ${res.status}`);
      setCartes(await res.json());
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error(err);
      setError("Impossible de charger les cartes.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadCartes(controller.signal);
    return () => controller.abort();
  }, [loadCartes]);

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    loadCartes();
  };

  const handleDelete = useCallback(async (id) => {
    if (!window.confirm("Supprimer cette carte ?")) return;

    setDeletingId(id);
    try {
      const res = await fetch(`${API_URL}/api/cartes/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Erreur ${res.status}`);

      setCartes((prev) => prev.filter((c) => c.id !== id));
      setSelectedCarte((prev) => (prev?.id === id ? null : prev));
    } catch (err) {
      console.error(err);
      window.alert("La suppression a échoué. Réessaie dans un instant.");
    } finally {
      setDeletingId(null);
    }
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="flex items-center gap-2.5 text-sm text-neutral-500">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900" />
          Chargement des cartes...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
        <p className="text-sm text-neutral-500">{error}</p>
        <button
          onClick={handleRetry}
          className="rounded-full bg-neutral-900 px-5 py-2 text-xs font-semibold text-white transition hover:bg-neutral-700"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 flex items-end justify-between">
          <input type="search" placeholder="Rechercher une carte..." className="w-full rounded-full border border-neutral-200 bg-white/90 px-4 py-2 text-sm text-neutral-700 shadow-sm backdrop-blur transition focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 sm:max-w-xs" />
          <span className="text-sm text-neutral-400">
            {cartes.length} carte{cartes.length > 1 ? "s" : ""}
          </span>
        </div>

        {cartes.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-neutral-300 bg-white/60 py-20 text-center">
            <IconInbox className="mb-3 h-9 w-9 text-neutral-300" />
            <p className="text-sm text-neutral-500">Aucune carte pour le moment.</p>
            <Link
              to="/ajouter"
              className="mt-4 rounded-full bg-neutral-900 px-5 py-2 text-xs font-semibold text-white transition hover:bg-neutral-700"
            >
              Ajouter une carte
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cartes.map((carte) => (
              <CarteCard
                key={carte.id}
                carte={carte}
                deleting={deletingId === carte.id}
                onSelect={setSelectedCarte}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      <CarteModal
        carte={selectedCarte}
        onClose={closeModal}
        onDelete={handleDelete}
        deleting={deletingId === selectedCarte?.id}
      />
    </div>
  );
}

export default GalerieCartes;