import { copyFileSync, mkdirSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./POSTS.json", import.meta.url), `${outDir}/POSTS.json`);
console.log("POSTS.json copied");
