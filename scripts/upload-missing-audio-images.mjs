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

const uploads = [
  {
    product: "Apple AirPods Pro 2",
    localPath: "public/images/earphones/airpods-pro-2.jpg",
    folder: "/products/earphones",
    fileName: "airpods-pro-2",
  },
  {
    product: "Bose QuietComfort Earbuds II",
    localPath: "public/images/earphones/bose-qc-earbuds-ii.jpg",
    folder: "/products/earphones",
    fileName: "bose-qc-earbuds-ii",
  },
  {
    product: "Boat Airdopes 141",
    localPath: "public/images/earphones/boat-airdopes141.jpg",
    folder: "/products/earphones",
    fileName: "boat-airdopes141",
  },
  {
    product: "Samsung Galaxy Buds3 Pro",
    localPath: "public/images/earphones/samsung-buds3-pro.jpg",
    folder: "/products/earphones",
    fileName: "samsung-buds3-pro",
  },
  {
    product: "Sony WF-1000XM5",
    localPath: "public/images/earphones/sony-wf1000xm5.jpg",
    folder: "/products/earphones",
    fileName: "sony-wf1000xm5",
  },
  {
    product: "Apple AirPods Max",
    localPath: "public/images/headphones/airpods-max.jpg",
    folder: "/products/headphones",
    fileName: "airpods-max",
  },
  {
    product: "Jabra Evolve2 85",
    localPath: "public/images/headphones/jabra-evolve2-85.jpg",
    folder: "/products/headphones",
    fileName: "jabra-evolve2-85",
  },
];

try {
  const urlMap = new Map();

  for (const item of uploads) {
    const absolutePath = path.join(process.cwd(), item.localPath);
    if (!fs.existsSync(absolutePath)) {
      console.log(`Missing local file: ${item.localPath}`);
      continue;
    }

    const fileBuffer = fs.readFileSync(absolutePath);
    const result = await imagekit.upload({
      file: fileBuffer,
      fileName: item.fileName,
      folder: item.folder,
      useUniqueFileName: false,
      overwriteFile: true,
    });

    urlMap.set(item.product, result.url);
    console.log(`Uploaded ${item.product} -> ${result.url}`);
  }

  const products = await prisma.product.findMany({
    where: {
      name: {
        in: uploads.map((item) => item.product),
      },
    },
  });

  for (const product of products) {
    const imageUrl = urlMap.get(product.name);
    if (!imageUrl) continue;

    await prisma.product.update({
      where: { id: product.id },
      data: { images: [imageUrl] },
    });
    console.log(`Updated ${product.name}`);
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}