// Regenerates public/og-image.png (1200x630) from scripts/og-image.html with headless Chromium.
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const browser = process.env.CHROME_BIN || "chromium";
execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--window-size=1200,630",
  "--virtual-time-budget=5000",
  `--screenshot=${path.join(root, "public", "og-image.png")}`,
  `file://${path.join(root, "scripts", "og-image.html")}`,
], { stdio: "inherit" });
console.log("wrote public/og-image.png");
