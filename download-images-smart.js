/**
 * Smart Product Image Downloader
 * Uses Puppeteer to open actual product pages and grab real images
 *
 * SETUP (run once):
 *   npm install puppeteer
 *
 * THEN RUN:
 *   node download-images-smart.js
 */

const puppeteer = require("puppeteer");
const https = require("https");
const http = require("http");
const fs = require("fs");
const path = require("path");

const BASE_DIR = path.join(__dirname, "public", "images");

const products = [
  // ── EARPHONES ──────────────────────────────────────────────────────────
  { category: "earphones", name: "Sony WF-1000XM5", file: "sony-wf1000xm5.jpg", pageUrl: "https://www.gsmarena.com/sony_wf-1000xm5-11763.php", imgSelector: ".specs-photo-main img" },
  { category: "earphones", name: "Samsung Galaxy Buds3 Pro", file: "samsung-buds3-pro.jpg", pageUrl: "https://www.gsmarena.com/samsung_galaxy_buds3_pro-12530.php", imgSelector: ".specs-photo-main img" },
  { category: "earphones", name: "Bose QuietComfort Earbuds II", file: "bose-qc-earbuds2.jpg", pageUrl: "https://www.rtings.com/headphones/reviews/bose/quietcomfort-earbuds-ii", imgSelector: ".listing-hero img" },
  { category: "earphones", name: "Jabra Elite 10", file: "jabra-elite10.jpg", pageUrl: "https://www.gsmarena.com/jabra_elite_10-12055.php", imgSelector: ".specs-photo-main img" },
  { category: "earphones", name: "Nothing Ear 2", file: "nothing-ear2.jpg", pageUrl: "https://www.gsmarena.com/nothing_ear_2-11810.php", imgSelector: ".specs-photo-main img" },
  { category: "earphones", name: "OnePlus Buds Pro 2", file: "oneplus-buds-pro2.jpg", pageUrl: "https://www.gsmarena.com/oneplus_buds_pro_2-11907.php", imgSelector: ".specs-photo-main img" },
  { category: "earphones", name: "Realme Buds Air 5 Pro", file: "realme-buds-air5-pro.jpg", pageUrl: "https://www.gsmarena.com/realme_buds_air_5_pro-12044.php", imgSelector: ".specs-photo-main img" },
  { category: "earphones", name: "Boat Airdopes 141", file: "boat-airdopes141.jpg", pageUrl: "https://www.flipkart.com/search?q=boat+airdopes+141", imgSelector: "img[class*='DByuf4']" },
  { category: "earphones", name: "JBL Tune 230NC TWS", file: "jbl-tune230nc.jpg", pageUrl: "https://www.gsmarena.com/jbl_tune_230nc_tws-11473.php", imgSelector: ".specs-photo-main img" },
  { category: "earphones", name: "Sennheiser Momentum True Wireless 4", file: "sennheiser-momentumtw4.jpg", pageUrl: "https://www.rtings.com/headphones/reviews/sennheiser/momentum-true-wireless-4", imgSelector: "img[class*='hero']" },
  { category: "earphones", name: "Technics EAH-AZ80", file: "technics-az80.jpg", pageUrl: "https://www.rtings.com/headphones/reviews/technics/eah-az80", imgSelector: "img[class*='hero']" },

  // ── HEADPHONES ─────────────────────────────────────────────────────────
  { category: "headphones", name: "Sony WH-1000XM5", file: "sony-wh1000xm5.jpg", pageUrl: "https://www.gsmarena.com/sony_wh-1000xm5-11346.php", imgSelector: ".specs-photo-main img" },
  { category: "headphones", name: "Bose QuietComfort 45", file: "bose-qc45.jpg", pageUrl: "https://www.gsmarena.com/bose_quietcomfort_45-10948.php", imgSelector: ".specs-photo-main img" },
  { category: "headphones", name: "Samsung Galaxy Buds2 Pro", file: "samsung-buds2-pro.jpg", pageUrl: "https://www.gsmarena.com/samsung_galaxy_buds2_pro-11374.php", imgSelector: ".specs-photo-main img" },
  { category: "headphones", name: "Jabra Evolve2 85", file: "jabra-evolve2-85.jpg", pageUrl: "https://www.rtings.com/headphones/reviews/jabra/evolve2-85", imgSelector: "img[class*='hero']" },
  { category: "headphones", name: "Sennheiser HD 660S2", file: "sennheiser-hd660s2.jpg", pageUrl: "https://www.rtings.com/headphones/reviews/sennheiser/hd-660-s2", imgSelector: "img[class*='hero']" },
  { category: "headphones", name: "JBL Tour One M2", file: "jbl-tourone-m2.jpg", pageUrl: "https://www.rtings.com/headphones/reviews/jbl/tour-one-m2", imgSelector: "img[class*='hero']" },
  { category: "headphones", name: "Anker Soundcore Q45", file: "anker-q45.jpg", pageUrl: "https://www.rtings.com/headphones/reviews/anker/soundcore-q45", imgSelector: "img[class*='hero']" },
  { category: "headphones", name: "Marshall Monitor II ANC", file: "marshall-monitor2.jpg", pageUrl: "https://www.rtings.com/headphones/reviews/marshall/monitor-ii-anc", imgSelector: "img[class*='hero']" },
  { category: "headphones", name: "Beyerdynamic DT 990 Pro", file: "beyerdynamic-dt990.jpg", pageUrl: "https://www.rtings.com/headphones/reviews/beyerdynamic/dt-990-pro", imgSelector: "img[class*='hero']" },
  { category: "headphones", name: "Shure AONIC 50 Gen 2", file: "shure-aonic50-gen2.jpg", pageUrl: "https://www.rtings.com/headphones/reviews/shure/aonic-50-gen-2", imgSelector: "img[class*='hero']" },

  // ── SMARTPHONES ────────────────────────────────────────────────────────
  { category: "smartphones", name: "Samsung Galaxy S25 Ultra", file: "samsung-s25-ultra.jpg", pageUrl: "https://www.gsmarena.com/samsung_galaxy_s25_ultra-12771.php", imgSelector: ".specs-photo-main img" },
  { category: "smartphones", name: "Xiaomi 15 Ultra", file: "xiaomi-15-ultra.jpg", pageUrl: "https://www.gsmarena.com/xiaomi_15_ultra-12747.php", imgSelector: ".specs-photo-main img" },
  { category: "smartphones", name: "Poco X7 Pro", file: "poco-x7-pro.jpg", pageUrl: "https://www.gsmarena.com/xiaomi_poco_x7_pro-12784.php", imgSelector: ".specs-photo-main img" },
  { category: "smartphones", name: "Nothing Phone 3a", file: "nothing-phone-3a.jpg", pageUrl: "https://www.gsmarena.com/nothing_phone_3a-12889.php", imgSelector: ".specs-photo-main img" },

  // ── LAPTOPS ────────────────────────────────────────────────────────────
  { category: "laptops", name: "Dell XPS 15", file: "dell-xps-15.jpg", pageUrl: "https://www.notebookcheck.net/Dell-XPS-15-9530-Review.html", imgSelector: ".nc_masterImage img, img[class*='teaser']" },
  { category: "laptops", name: "ASUS ROG Zephyrus G14", file: "asus-rog-zephyrus-g14.jpg", pageUrl: "https://www.notebookcheck.net/Asus-ROG-Zephyrus-G14-GA403.html", imgSelector: ".nc_masterImage img" },
  { category: "laptops", name: "Lenovo ThinkPad X1 Carbon Gen 12", file: "thinkpad-x1-carbon.jpg", pageUrl: "https://www.notebookcheck.net/Lenovo-ThinkPad-X1-Carbon-G12-Review.html", imgSelector: ".nc_masterImage img" },
  { category: "laptops", name: "HP Spectre x360 14", file: "hp-spectre-x360.jpg", pageUrl: "https://www.notebookcheck.net/HP-Spectre-x360-14-2024-Review.html", imgSelector: ".nc_masterImage img" },
  { category: "laptops", name: "Microsoft Surface Laptop 7", file: "surface-laptop-7.jpg", pageUrl: "https://www.notebookcheck.net/Microsoft-Surface-Laptop-7-15-Review.html", imgSelector: ".nc_masterImage img" },
  { category: "laptops", name: "Samsung Galaxy Book4 Ultra", file: "samsung-galaxy-book4-ultra.jpg", pageUrl: "https://www.notebookcheck.net/Samsung-Galaxy-Book4-Ultra-Review.html", imgSelector: ".nc_masterImage img" },
  { category: "laptops", name: "Lenovo IdeaPad Slim 5", file: "lenovo-ideapad-slim5.jpg", pageUrl: "https://www.notebookcheck.net/Lenovo-IdeaPad-Slim-5-14-2024-Review.html", imgSelector: ".nc_masterImage img" },
  { category: "laptops", name: "ASUS Vivobook 16X", file: "asus-vivobook-16x.jpg", pageUrl: "https://www.notebookcheck.net/Asus-VivoBook-16X-M3604-Review.html", imgSelector: ".nc_masterImage img" },
  { category: "laptops", name: "HP EliteBook 840 G11", file: "hp-elitebook-840-g11.jpg", pageUrl: "https://www.notebookcheck.net/HP-EliteBook-840-G11-Review.html", imgSelector: ".nc_masterImage img" },
];

