import prisma from "../lib/prisma.js";

const imageUrls = new Map([
  ["Bose QuietComfort 45", "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Bose%20QuietComfort%2045.webp"],
  ["Realme Buds Air 5 Pro", "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Realme%20Buds%20Air%205%20Pro.jpg"],
  ["Sony WH-1000XM5", "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Sony%20WH-1000XM5.jpg"],
  ["JBL Tune 230NC TWS", "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/JBL%20Tune%20230NC%20TWS.jpg"],
  ["Nothing Ear (2)", "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Nothing%20Ear%20(2).jpg"],
  ["Technics EAH-AZ80", "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Technics%20EAH-AZ80.jpg"],
  ["Sennheiser Momentum True Wireless 4", "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Sennheiser%20Momentum%20True%20Wireless%204.jpg"],
  ["Jabra Elite 10", "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Jabra%20Elite%2010.jpg"],
  ["Samsung Galaxy Buds2 Pro", "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Samsung%20Galaxy%20Buds2%20Pro.jpg"],
  ["OnePlus Buds Pro 2", "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/OnePlus%20Buds%20Pro%202.jpg"],
  ["Sennheiser HD 660S2", "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Sennheiser%20HD%20660S2.webp"],
  ["Shure AONIC 50 Gen 2", "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Shure%20AONIC%2050%20Gen%202.jpg"],
  ["Beyerdynamic DT 990 Pro", "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Beyerdynamic%20DT%20990%20Pro.jpg"],
  ["Marshall Monitor II ANC", "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Marshall%20Monitor%20II%20ANC.jpg"],
  ["Anker Soundcore Q45", "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Anker%20Soundcore%20Q45.jpg"],
  ["JBL Tour One M2", "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/JBL%20Tour%20One%20M2.webp"],
  ["Audio-Technica ATH-M50xBT2", "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Audio-Technica%20ATH-M50xBT2.jpg"],
]);

try {
  const products = await prisma.product.findMany({
    where: {
      category: {
        in: ["Headphones", "Earphones"],
      },
    },
  });

  let updated = 0;
  const skipped = [];

  for (const product of products) {
    const imageUrl = imageUrls.get(product.name);
    if (!imageUrl) {
      skipped.push(product.name);
      continue;
    }

    await prisma.product.update({
      where: { id: product.id },
      data: { images: [imageUrl] },
    });
    updated++;
  }

  console.log(`Updated ${updated} products`);
  console.log(`Skipped ${skipped.length} products`);
  if (skipped.length) {
    console.log(skipped.join("\n"));
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}