import Link from "next/link";
import { CalendarDays, LogIn } from "lucide-react";

export function Nav() {
  return (
    <header className="border-b border-gray-200 bg-white/90 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2 font-black text-xl">
          <span className="rounded-xl bg-[#5b3df5] p-2 text-white"><CalendarDays size={20}/></span>
          AgendaPro
        </Link>
        <nav className="flex items-center gap-3">
          <Link className="hidden text-sm font-semibold text-gray-600 sm:block" href="/booking">Agendar</Link>
          <Link className="btn btn-secondary text-sm" href="/auth/login"><LogIn size={16}/> Entrar</Link>
        </nav>
      </div>
    </header>
  );
}
