// Gunungan wayang yang dialiri Serayu. Kelokan sungainya membentuk huruf S. Warnanya ikut `text-*`.
export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-[0.22em] font-judul font-extrabold leading-none ${className}`}>
      <svg viewBox="0 0 64 74" className="h-[1.25em] w-auto shrink-0" fill="currentColor" fillRule="evenodd" aria-hidden="true">
        <path d="M32 1C34 10 39 16 46 24 56 35 61 43 58 52 56 58 51 61 46 62L54 73H10L18 62C13 61 8 58 6 52 3 43 8 35 18 24 25 16 30 10 32 1ZM33 17C25 24 21 29 25 35 29 40 38 42 40 49 42 57 32 63 24 73H38C44 65 50 56 45 48 41 41 32 38 31 32 30 27 33 23 33 17Z" />
      </svg>
      SIDimas
    </span>
  )
}