function downloadFromUrl(url, dest, redirectCount = 0) {
  return new Promise((resolve, reject) => {
    if (redirectCount > 5) return reject(new Error("Too many redirects"));
    const client = url.startsWith("https") ? https : http;
    const file = fs.createWriteStream(dest);
    const req = client.get(url, {
      timeout: 20000,
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36" },
    }, (res) => {
      if ([301, 302, 303, 307].includes(res.statusCode)) {
        file.close();
        try { fs.unlinkSync(dest); } catch {}
        return downloadFromUrl(res.headers.location, dest, redirectCount + 1).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close();
        try { fs.unlinkSync(dest); } catch {}
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      res.pipe(file);
      file.on("finish", () => file.close(resolve));
    });
    req.on("error", (e) => { try { fs.unlinkSync(dest); } catch {} reject(e); });
    req.on("timeout", () => { req.destroy(); reject(new Error("Timeout")); });
  });
}

async function main() {
  const categories = [...new Set(products.map((p) => p.category))];
  for (const cat of categories) {
    const dir = path.join(BASE_DIR, cat);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  console.log("\n🚀 Launching Puppeteer browser...\n");
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-blink-features=AutomationControlled"],
  });

  const results = [];
  const failed = [];

  for (const product of products) {
    const dest = path.join(BASE_DIR, product.category, product.file);
    const localPath = `/images/${product.category}/${product.file}`;

    if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) {
      console.log(`  ⏭️  ${product.name} — already exists`);
      results.push({ name: product.name, category: product.category, image: localPath });
      continue;
    }

    process.stdout.write(`  ⏳ ${product.name}...`);

    try {
      const page = await browser.newPage();
      await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36");
      await page.setViewport({ width: 1280, height: 800 });
      await page.goto(product.pageUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
      await new Promise((r) => setTimeout(r, 2000));

      let imgUrl = await page.evaluate((selector) => {
        const el = document.querySelector(selector);
        if (el && el.src && el.src.startsWith("http")) return el.src;
        // Fallback: largest image on page
        const imgs = [...document.querySelectorAll("img")];
        const best = imgs
          .filter((i) => i.src && i.src.startsWith("http") && i.naturalWidth > 100)
          .sort((a, b) => (b.naturalWidth * b.naturalHeight) - (a.naturalWidth * a.naturalHeight))[0];
        return best ? best.src : null;
      }, product.imgSelector);

      await page.close();

      if (!imgUrl) throw new Error("No image found on page");

      await downloadFromUrl(imgUrl, dest);
      const size = fs.statSync(dest).size;
      if (size < 2000) throw new Error("Downloaded file too small");

      console.log(` ✅ (${(size / 1024).toFixed(0)} KB)`);
      results.push({ name: product.name, category: product.category, image: localPath });

    } catch (err) {
      console.log(` ❌ ${err.message}`);
      failed.push({ name: product.name, error: err.message });
      results.push({
        name: product.name, category: product.category,
        image: `https://placehold.co/400x400/111827/ffffff?text=${encodeURIComponent(product.name)}`,
      });
    }

    await new Promise((r) => setTimeout(r, 800));
  }

  await browser.close();

  const ok = results.filter((r) => r.image.startsWith("/images")).length;
  console.log(`\n\n📊 Results: ${ok} downloaded ✅ / ${failed.length} failed ❌\n`);
  console.log("📋 imageMap for your seed.js:\n");
  const imageMap = Object.fromEntries(results.map((r) => [r.name, r.image]));
  console.log("const imageMap = " + JSON.stringify(imageMap, null, 2));

  if (failed.length) {
    console.log(`\n⚠️  Failed:`);
    failed.forEach((f) => console.log(`   ❌ ${f.name}: ${f.error}`));
  }
  console.log("\n✅ Done! Images saved to public/images/<category>/\n");
}

main().catch((err) => {
  console.error("Fatal error:", err.message);
  process.exit(1);
});
