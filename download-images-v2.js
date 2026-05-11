/**
 * Product Image Downloader v2
 * Uses GSMArena, RTINGS, and other hotlink-friendly sources
 * Run: node download-images-v2.js
 */

const https = require("https");
const http = require("http");
const fs = require("fs");
const path = require("path");

const BASE_DIR = path.join(__dirname, "public", "images");

const products = [
  // ── EARPHONES ──────────────────────────────────────────────────────────
  { category: "earphones", name: "Apple AirPods Pro 2", file: "airpods-pro-2.jpg", url: "https://fdn2.gsmarena.com/vv/pics/apple/apple-airpods-pro-2nd-gen-1.jpg" },
  { category: "earphones", name: "Sony WF-1000XM5", file: "sony-wf1000xm5.jpg", url: "https://fdn2.gsmarena.com/vv/pics/sony/sony-wf-1000xm5-1.jpg" },
  { category: "earphones", name: "Samsung Galaxy Buds3 Pro", file: "samsung-buds3-pro.jpg", url: "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-buds3-pro-1.jpg" },
  { category: "earphones", name: "Bose QuietComfort Earbuds II", file: "bose-qc-earbuds2.jpg", url: "https://cdn.thewirecutter.com/wp-content/media/2022/09/noisecancellingearbuds-2048px-bose-qc-earbuds-II.jpg" },
  { category: "earphones", name: "Jabra Elite 10", file: "jabra-elite10.jpg", url: "https://fdn2.gsmarena.com/vv/pics/jabra/jabra-elite-10-1.jpg" },
  { category: "earphones", name: "Nothing Ear 2", file: "nothing-ear2.jpg", url: "https://fdn2.gsmarena.com/vv/pics/nothing/nothing-ear-2-1.jpg" },
  { category: "earphones", name: "OnePlus Buds Pro 2", file: "oneplus-buds-pro2.jpg", url: "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-buds-pro-2-1.jpg" },
  { category: "earphones", name: "Realme Buds Air 5 Pro", file: "realme-buds-air5-pro.jpg", url: "https://fdn2.gsmarena.com/vv/pics/realme/realme-buds-air-5-pro-1.jpg" },
  { category: "earphones", name: "Boat Airdopes 141", file: "boat-airdopes141.jpg", url: "https://fdn2.gsmarena.com/vv/pics/boat/boat-airdopes-141-1.jpg" },
  { category: "earphones", name: "JBL Tune 230NC TWS", file: "jbl-tune230nc.jpg", url: "https://fdn2.gsmarena.com/vv/pics/jbl/jbl-tune-230nc-tws-1.jpg" },
  { category: "earphones", name: "Sennheiser Momentum True Wireless 4", file: "sennheiser-momentumtw4.jpg", url: "https://www.rtings.com/images/graphs-v2/Sennheiser/Sennheiser-Momentum-True-Wireless-4/main.jpg" },
  { category: "earphones", name: "Technics EAH-AZ80", file: "technics-az80.jpg", url: "https://www.rtings.com/images/graphs-v2/Technics/Technics-EAH-AZ80/main.jpg" },

  // ── HEADPHONES ─────────────────────────────────────────────────────────
  { category: "headphones", name: "Sony WH-1000XM5", file: "sony-wh1000xm5.jpg", url: "https://www.rtings.com/images/graphs-v2/Sony/Sony-WH-1000XM5/main.jpg" },
  { category: "headphones", name: "Apple AirPods Max", file: "airpods-max.jpg", url: "https://fdn2.gsmarena.com/vv/pics/apple/apple-airpods-max-1.jpg" },
  { category: "headphones", name: "Bose QuietComfort 45", file: "bose-qc45.jpg", url: "https://www.rtings.com/images/graphs-v2/Bose/Bose-QuietComfort-45-Headphones/main.jpg" },
  { category: "headphones", name: "Jabra Evolve2 85", file: "jabra-evolve2-85.jpg", url: "https://www.rtings.com/images/graphs-v2/Jabra/Jabra-Evolve2-85/main.jpg" },
  { category: "headphones", name: "Sennheiser HD 660S2", file: "sennheiser-hd660s2.jpg", url: "https://www.rtings.com/images/graphs-v2/Sennheiser/Sennheiser-HD-660S2/main.jpg" },
  { category: "headphones", name: "Audio-Technica ATH-M50xBT2", file: "audio-technica-m50xbt2.jpg", url: "https://www.rtings.com/images/graphs-v2/Audio-Technica/Audio-Technica-ATH-M50xBT2/main.jpg" },
  { category: "headphones", name: "JBL Tour One M2", file: "jbl-tourone-m2.jpg", url: "https://www.rtings.com/images/graphs-v2/JBL/JBL-Tour-One-M2/main.jpg" },
  { category: "headphones", name: "Anker Soundcore Q45", file: "anker-q45.jpg", url: "https://www.rtings.com/images/graphs-v2/Anker/Anker-Soundcore-Q45/main.jpg" },
  { category: "headphones", name: "Marshall Monitor II ANC", file: "marshall-monitor2.jpg", url: "https://www.rtings.com/images/graphs-v2/Marshall/Marshall-Monitor-II-A.N.C./main.jpg" },
  { category: "headphones", name: "Beyerdynamic DT 990 Pro", file: "beyerdynamic-dt990.jpg", url: "https://www.rtings.com/images/graphs-v2/Beyerdynamic/Beyerdynamic-DT-990-Pro/main.jpg" },
  { category: "headphones", name: "Shure AONIC 50 Gen 2", file: "shure-aonic50-gen2.jpg", url: "https://www.rtings.com/images/graphs-v2/Shure/Shure-AONIC-50-Gen-2/main.jpg" },

  // ── SMARTPHONES ────────────────────────────────────────────────────────
  { category: "smartphones", name: "Samsung Galaxy S25 Ultra", file: "samsung-s25-ultra.jpg", url: "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s25-ultra-1.jpg" },
  { category: "smartphones", name: "Apple iPhone 16 Pro Max", file: "iphone-16-pro-max.jpg", url: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-max-1.jpg" },
  { category: "smartphones", name: "Google Pixel 9 Pro XL", file: "pixel-9-pro-xl.jpg", url: "https://fdn2.gsmarena.com/vv/pics/google/google-pixel-9-pro-xl-1.jpg" },
  { category: "smartphones", name: "OnePlus 13", file: "oneplus-13.jpg", url: "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-13-1.jpg" },
  { category: "smartphones", name: "Xiaomi 15 Ultra", file: "xiaomi-15-ultra.jpg", url: "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-15-ultra-1.jpg" },
  { category: "smartphones", name: "Samsung Galaxy A55", file: "samsung-a55.jpg", url: "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-1.jpg" },
  { category: "smartphones", name: "Apple iPhone 16", file: "iphone-16.jpg", url: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-1.jpg" },
  { category: "smartphones", name: "Realme 13 Pro+", file: "realme-13-pro-plus.jpg", url: "https://fdn2.gsmarena.com/vv/pics/realme/realme-13-pro-plus-1.jpg" },
  { category: "smartphones", name: "Poco X7 Pro", file: "poco-x7-pro.jpg", url: "https://fdn2.gsmarena.com/vv/pics/xiaomi/poco-x7-pro-1.jpg" },
  { category: "smartphones", name: "Nothing Phone 3a", file: "nothing-phone-3a.jpg", url: "https://fdn2.gsmarena.com/vv/pics/nothing/nothing-phone-3a-1.jpg" },
  { category: "smartphones", name: "Vivo V40 Pro", file: "vivo-v40-pro.jpg", url: "https://fdn2.gsmarena.com/vv/pics/vivo/vivo-v40-pro-1.jpg" },
  { category: "smartphones", name: "iQOO 13", file: "iqoo-13.jpg", url: "https://fdn2.gsmarena.com/vv/pics/vivo/vivo-iqoo-13-1.jpg" },

  // ── LAPTOPS ────────────────────────────────────────────────────────────
  { category: "laptops", name: "Apple MacBook Pro 14 M4 Pro", file: "macbook-pro-14-m4.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/Apple/MacBook_Pro_14_2024_M4_Pro/teaser_image.jpg" },
  { category: "laptops", name: "Dell XPS 15", file: "dell-xps-15.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/Dell/Dell_XPS_15_9530_2023/teaser_image.jpg" },
  { category: "laptops", name: "ASUS ROG Zephyrus G14", file: "asus-rog-zephyrus-g14.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/Asus/Asus_ROG_Zephyrus_G14_GA403/teaser_image.jpg" },
  { category: "laptops", name: "Lenovo ThinkPad X1 Carbon Gen 12", file: "thinkpad-x1-carbon.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/Lenovo/ThinkPad_X1_Carbon_Gen_12/teaser_image.jpg" },
  { category: "laptops", name: "HP Spectre x360 14", file: "hp-spectre-x360.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/HP/HP_Spectre_x360_14_2024/teaser_image.jpg" },
  { category: "laptops", name: "Microsoft Surface Laptop 7", file: "surface-laptop-7.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/Microsoft/Microsoft_Surface_Laptop_7_15/teaser_image.jpg" },
  { category: "laptops", name: "Acer Nitro V 15", file: "acer-nitro-v15.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/Acer/Nitro_V_15_ANV15-51/teaser_image.jpg" },
  { category: "laptops", name: "Samsung Galaxy Book4 Ultra", file: "samsung-galaxy-book4-ultra.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/Samsung/Galaxy_Book4_Ultra/teaser_image.jpg" },
  { category: "laptops", name: "Apple MacBook Air 13 M3", file: "macbook-air-13-m3.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/Apple/MacBook_Air_13_2024_M3/teaser_image.jpg" },
  { category: "laptops", name: "Lenovo IdeaPad Slim 5", file: "lenovo-ideapad-slim5.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/Lenovo/IdeaPad_Slim_5_14_2024/teaser_image.jpg" },
  { category: "laptops", name: "ASUS Vivobook 16X", file: "asus-vivobook-16x.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/Asus/Vivobook_16X_M3604/teaser_image.jpg" },
  { category: "laptops", name: "HP EliteBook 840 G11", file: "hp-elitebook-840-g11.jpg", url: "https://www.notebookcheck.net/fileadmin/Notebooks/HP/HP_EliteBook_840_G11/teaser_image.jpg" },
];

function download(url, dest, redirectCount = 0) {
  return new Promise((resolve, reject) => {
    if (redirectCount > 5) return reject(new Error("Too many redirects"));
    const client = url.startsWith("https") ? https : http;
    const file = fs.createWriteStream(dest);

    const req = client.get(url, {
      timeout: 20000,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
        "Accept": "image/webp,image/apng,image/*,*/*;q=0.8",
        "Referer": new URL(url).origin,
      },
    }, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode)) {
        file.close();
        try { fs.unlinkSync(dest); } catch {}
        return download(res.headers.location, dest, redirectCount + 1).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close();
        try { fs.unlinkSync(dest); } catch {}
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      res.pipe(file);
      file.on("finish", () => file.close(resolve));
      file.on("error", reject);
    });

    req.on("error", (err) => { try { fs.unlinkSync(dest); } catch {} reject(err); });
    req.on("timeout", () => { req.destroy(); reject(new Error("Timeout")); });
  });
}

