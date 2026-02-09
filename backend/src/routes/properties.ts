import { PrismaClient } from "@prisma/client/extension";
import { PrismaNeon } from "@prisma/adapter-neon";
import express from "express";

const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

const app = express()


app.get("/properties", async (_req, res) => {
  try {
    const properties = await prisma.property.findMany({
      orderBy: { name: "asc" },
    });
    res.json(properties);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load properties" });
  }
});

app.post("/properties", async (req, res) => {
  const { userId, name, address } = req.body ?? {};

  if (
    typeof userId !== "string" ||
    userId.trim() === "" ||
    typeof name !== "string" ||
    name.trim() === "" ||
    typeof address !== "string" ||
    address.trim() === ""
  ) {
    return res.status(400).json({ error: "Invalid payload" });
  }

  try {
    const property = await prisma.property.create({
      data: { userId, name, address },
    });
    res.status(201).json(property);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create property" });
  }
});
