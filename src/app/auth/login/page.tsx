"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@agendapro.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setLoading(true);
    const res = await fetch("/api/auth/login", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({email,password}) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error || "Não foi possível entrar.");
    router.push(data.user.role === "admin" ? "/admin" : "/booking");
    router.refresh();
  }

  return <main className="flex min-h-screen items-center justify-center px-5 py-12">
    <div className="card w-full max-w-md p-8">
      <Link href="/" className="mx-auto flex w-fit items-center gap-2 font-black text-xl"><span className="rounded-xl bg-[#5b3df5] p-2 text-white"><CalendarDays/></span>AgendaPro</Link>
      <h1 className="mt-8 text-3xl font-black">Bem-vindo de volta</h1>
      <p className="mt-2 text-gray-500">Entre para gerenciar seus agendamentos.</p>
      <form onSubmit={submit} className="mt-7 space-y-4">
        <label className="block text-sm font-bold">E-mail<input className="input mt-2" type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label>
        <label className="block text-sm font-bold">Senha<input className="input mt-2" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label>
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
        <button disabled={loading} className="btn btn-primary w-full">{loading ? "Entrando..." : "Entrar"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-500">Não tem conta? <Link className="font-bold text-[#5b3df5]" href="/auth/register">Criar conta</Link></p>
    </div>
  </main>;
}
