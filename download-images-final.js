/**
 * Final Product Image Downloader
 * Uses Puppeteer + Google Images to find and download clean product images.
 * 
 * Strategy:
 *   1. Open Google Images with a targeted search query
 *   2. Extract the first high-quality thumbnail from search results
 *   3. Download and save with a clean, product-named filename
 *   4. Print a ready-to-paste seed mapping
 *
 * SETUP:  npm install puppeteer  (already done)
 * RUN:    node download-images-final.js
 */

const puppeteer = require("puppeteer");
const https = require("https");
const http = require("http");
const fs = require("fs");
const path = require("path");

const BASE_DIR = path.join(__dirname, "public", "images");

// ── Products needing images ─────────────────────────────────────────────────
// Only products that currently have `images: []` or bad/broken URLs
const products = [
  // Earphones
  {
    category: "earphones",
    name: "Bose QuietComfort Earbuds II",
    file: "bose-qc-earbuds-ii.jpg",
    query: "Bose QuietComfort Earbuds II black official product image",
    color: "Triple Black",
  },

  // Headphones
  {
    category: "headphones",
    name: "Sennheiser HD 660S2",
    file: "sennheiser-hd-660s2.jpg",
    query: "Sennheiser HD 660S2 official product image black",
    color: "Matte Black",
  },
  {
    category: "headphones",
    name: "JBL Tour One M2",
    file: "jbl-tour-one-m2.jpg",
    query: "JBL Tour One M2 headphones official product image black",
    color: "Black",
  },
  {
    category: "headphones",
    name: "Anker Soundcore Q45",
    file: "anker-soundcore-q45.jpg",
    query: "Anker Soundcore Life Q45 headphones official product image black",
    color: "Obsidian Black",
  },
  {
    category: "headphones",
    name: "Marshall Monitor II ANC",
    file: "marshall-monitor-ii-anc.jpg",
    query: "Marshall Monitor II ANC headphones official product image black",
    color: "Black",
  },

  // Laptops
  {
    category: "laptops",
    name: "Dell XPS 15",
    file: "dell-xps-15.jpg",
    query: "Dell XPS 15 9530 laptop official product image platinum silver",
    color: "Platinum Silver",
  },
  {
    category: "laptops",
    name: "ASUS ROG Zephyrus G14",
    file: "asus-rog-zephyrus-g14.jpg",
    query: "ASUS ROG Zephyrus G14 2024 GA403 laptop official product image",
    color: "Eclipse Gray",
  },
  {
    category: "laptops",
    name: "Lenovo ThinkPad X1 Carbon Gen 12",
    file: "lenovo-thinkpad-x1-carbon-gen12.jpg",
    query: "Lenovo ThinkPad X1 Carbon Gen 12 laptop official product image",
    color: "Thunder Black",
  },
  {
    category: "laptops",
    name: "HP Spectre x360 14",
    file: "hp-spectre-x360-14.jpg",
    query: "HP Spectre x360 14 2024 laptop official product image",
    color: "Nightfall Black",
  },
  {
    category: "laptops",
    name: "Microsoft Surface Laptop 7",
    file: "microsoft-surface-laptop-7.jpg",
    query: "Microsoft Surface Laptop 7 official product image platinum",
    color: "Platinum",
  },
  {
    category: "laptops",
    name: "Samsung Galaxy Book4 Ultra",
    file: "samsung-galaxy-book4-ultra.jpg",
    query: "Samsung Galaxy Book4 Ultra laptop official product image",
    color: "Moonstone Gray",
  },
  {
    category: "laptops",
    name: "Lenovo IdeaPad Slim 5",
    file: "lenovo-ideapad-slim-5.jpg",
    query: "Lenovo IdeaPad Slim 5 14 2024 laptop official product image",
    color: "Cloud Grey",
  },
  {
    category: "laptops",
    name: "ASUS Vivobook 16X",
    file: "asus-vivobook-16x.jpg",
    query: "ASUS Vivobook 16X M3604 laptop official product image",
    color: "Indie Black",
  },
  {
    category: "laptops",
    name: "HP EliteBook 840 G11",
    file: "hp-elitebook-840-g11.jpg",
    query: "HP EliteBook 840 G11 laptop official product image",
    color: "Silver",
  },
];

