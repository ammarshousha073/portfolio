// public/images holds the original photos (one is a raw HEIC that may carry location data).
// The site does not use them, so they never leave this computer.
import { rmSync } from "node:fs";
rmSync("out/images", { recursive: true, force: true });
