import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sourcePath = path.join(
  root,
  "private-source-assets",
  "RAKESH_KUMAR_K_PROFILE_PHOTO.png"
);
const outputDir = path.join(root, "public", "images");

if (!fs.existsSync(sourcePath)) {
  console.error("Source portrait not found at:", sourcePath);
  process.exit(1);
}

fs.mkdirSync(outputDir, { recursive: true });

const metadata = await sharp(sourcePath).metadata();
console.log("Source portrait metadata:", {
  width: metadata.width,
  height: metadata.height,
  format: metadata.format,
});

// Preserve exact aspect ratio and natural color/identity (no cropping, no color grading)
const targets = [
  { width: 900, suffix: "" },
  { width: 600, suffix: "-md" },
];

for (const target of targets) {
  await sharp(sourcePath)
    .resize({ width: target.width, withoutEnlargement: true })
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(outputDir, `rakesh-portrait${target.suffix}.webp`));

  await sharp(sourcePath)
    .resize({ width: target.width, withoutEnlargement: true })
    .avif({ quality: 80, effort: 5 })
    .toFile(path.join(outputDir, `rakesh-portrait${target.suffix}.avif`));
}

// High-quality fallback PNG/JPEG for Open Graph or older clients
await sharp(sourcePath)
  .resize({ width: 900, withoutEnlargement: true })
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(path.join(outputDir, "rakesh-portrait.jpg"));

console.log("Optimized portrait assets written to public/images/");
