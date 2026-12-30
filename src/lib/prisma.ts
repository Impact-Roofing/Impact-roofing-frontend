// lib/prisma.ts  (en el repo va en src/lib/prisma.ts)
// Singleton para evitar abrir un cliente nuevo en cada hot-reload en desarrollo.
// Si en Advanced Team Elite tu lib/prisma.ts es distinto (adapter, Prisma 7,
// etc.), usa ese archivo tal cual en lugar de este.
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;