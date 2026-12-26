// Gambar pembuka: Gunung Slamet, perbukitan, pinus, joglo, Menara Teratai, dan rumpun bambu.
const BAMBU = [[36, 470, 1.9], [92, 480, 1.45], [140, 485, 1.1], [500, 485, 0.75], [534, 488, 1], [986, 488, 0.95], [1022, 485, 0.7], [1290, 485, 1.15], [1346, 480, 1.6], [1404, 470, 2]]
const PINUS = [[250, 330], [286, 318], [322, 330], [640, 372], [668, 362], [1112, 318], [1146, 306], [1180, 316], [1214, 330]]

function Bambu({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className="fill-daun-300 stroke-daun-300">
      <path d="M0 0V-46M0-50V-96M0-100V-140" fill="none" strokeWidth="8" />
      <path d="M2-50C18-70 34-72 46-66 36-54 20-46 2-50ZM-2-100C-18-120-34-122-46-116-36-104-20-96-2-100ZM0-140C10-160 6-176 0-186-8-174-10-158 0-140Z" stroke="none" />
    </g>
  )
}

export default function Lanskap() {
  return (
    <svg viewBox="0 0 1440 480" aria-hidden="true" className="pointer-events-none relative -ml-[88%] block w-[245%] max-w-none md:ml-0 md:w-full">
      <defs>
        <clipPath id="badan-gunung"><path d="M330 480C520 400 660 250 752 74L772 84 792 66 822 80C910 250 1080 400 1290 480Z" /></clipPath>
        <pattern id="daun-bukit" width="92" height="70" patternUnits="userSpaceOnUse">
          <path d="M24 44C8 35 4 22 8 12 11 5 19 3 24 10 29 3 37 5 40 12 44 22 40 35 24 44ZM24 44V14M24 34 15 25M24 34 33 25M70 68C54 59 50 46 54 36 57 29 65 27 70 34 75 27 83 29 86 36 90 46 86 59 70 68ZM70 68V38M70 58 61 49M70 58 79 49" fill="none" strokeWidth="2" className="stroke-daun-600" />
        </pattern>
      </defs>
      <circle cx="984" cy="196" r="66" className="fill-sogan-50" />
      <g className="naik">
        <g clipPath="url(#badan-gunung)">
          <rect x="330" y="60" width="960" height="420" className="fill-sogan" />
          <path d="M792 66C770 170 850 210 820 300 800 370 850 420 840 480H1300V60Z" className="fill-black/20" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path key={i} d={`M300 ${190 + i * 46}Q786 ${80 + i * 40} 1300 ${190 + i * 46}`} fill="none" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1 11" className="stroke-sogan-300" />
          ))}
        </g>
      </g>
      <path d="M0 330C170 270 290 300 430 336 600 380 700 350 860 322 1040 290 1210 270 1440 318V480H0Z" className="fill-daun-600" />
      {PINUS.map(([x, y]) => (
        <path key={x} d={`M${x} ${y - 62}l16 30h-9l14 26h-18v14h-6v-14h-18l14-26h-9z`} className="fill-daun-900" />
      ))}
      <g className="fill-daun-900">
        <path d="M880 326v-22h-14l26-14 8-16h44l8 16 26 14h-14v22h-10v-20h-14v20h-10v-20h-14v20h-10v-20h-14v20z" />
        <path d="M1069 300l5-86h8l5 86zM1078 214c-24-4-26-20-22-28 6 2 10 6 12 12 0-10 4-18 10-24 6 6 10 14 10 24 2-6 6-10 12-12 4 8 2 24-22 28z" />
      </g>
      <path d="M0 392C190 340 330 402 520 408 720 414 860 356 1060 360 1220 364 1320 400 1440 378V480H0Z" className="fill-daun-700" />
      <path d="M0 392C190 340 330 402 520 408 720 414 860 356 1060 360 1220 364 1320 400 1440 378V480H0Z" fill="url(#daun-bukit)" />
      {BAMBU.map(([x, y, s]) => <Bambu key={x} x={x} y={y} s={s} />)}
      <path d="M0 452C240 424 420 470 720 456 1000 442 1180 430 1440 456V481H0Z" className="fill-daun-900" />
    </svg>
  )
}
