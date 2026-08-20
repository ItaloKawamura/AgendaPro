# 📅 AgendaPro

Sistema full-stack de agendamento desenvolvido para portfólio.

## Stack

- Next.js + React + TypeScript
- PostgreSQL
- Drizzle ORM
- JWT
- Zod
- Tailwind CSS
- Recharts

## Funcionalidades

- Landing page responsiva
- Cadastro e login
- Sessão com cookie HTTP-only
- Perfis de usuário
- Cadastro de serviços
- Profissionais
- Agendamento
- Validação de conflito de horários
- Dashboard administrativo
- PostgreSQL com Drizzle

## Rodando localmente

### 1. Criar banco

No PostgreSQL/pgAdmin crie:

```sql
CREATE DATABASE agenda_db;
```

### 2. Configurar ambiente

Copie `.env.example` para `.env.local` e ajuste:

```env
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/agenda_db
JWT_SECRET=uma-chave-secreta
```

### 3. Instalar

```bash
npm install
```

### 4. Criar tabelas

```bash
npm run db:push
```

### 5. Iniciar

```bash
npm run dev
```

Abra http://localhost:3000

### Login demo

E-mail: `admin@agendapro.com`  
Senha: `123456`

> O seed pode ser expandido para popular serviços, profissionais e horários. Nunca use a senha demo em produção.

## Objetivo de portfólio

O projeto foi pensado para demonstrar arquitetura full-stack, modelagem relacional, autenticação, regras de negócio, APIs REST, UX responsiva e integração com PostgreSQL.
