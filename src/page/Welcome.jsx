const IMAGE_URL =
  "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/13714538-e319-4cce-9062-6941ce18525d/dhwou1k-8ffa5f99-61ca-45b4-952a-08686fd6322a.png/v1/fill/w_894,h_894/centur_ion_atrii__artwork__by_nhociory_dhwou1k-pre.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTAyNCIsInBhdGgiOiIvZi8xMzcxNDUzOC1lMzE5LTRjY2UtOTA2Mi02OTQxY2UxODUyNWQvZGh3b3Uxay04ZmZhNWY5OS02MWNhLTQ1YjQtOTUyYS0wODY4NmZkNjMyMmEucG5nIiwid2lkdGgiOiI8PTEwMjQifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.4LECuNKUQjIGnrMSjsmpcoNsp_VwcK9bPJfGyxfvbs4";

function SparklesIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  );
}

function ArrowRightIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function ChevronRightIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
function LayersIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m12.83 2.18 8 4a2 2 0 0 1 0 3.64l-8 4a2 2 0 0 1-1.66 0l-8-4a2 2 0 0 1 0-3.64Z" />
      <path d="m22 17.65-9.17 4.51a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.51a2 2 0 0 1-1.66 0L2 12.65" />
    </svg>
  );
}

function SwordIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
      <line x1="13" y1="19" x2="19" y2="13" />
      <line x1="16" y1="16" x2="20" y2="20" />
      <line x1="19" y1="21" x2="21" y2="19" />
    </svg>
  );
}

function ClockIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function UsersIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

// ---- Données ----

const galleryImages = [
  {
    src: "https://media.scanflip.fr/4OCg30dBo0u9byq1FTV7WwHvcIoZ590_xyCMqSmWVMA/rs:fill:0:0:1/g:ce/aHR0cDovL2RieC95dWdpb2gvYXJjaGV0eXBlcy9SeXplYWwucG5n",
    alt: "Ryzeál",
  },
  {
    src: "https://ms.yugipedia.com//0/02/VisasSamsara-MADU-EN-VG-artwork.png",
    alt: "Visas Samsara",
  },
  {
    src: "https://preview.redd.it/im-not-the-only-one-who-thinks-shuraig-looks-more-like-a-v0-h9qfrvoac6v81.png?width=1000&format=png&auto=webp&s=f93f85f57d0dd78c1c05a607cc1cd0d371b4b2ff",
    alt: "Shuraig",
  },
  {
    src: "https://ms.yugipedia.com//thumb/6/66/StarvingVenomFusionDragon-MADU-EN-VG-artwork.png/300px-StarvingVenomFusionDragon-MADU-EN-VG-artwork.png",
    alt: "Starving Venom Fusion Dragon",
  },
];

const benefits = [
  {
    icon: LayersIcon,
    title: "Collection complète",
    desc: "Plus de 12 000 cartes disponibles, des origines jusqu'aux dernières extensions.",
  },
  {
    icon: SwordIcon,
    title: "Duels stratégiques",
    desc: "Construis ton deck, maîtrise les combos et défie des joueurs du monde entier.",
  },
  {
    icon: ClockIcon,
    title: "Mises à jour en temps réel",
    desc: "Nouvelles cartes et extensions ajoutées dès leur sortie officielle.",
  },
  {
    icon: UsersIcon,
    title: "Communauté de duellistes",
    desc: "Rejoins des milliers de joueurs passionnés qui s'affrontent chaque jour.",
  },
];

const corners = ["rounded-tl-2xl", "rounded-tr-2xl", "rounded-bl-2xl", "rounded-br-2xl"];


// ---- Page ---

