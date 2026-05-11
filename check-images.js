import prisma from "./lib/prisma.js";

const products = await prisma.product.findMany({
  select: { name: true, images: true },
});

console.log(JSON.stringify(products, null, 2));
await prisma.$disconnect();
