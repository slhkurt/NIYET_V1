const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const assetsDir = path.resolve(__dirname, "../assets");
const sourceBase64Path = path.join(assetsDir, "niyet-original-logo.webp.b64");
const iconPath = path.join(assetsDir, "niyet-icon.png");
const adaptiveForegroundPath = path.join(assetsDir, "niyet-icon-foreground.png");

async function main() {
  if (!fs.existsSync(sourceBase64Path)) {
    throw new Error("Missing exact supplied NİYET logo source: " + sourceBase64Path);
  }

  const encoded = fs.readFileSync(sourceBase64Path, "utf8").replace(/\s+/g, "");
  const source = Buffer.from(encoded, "base64");
  if (source.length < 16 || source.toString("ascii", 0, 4) !== "RIFF" || source.toString("ascii", 8, 12) !== "WEBP") {
    throw new Error("The supplied NİYET logo source is not a valid WebP image.");
  }

  const metadata = await sharp(source, { failOn: "error" }).metadata();
  if (metadata.width !== 512 || metadata.height !== 512) {
    throw new Error("The supplied NİYET logo must be exactly 512x512; received " + metadata.width + "x" + metadata.height);
  }

  const png = await sharp(source, { failOn: "error" })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toBuffer();

  await sharp(png).png().toFile(iconPath);
  await sharp(png).png().toFile(adaptiveForegroundPath);

  for (const outputPath of [iconPath, adaptiveForegroundPath]) {
    const result = await sharp(outputPath).metadata();
    if (result.format !== "png" || result.width !== 512 || result.height !== 512) {
      throw new Error("Invalid generated NİYET icon: " + outputPath);
    }
  }

  process.stdout.write("Generated exact supplied NİYET logo as both 512x512 PNG launcher assets.\\n");
}

main().catch((error) => {
  console.error("NİYET icon generation failed:", error);
  process.exitCode = 1;
});
