import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { appointments, services, professionals } from "@/db/schema";
import { eq, count, and } from "drizzle-orm";

export default async function AdminPage(){
  const user=await getSession(); if(!user||user.role!=="admin") redirect("/auth/login");
  const [ap,totalServices,totalPros]=await Promise.all([
    db.select({count:count()}).from(appointments).where(and(eq(appointments.companyId,1),eq(appointments.status,"confirmed"))),
    db.select({count:count()}).from(services).where(eq(services.companyId,1)),
    db.select({count:count()}).from(professionals).where(eq(professionals.companyId,1))
  ]);
  return <main className="min-h-screen"><div className="border-b bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5"><div><p className="text-sm font-bold text-[#5b3df5]">ADMINISTRAÇÃO</p><h1 className="text-2xl font-black">Olá, {user.name.split(" ")[0]} 👋</h1></div><Link href="/booking" className="btn btn-secondary">Ver agenda</Link></div></div>
  <div className="mx-auto max-w-6xl px-5 py-8"><div className="grid gap-5 md:grid-cols-3">{[
    ["Agendamentos confirmados",ap[0]?.count??0],["Serviços ativos",totalServices[0]?.count??0],["Profissionais",totalPros[0]?.count??0]
  ].map(([label,value])=><div className="card p-6" key={String(label)}><p className="text-sm text-gray-500">{String(label)}</p><p className="mt-2 text-4xl font-black">{String(value)}</p></div>)}</div>
  <div className="card mt-6 p-7"><h2 className="text-xl font-black">AgendaPro</h2><p className="mt-2 text-gray-600">Dashboard inicial conectado ao PostgreSQL. A arquitetura está pronta para evoluir com calendário, gestão de clientes e relatórios.</p></div></div></main>
}
