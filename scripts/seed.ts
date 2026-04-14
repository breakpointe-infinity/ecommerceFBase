import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';

// Load environment variables from .env or .env.local
dotenv.config({ path: '.env' });
dotenv.config({ path: '.env.local' });

async function seed() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set. Please set it in your .env file.");
    process.exit(1);
  }

  const sql = neon(process.env.DATABASE_URL);

  console.log('Seeding database...');

  try {
    // Create tables
    console.log('Creating users table...');
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    console.log('Creating brands table...');
    await sql`
      CREATE TABLE IF NOT EXISTS brands (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        logo_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    console.log('Creating devices table...');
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

    console.log('Creating parts table...');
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

    console.log('Creating error_reports table...');
    await sql`
      CREATE TABLE IF NOT EXISTS error_reports (
        id SERIAL PRIMARY KEY,
        user_email VARCHAR(255),
        route VARCHAR(255),
        error_message TEXT,
        user_message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Insert admin users
    console.log('Inserting admin users...');
    const admins = ['croda3005@gmail.com', 'crodaemail@gmail.com', 'kghudson88001@gmail.com'];
    for (const email of admins) {
      await sql`
        INSERT INTO users (email, role)
        VALUES (${email}, 'admin')
        ON CONFLICT (email) DO UPDATE SET role = 'admin';
      `;
    }

    // Insert dummy brands
    console.log('Inserting initial brands...');
    await sql`
      INSERT INTO brands (name, slug)
      VALUES ('Apple', 'apple'), ('Samsung', 'samsung')
      ON CONFLICT (slug) DO NOTHING;
    `;

    console.log('Seeding complete!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

seed();
