import { NextResponse } from "next/server";
import crypto from "crypto";
import { Pool } from "pg";


type InquiryTrack = "COLLECTOR" | "HOSPITALITY";
type RitualHour = "XI_MORNING" | "IV_AFTERNOON" | "IX_DUSK";
type ChestSize = "DISCOVERY_6" | "SOVEREIGN_12";

interface VaultPayload {
  track?: InquiryTrack;
  fullName?: string;
  email?: string;
  city?: string;
  whatsapp?: string;
  // Collector fields
  ritualHour?: RitualHour;
  prescribedPour?: string;
  chestSize?: ChestSize;
  // Hospitality fields
  venueName?: string;
  venueType?: string;
  roleTitle?: string;
}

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

function makeReferenceCode(track: InquiryTrack, ritualHour?: RitualHour): string {
  const hex = crypto.randomBytes(2).toString("hex").toUpperCase();
  if (track === "HOSPITALITY") {
    return `HOSP-27-${hex}`;
  }
  const hourTag =
    ritualHour === "XI_MORNING"
      ? "XI"
      : ritualHour === "IX_DUSK"
      ? "IX"
      : "IV";
  return `BBB-${hourTag}-${hex}`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as VaultPayload;
    const track: InquiryTrack =
      body.track === "HOSPITALITY" ? "HOSPITALITY" : "COLLECTOR";

    const fullName = (body.fullName || "").trim();
    const email = (body.email || "").trim().toLowerCase();
    const city = (body.city || "").trim();
    const whatsapp = (body.whatsapp || "").trim().slice(0, 24) || null;

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (city.length < 2) {
      return NextResponse.json(
        { error: "Please enter your city." },
        { status: 400 }
      );
    }

    const ritualHour: RitualHour =
      body.ritualHour === "XI_MORNING" || body.ritualHour === "IX_DUSK"
        ? body.ritualHour
        : "IV_AFTERNOON";
    const prescribedPour = (body.prescribedPour || "").trim() || null;
    const chestSize: ChestSize =
      body.chestSize === "SOVEREIGN_12" ? "SOVEREIGN_12" : "DISCOVERY_6";

    const venueName = (body.venueName || "").trim() || null;
    const venueType = (body.venueType || "").trim() || null;
    const roleTitle = (body.roleTitle || "").trim() || null;

    if (track === "HOSPITALITY" && (!venueName || venueName.length < 2)) {
      return NextResponse.json(
        { error: "Please enter your hotel, lounge, or boutique name." },
        { status: 400 }
      );
    }

    const pool = getPool();

    if (pool) {
      await ensureVaultTable(pool);

      const existing = await pool.query(
        `SELECT registry_number, track, full_name, email, city, ritual_hour,
                prescribed_pour, chest_size, venue_name, venue_type, reference_code
         FROM royal_vault_entries
         WHERE email = $1 AND track = $2
         LIMIT 1`,
        [email, track]
      );

      if (existing.rows.length > 0) {
        const row = existing.rows[0];
        return NextResponse.json({
          registryNumber: row.registry_number,
          track: row.track as InquiryTrack,
          fullName: row.full_name,
          email: row.email,
          city: row.city,
          ritualHour: row.ritual_hour as RitualHour | null,
          prescribedPour: row.prescribed_pour,
          chestSize: row.chest_size as ChestSize | null,
          venueName: row.venue_name,
          venueType: row.venue_type,
          referenceCode: row.reference_code,
          alreadyRegistered: true,
          storageMode: "postgres",
        });
      }

      const id = crypto.randomUUID();
      const referenceCode = makeReferenceCode(track, ritualHour);

      const inserted = await pool.query(
        `INSERT INTO royal_vault_entries
          (id, track, full_name, email, city, whatsapp, ritual_hour, prescribed_pour,
           chest_size, venue_name, venue_type, role_title, reference_code)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
         RETURNING registry_number, track, full_name, email, city, ritual_hour,
                   prescribed_pour, chest_size, venue_name, venue_type, reference_code`,
        [
          id,
          track,
          fullName,
          email,
          city,
          whatsapp,
          track === "COLLECTOR" ? ritualHour : null,
          track === "COLLECTOR" ? prescribedPour : null,
          track === "COLLECTOR" ? chestSize : null,
          track === "HOSPITALITY" ? venueName : null,
          track === "HOSPITALITY" ? venueType : null,
          track === "HOSPITALITY" ? roleTitle : null,
          referenceCode,
        ]
      );

      const row = inserted.rows[0];
      return NextResponse.json(
        {
          registryNumber: row.registry_number,
          track: row.track as InquiryTrack,
          fullName: row.full_name,
          email: row.email,
          city: row.city,
          ritualHour: row.ritual_hour as RitualHour | null,
          prescribedPour: row.prescribed_pour,
          chestSize: row.chest_size as ChestSize | null,
          venueName: row.venue_name,
          venueType: row.venue_type,
          referenceCode: row.reference_code,
          alreadyRegistered: false,
          storageMode: "postgres",
        },
        { status: 201 }
      );
    }

    // Graceful preview fallback before DATABASE_URL is connected
    const previewNumber =
      100 + (crypto.createHash("sha256").update(email + track).digest()[0] % 899);

    return NextResponse.json(
      {
        registryNumber: previewNumber,
        track,
        fullName,
        email,
        city,
        ritualHour: track === "COLLECTOR" ? ritualHour : null,
        prescribedPour: track === "COLLECTOR" ? prescribedPour : null,
        chestSize: track === "COLLECTOR" ? chestSize : null,
        venueName: track === "HOSPITALITY" ? venueName : null,
        venueType: track === "HOSPITALITY" ? venueType : null,
        referenceCode: makeReferenceCode(track, ritualHour),
        alreadyRegistered: false,
        storageMode: "preview",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Royal Vault API Error]:", err);
    return NextResponse.json(
      { error: "Unable to record your entry right now. Please try again." },
      { status: 500 }
    );
  }
}
