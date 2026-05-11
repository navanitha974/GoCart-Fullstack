/**
 * Product Image Downloader
 * Run this in your Next.js project root:
 *   node download-images.js
 */

const https = require("https");
const http = require("http");
const fs = require("fs");
const path = require("path");

const BASE_DIR = path.join(__dirname, "public", "images");

const products = [
  // ── EARPHONES ──────────────────────────────────────────────────────────
  { category: "earphones", name: "Apple AirPods Pro 2", file: "airpods-pro-2.jpg", url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQTP3?wid=400&hei=400&fmt=jpeg" },
  { category: "earphones", name: "Sony WF-1000XM5", file: "sony-wf1000xm5.png", url: "https://www.sony.com/image/5d02da5df552836db894cead8a68f5f3?fmt=png-alpha&wid=400" },
  { category: "earphones", name: "Samsung Galaxy Buds3 Pro", file: "samsung-buds3-pro.jpg", url: "https://image-us.samsung.com/SamsungUS/home/mobile/galaxy-buds/all-galaxy-buds/07082024/galaxy-buds3-pro-silver-shadow.jpg" },
  { category: "earphones", name: "Bose QuietComfort Earbuds II", file: "bose-qc-earbuds2.png", url: "https://assets.bose.com/content/dam/Bose_DAM/Web/consumer_electronics/global/products/headphones/quietcomfort_earbuds_ii/product_silo_images/QuietComfort_Earbuds_II_Triple_Black_EC_hero.png/jcr:content/renditions/cq5dam.web.600.600.png" },
  { category: "earphones", name: "Jabra Elite 10", file: "jabra-elite10.png", url: "https://www.jabra.com/contentassets/e9b11cb7b3f04217a64d3b8dfefe00c1/jabra-elite-10-titanium-black.png" },
  { category: "earphones", name: "Nothing Ear 2", file: "nothing-ear2.png", url: "https://in.nothing.tech/cdn/shop/files/Ear2_White_400x.png" },
  { category: "earphones", name: "OnePlus Buds Pro 2", file: "oneplus-buds-pro2.png", url: "https://image01.oneplus.net/ebp/202301/04/1-m00-49-62-rb8bwmoyxveaadweaar-yrx4y3o548.png" },
  { category: "earphones", name: "Realme Buds Air 5 Pro", file: "realme-buds-air5-pro.png", url: "https://image.realme.com/upload/2023/0829/1693299731282.png" },
  { category: "earphones", name: "Boat Airdopes 141", file: "boat-airdopes141.jpg", url: "https://www.boat-lifestyle.com/cdn/shop/products/Airdopes141_ActiveBlack_1.jpg?v=1672137&width=400" },
  { category: "earphones", name: "JBL Tune 230NC TWS", file: "jbl-tune230nc.png", url: "https://www.jbl.com/dw/image/v2/AAUJ_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw3e2e0f44/JBL_TUNE230NCTWS_Product%20Image_Hero_Black.png?sw=400&sh=400" },
  { category: "earphones", name: "Sennheiser Momentum True Wireless 4", file: "sennheiser-momentumtw4.png", url: "https://assets.sennheiser.com/img/21348/x1_desktop_Sennheiser_Momentum_True_Wireless_4_Black_Product_shot.png" },
  { category: "earphones", name: "Technics EAH-AZ80", file: "technics-az80.jpg", url: "https://panasonic.net/cns/sav/products/headphones/eah-az80/img/eah-az80_main.jpg" },

  // ── HEADPHONES ─────────────────────────────────────────────────────────
  { category: "headphones", name: "Sony WH-1000XM5", file: "sony-wh1000xm5.png", url: "https://www.sony.com/image/b5b45885b333e84eec375a5f68232b7a?fmt=png-alpha&wid=400" },
  { category: "headphones", name: "Apple AirPods Max", file: "airpods-max.jpg", url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airpods-max-select-202409-midnight?wid=400&hei=400&fmt=jpeg" },
  { category: "headphones", name: "Bose QuietComfort 45", file: "bose-qc45.png", url: "https://assets.bose.com/content/dam/Bose_DAM/Web/consumer_electronics/global/products/headphones/qc45/product_silo_images/QC45_PDP_ecom-gallery-B.png/jcr:content/renditions/cq5dam.web.600.600.png" },
  { category: "headphones", name: "Jabra Evolve2 85", file: "jabra-evolve2-85.png", url: "https://www.jabra.com/contentassets/bc86b9e5d5114e5b83b0f71e5a3a9862/jabra-evolve2-85-uc-stereo-black.png" },
  { category: "headphones", name: "Sennheiser HD 660S2", file: "sennheiser-hd660s2.png", url: "https://assets.sennheiser.com/img/18685/x1_desktop_HD-660S2_product.png" },
  { category: "headphones", name: "Audio-Technica ATH-M50xBT2", file: "audio-technica-m50xbt2.png", url: "https://www.audio-technica.com/media/catalog/product/A/T/ATH-M50xBT2_BK_sq.png" },
  { category: "headphones", name: "JBL Tour One M2", file: "jbl-tourone-m2.png", url: "https://www.jbl.com/dw/image/v2/AAUJ_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw4e3e0f44/JBL_TOURONEII_Product-Image_Hero_Black.png?sw=400&sh=400" },
  { category: "headphones", name: "Anker Soundcore Q45", file: "anker-q45.jpg", url: "https://cdn.shopify.com/s/files/1/0493/9834/9974/products/A3040011_US_V1_800x800.jpg?v=1670399" },
  { category: "headphones", name: "Marshall Monitor II ANC", file: "marshall-monitor2.png", url: "https://www.marshallheadphones.com/dw/image/v2/BBTJ_PRD/on/demandware.static/-/Sites-master/default/dw1e1e1e1e/images/hi-res/4091652_Monitor_II_ANC_Black_02_01.png?sw=400" },
  { category: "headphones", name: "Beyerdynamic DT 990 Pro", file: "beyerdynamic-dt990.png", url: "https://europe.beyerdynamic.com/media/catalog/product/d/t/dt990pro_side.png" },
  { category: "headphones", name: "Shure AONIC 50 Gen 2", file: "shure-aonic50-gen2.png", url: "https://pubs.shure.com/guide/aonic50gen2/en-US/content/images/aonic50g2_white.png" },

  // ── SMARTPHONES ────────────────────────────────────────────────────────
  { category: "smartphones", name: "Samsung Galaxy S25 Ultra", file: "samsung-s25-ultra.jpg", url: "https://image-us.samsung.com/SamsungUS/home/mobile/galaxy-s/all-galaxy-s-phones/01232025/titaniumblack-1.jpg" },
  { category: "smartphones", name: "Apple iPhone 16 Pro Max", file: "iphone-16-pro-max.jpg", url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-finish-select-202409-6-9inch-deserttitanium?wid=400&hei=400&fmt=jpeg" },
  { category: "smartphones", name: "Google Pixel 9 Pro XL", file: "pixel-9-pro-xl.jpg", url: "https://lh3.googleusercontent.com/lBYsVOObFkB5N9pMJsNxSBIGl6uoKFDq4_2dRj0_7gVh-r99a89CeY7dX5wMjjU=w400" },
  { category: "smartphones", name: "OnePlus 13", file: "oneplus-13.png", url: "https://image01.oneplus.net/ebp/202412/10/oneplus13-black-eclipse.png" },
  { category: "smartphones", name: "Xiaomi 15 Ultra", file: "xiaomi-15-ultra.png", url: "https://i01.appmifile.com/webfile/globalimg/products/m/xiaomi-15-ultra/overview-hero.png" },
  { category: "smartphones", name: "Samsung Galaxy A55", file: "samsung-a55.jpg", url: "https://image-us.samsung.com/SamsungUS/home/mobile/galaxy-a/all-galaxy-a-series-phones/03142024/Galaxy-A55-5G-Navy.jpg" },
  { category: "smartphones", name: "Apple iPhone 16", file: "iphone-16.jpg", url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-finish-select-202409-6-1inch-black?wid=400&hei=400&fmt=jpeg" },
  { category: "smartphones", name: "Realme 13 Pro+", file: "realme-13-pro-plus.png", url: "https://image.realme.com/upload/2024/0806/1722941234567.png" },
  { category: "smartphones", name: "Poco X7 Pro", file: "poco-x7-pro.png", url: "https://i01.appmifile.com/webfile/globalimg/products/m/poco-x7-pro/poco-x7-pro-black.png" },
  { category: "smartphones", name: "Nothing Phone 3a", file: "nothing-phone-3a.png", url: "https://in.nothing.tech/cdn/shop/files/Phone3a_Black_400x.png" },
  { category: "smartphones", name: "Vivo V40 Pro", file: "vivo-v40-pro.png", url: "https://www.vivo.com/content/dam/vivo/en/products/v-series/v40-pro/specs/black.png" },
  { category: "smartphones", name: "iQOO 13", file: "iqoo-13.png", url: "https://www.iqoo.com/content/dam/iqoo/en/products/13/black.png" },

  // ── LAPTOPS ────────────────────────────────────────────────────────────
  { category: "laptops", name: "Apple MacBook Pro 14 M4 Pro", file: "macbook-pro-14-m4.jpg", url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spaceblack-select-202410?wid=400&hei=400&fmt=jpeg" },
  { category: "laptops", name: "Dell XPS 15", file: "dell-xps-15.png", url: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-15-9530/media-gallery/black/notebook-xps-15-9530-black-gallery-2.psd?fmt=png-alpha&wid=400" },
  { category: "laptops", name: "ASUS ROG Zephyrus G14", file: "asus-rog-zephyrus-g14.jpg", url: "https://dlcdnwebimgs.asus.com/gain/E9B96E3A-6E53-47AF-9B3C-B91F60EF9966/w400/" },
  { category: "laptops", name: "Lenovo ThinkPad X1 Carbon Gen 12", file: "thinkpad-x1-carbon.png", url: "https://www.lenovo.com/medias/lenovo-laptop-thinkpad-x1-carbon-gen-12-14-hero.png?context=bWFzdGVyfHJvb3R8Mjk0NTkyfGltYWdlL3BuZ3w&w=400" },
  { category: "laptops", name: "HP Spectre x360 14", file: "hp-spectre-x360.png", url: "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08155704.png?wid=400" },
  { category: "laptops", name: "Microsoft Surface Laptop 7", file: "surface-laptop-7.jpg", url: "https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RW1l4OO?ver=0f52&w=400" },
  { category: "laptops", name: "Acer Nitro V 15", file: "acer-nitro-v15.png", url: "https://static.acer.com/up/Resource/Acer/Laptops/Nitro_V_15/images/20230808/Acer-Nitro-V15-ANV15-51-design-01.png" },
  { category: "laptops", name: "Samsung Galaxy Book4 Ultra", file: "samsung-galaxy-book4-ultra.jpg", url: "https://image-us.samsung.com/SamsungUS/home/computing/galaxy-book/all-galaxy-book/01172024/galaxy-book4-ultra-moonstone-gray-1.jpg" },
  { category: "laptops", name: "Apple MacBook Air 13 M3", file: "macbook-air-13-m3.jpg", url: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-midnight-select-202402?wid=400&hei=400&fmt=jpeg" },
  { category: "laptops", name: "Lenovo IdeaPad Slim 5", file: "lenovo-ideapad-slim5.png", url: "https://www.lenovo.com/medias/lenovo-laptop-ideapad-slim-5-14-amd-hero.png?w=400" },
  { category: "laptops", name: "ASUS Vivobook 16X", file: "asus-vivobook-16x.png", url: "https://dlcdnwebimgs.asus.com/gain/vivobook-16x-m3604-hero.png/w400/" },
  { category: "laptops", name: "HP EliteBook 840 G11", file: "hp-elitebook-840-g11.png", url: "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/knowledgebase/c08293015.png?wid=400" },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const client = url.startsWith("https") ? https : http;

    const request = client.get(url, {
      timeout: 15000,
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" }
    }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        fs.unlinkSync(dest);
        download(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        file.close();
        fs.unlinkSync(dest);
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      res.pipe(file);
      file.on("finish", () => file.close(resolve));
    });

    request.on("error", (err) => { fs.unlink(dest, () => {}); reject(err); });
    request.on("timeout", () => { request.destroy(); reject(new Error("Request timed out")); });
  });
}

async function main() {
  const categories = [...new Set(products.map((p) => p.category))];
  for (const cat of categories) {
    const dir = path.join(BASE_DIR, cat);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  console.log(`\n🚀 Downloading ${products.length} product images...\n`);

  const results = [];
  const failed = [];

  for (const product of products) {
    const dest = path.join(BASE_DIR, product.category, product.file);
    const localPath = `/images/${product.category}/${product.file}`;
    process.stdout.write(`  ⏳ ${product.name}...`);

    try {
      await download(product.url, dest);
      // Verify file has actual content (not an error page)
      const stat = fs.statSync(dest);
      if (stat.size < 2000) throw new Error(`File too small (${stat.size} bytes) — likely blocked`);
      console.log(` ✅ (${Math.round(stat.size / 1024)}KB)`);
      results.push({ ...product, localPath });
    } catch (err) {
      console.log(` ❌ (${err.message})`);
      failed.push({ ...product, error: err.message });
      results.push({
        ...product,
        localPath: `https://placehold.co/400x400/1a1a2e/ffffff?text=${encodeURIComponent(product.name)}`,
      });
    }
  }

  console.log("\n\n✅ Done! Seed-ready image paths:\n");
  console.log("const productImages = " + JSON.stringify(
    results.map((r) => ({ name: r.name, category: r.category, image: r.localPath })),
    null, 2
  ));

  if (failed.length > 0) {
    console.log(`\n⚠️  ${failed.length} images failed:`);
    failed.forEach((f) => console.log(`   - ${f.name}: ${f.error}`));
    console.log("\n   These used placehold.co fallback — swap manually later.\n");
  }

  console.log("\n📁 Images saved to: public/images/<category>/");
}

main().catch(console.error);
