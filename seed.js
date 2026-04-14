import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, getDocs } from 'firebase/firestore';
import fs from 'fs';

const firebaseConfig = JSON.parse(fs.readFileSync('./firebase-applet-config.json', 'utf8'));
const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

const MOCK_BRANDS = [
  { id: "1", name: "Apple", slug: "apple", deviceCount: 45 },
  { id: "2", name: "Samsung", slug: "samsung", deviceCount: 62 },
  { id: "3", name: "Google", slug: "google", deviceCount: 18 },
  { id: "4", name: "OnePlus", slug: "oneplus", deviceCount: 24 },
];

const MOCK_DEVICES = [
  { id: "d1", name: "iPhone 15 Pro Max", slug: "iphone-15-pro-max", brandId: "1", releaseYear: 2023, partCount: 120 },
  { id: "d2", name: "iPhone 15 Pro", slug: "iphone-15-pro", brandId: "1", releaseYear: 2023, partCount: 115 },
  { id: "d3", name: "iPhone 14 Pro Max", slug: "iphone-14-pro-max", brandId: "1", releaseYear: 2022, partCount: 140 },
  { id: "d4", name: "Galaxy S24 Ultra", slug: "galaxy-s24-ultra", brandId: "2", releaseYear: 2024, partCount: 95 },
  { id: "d5", name: "Galaxy S23 Ultra", slug: "galaxy-s23-ultra", brandId: "2", releaseYear: 2023, partCount: 110 },
];

const MOCK_PARTS = [
  { id: "p1", name: "OLED Display Assembly", sku: "APL-15PM-OLED", deviceId: "d1", price: 245.99, stock: 15, category: "Screens", quality: "Premium Aftermarket" },
  { id: "p2", name: "Battery Replacement", sku: "APL-15PM-BATT", deviceId: "d1", price: 45.50, stock: 42, category: "Batteries", quality: "Original Pull" },
  { id: "p3", name: "Charging Port Flex Cable", sku: "APL-15PM-CHG", deviceId: "d1", price: 28.99, stock: 0, category: "Small Parts", quality: "OEM" },
  { id: "p6", name: "Rear Camera Module", sku: "APL-15PM-CAM", deviceId: "d1", price: 120.00, stock: 5, category: "Cameras", quality: "OEM Pull" },
  { id: "p7", name: "Back Glass with Frame", sku: "APL-15PM-BACK", deviceId: "d1", price: 85.00, stock: 12, category: "Housings", quality: "Premium Aftermarket" },
  { id: "p4", name: "Dynamic AMOLED 2X Display", sku: "SAM-S24U-DISP", deviceId: "d4", price: 289.99, stock: 8, category: "Screens", quality: "Service Pack" },
  { id: "p5", name: "Back Glass Cover", sku: "SAM-S24U-BACK", deviceId: "d4", price: 35.00, stock: 25, category: "Housings", quality: "OEM" },
];

async function seed() {
  console.log("Seeding brands...");
  for (const brand of MOCK_BRANDS) {
    await setDoc(doc(db, 'brands', brand.id), {
      name: brand.name,
      slug: brand.slug,
      createdAt: new Date().toISOString()
    });
  }

  console.log("Seeding devices...");
  for (const device of MOCK_DEVICES) {
    await setDoc(doc(db, 'devices', device.id), {
      name: device.name,
      slug: device.slug,
      brandId: device.brandId,
      releaseYear: device.releaseYear,
      createdAt: new Date().toISOString()
    });
  }

  console.log("Seeding parts...");
  for (const part of MOCK_PARTS) {
    await setDoc(doc(db, 'parts', part.id), {
      name: part.name,
      sku: part.sku,
      deviceId: part.deviceId,
      category: part.category,
      price: part.price,
      stock: part.stock,
      createdAt: new Date().toISOString()
    });
  }
  
  console.log("Done seeding.");
  process.exit(0);
}

seed().catch(console.error);
