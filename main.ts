import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "NOOR HADDAD — THREE ROOMS, ONE FACE",
  "Locks verbatim; only [slots] change. Paraphrase = new person.",
  "FACE: Noor Haddad, 41, square face, strong jaw, cleft chin; wide-set round green eyes 68mm apart, thick brows nearly meeting; broad nose, nostrils 38mm; wide mouth, 2mm tooth gap; crescent scar right brow; black curls 2cm, low hairline; deep-brown skin, nose freckles.",
  "STYLE+LIGHT: risograph teal #0F5E5C + coral #E4572E on cream #F4E9D8 only, 1mm misregistration, coarse grain; hard key 4500K camera-right 60°/up 35°, no fill/rim, sharp shadow left; flat contrast, teal blacks.",
  "TEMPLATE: [FACE]+[STYLE+LIGHT]+[POSE=seated 3/4 gaze lens]+[WARDROBE=cream shirt]+[CAMERA=50mm waist-up]+[SCENE=cream wall]. New character: rewrite FACE only.",
  "SCENES: 1) ferry deck wind. 2) library ladder reaching. 3) rooftop dusk lantern.",
  "CHECK pass/fail, one fix, rerun: scar/cleft/gap? curls 2cm, freckles? 3 colours only, grain+misregistration? shadow left hard? five fingers? Fail = reject lookalike.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), lines.join("\n") + "\n", "utf8");
