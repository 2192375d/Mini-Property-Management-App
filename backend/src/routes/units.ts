import { Router } from "express";
import { prisma } from "../db";
import type { Request } from "express";

const router = Router({ mergeParams: true });

router.get("/", async (req: Request<{ propertyId: string }>, res) => {
  const { propertyId } = req.params;
  if (typeof propertyId !== "string" || propertyId.trim() === "") {
    return res.status(400).json({ error: "Invalid propertyId" });
  }

  try {
    const units = await prisma.unit.findMany({
      where: { propertyId },
      orderBy: { id: "asc" },
      include: {
        leases: {
          include: {
            tenant: true,
          },
        },
      },
    });
    res.json(units);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load units" });
  }
});

router.post("/", async (req: Request<{ propertyId: string }>, res) => {
  const { propertyId } = req.params;
  const { name } = req.body ?? {};

  if (
    typeof propertyId !== "string" ||
    typeof name !== "string"
  ) {
    return res.status(400).json({ error: "Invalid input" });
  }

  try {
    const unit = await prisma.unit.create({
      data: { propertyId, name },
    });
    res.status(201).json(unit);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create unit" });
  }
});

export default router;
