import prisma from "./lib/prisma.js";

async function removeImagesFromProducts() {
  try {
    console.log("Removing images from all products...");

    const result = await prisma.product.updateMany({
      data: {
        images: [],
      },
    });

    console.log(`✓ Updated ${result.count} products - images removed`);
    console.log("✅ All product images have been removed!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await prisma.$disconnect();
  }
}

removeImagesFromProducts();
