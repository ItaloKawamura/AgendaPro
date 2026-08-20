import Link from "next/link";
import { CalendarCheck, Clock3, ShieldCheck, ArrowRight } from "lucide-react";
import { Nav } from "@/components/Nav";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex rounded-full bg-[#eeebff] px-3 py-1 text-sm font-bold text-[#5139d9]">
              Agendamento simples, gestão inteligente
            </span>
            <h1 className="mt-5 text-5xl font-black leading-tight tracking-tight md:text-6xl">
              Sua agenda organizada. Seus clientes mais satisfeitos.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              O AgendaPro centraliza horários, profissionais, serviços e atendimentos em uma experiência rápida e acessível.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="btn btn-primary">Agendar atendimento <ArrowRight size={18}/></Link>
              <Link href="/auth/register" className="btn border border-gray-200 bg-white">Criar conta</Link>
            </div>
          </div>
          <div className="card p-5">
            <div className="rounded-2xl bg-[#f3f1ff] p-6">
              <div className="flex items-center justify-between">
                <div><p className="text-sm text-gray-500">Hoje</p><h2 className="text-2xl font-black">Minha agenda</h2></div>
                <CalendarCheck className="text-[#5b3df5]" size={30}/>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  ["09:00", "Corte Masculino", "Carlos"],
                  ["10:30", "Barba", "Mariana"],
                  ["14:00", "Corte + Barba", "Carlos"],
                ].map(([time, service, person]) => (
                  <div key={time} className="flex items-center gap-4 rounded-xl bg-white p-4">
                    <b className="text-[#5b3df5]">{time}</b>
                    <div className="flex-1"><b>{service}</b><p className="text-sm text-gray-500">{person}</p></div>
                    <span className="rounded-full bg-green-50 px-2 py-1 text-xs font-bold text-green-700">Confirmado</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-3">
            {[
              [CalendarCheck, "Agenda em um só lugar", "Visualize e organize todos os atendimentos sem planilhas."],
              [Clock3, "Horários inteligentes", "O sistema evita conflitos e considera duração e disponibilidade."],
              [ShieldCheck, "Experiência segura", "Autenticação e permissões para cada perfil de usuário."],
            ].map(([Icon, title, text]) => (
              <div className="card p-6" key={String(title)}>
                <div className="mb-5 inline-flex rounded-xl bg-[#eeebff] p-3 text-[#5b3df5]"><Icon size={24}/></div>
                <h3 className="text-xl font-black">{String(title)}</h3>
                <p className="mt-2 leading-7 text-gray-600">{String(text)}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
