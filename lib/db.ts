import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

// Initialize the database connection
const dbPath = path.join(process.cwd(), 'sqlite.db');
const db = new Database(dbPath);

// Define interfaces for our tables
export interface Product {
  id: string;
  brand: string;
  model: string;
  model_number: string;
  description: string;
  price_cents: number;
}

export interface Order {
  id: string;
  product_id: string;
  quantity: number;
  total_cents: number;
  created_at: string;
}

export function initDb() {
  // Create tables if they don't exist
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      brand TEXT NOT NULL,
      model TEXT NOT NULL,
      model_number TEXT NOT NULL,
      description TEXT NOT NULL,
      price_cents INTEGER NOT NULL
    );
    
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      total_cents INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (product_id) REFERENCES products (id)
    );
  `);

  // Check if we need to seed the products table
  const stmt = db.prepare('SELECT COUNT(*) as count FROM products');
  const { count } = stmt.get() as { count: number };

  if (count === 0) {
    const mockDataPath = path.join(process.cwd(), 'data', 'mock-products.json');
    if (fs.existsSync(mockDataPath)) {
      const mockData: Product[] = JSON.parse(fs.readFileSync(mockDataPath, 'utf-8'));
      const insert = db.prepare('INSERT INTO products (id, brand, model, model_number, description, price_cents) VALUES (@id, @brand, @model, @model_number, @description, @price_cents)');
      
      const insertMany = db.transaction((products: Product[]) => {
        for (const product of products) {
          insert.run(product);
        }
      });
      
      insertMany(mockData);
      console.log('Database seeded with mock products.');
    }
  }
}

export function getProducts(): Product[] {
  return db.prepare('SELECT * FROM products').all() as Product[];
}

export function createOrder(productId: string, quantity: number, totalCents: number) {
  const id = 'ord_' + Math.random().toString(36).substr(2, 9);
  const insert = db.prepare('INSERT INTO orders (id, product_id, quantity, total_cents) VALUES (?, ?, ?, ?)');
  insert.run(id, productId, quantity, totalCents);
  return id;
}
