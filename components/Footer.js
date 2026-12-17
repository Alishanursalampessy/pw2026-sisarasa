import Link from "next/link";

export default function Footer() {
  return (
    <footer className="hidden bg-cocoa text-cream md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-10 py-6 text-sm">
        <span className="font-judul text-xl font-bold">Sisarasa.</span>
        <span>Jl. Riau, Bandung, Jawa Barat · Buka setiap hari 06.00–19.00 WIB</span>
        <Link href="/tentang" className="text-butter">Tentang toko →</Link>
      </div>
    </footer>
  );
}
