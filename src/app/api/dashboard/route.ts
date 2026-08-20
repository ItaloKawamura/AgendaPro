import { db } from "@/db";
import { appointments } from "@/db/schema";
import { eq, count } from "drizzle-orm";
export async function GET(){const rows=await db.select({status:appointments.status,total:count()}).from(appointments).where(eq(appointments.companyId,1)).groupBy(appointments.status);return Response.json(rows);}
