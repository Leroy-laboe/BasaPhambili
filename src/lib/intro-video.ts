import { readdirSync } from "node:fs";
import path from "node:path";

/**
 * The intro video: the first .mp4 or .webm in `public/videos`, whatever it is
 * called. Returns null while the folder is empty. Server only.
 */
export function getIntroVideo(): string | null {
  try {
    const file = readdirSync(path.join(process.cwd(), "public", "videos"))
      .sort()
      .find((name) => /\.(mp4|webm)$/i.test(name));
    return file ? `/videos/${encodeURIComponent(file)}` : null;
  } catch {
    return null;
  }
}
