import { db } from "@/db";
import { appointments, services } from "@/db/schema";
import { and, eq, lt, gt } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { z } from "zod";

const schema=z.object({companyId:z.number().int().positive(),serviceId:z.number().int().positive(),professionalId:z.number().int().positive(),appointmentDate:z.string(),startTime:z.string(),notes:z.string().optional()});

function addMinutes(t:string,m:number){const [h,min]=t.split(":").map(Number);const total=h*60+min+m;return `${String(Math.floor(total/60)%24).padStart(2,"0")}:${String(total%60).padStart(2,"0")}:00`}

export async function POST(req:Request){
  try{
    const user=await getSession(); if(!user)return Response.json({error:"Faça login para agendar."},{status:401});
    const p=schema.safeParse(await req.json());if(!p.success)return Response.json({error:"Dados de agendamento inválidos."},{status:400});
    const data=p.data; const [service]=await db.select().from(services).where(and(eq(services.id,data.serviceId),eq(services.companyId,data.companyId))).limit(1);
    if(!service)return Response.json({error:"Serviço não encontrado."},{status:404});
    const endTime=addMinutes(data.startTime,service.durationMinutes);
    const conflicts=await db.select({id:appointments.id}).from(appointments).where(and(
      eq(appointments.professionalId,data.professionalId),eq(appointments.appointmentDate,data.appointmentDate),
      gt(appointments.endTime,data.startTime),lt(appointments.startTime,endTime),
      eq(appointments.status,"confirmed")
    )).limit(1);
    if(conflicts.length)return Response.json({error:"Esse horário já está ocupado."},{status:409});
    const [created]=await db.insert(appointments).values({
      companyId:data.companyId,clientId:user.id,professionalId:data.professionalId,serviceId:data.serviceId,
      appointmentDate:data.appointmentDate,startTime:data.startTime,endTime,status:"pending",notes:data.notes
    }).returning();
    return Response.json(created,{status:201});
  }catch(e){console.error(e);return Response.json({error:"Não foi possível criar o agendamento."},{status:500})}
}
