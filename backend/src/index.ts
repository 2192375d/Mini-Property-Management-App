import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { neonConfig } from "@neondatabase/serverless";
import { ExpressAuth } from "@auth/express";

import GitHub from "@auth/express/providers/github";

import propertiesRouter from "./routes/properties";
import unitsRouter from "./routes/units";
import tenantRouter from "./routes/tenants"
import leasesRouter from "./routes/leases"


dotenv.config();

neonConfig.fetchConnectionCache = true;

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const app = express();

app.use(cors());
app.use(express.json());

app.set("trust proxy", true);

app.get('/', (_req, res) => {
  res.send("hello");
});

app.use("/auth", ExpressAuth({
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID!, clientSecret:
        process.env.GITHUB_SECRET!
    }),
  ],
}));


app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/properties", propertiesRouter)
app.use("/properties/:propertyId", unitsRouter)
app.use("/tenant", tenantRouter)
app.use("/leases", leasesRouter)

const port = process.env.PORT ? Number(process.env.PORT) : 4000;

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
