import { Router } from "express";
import { prisma } from "../db";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const properties = await prisma.property.findMany({
      orderBy: { id: "asc" },
    });
    res.json(properties);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load properties" });
  }
});

router.post("/", async (req, res) => {
  const { userId, name, address } = req.body ?? {};

  if (
    typeof userId !== "string" ||
    typeof name !== "string" ||
    typeof address !== "string"
  ) {
    return res.status(400).json({ error: "Invalid input" });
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

export default router;
