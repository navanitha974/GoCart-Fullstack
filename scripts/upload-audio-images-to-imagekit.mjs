import ImageKit from "imagekit";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";
import prisma from "../lib/prisma.js";

dotenv.config();

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

const productMap = {
  earphones: {
    "airpods-pro-2.jpg": "Apple AirPods Pro 2",
    "sony-wf1000xm5.jpg": "Sony WF-1000XM5",
    "samsung-buds3-pro.jpg": "Samsung Galaxy Buds3 Pro",
    "bose-qc-earbuds-ii.jpg": "Bose QuietComfort Earbuds II",
    "jabra-elite10.jpg": "Jabra Elite 10",
    "nothing-ear2.jpg": "Nothing Ear (2)",
    "oneplus-buds-pro2.jpg": "OnePlus Buds Pro 2",
    "realme-buds-air5-pro.jpg": "Realme Buds Air 5 Pro",
    "boat-airdopes141.jpg": "Boat Airdopes 141",
    "jbl-tune230nc.jpg": "JBL Tune 230NC TWS",
    "sennheiser-momentumtw4.jpg": "Sennheiser Momentum True Wireless 4",
    "technics-az80.jpg": "Technics EAH-AZ80",
  },
  headphones: {
    "sony-wh1000xm5.jpg": "Sony WH-1000XM5",
    "airpods-max.jpg": "Apple AirPods Max",
    "bose-qc45.jpg": "Bose QuietComfort 45",
    "samsung-buds2-pro.jpg": "Samsung Galaxy Buds2 Pro",
    "jabra-evolve2-85.jpg": "Jabra Evolve2 85",
    "sennheiser-hd-660s2.jpg": "Sennheiser HD 660S2",
    "audio-technica-m50xbt2.png": "Audio-Technica ATH-M50xBT2",
    "jbl-tour-one-m2.jpg": "JBL Tour One M2",
    "anker-soundcore-q45.jpg": "Anker Soundcore Q45",
    "marshall-monitor-ii-anc.jpg": "Marshall Monitor II ANC",
    "beyerdynamic-dt990.jpg": "Beyerdynamic DT 990 Pro",
    "shure-aonic50-gen2.jpg": "Shure AONIC 50 Gen 2",
  },
};

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

async function uploadCategory(categoryName, folderName, remoteFolder) {
  const folderPath = path.join(process.cwd(), "public", "images", folderName);
  if (!fs.existsSync(folderPath)) {
    console.log(`Folder not found: ${folderPath}`);
    return [];
  }

  const files = fs.readdirSync(folderPath).filter((fileName) => !fileName.startsWith("."));
  const results = [];

  for (const fileName of files) {
    const productName = productMap[folderName]?.[fileName];
    if (!productName) {
      console.log(`⏭️  ${folderName}/${fileName} - skipped (no product mapping)`);
      continue;
    }

    try {
      const filePath = path.join(folderPath, fileName);
      const fileBuffer = fs.readFileSync(filePath);
      const baseName = path.parse(fileName).name;

      console.log(`Uploading: ${folderName}/${fileName}`);

      const res = await imagekit.upload({
        file: fileBuffer,
        fileName: baseName,
        folder: remoteFolder,
        useUniqueFileName: false,
        overwriteFile: true,
      });

      const url = res.url || null;
      results.push({
        category: categoryName,
        product: productName,
        file: fileName,
        url,
      });

      console.log(`✅ Uploaded: ${productName} -> ${url}`);
      await new Promise((resolve) => setTimeout(resolve, 150));
    } catch (error) {
      console.log(`❌ ${folderName}/${fileName} - Error: ${error.message}`);
    }
  }

  return results;
}

async function updateProducts(results) {
  const products = await prisma.product.findMany({
    where: {
      category: {
        in: ["Headphones", "Earphones"],
      },
    },
  });

  const byName = new Map(results.map((entry) => [normalize(entry.product), entry.url]));

  let updated = 0;
  let skipped = 0;

  for (const product of products) {
    const imageUrl = byName.get(normalize(product.name));
    if (!imageUrl) {
      console.log(`⏭️  ${product.name} - no ImageKit mapping found`);
      skipped++;
      continue;
    }

    await prisma.product.update({
      where: { id: product.id },
      data: { images: [imageUrl] },
    });

    console.log(`✓ Updated ${product.name} with image: ${imageUrl}`);
    updated++;
  }

  console.log(`\n✅ Updated ${updated} audio products with ImageKit images (${skipped} skipped)`);
}

async function main() {
  try {
    const earphoneResults = await uploadCategory("Earphones", "earphones", "/products/earphones");
    const headphoneResults = await uploadCategory("Headphones", "headphones", "/products/headphones");

    const allResults = [...earphoneResults, ...headphoneResults];

    const outputJson = path.join(process.cwd(), "scripts", "audio-imagekit-uploads.json");
    fs.writeFileSync(outputJson, JSON.stringify(allResults, null, 2));

    const csvLines = ["category,product,file,url"];
    for (const entry of allResults) {
      csvLines.push([entry.category, entry.product, entry.file, entry.url || ""].map((value) => '"' + String(value || "").replace(/"/g, '""') + '"').join(","));
    }
    fs.writeFileSync(path.join(process.cwd(), "scripts", "audio-imagekit-uploads.csv"), csvLines.join("\n"));

    await updateProducts(allResults);

    console.log(`\nDone. Wrote JSON -> ${outputJson}`);
    console.log("Also wrote CSV -> scripts/audio-imagekit-uploads.csv");
  } catch (error) {
    console.error("Fatal error:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();