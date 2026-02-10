import dotenv from "dotenv";
import { PrismaClient, Prisma } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";

dotenv.config();
neonConfig.fetchConnectionCache = true;

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const prisma = new PrismaClient({
  adapter: new PrismaNeon({ connectionString }),
});

const user = await prisma.user.create({
  data: {
    name: "landlord",
    email: "landlord@example.com"
  },
});

const property = await prisma.property.create({
  data: {
    userId: user.id,
    name: "Main St Duplex",
    address: "123 Main St",
  },
});

const unit = await prisma.unit.create({
  data: {
    propertyId: property.id,
    name: "Unit 1A",
  },
});

const tenant = await prisma.tenant.create({
  data: {
    name: "Alice Johnson",
    email: "alice@example.com",
  },
});

const lease = await prisma.lease.create({
  data: {
    unitId: unit.id,
    tenantId: tenant.id,
    startDate: new Date("2025-01-01"),
    endDate: new Date("2025-12-31"),
    fee: new Prisma.Decimal("1800.00"),
  },
});

console.log({ user, property, unit, tenant, lease });

await prisma.$disconnect();
