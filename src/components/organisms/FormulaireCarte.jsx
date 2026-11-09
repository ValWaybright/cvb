import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4242";
const CLOUDINARY_CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME ?? "sfkaqwzv";
const CLOUDINARY_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET ?? "collection_yugioh";
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 Mo
const REDIRECT_DELAY = 1200;

// Les <option> natives ne peuvent pas contenir de SVG : libellés en texte seul
const ATTRIBUTS = [
  { value: "TERRE", label: "Terre" },
  { value: "EAU", label: "Eau" },
  { value: "FEU", label: "Feu" },
  { value: "VENT", label: "Vent" },
  { value: "LUMIERE", label: "Lumière" },
  { value: "TENEBRES", label: "Ténèbres" },
  { value: "DIVIN", label: "Divin" },
];

const EMPTY_CARTE = {
  nom: "",
  attribut: "",
  type1: "",
  type2: "",
  type3: "",
  type4: "",
  niveau: "",
  rang: "",
  lien: "",
  reference: "",
  image_url: "",
  description: "",
  effet: "",
  quantite: 1,
};

const inputBase =
  "w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 " +
  "placeholder:text-neutral-400 shadow-sm transition " +
  "focus:border-neutral-900 focus:outline-none focus:ring-4 focus:ring-neutral-900/5 " +
  "hover:border-neutral-300 disabled:cursor-not-allowed disabled:opacity-50";

// ---- Helpers ----

const toInt = (value) => {
  const n = parseInt(value, 10);
  return Number.isNaN(n) ? null : n;
};

// Ne garde que les champs du formulaire, avec des valeurs par défaut propres
const toFormState = (data) =>
  Object.fromEntries(
    Object.keys(EMPTY_CARTE).map((key) => [key, data[key] ?? EMPTY_CARTE[key]])
  );

const toErrorMessage = (error) =>
  error instanceof TypeError ? "Impossible de joindre le serveur." : error.message;