async function main() {
  const categories = [...new Set(products.map((p) => p.category))];
  for (const cat of categories) {
    const dir = path.join(BASE_DIR, cat);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  console.log(`\n🚀 Downloading ${products.length} product images (v2 — GSMArena + RTINGS + NotebookCheck)...\n`);

  const results = [];
  const failed = [];

  for (const product of products) {
    const dest = path.join(BASE_DIR, product.category, product.file);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) {
      console.log(`  ⏭️  ${product.name} — already exists, skipping`);
      results.push({ ...product, localPath: `/images/${product.category}/${product.file}` });
      continue;
    }

    process.stdout.write(`  ⏳ ${product.name}...`);
    try {
      await download(product.url, dest);
      const size = fs.statSync(dest).size;
      if (size < 1000) throw new Error("File too small — likely blocked");
      console.log(` ✅ (${(size / 1024).toFixed(0)} KB)`);
      results.push({ ...product, localPath: `/images/${product.category}/${product.file}` });
    } catch (err) {
      console.log(` ❌ (${err.message})`);
      failed.push({ name: product.name, error: err.message });
      results.push({
        ...product,
        localPath: `https://placehold.co/400x400/111827/ffffff?text=${encodeURIComponent(product.name)}`,
      });
    }

    await new Promise((r) => setTimeout(r, 300));
  }

  const ok = results.filter((r) => r.localPath.startsWith("/images")).length;
  console.log(`\n\n📊 Results: ${ok} downloaded ✅ / ${failed.length} failed ❌\n`);

  console.log("📋 Copy this into your seed.js:\n");
  console.log("const imageMap = " + JSON.stringify(
    Object.fromEntries(results.map((r) => [r.name, r.localPath])),
    null, 2
  ));

  if (failed.length > 0) {
    console.log(`\n⚠️  Failed products (using placeholder):`);
    failed.forEach((f) => console.log(`   ❌ ${f.name}: ${f.error}`));
  }

  console.log("\n✅ Done! Images in: public/images/<category>/\n");
}

main().catch(console.error);
