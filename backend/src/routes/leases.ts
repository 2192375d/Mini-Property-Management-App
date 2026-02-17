import { Router } from "express";
import { prisma } from "../db";
import { Prisma } from "@prisma/client";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const leases = await prisma.lease.findMany({
      orderBy: { startDate: "desc" },
    });
    res.json(leases);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load leases" });
  }
});

router.post("/", async (req, res) => {
  const { unitId, tenantId, startDate, endDate, fee } = req.body ?? {};

  if (
    typeof unitId !== "string" ||
    typeof tenantId !== "string" ||
    typeof startDate !== "string" ||
    typeof endDate !== "string" ||
    typeof fee !== "string"
  ) {
    return res.status(400).json({ error: "Invalid input" });
  }

  try {
    const lease = await prisma.lease.create({
      data: {
        unitId,
        tenantId,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        fee: new Prisma.Decimal(fee),
      },
    });
    res.status(201).json(lease);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create lease" });
  }
});

export default router;
