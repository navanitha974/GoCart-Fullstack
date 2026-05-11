import ImageKit from "imagekit";
import * as dotenv from "dotenv";

dotenv.config();

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

const files = await imagekit.listFiles({ limit: 500 });
const folders = [
  "/products/Earphone /Ear phones image/",
  "/products/Headphone images/",
];

const matched = files.filter((file) => folders.some((folder) => String(file.filePath).startsWith(folder)));

console.log(JSON.stringify(matched.map((file) => ({ name: file.name, filePath: file.filePath, url: file.url })), null, 2));