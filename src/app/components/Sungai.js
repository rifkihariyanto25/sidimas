// Sungai Serayu yang berkelok di belakang foto. `alur` berisi titik [x, y] dalam persen dari pita, dari hulu ke hilir.
const jalur = (alur) =>
  alur.slice(1).reduce((d, [x, y], i) => {
    const tengah = (alur[i][1] + y) / 2
    return `${d}C${alur[i][0]} ${tengah} ${x} ${tengah} ${x} ${y}`
  }, `M${alur[0].join(' ')}`)

const LAPIS = [
  ['stroke-sogan-50', 1],
  ['stroke-sogan-300', 0.8],
  ['stroke-sogan-50', 0.74],
  ['arus stroke-sogan', 0.42],
  ['stroke-sogan-50', 0.36],
]

function Alur({ alur, lebar, className }) {
  const d = jalur(alur)
  return (
    <div className={`absolute inset-0 ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" strokeLinecap="round" className="h-full w-full">
        {LAPIS.map(([warna, kali]) => (
          <path key={kali} d={d} strokeWidth={lebar * kali} vectorEffect="non-scaling-stroke" className={warna} />
        ))}
      </svg>
      {/* Bunga dan daun hanyut, seperti pada batik Serayuan. */}
      {alur.slice(1, -2).map(([x, y], i) => (
        <svg key={y} viewBox="-40 -40 80 80" className="absolute w-14 -translate-x-1/2 -translate-y-1/2 md:w-20" style={{ left: `${x}%`, top: `${y}%`, rotate: `${i * 50 + 20}deg` }}>
          {i % 2 ? (
            <>
              <path d="M0 34C-24 22-32 4-26-12-22-24-10-27 0-17 10-27 22-24 26-12 32 4 24 22 0 34Z" className="fill-daun-700" />
              <path d="M0 34V-14M0 22-15 8M0 22 15 8M0 9-19-7M0 9 19-7" fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-kunyit" />
            </>
          ) : (
            <>
              {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
                <ellipse key={r} rx="6.5" ry="14" cy="-19" transform={`rotate(${r})`} strokeWidth="2" className="fill-kunyit stroke-sogan" />
              ))}
              <circle r="7" className="fill-sogan" />
            </>
          )}
        </svg>
      ))}
    </div>
  )
}

export default function Sungai({ hp, desktop }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <Alur alur={hp} lebar={84} className="md:hidden" />
      <Alur alur={desktop} lebar={140} className="hidden md:block" />
    </div>
  )
}
