// Boost X entry for Riki's four quote posts from @ceeutttttt, each one
// answering a different make.fun post with its own words and the play code.
// This program validates POSTS.json (1-4 X post addresses) and copies it
// byte-for-byte to the output folder. The posts themselves are the entry;
// the house reads their likes, reposts and quotes from X.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);
const posts: unknown =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : null;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must be {"posts": [1 to 4 post addresses]}');
}
for (const p of posts) {
  if (typeof p !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p)) {
    throw new Error(`not an X post address: ${String(p)}`);
  }
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
console.log(`boost-x: ${posts.length} post(s) ready`);