async function uploadImage(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/image/upload`,
    { method: "POST", body: formData }
  );
  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.secure_url) {
    throw new Error(data.error?.message ?? "Échec de l'upload de l'image.");
  }
  return data.secure_url;
}

// ---- Icônes SVG ----

function Svg({ strokeWidth = 1.6, children, ...props }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

function IconClose(props) {
  return (
    <Svg {...props}>
      <path d="M5 5l10 10M15 5 5 15" />
    </Svg>
  );
}

function IconCheck(props) {
  return (
    <Svg strokeWidth={2.2} {...props}>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </Svg>
  );
}

function IconAlert(props) {
  return (
    <Svg strokeWidth={2.2} {...props}>
      <path d="M10 5v6M10 14.5h.01" />
    </Svg>
  );
}

function IconChevronDown(props) {
  return (
    <Svg strokeWidth={1.75} {...props}>
      <path d="M5 7.5 10 12.5 15 7.5" />
    </Svg>
  );
}

// ---- Toasts ----

function useToasts() {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);
  const timers = useRef(new Map());

  const remove = useCallback((id) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (type, text) => {
      const id = ++idRef.current;
      setToasts((prev) => [...prev, { id, type, text }]);
      timers.current.set(
        id,
        setTimeout(() => remove(id), type === "error" ? 6000 : 4000)
      );
    },
    [remove]
  );

  // Nettoie les timers restants au démontage
  useEffect(() => {
    const map = timers.current;
    return () => map.forEach((timer) => clearTimeout(timer));
  }, []);

  return { toasts, push, remove };
}

function ToastItem({ toast, onDismiss }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const isSuccess = toast.type === "success";

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      className={
        "pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-2xl border border-neutral-900 px-4 py-3 text-sm shadow-[0_16px_32px_-12px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out " +
        (shown ? "translate-y-0 opacity-100 " : "-translate-y-3 opacity-0 ") +
        (isSuccess ? "bg-neutral-900 text-white" : "bg-white text-neutral-900")
      }
    >
      <span
        className={
          "mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full " +
          (isSuccess ? "bg-white text-neutral-900" : "bg-neutral-900 text-white")
        }
      >
        {isSuccess ? <IconCheck className="h-3 w-3" /> : <IconAlert className="h-3 w-3" />}
      </span>
      <p className="flex-1 leading-snug">{toast.text}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Fermer la notification"
        className={
          "flex-none rounded-full p-0.5 transition " +
          (isSuccess ? "text-white/60 hover:text-white" : "text-neutral-400 hover:text-neutral-900")
        }
      >
        <IconClose className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function ToastViewport({ toasts, onDismiss }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-5 z-[100] flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={() => onDismiss(t.id)} />
      ))}
    </div>
  );
}

// ---- Composants du formulaire ----

function Field({ label, htmlFor, required, hint, children }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="flex items-baseline justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
          {label}
          {required && <span className="ml-1 text-neutral-900">*</span>}
        </span>
        {hint && <span className="text-[11px] text-neutral-400">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

function ImagePreview({ url, uploading }) {
  // On mémorise l'URL en échec : changer d'URL réaffiche automatiquement l'aperçu
  const [failedUrl, setFailedUrl] = useState(null);
  const failed = failedUrl === url;

  return (
    <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl border border-dashed border-neutral-200 bg-neutral-50">
      {uploading ? (
        <div className="flex flex-col items-center gap-2">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900" />
          <span className="text-xs text-neutral-400">Upload...</span>
        </div>
      ) : url && !failed ? (
        <img
          src={url}
          alt="Aperçu de la carte"
          className="h-full w-full object-contain p-2"
          onError={() => setFailedUrl(url)}
        />
      ) : (
        <span className="px-4 text-center text-xs text-neutral-400">
          {failed ? "Impossible de charger cette image" : "L'aperçu de l'image apparaîtra ici"}
        </span>
      )}
    </div>
  );
}

function CenteredMessage({ children }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
      {children}
    </div>
  );
}

// ---- Formulaire ----

function CarteForm({ id }) {
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [carte, setCarte] = useState(EMPTY_CARTE);
  const [loadingCarte, setLoadingCarte] = useState(isEditing);
  const [loadError, setLoadError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { toasts, push, remove } = useToasts();
  const redirectTimer = useRef(null);

  // Mode édition : chargement de la carte existante
  useEffect(() => {
    if (!isEditing) return;

    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/cartes/${id}`, { signal: controller.signal });
        if (res.status === 404) throw new Error("Cette carte n'existe pas.");
        if (!res.ok) throw new Error(`Erreur ${res.status}`);
        setCarte(toFormState(await res.json()));
      } catch (err) {
        if (err.name === "AbortError") return;
        setLoadError(toErrorMessage(err));
      } finally {
        if (!controller.signal.aborted) setLoadingCarte(false);
      }
    })();

    return () => controller.abort();
  }, [id, isEditing]);

  // Annule la redirection si on quitte la page avant la fin du délai
  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCarte((prev) => ({ ...prev, [name]: value }));
  };

  // Props communes à tous les champs : évite de répéter name / value / onChange
  const bind = (name) => ({ id: name, name, value: carte[name], onChange: handleChange });

  const handleImageUpload = async (e) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      push("error", "Le fichier choisi n'est pas une image.");
      input.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      push("error", "L'image dépasse la taille maximale de 5 Mo.");
      input.value = "";
      return;
    }

    setUploading(true);
    try {
      const url = await uploadImage(file);
      setCarte((prev) => ({ ...prev, image_url: url }));
      push("success", "Image uploadée avec succès.");
    } catch (error) {
      console.error("Erreur upload:", error);
      push("error", toErrorMessage(error));
    } finally {
      setUploading(false);
      input.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(
      Object.entries(carte).map(([key, value]) => [
        key,
        typeof value === "string" ? value.trim() : value,
      ])
    );

    if (!data.nom || !data.type1 || !data.reference) {
      push("error", "Nom, type principal et référence sont obligatoires.");
      return;
    }

    setSubmitting(true);
    let keepLocked = false;

    try {
      const response = await fetch(
        isEditing ? `${API_URL}/api/cartes/${id}` : `${API_URL}/api/cartes`,
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...data,
            niveau: toInt(data.niveau),
            rang: toInt(data.rang),
            lien: toInt(data.lien),
            quantite: toInt(data.quantite) ?? 1,
          }),
        }
      );
      const body = await response.json().catch(() => ({}));

      if (!response.ok) throw new Error(body.message ?? `Erreur ${response.status}`);

      if (isEditing) {
        push("success", "Carte modifiée avec succès.");
        // Le bouton reste verrouillé pendant la redirection (évite un double envoi)
        keepLocked = true;
        redirectTimer.current = setTimeout(() => navigate("/collection"), REDIRECT_DELAY);
      } else {
        push("success", "Carte ajoutée avec succès.");
        setCarte(EMPTY_CARTE);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (error) {
      push("error", toErrorMessage(error));
    } finally {
      if (!keepLocked) setSubmitting(false);
    }
  };

  if (loadingCarte) {
    return (
      <CenteredMessage>
        <div className="flex items-center gap-2.5 text-sm text-neutral-500">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900" />
          Chargement de la carte...
        </div>
      </CenteredMessage>
    );
  }

  if (loadError) {
    return (
      <CenteredMessage>
        <p className="text-sm text-neutral-500">{loadError}</p>
        <Link
          to="/collection"
          className="rounded-full bg-neutral-900 px-5 py-2 text-xs font-semibold text-white transition hover:bg-neutral-700"
        >
          Retour à la collection
        </Link>
      </CenteredMessage>
    );
  }

  const busy = submitting || uploading;

  return (
    <>
      <ToastViewport toasts={toasts} onDismiss={remove} />

      <div className="min-h-screen px-4 py-10 sm:py-16">
        <div className="mx-auto w-full max-w-3xl">
          <div className="relative rounded-[28px] border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_20px_40px_-24px_rgba(0,0,0,0.15)] sm:p-10">
            {/* Repères d'angle (décoratifs) */}
            <span aria-hidden="true" className="pointer-events-none absolute left-5 top-5 h-4 w-4 rounded-tl-lg border-l-2 border-t-2 border-neutral-300" />
            <span aria-hidden="true" className="pointer-events-none absolute right-5 top-5 h-4 w-4 rounded-tr-lg border-r-2 border-t-2 border-neutral-300" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-5 left-5 h-4 w-4 rounded-bl-lg border-b-2 border-l-2 border-neutral-300" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-5 right-5 h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-neutral-300" />

            {/* En-tête */}
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                {isEditing ? "Modification" : "Nouvelle entrée"}
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                {isEditing ? "Modifier la carte" : "Ajouter une carte"}
              </h2>
              <p className="mt-1.5 text-sm text-neutral-500">
                {isEditing
                  ? "Mets à jour les informations puis valide."
                  : "Renseigne les informations ci-dessous pour enrichir la collection."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
                {/* Colonne gauche */}
                <div className="space-y-5">
                  <Field label="Nom" htmlFor="nom" required>
                    <input
                      {...bind("nom")}
                      type="text"
                      className={inputBase}
                      placeholder="Ex : Dragon Blanc aux Yeux Bleus"
                      required
                    />
                  </Field>

                  <Field label="Attribut" htmlFor="attribut">
                    <div className="relative">
                      <select {...bind("attribut")} className={inputBase + " appearance-none pr-9"}>
                        <option value="">Sélectionner</option>
                        {ATTRIBUTS.map((a) => (
                          <option key={a.value} value={a.value}>
                            {a.label}
                          </option>
                        ))}
                      </select>
                      <IconChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    </div>
                  </Field>

                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Type 1" htmlFor="type1" required>
                      <input {...bind("type1")} type="text" className={inputBase} placeholder="Ex : Guerrier" required />
                    </Field>
                    <Field label="Type 2" htmlFor="type2">
                      <input {...bind("type2")} type="text" className={inputBase} placeholder="Ex : Synchro" />
                    </Field>
                    <Field label="Type 3" htmlFor="type3">
                      <input {...bind("type3")} type="text" className={inputBase} placeholder="Ex : Effet" />
                    </Field>
                    <Field label="Type 4" htmlFor="type4">
                      <input {...bind("type4")} type="text" className={inputBase} placeholder="Ex : Tuner" />
                    </Field>
                  </div>
                </div>

                {/* Colonne droite */}
                <div className="space-y-5">
                  <div className="grid grid-cols-3 gap-3">
                    <Field label="Niveau" htmlFor="niveau" hint="1–12">
                      <input {...bind("niveau")} type="number" className={inputBase} min="1" max="12" />
                    </Field>
                    <Field label="Rang" htmlFor="rang" hint="1–13">
                      <input {...bind("rang")} type="number" className={inputBase} min="1" max="13" />
                    </Field>
                    <Field label="Lien" htmlFor="lien" hint="1–8">
                      <input {...bind("lien")} type="number" className={inputBase} min="1" max="8" />
                    </Field>
                  </div>

                  <Field label="Référence" htmlFor="reference" required>
                    <input
                      {...bind("reference")}
                      type="text"
                      className={inputBase}
                      placeholder="Ex : SDJ-FR001"
                      required
                    />
                  </Field>

                  <Field label="Exemplaires" htmlFor="quantite" hint="Nombre possédé">
                    <input
                      {...bind("quantite")}
                      type="number"
                      className={inputBase}
                      min="1"
                      max="999"
                      placeholder="1"
                    />
                  </Field>

                  <Field label="Image" htmlFor="image_url" hint="Max 5 Mo">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <input
                          type="file"
                          accept="image/*"
                          aria-label="Téléverser une image"
                          onChange={handleImageUpload}
                          disabled={uploading}
                          className="max-w-full cursor-pointer text-sm file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-neutral-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-neutral-700 disabled:opacity-40"
                        />
                        {uploading && (
                          <span className="flex items-center gap-1.5 whitespace-nowrap text-sm text-neutral-500">
                            <span className="h-3.5 w-3.5 flex-none animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900" />
                            Upload en cours...
                          </span>
                        )}
                      </div>

                      <input
                        {...bind("image_url")}
                        type="url"
                        className={inputBase}
                        placeholder="Ou colle un lien : https://..."
                        disabled={uploading}
                      />
                    </div>
                  </Field>

                  <ImagePreview url={carte.image_url} uploading={uploading} />
                </div>

                {/* Description + Effet */}
                <div className="space-y-5 md:col-span-2">
                  <Field label="Description" htmlFor="description">
                    <textarea
                      {...bind("description")}
                      className={inputBase + " min-h-[80px] resize-y"}
                      rows="2"
                      placeholder="Description de la carte..."
                    />
                  </Field>

                  <Field label="Effet" htmlFor="effet">
                    <textarea
                      {...bind("effet")}
                      className={inputBase + " min-h-[100px] resize-y"}
                      rows="3"
                      placeholder="Effet de la carte..."
                    />
                  </Field>
                </div>
              </div>

              {/* Actions */}
              <div className="border-t border-neutral-100 pt-6">
                <div className="flex flex-col-reverse gap-3 sm:flex-row">
                  {isEditing && (
                    <Link
                      to="/collection"
                      className="flex items-center justify-center rounded-full border border-neutral-200 px-6 py-3.5 text-sm font-semibold text-neutral-600 transition hover:border-neutral-900 hover:text-neutral-900"
                    >
                      Annuler
                    </Link>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-neutral-900 py-3.5 text-sm font-semibold tracking-wide text-white shadow-sm transition hover:bg-neutral-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {submitting ? (
                      <>
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        {isEditing ? "Modification..." : "Envoi en cours..."}
                      </>
                    ) : isEditing ? (
                      "Enregistrer les modifications"
                    ) : (
                      "Enregistrer la carte"
                    )}
                  </button>
                </div>

                <p className="mt-3 text-center text-[11px] text-neutral-400">
                  Les champs marqués d'un * sont obligatoires.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

// Le `key` remonte le formulaire à zéro quand on passe de /ajouter à /collection/modifier/:id
export default function FormulaireCarte() {
  const { id } = useParams();
  return <CarteForm key={id ?? "new"} id={id} />;
}