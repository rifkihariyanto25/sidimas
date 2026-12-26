export default function GagalMuat({ onRetry }) {
  return (
    <div role="alert" className="rounded-lg bg-red-50 p-5 text-red-800">
      <p className="font-bold">Data belum bisa dimuat</p>
      <p className="mt-1">Isi yang sudah tersimpan tidak berubah. Supabase tidak merespons atau menolak permintaan.</p>
      <button type="button" className="tombol mt-4" onClick={onRetry}>Muat ulang data</button>
    </div>
  )
}
