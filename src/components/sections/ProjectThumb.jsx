// Lightweight SVG/CSS thumbnails, so no image files need to be downloaded.
// To use a screenshot instead, give the project an `image` field in portfolio.js.

function Vehicle() {
  return (
    <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="vg" x1="0" x2="1"><stop offset="0" stopColor="#8b7bff" /><stop offset="1" stopColor="#4f8cff" /></linearGradient>
      </defs>
      <path d="M70 150 L95 112 Q105 98 125 96 L250 94 Q272 94 288 108 L318 132 Q340 136 342 152 L342 160 L60 160 L60 154 Q60 150 70 150Z" fill="#1a1e33" stroke="url(#vg)" strokeWidth="2.5" />
      <path d="M112 112 L128 102 L190 101 L190 128 L102 128Z M200 101 L250 101 Q264 102 276 112 L292 128 L200 128Z" fill="#23284a" />
      <circle cx="118" cy="162" r="20" fill="#0b0d16" stroke="#9aa1b5" strokeWidth="3" />
      <circle cx="290" cy="162" r="20" fill="#0b0d16" stroke="#9aa1b5" strokeWidth="3" />
      <rect x="214" y="122" width="70" height="40" rx="3" fill="none" stroke="#f472b6" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="214" y="108" width="74" height="14" rx="2" fill="#f472b6" />
      <text x="218" y="118.5" fontSize="9" fill="#0b0d16" fontFamily="Inter, sans-serif" fontWeight="600">dent 0.91</text>
      <rect x="66" y="132" width="44" height="26" rx="3" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="66" y="118" width="62" height="14" rx="2" fill="#fbbf24" />
      <text x="70" y="128.5" fontSize="9" fill="#0b0d16" fontFamily="Inter, sans-serif" fontWeight="600">scratch 0.84</text>
      <line x1="40" x2="360" y1="70" y2="70" stroke="#4f8cff" strokeWidth="1.5" opacity="0.6" />
      <g fontFamily="Inter, sans-serif" fontSize="10" fill="#9aa1b5"><text x="40" y="40">AI inspection · YOLO + OpenCV</text></g>
    </svg>
  )
}

function Todo() {
  const rows = [['Design landing page', true], ['Build REST API', true], ['Write unit tests', false], ['Deploy project', false]]
  return (
    <div className="flex h-full w-full items-center justify-center p-6" aria-hidden="true">
      <div className="w-full max-w-[250px] rounded-xl border border-white/10 bg-[#11142a] p-4 shadow-xl">
        <div className="mb-3 flex items-center justify-between text-[11px] font-semibold text-white/90"><span>Today</span><span className="text-[#8b7bff]">2 / 4</span></div>
        <div className="mb-3 h-1.5 rounded-full bg-white/10"><div className="h-full w-1/2 rounded-full bg-[#8b7bff]" /></div>
        {rows.map(([t, done]) => (
          <div key={t} className="mb-1.5 flex items-center gap-2 rounded-md bg-white/[0.04] px-2 py-1.5 text-[11px]">
            <span className={`grid h-3.5 w-3.5 place-items-center rounded border ${done ? 'border-[#8b7bff] bg-[#8b7bff]' : 'border-white/30'}`}>
              {done && <svg viewBox="0 0 12 12" className="h-2.5 w-2.5"><path d="M2.5 6.5l2.2 2L9.5 3.5" stroke="#fff" strokeWidth="1.8" fill="none" /></svg>}
            </span>
            <span className={done ? 'text-white/40 line-through' : 'text-white/85'}>{t}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Calculator() {
  const keys = ['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+']
  return (
    <div className="flex h-full w-full items-center justify-center p-5" aria-hidden="true">
      <div className="w-[170px] rounded-2xl border border-white/10 bg-[#11142a] p-3 shadow-xl">
        <div className="mb-2 rounded-lg bg-black/30 px-3 py-2 text-right"><div className="text-[9px] text-white/40">128 × 4</div><div className="font-display text-lg font-bold text-white">512</div></div>
        <div className="grid grid-cols-4 gap-1.5">
          {keys.map((k, i) => (
            <span key={k} className={`grid h-6 place-items-center rounded-md text-[10px] font-semibold ${i % 4 === 3 ? 'bg-[#4f8cff] text-white' : 'bg-white/[0.07] text-white/85'}`}>{k}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

const thumbs = { vehicle: Vehicle, todo: Todo, calculator: Calculator }

export default function ProjectThumb({ project }) {
  const T = thumbs[project.thumb]
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-[radial-gradient(circle_at_20%_10%,#262061,transparent_55%),radial-gradient(circle_at_90%_100%,#112a5c,transparent_55%),#0a0c15]">
      {project.image ? (
        <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        T && <div className="h-full w-full transition-transform duration-500 group-hover:scale-105"><T /></div>
      )}
    </div>
  )
}
