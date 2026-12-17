"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [["/", "Beranda"], ["/menu", "Menu"], ["/keranjang", "Keranjang"], ["/pesanan", "Pesanan"], ["/profil", "Akun"]];

export default function BottomNav() {
  const path = usePathname();
  const aktif = (href) =>
    href === "/profil" ? ["/profil", "/login", "/register"].some((p) => path.startsWith(p))
    : href === "/" ? path === "/" : path.startsWith(href);
  return (
    <nav className="fixed inset-x-0 bottom-0 grid grid-cols-5 gap-1 bg-paper p-2 text-center text-xs shadow md:hidden">
      {menu.map(([href, label]) => (
        <Link key={href} href={href} className={`rounded-lg py-3 ${aktif(href) ? "bg-butter/40 font-bold" : ""}`}>{label}</Link>
      ))}
    </nav>
  );
}
