import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function main() {
  const { db, pool } = await import("./index");
  const {
    companies,
    users,
    companyUsers,
    professionals,
    services,
    businessHours,
  } = await import("./schema");

  const { eq } = await import("drizzle-orm");
  const bcrypt = await import("bcryptjs");

  console.log("🌱 Criando dados iniciais...");

  const passwordHash = await bcrypt.default.hash("123456", 12);

  let [company] = await db
    .select()
    .from(companies)
    .where(eq(companies.slug, "agendapro-demo"))
    .limit(1);

  if (!company) {
    [company] = await db
      .insert(companies)
      .values({
        name: "AgendaPro Demo",
        slug: "agendapro-demo",
        description: "Empresa demonstrativa do AgendaPro",
        phone: "(11) 99999-9999",
        email: "contato@agendapro.com",
        city: "São Paulo",
        state: "SP",
      })
      .returning();
  }

  let [admin] = await db
    .select()
    .from(users)
    .where(eq(users.email, "admin@agendapro.com"))
    .limit(1);

  if (!admin) {
    [admin] = await db
      .insert(users)
      .values({
        name: "Administrador AgendaPro",
        email: "admin@agendapro.com",
        phone: "(11) 99999-9999",
        passwordHash,
        role: "admin",
      })
      .returning();
  }

  const membership = await db
    .select()
    .from(companyUsers)
    .where(eq(companyUsers.userId, admin.id))
    .limit(1);

  if (!membership.length) {
    await db.insert(companyUsers).values({
      companyId: company.id,
      userId: admin.id,
    });
  }

  const existingPros = await db
    .select()
    .from(professionals)
    .where(eq(professionals.companyId, company.id));

  if (!existingPros.length) {
    await db.insert(professionals).values([
      {
        companyId: company.id,
        name: "Carlos Oliveira",
        email: "carlos@agendapro.com",
        specialty: "Corte e barba",
      },
      {
        companyId: company.id,
        name: "Mariana Souza",
        email: "mariana@agendapro.com",
        specialty: "Beleza e estética",
      },
    ]);
  }

  const existingServices = await db
    .select()
    .from(services)
    .where(eq(services.companyId, company.id));

  if (!existingServices.length) {
    await db.insert(services).values([
      {
        companyId: company.id,
        name: "Corte Masculino",
        description: "Corte tradicional e acabamento.",
        durationMinutes: 30,
        price: "45.00",
        category: "Cabelo",
      },
      {
        companyId: company.id,
        name: "Barba",
        description: "Barba com acabamento e toalha quente.",
        durationMinutes: 30,
        price: "35.00",
        category: "Barba",
      },
      {
        companyId: company.id,
        name: "Corte + Barba",
        description: "Combo completo.",
        durationMinutes: 60,
        price: "70.00",
        category: "Combo",
      },
    ]);
  }

  const existingHours = await db
    .select()
    .from(businessHours)
    .where(eq(businessHours.companyId, company.id));

  if (!existingHours.length) {
    await db.insert(businessHours).values(
      Array.from({ length: 7 }, (_, day) => ({
        companyId: company.id,
        dayOfWeek: day,
        openTime: day === 0 ? null : "09:00",
        closeTime: day === 0 ? null : day === 6 ? "14:00" : "18:00",
        isClosed: day === 0,
      }))
    );
  }

  console.log("");
  console.log("✅ Seed concluído!");
  console.log("");
  console.log("🔐 Usuário administrador:");
  console.log("   E-mail: admin@agendapro.com");
  console.log("   Senha: 123456");
  console.log("");
  console.log("🏢 Empresa: AgendaPro Demo");
  console.log("");
  
  await pool.end();
}

main().catch((error) => {
  console.error("");
  console.error("❌ Seed falhou:");
  console.error(error);
  process.exit(1);
});