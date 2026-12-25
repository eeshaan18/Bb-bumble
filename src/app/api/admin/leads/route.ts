import { NextResponse } from "next/server";
import { Pool } from "pg";

const globalForPg = globalThis as unknown as {
  vaultPool: Pool | undefined;
  vaultTableReady: boolean | undefined;
};

function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString || connectionString.includes("USER:PASSWORD")) {
    return null;
  }
  if (!globalForPg.vaultPool) {
    globalForPg.vaultPool = new Pool({
      connectionString,
      ssl: connectionString.includes("localhost")
        ? false
        : { rejectUnauthorized: false },
    });
  }
  return globalForPg.vaultPool;
}

async function ensureVaultTable(pool: Pool) {
  if (globalForPg.vaultTableReady) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS royal_vault_entries (
      id TEXT PRIMARY KEY,
      registry_number SERIAL UNIQUE NOT NULL,
      track TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      city TEXT NOT NULL,
      whatsapp VARCHAR(24),
      ritual_hour TEXT,
      prescribed_pour TEXT,
      chest_size TEXT,
      venue_name TEXT,
      venue_type TEXT,
      role_title TEXT,
      reference_code TEXT UNIQUE NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  globalForPg.vaultTableReady = true;
}

function verifyPassword(provided: string | undefined) {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured) {
    return {
      ok: false,
      status: 500,
      error: "ADMIN_PASSWORD is not configured in environment variables.",
    };
  }
  if (!provided || provided.trim() !== configured.trim()) {
    return {
      ok: false,
      status: 401,
      error: "Invalid Vault access key.",
    };
  }
  return { ok: true, status: 200, error: null };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const auth = verifyPassword(body.password);
    if (!auth.ok) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const pool = getPool();
    if (!pool) {
      return NextResponse.json({
        storageMode: "preview",
        entries: [],
        message: "DATABASE_URL is not connected yet.",
      });
    }

    await ensureVaultTable(pool);

    const result = await pool.query(`
      SELECT
        id,
        registry_number,
        track,
        full_name,
        email,
        city,
        whatsapp,
        ritual_hour,
        prescribed_pour,
        chest_size,
        venue_name,
        venue_type,
        role_title,
        reference_code,
        created_at
      FROM royal_vault_entries
      ORDER BY created_at DESC
      LIMIT 1000
    `);

    return NextResponse.json({
      storageMode: "postgres",
      entries: result.rows,
    });
  } catch (err) {
    console.error("[Admin Leads API Error]:", err);
    return NextResponse.json(
      { error: "Could not load Vault entries. Check your DATABASE_URL." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const body = (await request.json()) as { password?: string; id?: string };
    const auth = verifyPassword(body.password);
    if (!auth.ok) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    if (!body.id) {
      return NextResponse.json(
        { error: "Missing entry ID." },
        { status: 400 }
      );
    }

    const pool = getPool();
    if (!pool) {
      return NextResponse.json(
        { error: "DATABASE_URL is not connected." },
        { status: 400 }
      );
    }

    await ensureVaultTable(pool);
    await pool.query(`DELETE FROM royal_vault_entries WHERE id = $1`, [body.id]);

    return NextResponse.json({ deleted: true, id: body.id });
  } catch (err) {
    console.error("[Admin Delete API Error]:", err);
    return NextResponse.json(
      { error: "Could not remove the entry right now." },
      { status: 500 }
    );
  }
}
