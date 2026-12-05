const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

module.exports = async ({ config }) => {
  const assetsDir = path.join(__dirname, "assets");
  fs.mkdirSync(assetsDir, { recursive: true });
  const render = async (source, target) => {
    const svg = fs.readFileSync(path.join(assetsDir, source));
    await sharp(svg).resize(512, 512).png().toFile(path.join(assetsDir, target));
  };
  await render("niyet-icon.svg", "niyet-icon.png");
  await render("niyet-icon-foreground.svg", "niyet-icon-foreground.png");
  return {
    ...config,
    icon: "./assets/niyet-icon.png",
    android: {
      ...config.android,
      adaptiveIcon: {
        ...config.android?.adaptiveIcon,
        foregroundImage: "./assets/niyet-icon-foreground.png",
        backgroundColor: "#004D40"
      }
    }
  };
};
