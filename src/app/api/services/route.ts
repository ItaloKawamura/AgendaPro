import { db } from "@/db";
import { services } from "@/db/schema";
import { eq, and } from "drizzle-orm";
export async function GET(req:Request){const id=Number(new URL(req.url).searchParams.get("companyId")||1);const rows=await db.select().from(services).where(and(eq(services.companyId,id),eq(services.isActive,true)));return Response.json(rows);}
