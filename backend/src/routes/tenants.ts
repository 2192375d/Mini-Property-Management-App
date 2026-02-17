import { Router } from "express";
import { prisma } from "../db";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const tenants = await prisma.tenant.findMany({
      orderBy: { id: "asc" },
    });
    res.json(tenants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load tenants" });
  }
});

router.post("/", async (req, res) => {
  const { name, email } = req.body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string"
  ) {
    return res.status(400).json({ error: "Invalid input" });
  }

  try {
    const tenant = await prisma.tenant.create({
      data: { name, email },
    });
    res.status(201).json(tenant);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create tenant" });
  }
});

export default router;
