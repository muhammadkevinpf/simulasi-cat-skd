import { config as loadEnv } from "dotenv";
import fs from "fs";
import path from "path";
import { Client, Pool } from "pg";
import { runSeed } from "./seed";

loadEnv({ path: path.resolve(process.cwd(), ".env.local") });
loadEnv();

async function ensureDatabaseExists(databaseUrl: string) {
  const parsed = new URL(databaseUrl);
  const dbName = parsed.pathname.replace(/^\//, "");

  if (!dbName || !/^[a-zA-Z0-9_]+$/.test(dbName)) {
    throw new Error(
      `Nama database tidak valid: "${dbName}". Gunakan hanya huruf, angka, dan underscore.`
    );
  }

  const adminUrl = new URL(databaseUrl);
  adminUrl.pathname = "/postgres";

  const adminClient = new Client({ connectionString: adminUrl.toString() });
  await adminClient.connect();

  try {
    const existsRes = await adminClient.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [dbName]
    );
    if (existsRes.rowCount === 0) {
      await adminClient.query(`CREATE DATABASE "${dbName}"`);
      console.log(`Database lokal "${dbName}" berhasil dibuat.`);
    } else {
      console.log(`Database lokal "${dbName}" sudah tersedia.`);
    }
  } finally {
    await adminClient.end();
  }
}

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL belum diatur. Silakan buat file .env.local berdasarkan .env.example."
    );
  }

  await ensureDatabaseExists(databaseUrl);

  const pool = new Pool({ connectionString: databaseUrl });
  try {
    const schemaPath = path.resolve(process.cwd(), "db", "schema.sql");
    const schemaSql = fs.readFileSync(schemaPath, "utf8");
    await pool.query(schemaSql);
    console.log("Skema tabel PostgreSQL (3NF) berhasil diterapkan.");

    await runSeed(pool);
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Gagal setup database PostgreSQL:", err);
  process.exit(1);
});
