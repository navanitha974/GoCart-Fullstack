import prisma from "../lib/prisma.js";

const products = [
  // 🎧 Earphones
  {
    name: "Apple AirPods Pro 2",
    description: "Active Noise Cancellation, Adaptive Audio, H2 chip, Bluetooth 5.3, 6h battery (30h case)",
    price: 249,
    mrp: 299,
    category: "Earphones",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUbb-WewSZEk1LMcQnuMzy3RBm2cNRF8-oQQ&s",
    ],
  },
  {
    name: "Sony WF-1000XM5",
    description: "Industry-best ANC, LDAC support, 8.4mm dynamic driver, Bluetooth 5.3, 8h battery (24h case)",
    price: 280,
    mrp: 330,
    category: "Earphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/earphones/sony-wf1000xm5",
    ],
  },
  {
    name: "Samsung Galaxy Buds3 Pro",
    description: "Blade design, ANC, 360 Audio, 10.5mm driver, Bluetooth 5.4, 6h battery (30h case)",
    price: 229,
    mrp: 279,
    category: "Earphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/earphones/samsung-buds3-pro"
    ],
  },
  {
    name: "Bose QuietComfort Earbuds II",
    description: "Personalized ANC, Wind noise reduction, CustomTune technology, Bluetooth 5.3, 6h battery",
    price: 199,
    mrp: 249,
    category: "Earphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/earphones/bose-qc-earbuds-ii",
    ],
  },
  {
    name: "Jabra Elite 10",
    description: "Spatial sound, MultiSensor Voice technology, 10mm driver, Bluetooth 5.3, 6h battery (27h case)",
    price: 179,
    mrp: 229,
    category: "Earphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/earphones/jabra-elite10",
    ],
  },
  {
    name: "Nothing Ear (2)",
    description: "Transparent design, LHDC 5.0 codec, 11.6mm driver, Bluetooth 5.3, 6.3h battery (36h case)",
    price: 149,
    mrp: 199,
    category: "Earphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/earphones/nothing-ear2",
    ],
  },
  {
    name: "OnePlus Buds Pro 2",
    description: "Dynaudio-tuned, Dual driver (11mm + 6mm), Bluetooth 5.3, 9h battery (25h case)",
    price: 129,
    mrp: 179,
    category: "Earphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/earphones/oneplus-buds-pro2",
    ],
  },
  {
    name: "Realme Buds Air 5 Pro",
    description: "50dB ANC, LDAC codec, 11mm driver, Bluetooth 5.3, 8h battery (30h case)",
    price: 79,
    mrp: 129,
    category: "Earphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/earphones/realme-buds-air5-pro",
    ],
  },
  {
    name: "Boat Airdopes 141",
    description: "Budget pick, IPX4 waterproof, 8mm driver, Bluetooth 5.1, 42h total battery",
    price: 19,
    mrp: 49,
    category: "Earphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/earphones/boat-airdopes141",
    ],
  },
  {
    name: "JBL Tune 230NC TWS",
    description: "4-mic ANC, JBL Pure Bass, 10mm driver, Bluetooth 5.2, 10h battery (40h case)",
    price: 49,
    mrp: 99,
    category: "Earphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/earphones/jbl-tune230nc",
    ],
  },


  // 🎧 Headphones
  {
    name: "Sony WH-1000XM5",
    description: "Best-in-class ANC, Speak-to-chat technology, 30mm driver, Bluetooth 5.3, 30h battery",
    price: 349,
    mrp: 399,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Sony%20WH-1000XM5.jpg",
    ],
  },
  {
    name: "Apple AirPods Max",
    description: "Spatial audio, Premium build, Apple H1 chip, Bluetooth 5.3, 20h battery",
    price: 549,
    mrp: 599,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/headphones/airpods-max",
    ],
  },
  {
    name: "Bose QuietComfort 45",
    description: "Legendary comfort, Balanced sound, TriPort technology, Bluetooth 5.3, 24h battery",
    price: 279,
    mrp: 329,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Bose%20QuietComfort%2045.webp",
    ],
  },
  {
    name: "Samsung Galaxy Buds2 Pro",
    description: "360 Audio, ANC technology, 40mm driver, Bluetooth 5.3, 29h battery",
    price: 229,
    mrp: 279,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Samsung%20Galaxy%20Buds2%20Pro.jpg",
    ],
  },
  {
    name: "Jabra Evolve2 85",
    description: "Professional calls, 8-mic array, 40mm driver, Bluetooth 5.2, 37h battery",
    price: 449,
    mrp: 499,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/headphones/jabra-evolve2-85",
    ],
  },
  {
    name: "Sennheiser HD 660S2",
    description: "Open-back audiophile reference, 38mm driver, Wired connection, Superior sound quality",
    price: 599,
    mrp: 649,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Sennheiser%20HD%20660S2.webp",
    ],
  },
  {
    name: "Audio-Technica ATH-M50xBT2",
    description: "Studio monitor sound, 45mm driver, Bluetooth 5.3, 50h battery",
    price: 199,
    mrp: 249,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Audio-Technica%20ATH-M50xBT2.jpg",
    ],
  },
  {
    name: "JBL Tour One M2",
    description: "TruNote ANC, Smart ambient mode, 40mm driver, Bluetooth 5.3, 30h battery",
    price: 279,
    mrp: 329,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/JBL%20Tour%20One%20M2.webp",
    ],
  },
  {
    name: "Anker Soundcore Q45",
    description: "Budget king, LDAC codec support, 40mm driver, Bluetooth 5.3, 50h battery",
    price: 79,
    mrp: 129,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Anker%20Soundcore%20Q45.jpg",
    ],
  },
  {
    name: "Marshall Monitor II ANC",
    description: "Rock-tuned sound, Retro design, 40mm driver, Bluetooth 5.2, 30h battery",
    price: 299,
    mrp: 349,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Marshall%20Monitor%20II%20ANC.jpg",
    ],
  },
  {
    name: "Beyerdynamic DT 990 Pro",
    description: "Open-back mixing & mastering headphones, 45mm driver, Wired, Professional grade",
    price: 159,
    mrp: 199,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Beyerdynamic%20DT%20990%20Pro.jpg",
    ],
  },
  {
    name: "Shure AONIC 50 Gen 2",
    description: "Adjustable EQ, ANC technology, 50mm driver, Bluetooth 5.3, 20h battery",
    price: 379,
    mrp: 429,
    category: "Headphones",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/Headphone%20images/Shure%20AONIC%2050%20Gen%202.jpg",
    ],
  },

  // 📱 Smartphones
  {
    name: "Samsung Galaxy S25 Ultra",
    description: "6.9\" QHD+ AMOLED, Snapdragon 8 Elite, 200MP quad camera, 5000mAh battery",
    price: 1299,
    mrp: 1399,
    category: "Smartphones",
    images: [
      "/images/smartphones/samsung-s25-ultra.jpg",
    ],
  },
  {
    name: "Apple iPhone 16 Pro Max",
    description: "6.9\" Super Retina XDR, A18 Pro chip, 48MP triple camera, 4685mAh battery",
    price: 1199,
    mrp: 1299,
    category: "Smartphones",
    images: [
      "/images/smartphones/iphone-16-pro-max.jpg",
    ],
  },
  {
    name: "Google Pixel 9 Pro XL",
    description: "6.8\" LTPO OLED, Tensor G4, 50MP triple camera, 5060mAh battery",
    price: 1099,
    mrp: 1199,
    category: "Smartphones",
    images: [
      "/images/smartphones/pixel-9-pro-xl.jpg",
    ],
  },
  {
    name: "OnePlus 13",
    description: "6.82\" QHD+ AMOLED, Snapdragon 8 Elite, 50MP Hasselblad camera, 6000mAh battery",
    price: 899,
    mrp: 999,
    category: "Smartphones",
    images: [
      "/images/smartphones/oneplus-13.jpg",
    ],
  },
  {
    name: "Xiaomi 15 Ultra",
    description: "6.73\" AMOLED, Snapdragon 8 Elite, 200MP Leica quad camera, 5410mAh battery",
    price: 1099,
    mrp: 1199,
    category: "Smartphones",
    images: [
      "/images/smartphones/xiaomi-15-ultra.jpg",
    ],
  },
  {
    name: "Samsung Galaxy A55",
    description: "6.6\" FHD+ AMOLED, Exynos 1480, 50MP triple camera, 5000mAh battery",
    price: 449,
    mrp: 549,
    category: "Smartphones",
    images: [
      "/images/smartphones/samsung-a55.jpg",
    ],
  },
  {
    name: "Apple iPhone 16",
    description: "6.1\" Super Retina XDR, A18 chip, 48MP dual camera, 3561mAh battery",
    price: 799,
    mrp: 899,
    category: "Smartphones",
    images: [
      "/images/smartphones/iphone-16.jpg",
    ],
  },
  {
    name: "Realme 13 Pro+",
    description: "6.7\" FHD+ AMOLED, Snapdragon 7s Gen 3, 50MP Sony triple camera, 5200mAh battery",
    price: 399,
    mrp: 499,
    category: "Smartphones",
    images: [
      "/images/smartphones/realme-13-pro-plus.jpg",
    ],
  },
  {
    name: "Poco X7 Pro",
    description: "6.67\" FHD+ AMOLED, Dimensity 8400, 50MP dual camera, 6550mAh battery",
    price: 349,
    mrp: 449,
    category: "Smartphones",
    images: [
      "/images/smartphones/poco-x7-pro.jpg",
    ],
  },
  {
    name: "Nothing Phone (3a)",
    description: "6.77\" FHD+ AMOLED, Snapdragon 7s Gen 3, 50MP triple camera, 5000mAh battery",
    price: 379,
    mrp: 479,
    category: "Smartphones",
    images: [
      "/images/smartphones/nothing-phone-3a.jpg",
    ],
  },
  {
    name: "Vivo V40 Pro",
    description: "6.78\" FHD+ AMOLED, Snapdragon 7 Gen 3, 50MP Zeiss dual camera, 5500mAh battery",
    price: 499,
    mrp: 599,
    category: "Smartphones",
    images: [
      "/images/smartphones/vivo-v40-pro.jpg",
    ],
  },
  {
    name: "iQOO 13",
    description: "6.82\" QHD+ AMOLED, Snapdragon 8 Elite, 50MP triple camera, 6150mAh battery",
    price: 749,
    mrp: 849,
    category: "Smartphones",
    images: [
      "/images/smartphones/iqoo-13.jpg",
    ],
  },

  // 💻 Laptops
  {
    name: "Apple MacBook Pro 14 (M4 Pro)",
    description: "14.2\" Liquid Retina XDR, Apple M4 Pro, 24GB RAM, 512GB SSD, 22h battery",
    price: 1999,
    mrp: 2099,
    category: "Laptops",
    images: [
      "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spaceblack-select-202410?wid=2000&hei=2000&fmt=jpeg&qlt=95&.v=1728916305295",
    ],
  },
  {
    name: "Dell XPS 15",
    description: "15.6\" OLED 4K, Intel Core Ultra 9, 32GB RAM, 1TB SSD, 13h battery",
    price: 1799,
    mrp: 1899,
    category: "Laptops",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/laptops/Dell_XPS_15",
    ],
  },
  {
    name: "ASUS ROG Zephyrus G14",
    description: "14\" QHD+ 165Hz, AMD Ryzen 9 8945HS, 32GB RAM, 1TB SSD, 10h battery",
    price: 1499,
    mrp: 1599,
    category: "Laptops",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/laptops/ASUS_ROG_Zephyrus_G14",
    ],
  },
  {
    name: "HP Spectre x360 14",
    description: "14\" OLED 2.8K, Intel Core Ultra 7, 32GB RAM, 1TB SSD, 17h battery",
    price: 1399,
    mrp: 1499,
    category: "Laptops",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/laptops/HP_Spectre_x360_14",
    ],
  },
  {
    name: "Microsoft Surface Laptop 7",
    description: "15\" PixelSense, Snapdragon X Elite, 16GB RAM, 512GB SSD, 22h battery",
    price: 1299,
    mrp: 1399,
    category: "Laptops",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/laptops/Microsoft_Surface_Laptop_7",
    ],
  },
  {
    name: "Samsung Galaxy Book4 Ultra",
    description: "16\" AMOLED 3K, Intel Core Ultra 9, 32GB RAM, 1TB SSD, 12h battery",
    price: 2099,
    mrp: 2199,
    category: "Laptops",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/laptops/Samsung_Galaxy_Book4_Ultra",
    ],
  },
  {
    name: "Apple MacBook Air 13 (M3)",
    description: "13.6\" Liquid Retina, Apple M3, 8GB RAM, 256GB SSD, 18h battery",
    price: 1099,
    mrp: 1199,
    category: "Laptops",
    images: [
      "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/macbook-air-13-midnight-select-202402?wid=2000&hei=2000&fmt=jpeg&qlt=95&.v=1708367688034",
    ],
  },
  {
    name: "Lenovo IdeaPad Slim 5",
    description: "14\" IPS FHD, AMD Ryzen 7 8745HS, 16GB RAM, 512GB SSD, 12h battery",
    price: 649,
    mrp: 749,
    category: "Laptops",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/laptops/Lenovo_IdeaPad_Slim_5",
    ],
  },
  {
    name: "ASUS Vivobook 16X",
    description: "16\" WUXGA OLED, Intel Core Ultra 5, 16GB RAM, 512GB SSD, 10h battery",
    price: 749,
    mrp: 849,
    category: "Laptops",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/laptops/ASUS_Vivobook_16X",
    ],
  },
  {
    name: "HP EliteBook 840 G11",
    description: "14\" IPS 2.8K, Intel Core Ultra 7, 32GB RAM, 1TB SSD, 14h battery",
    price: 1499,
    mrp: 1599,
    category: "Laptops",
    images: [
      "https://ik.imagekit.io/aqnzew3bo/products/laptops/hp_elitebook_840_g11",
    ],
  },
];

