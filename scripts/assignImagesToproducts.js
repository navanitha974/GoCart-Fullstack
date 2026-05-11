import ImageKit from "imagekit";
import prisma from "../lib/prisma.js";
import * as fs from "fs";
import * as path from "path";

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function assignImagesToProducts() {
  try {
    const mappingPath = path.join(process.cwd(), "scripts", "laptop-imagekit-uploads.json");

    if (!fs.existsSync(mappingPath)) {
      console.log("Upload mapping not found. Run the laptop upload script first.");
      return;
    }

    const uploadMappings = JSON.parse(fs.readFileSync(mappingPath, "utf8"));
    const mappingByName = new Map();

    for (const entry of uploadMappings) {
      if (!entry?.product || !entry?.url) continue;
      mappingByName.set(normalizeName(entry.product), entry.url);
    }

    // Get all products
    const products = await prisma.product.findMany({
      where: { category: "Laptops" },
    });
    console.log(`Found ${products.length} products in database`);

    let updated = 0;
    let skipped = 0;

    for (const product of products) {
      const imageUrl = mappingByName.get(normalizeName(product.name));

      if (!imageUrl) {
        console.log(`⏭️  ${product.name} - no ImageKit mapping found`);
        skipped++;
        continue;
      }

      await prisma.product.update({
        where: { id: product.id },
        data: {
          images: [imageUrl],
        },
      });

      console.log(`✓ Updated ${product.name} with image: ${imageUrl}`);
      updated++;
    }

    console.log(`\n✅ Updated ${updated} laptop products with ImageKit images (${skipped} skipped)`);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await prisma.$disconnect();
  }
}

function normalizeName(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

assignImagesToProducts();
