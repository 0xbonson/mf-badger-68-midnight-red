import fs from "node:fs";
import path from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });

const entry =
  "At midnight the build isn't failing, it's filing a grievance against my last commit.\n";

fs.writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
