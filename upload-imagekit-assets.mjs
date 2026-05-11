import ImageKit from "imagekit";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";

dotenv.config();

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadAssets() {
    const imagesToUpload = [
        "gs_logo.jpg",
        "happy_store.webp",
        "hero_model_img.png",
        "hero_product_img1.png",
        "hero_product_img2.png",
        "product_img1.png",
        "product_img2.png",
        "product_img3.png",
        "product_img4.png",
        "product_img5.png",
        "product_img6.png",
        "product_img7.png",
        "product_img8.png",
        "product_img9.png",
        "product_img10.png",
        "product_img11.png",
        "product_img12.png",
        "product_img13.png",
        "product_img14.png",
        "product_img15.png",
        "product_img16.png",
        "profile_pic1.jpg",
        "profile_pic2.jpg",
        "profile_pic3.jpg",
    ];

    console.log("📤 Starting upload of assets to ImageKit...\n");
    let uploaded = 0;
    let skipped = 0;

    for (const filename of imagesToUpload) {
        try {
            const filePath = path.join("./assets", filename);
            
            if (!fs.existsSync(filePath)) {
                console.log(`⏭️  ${filename} - skipped (not found)`);
                skipped++;
                continue;
            }

            const fileContent = fs.readFileSync(filePath);
            const baseName = path.parse(filename).name;

            await imagekit.upload({
                file: fileContent,
                fileName: baseName,
                folder: "/assets",
                useUniqueFileName: false,
                overwriteFile: true,
            });

            console.log(`✅ ${filename}`);
            uploaded++;

            // Add small delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 200));

        } catch (error) {
            console.log(`❌ ${filename} - Error: ${error.message}`);
            skipped++;
        }
    }

    console.log(`\n✅ Upload complete! ${uploaded} uploaded, ${skipped} skipped`);
}

uploadAssets().catch(err => {
    console.error("Fatal error:", err);
    process.exit(1);
});
