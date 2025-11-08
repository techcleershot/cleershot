// import { PrismaClient } from "./generated/prisma";
import { PrismaClient } from "@/lib/generated/prisma";


declare global {
  var prisma: PrismaClient | undefined;
}

export const db =
  global.prisma ||
  new PrismaClient({
    log: ["query", "info", "warn", "error"],
  });

if (process.env.NODE_ENV !== "production") {
  global.prisma = db;
}
