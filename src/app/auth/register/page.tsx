"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({name:"",email:"",phone:"",password:""});
  const [error,setError] = useState(""); const [loading,setLoading]=useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(""); setLoading(true);
    const res = await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    const data=await res.json(); setLoading(false);
    if(!res.ok) return setError(data.error||"Erro ao criar conta.");
    router.push("/booking");
  }
  return <main className="flex min-h-screen items-center justify-center px-5 py-12">
    <div className="card w-full max-w-md p-8">
      <h1 className="text-3xl font-black">Crie sua conta</h1><p className="mt-2 text-gray-500">Comece a usar o AgendaPro gratuitamente.</p>
      <form onSubmit={submit} className="mt-7 space-y-4">
        {([["name","Nome completo","text"],["email","E-mail","email"],["phone","Telefone","tel"],["password","Senha","password"]] as const).map(([key,label,type])=><label key={key} className="block text-sm font-bold">{label}<input className="input mt-2" type={type} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} required /></label>)}
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button className="btn btn-primary w-full" disabled={loading}>{loading?"Criando...":"Criar conta"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-500">Já possui conta? <Link className="font-bold text-[#5b3df5]" href="/auth/login">Entrar</Link></p>
    </div>
  </main>;
}
