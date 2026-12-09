
import sharp from "sharp";
import fs from "fs";
import path from "path";

const inputFolder = "public/assets/images/abb-hotel";

async function optimizeFolder(folder) {
  if (!fs.existsSync(folder)) {
    console.error("Gallery folder not found:", folder);
    return;
  }

  const files = fs.readdirSync(folder);

  for (const file of files) {
    const fullPath = path.join(folder, file);

    if (fs.statSync(fullPath).isDirectory()) {
      await optimizeFolder(fullPath);
      continue;
    }

    if (!file.toLowerCase().endsWith(".webp")) continue;
    if (file.includes("-optimized")) continue;

    const outputPath = fullPath.replace(
      /\.webp$/i,
      "-optimized.webp"
    );

    try {
      await sharp(fullPath)
        .resize({
          width: 1000,
          height: 1000,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({
          quality: 68,
          effort: 6,
        })
        .toFile(outputPath);

      const originalSize = fs.statSync(fullPath).size / 1024;
      const optimizedSize = fs.statSync(outputPath).size / 1024;

      console.log(
        `${file}: ${originalSize.toFixed(0)} KB -> ${optimizedSize.toFixed(0)} KB`
      );
    } catch (error) {
      console.error(`Error optimizing ${file}:`, error);
    }
  }
}

await optimizeFolder(inputFolder);

console.log("Gallery image optimization completed!");
