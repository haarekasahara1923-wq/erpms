import 'dotenv/config'
import pg from 'pg'

const { Pool } = pg

/**
 * Maa Saraswati Gyan Mandir — Fresh Database Seed Check
 *
 * Keeps the Neon PostgreSQL database completely clean of mock student/staff data.
 * Register the 2 permitted tenants directly via /school-signup:
 *   1. Maa Saraswati Gyan Mandir Khaniyadhana
 *   2. Maa Saraswati Gyan Mandir, Redi Chauraha
 */
async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set in environment')
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  })

  const { rows } = await pool.query('SELECT COUNT(*)::int AS count FROM "Tenant"')
  const tenantCount = rows[0]?.count ?? 0

  await pool.end()

  console.log('=== MAA SARASWATI GYAN MANDIR — FRESH DB READY ===')
  console.log(`Current registered tenants: ${tenantCount} / 2`)
  console.log('Register Tenant 1: Maa Saraswati Gyan Mandir Khaniyadhana')
  console.log('Register Tenant 2: Maa Saraswati Gyan Mandir, Redi Chauraha')
}

main().catch((e) => {
  console.error('SEED CHECK FAILED:', e.message)
  process.exit(1)
})
