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

async function uploadLaptopPics() {
    const folderPath = path.join(process.cwd(), "laptop pics");
    if (!fs.existsSync(folderPath)) {
        console.error("Folder 'laptop pics' not found.");
        process.exit(1);
    }

    const files = fs.readdirSync(folderPath).filter(f => !f.startsWith('.'));
    if (!files.length) {
        console.log("No files found in 'laptop pics'.");
        return;
    }

    const results = [];

    for (const fileName of files) {
        try {
            const filePath = path.join(folderPath, fileName);
            const fileBuffer = fs.readFileSync(filePath);
            const baseName = path.parse(fileName).name;

            console.log(`Uploading: ${fileName}`);

            const res = await imagekit.upload({
                file: fileBuffer,
                fileName: baseName,
                folder: "/products/laptops",
                useUniqueFileName: false,
                overwriteFile: true,
            });

            const url = res.url || res.filePath || (res.response && res.response.url) || null;
            const urlPath = url ? url.split("?")[0] : null;
            const urlBasename = urlPath ? path.basename(urlPath) : null;
            const productToken = urlBasename ? path.parse(urlBasename).name : baseName;

            results.push({
                product: baseName,
                file: fileName,
                url: url,
                productToken: productToken
            });

            console.log(`✅ Uploaded: ${fileName} -> ${url}`);

            // small delay
            await new Promise(r => setTimeout(r, 200));

        } catch (err) {
            console.error(`❌ Error uploading ${fileName}:`, err.message || err);
            results.push({ product: path.parse(fileName).name, file: fileName, error: String(err) });
        }
    }

    const outJson = path.join(process.cwd(), "scripts", "laptop-imagekit-uploads.json");
    fs.writeFileSync(outJson, JSON.stringify(results, null, 2));

    const csvLines = ["product,file,url,productToken"];
    for (const r of results) {
        csvLines.push([r.product, r.file, r.url || "", r.productToken || ""].map(v => '"' + String(v || "").replace(/"/g, '""') + '"').join(','));
    }
    fs.writeFileSync(path.join(process.cwd(), "scripts", "laptop-imagekit-uploads.csv"), csvLines.join("\n"));

    console.log(`\nDone. Wrote JSON -> ${outJson}`);
    console.log("Also wrote CSV -> scripts/laptop-imagekit-uploads.csv");
}

uploadLaptopPics().catch(err => {
    console.error("Fatal error:", err);
    process.exit(1);
});
