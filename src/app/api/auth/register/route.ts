import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { createSession } from "@/lib/auth";

const schema = z.object({name:z.string().min(2),email:z.email(),phone:z.string().optional(),password:z.string().min(6)});

export async function POST(req:Request){
  try{
    const parsed=schema.safeParse(await req.json()); if(!parsed.success) return Response.json({error:"Dados inválidos."},{status:400});
    const data=parsed.data; const existing=await db.select({id:users.id}).from(users).where(eq(users.email,data.email)).limit(1);
    if(existing.length) return Response.json({error:"E-mail já cadastrado."},{status:409});
    const passwordHash=await bcrypt.hash(data.password,12);
    const [user]=await db.insert(users).values({name:data.name,email:data.email,phone:data.phone,passwordHash,role:"client"}).returning({id:users.id,name:users.name,email:users.email,role:users.role});
    await createSession(user);
    return Response.json({user},{status:201});
  }catch(e){console.error(e);return Response.json({error:"Erro interno ao criar conta."},{status:500})}
}
