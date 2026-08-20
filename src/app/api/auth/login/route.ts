import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { createSession } from "@/lib/auth";

export async function POST(req:Request){
  try{
    const parsed=z.object({email:z.email(),password:z.string().min(1)}).safeParse(await req.json());
    if(!parsed.success)return Response.json({error:"E-mail ou senha inválidos."},{status:400});
    const [user]=await db.select().from(users).where(eq(users.email,parsed.data.email)).limit(1);
    if(!user||!user.isActive||!(await bcrypt.compare(parsed.data.password,user.passwordHash)))return Response.json({error:"E-mail ou senha incorretos."},{status:401});
    const session={id:user.id,name:user.name,email:user.email,role:user.role};
    await createSession(session);
    return Response.json({user:session});
  }catch(e){console.error(e);return Response.json({error:"Erro interno ao entrar."},{status:500})}
}
