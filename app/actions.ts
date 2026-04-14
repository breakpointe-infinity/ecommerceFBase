"use server";

import { neon } from "@neondatabase/serverless";

export async function getData() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL environment variable is not set.");
  }
  
  const sql = neon(process.env.DATABASE_URL);
  
  // Replace this query with your actual inventory table/schema
  const data = await sql`SELECT * FROM inventory LIMIT 10`;
  
  return data;
}
