import { db } from "@/db";
import { professionals } from "@/db/schema";
import { eq, and } from "drizzle-orm";
export async function GET(req:Request){const id=Number(new URL(req.url).searchParams.get("companyId")||1);const rows=await db.select().from(professionals).where(and(eq(professionals.companyId,id),eq(professionals.isActive,true)));return Response.json(rows);}