// ── Download helper ──────────────────────────────────────────────────────────
function downloadImage(url, dest, redirectCount = 0) {
  return new Promise((resolve, reject) => {
    if (redirectCount > 5) return reject(new Error("Too many redirects"));
    const client = url.startsWith("https") ? https : http;
    const file = fs.createWriteStream(dest);
    const req = client.get(
      url,
      {
        timeout: 20000,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36",
          Accept: "image/webp,image/apng,image/*,*/*;q=0.8",
          Referer: "https://www.google.com/",
        },
      },
      (res) => {
        if ([301, 302, 303, 307, 308].includes(res.statusCode)) {
          file.close();
          try { fs.unlinkSync(dest); } catch {}
          const loc = res.headers.location;
          if (!loc) return reject(new Error("Redirect without Location header"));
          const next = loc.startsWith("http") ? loc : new URL(loc, url).href;
          return downloadImage(next, dest, redirectCount + 1).then(resolve).catch(reject);
        }
        if (res.statusCode !== 200) {
          file.close();
          try { fs.unlinkSync(dest); } catch {}
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        res.pipe(file);
        file.on("finish", () => file.close(resolve));
        file.on("error", reject);
      }
    );
    req.on("error", (e) => {
      try { fs.unlinkSync(dest); } catch {}
      reject(e);
    });
    req.on("timeout", () => {
      req.destroy();
      reject(new Error("Timeout"));
    });
  });
}

// ── Use Google Images search to find the best product image ──────────────────
async function findImageViaGoogle(browser, query) {
  const page = await browser.newPage();
  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36"
  );
  await page.setViewport({ width: 1280, height: 900 });

  const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}&tbm=isch&tbs=isz:m`;
  await page.goto(searchUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
  await new Promise((r) => setTimeout(r, 2500));

  // Accept cookies dialog if present (EU/India)
  try {
    const acceptBtn = await page.$('button[id="L2AGLb"]');
    if (acceptBtn) await acceptBtn.click();
    await new Promise((r) => setTimeout(r, 500));
  } catch {}

  // Click the first image thumbnail to open the preview panel
  const clicked = await page.evaluate(() => {
    // Google Images thumbnails are <img> inside <a> elements in the grid
    const imgs = document.querySelectorAll("div[data-ved] img[src^='http']");
    for (const img of imgs) {
      if (img.naturalWidth > 50 && img.src.startsWith("http")) {
        img.click();
        return true;
      }
    }
    // Fallback: click any result thumbnail
    const fallback = document.querySelector("div#search img[src^='http']");
    if (fallback) { fallback.click(); return true; }
    return false;
  });

  if (clicked) {
    await new Promise((r) => setTimeout(r, 3000)); // Wait for side panel to load full image
  }

  // Try to grab the full-resolution image from the side panel
  let imgUrl = await page.evaluate(() => {
    // The side panel shows the full image in an <img> with a large naturalWidth
    const panelImgs = document.querySelectorAll(
      "div[jscontroller] img[src^='http'], img[class*='sFlh5c'], img[class*='iPVvYb'], img[class*='YQ4gaf']"
    );
    let best = null;
    let bestArea = 0;
    for (const img of panelImgs) {
      if (
        img.src &&
        img.src.startsWith("http") &&
        !img.src.includes("gstatic.com/images") && // skip google UI icons
        img.naturalWidth > 150
      ) {
        const area = img.naturalWidth * img.naturalHeight;
        if (area > bestArea) {
          bestArea = area;
          best = img.src;
        }
      }
    }
    return best;
  });

  // Fallback: grab from thumbnails
  if (!imgUrl) {
    imgUrl = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll("img[src^='http']")];
      const filtered = imgs.filter(
        (i) =>
          i.src.startsWith("http") &&
          !i.src.includes("google.com/logos") &&
          !i.src.includes("gstatic.com/images") &&
          i.naturalWidth > 80
      );
      filtered.sort((a, b) => b.naturalWidth * b.naturalHeight - a.naturalWidth * a.naturalHeight);
      return filtered.length > 0 ? filtered[0].src : null;
    });
  }

  await page.close();
  return imgUrl;
}

// ── Main ───────────────────────────────────────────────────────────────────
async function main() {
  // Create category directories
  const categories = [...new Set(products.map((p) => p.category))];
  for (const cat of categories) {
    const dir = path.join(BASE_DIR, cat);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  console.log(`
