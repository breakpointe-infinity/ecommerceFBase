"use server";

import { neon } from "@neondatabase/serverless";

function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
  }
  return neon(process.env.DATABASE_URL);
}

// Users
export async function getUserRole(email: string) {
  const sql = getDb();
  try {
    const result = await sql`SELECT role FROM users WHERE email = ${email}`;
    if (result.length > 0) {
      return result[0].role;
    }
  } catch (e) {
    // Table might not exist yet
    console.error("Error fetching user role:", e);
  }
  return 'user';
}

export async function initializeDatabase() {
  const sql = getDb();
  
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS brands (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        logo_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS devices (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        brand_id INTEGER REFERENCES brands(id) ON DELETE CASCADE,
        release_year INTEGER,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS parts (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        sku VARCHAR(255) UNIQUE NOT NULL,
        device_id INTEGER REFERENCES devices(id) ON DELETE CASCADE,
        category VARCHAR(255),
        price DECIMAL(10, 2) NOT NULL,
        stock INTEGER DEFAULT 0,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS error_reports (
        id SERIAL PRIMARY KEY,
        user_email VARCHAR(255),
        route VARCHAR(255),
        error_message TEXT,
        user_message TEXT,
        status VARCHAR(50) DEFAULT 'reported',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Safely add status column if the table was already created previously
    await sql`
      ALTER TABLE error_reports ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'reported';
    `;

    const admins = ['croda3005@gmail.com', 'crodaemail@gmail.com', 'kghudson88001@gmail.com'];
    for (const email of admins) {
      await sql`
        INSERT INTO users (email, role)
        VALUES (${email}, 'admin')
        ON CONFLICT (email) DO UPDATE SET role = 'admin';
      `;
    }

    await sql`
      INSERT INTO brands (name, slug)
      VALUES ('Apple', 'apple'), ('Samsung', 'samsung')
      ON CONFLICT (slug) DO NOTHING;
    `;

    return { success: true };
  } catch (error: any) {
    console.error("Failed to initialize database:", error);
    return { success: false, error: error.message };
  }
}

// Error Reports
export async function submitErrorReport(data: { userEmail?: string; route: string; errorMessage: string; userMessage: string }) {
  const sql = getDb();
  try {
    await sql`
      INSERT INTO error_reports (user_email, route, error_message, user_message)
      VALUES (${data.userEmail || null}, ${data.route}, ${data.errorMessage}, ${data.userMessage})
    `;
    return { success: true };
  } catch (error: any) {
    console.error("Failed to submit error report:", error);
    return { success: false, error: error.message };
  }
}

export async function getErrorReports() {
  const sql = getDb();
  try {
    return await sql`SELECT * FROM error_reports ORDER BY created_at DESC`;
  } catch (error) {
    console.error("Failed to fetch error reports:", error);
    return [];
  }
}

export async function updateErrorReportStatus(id: number, status: string) {
  const sql = getDb();
  return await sql`UPDATE error_reports SET status = ${status} WHERE id = ${id}`;
}

export async function deleteErrorReport(id: number) {
  const sql = getDb();
  return await sql`DELETE FROM error_reports WHERE id = ${id}`;
}

// Brands
export async function getBrands() {
  const sql = getDb();
  return await sql`SELECT * FROM brands ORDER BY name ASC`;
}

export async function addBrand(data: { name: string; slug: string; logoUrl?: string }) {
  const sql = getDb();
  return await sql`
    INSERT INTO brands (name, slug, logo_url)
    VALUES (${data.name}, ${data.slug}, ${data.logoUrl || null})
    RETURNING *
  `;
}

export async function deleteBrand(id: number) {
  const sql = getDb();
  return await sql`DELETE FROM brands WHERE id = ${id}`;
}

// Devices
export async function getDevices() {
  const sql = getDb();
  return await sql`SELECT * FROM devices ORDER BY name ASC`;
}

export async function addDevice(data: { name: string; slug: string; brandId: number; releaseYear: number; imageUrl?: string }) {
  const sql = getDb();
  return await sql`
    INSERT INTO devices (name, slug, brand_id, release_year, image_url)
    VALUES (${data.name}, ${data.slug}, ${data.brandId}, ${data.releaseYear}, ${data.imageUrl || null})
    RETURNING *
  `;
}

export async function deleteDevice(id: number) {
  const sql = getDb();
  return await sql`DELETE FROM devices WHERE id = ${id}`;
}

// Parts
export async function getParts() {
  const sql = getDb();
  return await sql`SELECT * FROM parts ORDER BY name ASC`;
}

export async function addPart(data: { name: string; sku: string; deviceId: number; category: string; price: number; stock: number; imageUrl?: string }) {
  const sql = getDb();
  return await sql`
    INSERT INTO parts (name, sku, device_id, category, price, stock, image_url)
    VALUES (${data.name}, ${data.sku}, ${data.deviceId}, ${data.category}, ${data.price}, ${data.stock}, ${data.imageUrl || null})
    RETURNING *
  `;
}

export async function deletePart(id: number) {
  const sql = getDb();
  return await sql`DELETE FROM parts WHERE id = ${id}`;
}