async function seedDatabase() {
  try {
    console.log("🌱 Starting database seed with comprehensive product data...\n");

    // Delete existing products
    await prisma.product.deleteMany({});
    console.log("✓ Cleared existing products");

    // Get or create the sample store
    let store = await prisma.store.findFirst({
      where: { username: "sample-store-123" },
    });

    if (!store) {
      // Create user if doesn't exist
      const user = await prisma.user.upsert({
        where: { id: "sample-user-1" },
        update: {},
        "https://images.crutchfieldonline.com/ImageHandler/trim/869/652/products/2023/9/018/g018QCBD2MB-F.jpg",
          id: "sample-user-1",
          name: "Sample Store Owner",
          email: "owner@example.com",
          image: "https://ik.imagekit.io/aqnzew3bo/assets/default-image.jpg",
        },
      });

      // Create store
      store = await prisma.store.create({
        data: {
          name: "GoCart Sample Store",
          description: "Sample store with quality products",
          "/images/earphones/boat-airdopes141.jpg",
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
    } else {
      console.log(`✓ Using existing store: ${store.name}`);
    }

    // Create all products
          "https://ik.imagekit.io/aqnzew3bo/products/Earphone%20/Ear%20phones%20image/Boat%20Airdopes%20141.jpg",
    for (const product of products) {
      await prisma.product.create({
        data: {
          ...product,
          storeId: store.id,
        },
      });
      productCount++;
    }

    console.log(`✓ Created ${productCount} products\n`);

    // Print summary by category
    const categories = ["Earphones", "Headphones", "Smartphones", "Laptops"];
    for (const category of categories) {
      const count = await prisma.product.count({
        where: { category },
      });
      console.log(`  📊 ${category}: ${count} products`);
    }

    console.log("\n✅ Database seed completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
  } finally {
    await prisma.$disconnect();
  }
}

seedDatabase();
