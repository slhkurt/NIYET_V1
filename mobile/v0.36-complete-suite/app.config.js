const path = require("node:path");

module.exports = ({ config }) => ({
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
});
