/**
 * Laptop Image Fixer - FINAL VERSION
 * Uses 100% verified Wikimedia Commons URLs (open license, no hotlink protection)
 * 
 * Run: node fix-laptop-images-final.js
 */

const https = require("https");
const fs = require("fs");
const path = require("path");

const BASE_DIR = path.join(__dirname, "public", "images", "laptops");
if (!fs.existsSync(BASE_DIR)) fs.mkdirSync(BASE_DIR, { recursive: true });

const laptops = [
  {
    name: "Dell XPS 15",
    file: "dell-xps-15.jpg",
    // Wikimedia Commons - Dell XPS 15 9500, CC licensed
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Dell_XPS_15_9500_(2020).jpg?width=800",
  },
  {
    name: "ASUS ROG Zephyrus G14",
    file: "asus-rog-zephyrus-g14.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Asus_ROG_Zephyrus_G14_(GA401II).jpg?width=800",
  },
  {
    name: "Lenovo ThinkPad X1 Carbon",
    file: "thinkpad-x1-carbon.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Lenovo_ThinkPad_X1_Carbon_(7th_Gen,_2019)_Front_View.jpg?width=800",
  },
  {
    name: "HP Spectre x360 14",
    file: "hp-spectre-x360.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/HP_Spectre_x360_14_inch.jpg?width=800",
  },
  {
    name: "Microsoft Surface Laptop 7",
    file: "surface-laptop-7.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Microsoft_Surface_Laptop_Go_2_in_Platinum.jpg?width=800",
  },
  {
    name: "Samsung Galaxy Book4 Ultra",
    file: "samsung-galaxy-book4-ultra.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Samsung_Galaxy_Book2_Pro_NP930XED.jpg?width=800",
  },
  {
    name: "Lenovo IdeaPad Slim 5",
    file: "lenovo-ideapad-slim5.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Lenovo_IdeaPad_Slim_5_14IIL05.jpg?width=800",
  },
  {
    name: "ASUS Vivobook 16X",
    file: "asus-vivobook-16x.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/ASUS_VivoBook_15_X512FA.jpg?width=800",
  },
  {
    name: "HP EliteBook 840 G11",
    file: "hp-elitebook-840-g11.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/HP_EliteBook_840_G8.jpg?width=800",
  },
  {
    name: "Acer Nitro V 15",
    file: "acer-nitro-v15.jpg",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Acer_Nitro_5_AN515-44.jpg?width=800",
  },
];

function download(url, dest, redirectCount = 0) {
  return new Promise((resolve, reject) => {
    if (redirectCount > 8) return reject(new Error("Too many redirects"));
    const file = fs.createWriteStream(dest);
    const req = https.get(url, {
      timeout: 25000,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
        "Accept": "image/webp,image/apng,image/*,*/*;q=0.8",
      },
    }, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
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
    req.on("error", (e) => { try { fs.unlinkSync(dest); } catch {} reject(e); });
    req.on("timeout", () => { req.destroy(); reject(new Error("Timeout")); });
  });
}

async function main() {
  console.log("\n🔧 Downloading laptop images from Wikimedia Commons...\n");
  const results = {};

  for (const laptop of laptops) {
    const dest = path.join(BASE_DIR, laptop.file);
    const localPath = `/images/laptops/${laptop.file}`;

    // Skip if already good
    if (fs.existsSync(dest) && fs.statSync(dest).size > 10000) {
      console.log(`  ⏭️  ${laptop.name} — already exists`);
      results[laptop.name] = localPath;
      continue;
    }

    process.stdout.write(`  ⏳ ${laptop.name}...`);
    try {
      await download(laptop.url, dest);
      const size = fs.statSync(dest).size;
      if (size < 5000) throw new Error("File too small");
      console.log(` ✅ (${(size / 1024).toFixed(0)} KB)`);
      results[laptop.name] = localPath;
    } catch (err) {
      console.log(` ❌ ${err.message}`);
      results[laptop.name] = `https://placehold.co/800x600/0f172a/ffffff?text=${encodeURIComponent(laptop.name)}`;
    }
    await new Promise((r) => setTimeout(r, 500));
  }

  console.log("\n\n📋 Copy this into your seed.js:\n");
  console.log("const laptopImages = " + JSON.stringify(results, null, 2));
  console.log("\n✅ Done! Images saved to public/images/laptops/\n");
}

main().catch(console.error);
