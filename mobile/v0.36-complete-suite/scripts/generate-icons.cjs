const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const assetsDir = path.resolve(__dirname, "../assets");

async function renderIcon(sourceName, targetName) {
  const sourcePath = path.join(assetsDir, sourceName);
  const targetPath = path.join(assetsDir, targetName);
  if (!fs.existsSync(sourcePath)) {
    throw new Error("Missing NİYET icon source: " + sourcePath);
  }
  const input = fs.readFileSync(sourcePath);
  await sharp(input, { failOn: "error" })
    .resize(512, 512, { fit: "contain", background: { r: 0, g: 77, b: 64, alpha: 1 } })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(targetPath);
  const metadata = await sharp(targetPath).metadata();
  if (metadata.format !== "png" || metadata.width !== 512 || metadata.height !== 512) {
    throw new Error("Generated NİYET icon is not a 512x512 PNG: " + targetPath);
  }
  process.stdout.write("Generated " + targetName + " (512x512 PNG)\n");
}

async function main() {
  await renderIcon("niyet-icon.svg", "niyet-icon.png");
  await renderIcon("niyet-icon-foreground.svg", "niyet-icon-foreground.png");
}

main().catch((error) => {
  console.error("NİYET icon generation failed:", error);
  process.exitCode = 1;
});
