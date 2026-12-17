"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const input = "mt-1 w-full rounded-xl border border-butter/60 bg-paper px-4 py-3";
const tombol = "w-full rounded-xl px-4 py-3 text-sm font-semibold disabled:opacity-60";

export default function AuthForm({ mode }) {
  const daftar = mode === "daftar";
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function kirim(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const { error } = daftar ? await authClient.signUp.email(data) : await authClient.signIn.email(data);
    setLoading(false);
    if (error) return setError(daftar ? "Gagal daftar. Cek data atau pakai email lain." : "Email atau kata sandi salah.");
    router.push("/");
    router.refresh();
  }

  return (
    <div className="grid overflow-hidden rounded-3xl bg-paper md:grid-cols-2">
      <div className="order-last min-h-40 bg-butter bg-[url('/toko.jpg')] bg-cover bg-center md:order-first" />
      <div className="p-6 md:p-10">
        <p className="text-xs font-bold text-promo">AKUN SISARASA</p>
        <h1 className="my-3 font-judul text-3xl font-bold md:text-4xl">
          {daftar ? "Buat akun pembeli" : "Selamat datang kembali."}
        </h1>
        <p className="mb-4">{daftar ? "Simpan alamat dan pantau pesanan dalam satu akun." : "Masuk untuk memesan dan melacak roti favoritmu."}</p>
        <form onSubmit={kirim} className="space-y-4 text-sm font-semibold">
          {daftar && <label className="block">Nama lengkap<input name="name" required className={input} placeholder="Nadia Putri" /></label>}
          <label className="block">Email<input name="email" type="email" required className={input} placeholder="pembeli@demo.id" /></label>
          <label className="block">Kata sandi<input name="password" type="password" required minLength={8} className={input} placeholder="••••••••" /></label>
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <button disabled={loading} className={`${tombol} bg-crust text-white`}>
            {loading ? "Memproses…" : daftar ? "Daftar akun →" : "Masuk →"}
          </button>
        </form>
        {!daftar && (
          <button onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/" })} className={`${tombol} mt-3 border border-butter`}>
            Masuk dengan Google
          </button>
        )}
        <Link href={daftar ? "/login" : "/register"} className="mt-3 inline-block rounded-xl border border-butter px-4 py-3 text-sm font-semibold">
          {daftar ? "Kembali ke masuk" : "Buat akun"}
        </Link>
      </div>
    </div>
  );
}