export default function AppBanner() {
  return (
    <>
    <div className="relative w-full rounded-3xl overflow-hidden group">

      {/* Container principal */}
      <div className="relative bg-gradient-to-br from-black via-neutral-900 to-black">

        {/* Effet de fond flouté, neutre */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/[0.02] to-transparent" />

        {/* Formes organiques floutées, en niveaux de gris */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-[80px] bg-white/5 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full blur-[60px] bg-white/5" />

        {/* Contenu principal */}
        <div className="relative z-10 flex flex-col md:flex-row items-stretch">

          {/* Partie texte */}
          <div className="flex-1 p-8 md:p-12 lg:p-14">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
              <SparklesIcon className="text-white/70" />
              <span className="text-xs font-medium text-white/60 tracking-wide">
                YU GI OH !
              </span>
            </div>

            {/* Titre */}
            <div className="space-y-2 mb-4">
              <h2 className="text-sm tracking-[0.3em] text-white/40 uppercase">
                L'Art du
              </h2>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
                  Duelliste
                </span>
              </h1>
            </div>

            {/* Séparateur */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gradient-to-r from-white/40 to-transparent" />
              <p className="text-[10px] tracking-[0.25em] text-white/40 uppercase">
                COLLECTION · STRATÉGIE · LÉGENDE
              </p>
            </div>

            {/* Description */}
            <p className="text-neutral-400 leading-relaxed max-w-md mb-8 text-sm">
              Invoque les gardiens légendaires, forge ton deck et défie les maîtres duellistes du monde entier.
            </p>

            {/* Boutons */}
            <div className="flex flex-wrap items-center gap-4">
              <button className="group relative px-8 py-3 rounded-full bg-white text-black font-medium text-sm transition-all hover:shadow-xl hover:shadow-white/10 hover:scale-105 active:scale-95 flex items-center gap-2">
                Commencer à apprendre
                <ArrowRightIcon className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="px-6 py-3 rounded-full border border-white/20 text-white/70 text-sm font-medium transition-all hover:bg-white/5 hover:border-white/30 hover:text-white/90 flex items-center gap-1">
                Voir les cartes
                <ChevronRightIcon />
              </button>
            </div>
          </div>

          {/* Partie image */}
          <div className="relative md:w-[45%] lg:w-[40%] min-h-[320px] md:min-h-[400px] overflow-hidden">
            {/* Dégradé de transition texte/image */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10 md:hidden" />
            <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent z-10 hidden md:block" />

            {/* Image */}
            <div className="absolute inset-0 m-2 md:m-3 rounded-2xl overflow-hidden">
              <img
                src={IMAGE_URL}
                alt="Centur-Ion Atrii"
                className="w-full h-full object-cover object-center scale-110 group-hover:scale-105 transition-transform duration-700 ease-out grayscale"
                style={{
                  filter: "grayscale(1) drop-shadow(0 0 30px rgba(255,255,255,0.15))",
                }}
              />
            </div>

            {/* Overlay sur l'image */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10 rounded-3xl" />
          </div>
        </div>

        {/* Bordure dégradée */}
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 50%, transparent 100%)",
          }}
        />
      </div>
    </div>
    <section className="py-12 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            <div className="grid grid-cols-2 grid-rows-2 gap-2 rounded-2xl overflow-hidden h-80">
              {galleryImages.map((img, i) => (
                <div key={i} className={`relative overflow-hidden group ${corners[i]} bg-neutral-800`}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 brightness-90 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
                </div>
              ))}
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-3 rounded-full bg-black/5 border border-black/10 backdrop-blur-sm">
                <SparklesIcon className="text-black/70" />
                <span className="text-[10px] tracking-[0.18em] uppercase text-black/60">
                  Nos points forts
                </span>
              </div>

              <h2 className="text-[28px] font-bold leading-[1.15] text-black mb-8">
                Pourquoi dueller avec nous ?
              </h2>

              <div className="flex flex-col gap-5">
                {benefits.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <div key={i} className="flex items-start gap-3.5 group">
                      <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5 bg-black/5 border border-black/10 transition-colors duration-300 group-hover:bg-black/10">
                        <Icon className="text-black/70 transition-colors duration-300 group-hover:text-black" />
                      </div>
                      <div>
                        <p className="text-[13px] font-bold text-black mb-0.5 tracking-[0.04em]">
                          {b.title}
                        </p>
                        <p className="text-[12px] leading-relaxed text-neutral-400">
                          {b.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
    </section>
    </>
  );
}
