import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, "../public");
const htmlPath = path.resolve(__dirname, "../dist/singlefile/index.html");

let html = fs.readFileSync(htmlPath, "utf-8");

// All images to embed (static + ones loaded at runtime from API)
const imagesToEmbed = [
  "/images/hero-bg.png",
  "/images/key-bundle.webp",
  "/images/default-giveaway.png",
  "/images/empty-state.png",
];

const mimeMap = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  svg: "image/svg+xml",
  gif: "image/gif",
};

for (const imgPath of imagesToEmbed) {
  const fileName = imgPath.replace("/images/", "");
  const filePath = path.join(publicDir, "images", fileName);

  if (!fs.existsSync(filePath)) {
    console.warn(`Skipping (not found): ${filePath}`);
    continue;
  }

  const ext = path.extname(fileName).slice(1).toLowerCase();
  const mime = mimeMap[ext] || "image/png";
  const base64 = fs.readFileSync(filePath).toString("base64");
  const dataUrl = `data:${mime};base64,${base64}`;

  // Replace all occurrences of the path string inside the HTML (covers JS bundles too)
  const escaped = imgPath.replace(/\//g, "\\/");
  const count = (html.match(new RegExp(escaped, "g")) || []).length;
  html = html.split(imgPath).join(dataUrl);

  console.log(`Embedded: ${imgPath}  (${mime}, ${Math.round(base64.length / 1024)}kb, ${count} occurrence(s))`);
}

fs.writeFileSync(htmlPath, html, "utf-8");
console.log(`\nDone! ${htmlPath} (${Math.round(fs.statSync(htmlPath).size / 1024)}kb)`);
