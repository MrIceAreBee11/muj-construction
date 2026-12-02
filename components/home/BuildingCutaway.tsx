import type { SectorLayer } from '@/lib/data/services';

/**
 * Gambar potongan bangunan tiga lantai, digambar sebagai empat lapisan sistem
 * yang bisa dinyalakan terpisah.
 *
 * Kenapa SVG dan bukan WebGL: gambar garis teknis itu vektor secara hakikat.
 * Pola di tujuh landing page lain konsisten — Three.js dipakai untuk satu
 * subjek besar di hero (globe, peta), sedangkan instrumen di dalam section
 * selalu SVG dengan `pathLength="1"` + `stroke-dashoffset`. Memasang Three di
 * sini berarti menambah ~150 KB untuk sesuatu yang tidak butuh kedalaman.
 *
 * Semua koordinat memakai satu grid: lantai pada y = 400 / 330 / 260 / 190,
 * atap 130, tanah 420, dan kolom pada x = 80 / 180 / 280. Kalau salah satu
 * digeser, geser juga pasangannya di lapisan lain — riser plumbing dan conduit
 * listrik menumpang pada ketinggian lantai yang sama.
 */

const FLOORS = [400, 330, 260, 190];
const GROUND = 420;
const ROOF = 130;

interface BuildingCutawayProps {
  active: SectorLayer;
  /** Label lapisan aktif, sudah diterjemahkan. */
  caption: string;
}

export function BuildingCutaway({ active, caption }: BuildingCutawayProps) {
  /* Garis potong berhenti di ketinggian sistem yang sedang dibaca: struktur di
     bawah, lalu naik ke atap tempat AHU dan tangki air berada. */
  const cutY: Record<SectorLayer, number> = {
    civil: 372,
    electrical: 300,
    mep: 150,
    plumbing: 112,
  };

  return (
    <figure className="cutaway" data-active={active}>
      <svg viewBox="0 0 360 470" fill="none" role="img" aria-label={caption}>
        {/* Kisi latar, sangat samar — kertas milimeter, bukan dekorasi */}
        <defs>
          <pattern id="cutaway-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0v20" stroke="currentColor" strokeWidth="0.5" opacity="0.07" />
          </pattern>
        </defs>
        <rect width="360" height="470" fill="url(#cutaway-grid)" />

        {/* ---- SIPIL: tanah, pondasi, kolom, pelat lantai ---- */}
        <g className="cutaway__layer" data-layer="civil">
          <path d="M20 420h320" pathLength="1" strokeWidth="2" />
          {[80, 180, 280].map((x) => (
            <path key={`footing-${x}`} d={`M${x - 22} 445h44l-8-25h-28z`} pathLength="1" />
          ))}
          {[80, 180, 280].map((x) => (
            <path key={`col-${x}`} d={`M${x} ${GROUND}V${ROOF}`} pathLength="1" strokeWidth="2.5" />
          ))}
          {[...FLOORS, ROOF].map((y) => (
            <path key={`slab-${y}`} d={`M60 ${y}h240`} pathLength="1" strokeWidth="2" />
          ))}
          <path d="M60 130V420M300 130V420" pathLength="1" strokeDasharray="4 5" opacity="0.5" />
        </g>

        {/* ---- ELEKTRIKAL: panel, riser conduit, titik lampu ---- */}
        <g className="cutaway__layer" data-layer="electrical">
          <path d="M96 344h26v32H96z" pathLength="1" />
          <path d="M102 352h14M102 360h14M102 368h8" pathLength="1" strokeWidth="1" />
          <path d="M109 344V150" pathLength="1" strokeWidth="2" />
          {FLOORS.slice(1).map((y) => (
            <g key={`circuit-${y}`}>
              <path d={`M109 ${y - 14}h112`} pathLength="1" />
              <circle cx="150" cy={y - 14} r="5" pathLength="1" />
              <circle cx="221" cy={y - 14} r="5" pathLength="1" />
            </g>
          ))}
          <path d="M109 150h48" pathLength="1" />
        </g>

        {/* ---- MEP: AHU di atap, ducting turun lalu mendatar, diffuser ---- */}
        <g className="cutaway__layer" data-layer="mep">
          <path d="M206 96h58v34h-58z" pathLength="1" />
          <path d="M215 104v18M227 104v18M239 104v18M251 104v18" pathLength="1" strokeWidth="1" />
          <path d="M235 130v42" pathLength="1" strokeWidth="3" />
          {FLOORS.slice(1).map((y) => (
            <g key={`duct-${y}`}>
              <path d={`M235 ${y - 22}H124`} pathLength="1" strokeWidth="3" />
              <path d={`M188 ${y - 22}v8h-14v-8`} pathLength="1" strokeWidth="1" />
              <path d={`M140 ${y - 22}v8h-14v-8`} pathLength="1" strokeWidth="1" />
            </g>
          ))}
          <path d="M235 172v96" pathLength="1" strokeWidth="3" />
        </g>

        {/* ---- PLUMBING: tangki atap, riser, cabang ke fixture, saluran buang ---- */}
        <g className="cutaway__layer" data-layer="plumbing">
          <path d="M94 96h54v34H94z" pathLength="1" />
          <path d="M94 110h54" pathLength="1" strokeWidth="1" opacity="0.6" />
          <path d="M121 130v272" pathLength="1" strokeWidth="2" />
          {FLOORS.slice(0, 3).map((y) => (
            <g key={`pipe-${y}`}>
              <path d={`M121 ${y - 30}h44`} pathLength="1" />
              <path d={`M165 ${y - 30}v18h-12`} pathLength="1" />
              <path d={`M153 ${y - 12}h16v10h-16z`} pathLength="1" strokeWidth="1" />
            </g>
          ))}
          <path d="M121 402h96" pathLength="1" strokeDasharray="6 4" />
          <path d="M217 402v-16" pathLength="1" />
        </g>

        {/* ---- Garis potong: penanda ketinggian sistem yang sedang dibaca ---- */}
        <g className="cutaway__cut" style={{ transform: `translateY(${cutY[active]}px)` }}>
          <path d="M14 0h332" strokeDasharray="10 6" strokeWidth="1.5" />
          <path d="M14 -6v12M346 -6v12" strokeWidth="1.5" />
        </g>
      </svg>

      <figcaption className="cutaway__caption">{caption}</figcaption>
    </figure>
  );
}
