import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-paper">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-10">
        <Link href="/" className="font-judul text-2xl font-bold">
          Sisarasa. <span className="font-teks text-xs text-crust">TOKO ROTI</span>
        </Link>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          <Link href="/">Beranda</Link>
          <Link href="/menu">Menu roti</Link>
          <Link href="/tentang">Tentang</Link>
        </nav>
        <nav className="hidden items-center gap-4 text-sm font-medium md:flex">
          <Link href="/keranjang">Keranjang</Link>
          <Link href="/pesanan">Pesanan</Link>
          <Link href="/profil" className="rounded-lg bg-crust px-4 py-2 text-white">Akun</Link>
        </nav>
      </div>
    </header>
  );
}
