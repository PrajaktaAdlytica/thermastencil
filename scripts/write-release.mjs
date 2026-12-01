import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
let commit = process.env.VERCEL_GIT_COMMIT_SHA || "";
if (!commit) {
  try {
    commit = execFileSync("git", ["rev-parse", "HEAD"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    commit = "unknown";
  }
}
writeFileSync(
  new URL("../public/release.json", import.meta.url),
  JSON.stringify(
    { application: "ThermaStencil", commit, builtAt: new Date().toISOString() },
    null,
    2,
  ) + "\n",
);