╔══════════════════════════════════════════════════════════════╗
║      🖼️  GoCart Product Image Downloader (Final Edition)     ║
║      Uses Google Images → downloads best match locally       ║
╚══════════════════════════════════════════════════════════════╝
`);
  console.log(`📦 ${products.length} products to process\n`);

  console.log("🚀 Launching Puppeteer...\n");
  const browser = await puppeteer.launch({
    headless: "new",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-blink-features=AutomationControlled",
      "--disable-web-security",
    ],
  });

  const results = [];
  const failed = [];

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const dest = path.join(BASE_DIR, product.category, product.file);
    const localPath = `/images/${product.category}/${product.file}`;

    // Skip if already downloaded and large enough
    if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) {
      console.log(`  ⏭️  [${i + 1}/${products.length}] ${product.name} — already exists (${(fs.statSync(dest).size / 1024).toFixed(0)} KB)`);
      results.push({
        name: product.name,
        image: localPath,
        color: product.color,
        status: "skipped",
      });
      continue;
    }

    process.stdout.write(`  ⏳ [${i + 1}/${products.length}] ${product.name} (${product.color})...`);

    try {
      const imgUrl = await findImageViaGoogle(browser, product.query);
      if (!imgUrl) throw new Error("No image found via Google Images");

      await downloadImage(imgUrl, dest);
      const size = fs.statSync(dest).size;

      if (size < 2000) {
        try { fs.unlinkSync(dest); } catch {}
        throw new Error(`Downloaded file too small (${size} bytes)`);
      }

      console.log(` ✅ ${(size / 1024).toFixed(0)} KB`);
      results.push({
        name: product.name,
        image: localPath,
        color: product.color,
        status: "downloaded",
      });
    } catch (err) {
      console.log(` ❌ ${err.message}`);
      failed.push({ name: product.name, error: err.message });
      results.push({
        name: product.name,
        image: null,
        color: product.color,
        status: "failed",
      });
    }

    // Polite delay between requests
    await new Promise((r) => setTimeout(r, 1500));
  }

  await browser.close();

  // ── Summary ──────────────────────────────────────────────────────────────
  const downloaded = results.filter((r) => r.status === "downloaded").length;
  const skipped = results.filter((r) => r.status === "skipped").length;

  console.log(`\n${"═".repeat(60)}`);
  console.log(`📊 Results: ${downloaded} new ✅ | ${skipped} skipped ⏭️ | ${failed.length} failed ❌`);
  console.log(`${"═".repeat(60)}\n`);

  // Print seed-ready mapping
  console.log("📋 Copy-paste this into seedAllProducts.js:\n");
  console.log("// Product image mapping (auto-generated)");
  for (const r of results) {
    if (r.image) {
      console.log(`//  "${r.name}": ["${r.image}"],  // Color: ${r.color}`);
    }
  }

  if (failed.length) {
    console.log(`\n⚠️  Failed products (need manual images):`);
    failed.forEach((f) => console.log(`   ❌ ${f.name}: ${f.error}`));
  }

  // ── Auto-update seed file ──────────────────────────────────────────────
  const seedPath = path.join(__dirname, "scripts", "seedAllProducts.js");
  if (fs.existsSync(seedPath)) {
    let seedContent = fs.readFileSync(seedPath, "utf-8");
    let updated = 0;

    for (const r of results) {
      if (!r.image || r.status === "failed") continue;

      // Find the product block and replace images: [] with images: ["/images/..."]
      const nameEscaped = r.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(
        `(name:\\s*"${nameEscaped}"[\\s\\S]*?images:\\s*\\[)[^\\]]*?(\\])`,
        "m"
      );

      if (regex.test(seedContent)) {
        const newImages = `\n      "${r.image}",\n    `;
        seedContent = seedContent.replace(regex, `$1${newImages}$2`);
        updated++;
      }
    }

    if (updated > 0) {
      fs.writeFileSync(seedPath, seedContent, "utf-8");
      console.log(`\n✏️  Auto-updated ${updated} product images in seedAllProducts.js`);
    }
  }

  console.log("\n✅ All done! Run the seed script to push updates to the database:");
  console.log("   node --experimental-vm-modules scripts/seedAllProducts.js\n");
}

main().catch((err) => {
  console.error("💥 Fatal error:", err);
  process.exit(1);
});
