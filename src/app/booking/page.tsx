"use client";
import { useEffect, useState } from "react";
import { Nav } from "@/components/Nav";
import { CalendarDays, Clock, UserRound } from "lucide-react";

type Item={id:number;name:string;durationMinutes?:number;price?:string;specialty?:string};
export default function BookingPage(){
  const [services,setServices]=useState<Item[]>([]); const [pros,setPros]=useState<Item[]>([]);
  const [serviceId,setServiceId]=useState(""); const [professionalId,setProfessionalId]=useState("");
  const [date,setDate]=useState(new Date().toISOString().slice(0,10)); const [time,setTime]=useState("09:00");
  const [message,setMessage]=useState("");
  useEffect(()=>{Promise.all([fetch("/api/services?companyId=1").then(r=>r.json()),fetch("/api/professionals?companyId=1").then(r=>r.json())]).then(([s,p])=>{setServices(s);setPros(p)})},[]);
  async function book(){setMessage(""); const r=await fetch("/api/appointments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({companyId:1,serviceId:Number(serviceId),professionalId:Number(professionalId),appointmentDate:date,startTime:time})}); const d=await r.json(); setMessage(r.ok?"Agendamento criado com sucesso!":d.error||"Faça login para agendar.");}
  return <><Nav/><main className="mx-auto max-w-5xl px-5 py-12"><div className="mb-10"><p className="font-bold text-[#5b3df5]">AGENDAMENTO</p><h1 className="mt-2 text-4xl font-black">Escolha seu atendimento</h1><p className="mt-2 text-gray-600">Selecione o serviço, profissional, data e horário.</p></div>
    <div className="grid gap-6 md:grid-cols-2">
      <section className="card p-6"><h2 className="text-xl font-black">1. Serviço</h2><div className="mt-4 space-y-3">{services.map(s=><button key={s.id} onClick={()=>setServiceId(String(s.id))} className={`w-full rounded-xl border p-4 text-left ${serviceId==String(s.id)?"border-[#5b3df5] bg-[#f3f1ff]":"border-gray-200"}`}><b>{s.name}</b><p className="text-sm text-gray-500">{s.durationMinutes} min · R$ {s.price}</p></button>)}</div></section>
      <section className="card p-6"><h2 className="text-xl font-black">2. Profissional</h2><div className="mt-4 space-y-3">{pros.map(p=><button key={p.id} onClick={()=>setProfessionalId(String(p.id))} className={`w-full rounded-xl border p-4 text-left ${professionalId==String(p.id)?"border-[#5b3df5] bg-[#f3f1ff]":"border-gray-200"}`}><div className="flex items-center gap-3"><span className="rounded-full bg-gray-100 p-2"><UserRound size={18}/></span><div><b>{p.name}</b><p className="text-sm text-gray-500">{p.specialty||"Profissional"}</p></div></div></button>)}</div></section>
      <section className="card p-6"><h2 className="text-xl font-black">3. Data e horário</h2><div className="mt-4 grid gap-4"><label className="text-sm font-bold">Data<input className="input mt-2" type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={e=>setDate(e.target.value)}/></label><label className="text-sm font-bold">Horário<select className="input mt-2" value={time} onChange={e=>setTime(e.target.value)}>{["09:00","09:30","10:00","10:30","11:00","14:00","14:30","15:00","15:30","16:00","17:00"].map(t=><option key={t}>{t}</option>)}</select></label></div></section>
      <section className="card p-6"><h2 className="text-xl font-black">4. Confirmar</h2><div className="mt-5 space-y-3 text-sm text-gray-600"><p><CalendarDays className="mr-2 inline"/> {date}</p><p><Clock className="mr-2 inline"/> {time}</p><button disabled={!serviceId||!professionalId} onClick={book} className="btn btn-primary mt-4 w-full disabled:cursor-not-allowed disabled:opacity-50">Confirmar agendamento</button>{message&&<p className="mt-3 rounded-lg bg-gray-50 p-3 font-semibold">{message}</p>}</div></section>
    </div>
  </main></>;
}
