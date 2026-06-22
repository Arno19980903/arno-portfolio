import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const jobs = [
  ["作品/2026年/手机/OPPO星塔_KN_CG_s00_p01_v002_4_3_10000 at Frame - 10大稿.png", "oppo-star-tower.webp"],
  ["作品/2026年/手机/VIVO_Y31D_防水防摔_v02.png", "vivo-y31d.webp"],
  ["作品/2025年/手机/V70_骁龙8s_gen3_v01-4.png", "vivo-v70-chip.webp"],
  ["作品/2025年/手机/V60莓紫_曲面屏_v02.png", "vivo-v60-display.webp"],
  ["作品/2025年/家电/Cooker Range_首图KV.png", "midea-cooker-kv.webp"],
  ["作品/2025年/家电/Microwave_Oven_纳米易清洁_v02.png", "midea-microwave.webp"],
  ["作品/2025年/机器人/场景_01_v02.png", "midea-robot-scene.webp"],
  ["作品/2025年/地形/Gaea_沙漠(4k)_00000.png", "gaea-desert.webp"],
  ["作品/个人创作/小米su7utlra-part1-02.png", "xiaomi-su7-ultra.webp"],
];

for (const [input, output] of jobs) {
  const source = path.join(root, input);
  const target = path.join(root, "public/assets/projects", output);

  await sharp(source)
    .resize({ width: 1800, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(target);

  console.log(output);
}
