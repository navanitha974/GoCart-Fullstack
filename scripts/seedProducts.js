import prisma from "../lib/prisma.js";

const sampleProducts = [
  {
    name: "Premium Wireless Headphones",
    description: "High-quality sound with noise cancellation",
    price: 99,
    mrp: 149,
    category: "Headphones",
    images: ["https://ik.imagekit.io/aqnzew3bo/assets/default-image.jpg"],
  },
  {
    name: "Smart Watch Pro",
    description: "Advanced fitness tracking and notifications",
    price: 199,
    mrp: 299,
    category: "Smartwatches",
    images: ["https://ik.imagekit.io/aqnzew3bo/assets/default-image.jpg"],
  },
  {
    name: "USB-C Fast Charger",
    description: "65W fast charging for all devices",
    price: 29,
    mrp: 49,
    category: "Accessories",
    images: ["https://ik.imagekit.io/aqnzew3bo/assets/default-image.jpg"],
  },
  {
    name: "Portable Phone Stand",
    description: "Adjustable stand for all phone sizes",
    price: 15,
    mrp: 25,
    category: "Accessories",
    images: ["https://ik.imagekit.io/aqnzew3bo/assets/default-image.jpg"],
  },
  {
    name: "Bluetooth Speaker",
    description: "360-degree sound with 20-hour battery",
    price: 79,
    mrp: 129,
    category: "Speakers",
    images: ["https://ik.imagekit.io/aqnzew3bo/assets/default-image.jpg"],
  },
];

async function seedProducts() {
  try {
    console.log("Starting to seed products...");

    // Delete existing products and stores
    await prisma.product.deleteMany({});
    await prisma.store.deleteMany({});
    console.log("Cleared existing data");

    // Create a sample user
    const user = await prisma.user.upsert({
      where: { id: "sample-user-1" },
      update: {},
      create: {
        id: "sample-user-1",
        name: "Sample Store Owner",
        email: "owner@example.com",
        image: "https://ik.imagekit.io/aqnzew3bo/assets/default-image.jpg",
      },
    });
    console.log(`✓ Created/updated user: ${user.name}`);

    // Create a sample store
    const store = await prisma.store.create({
      data: {
        name: "GoCart Sample Store",
        description: "Sample store with quality products",
        username: "sample-store-123",
        userId: user.id,
        address: "123 Main Street, City",
        email: "store@example.com",
        contact: "+1-234-567-8900",
        logo: "https://ik.imagekit.io/aqnzew3bo/assets/gs_logo",
        status: "active",
        isActive: true,
      },
    });
    console.log(`✓ Created store: ${store.name}`);

    // Update products with the correct storeId
    const productsWithStore = sampleProducts.map(p => ({
      ...p,
      storeId: store.id,
    }));

    // Create sample products
    for (const product of productsWithStore) {
      const created = await prisma.product.create({
        data: product,
      });
      console.log(`✓ Created product: ${created.name}`);
    }

    console.log("\n✅ Products seeded successfully!");
  } catch (error) {
    console.error("Error seeding products:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seedProducts();
