// Boost make.fun on X entry: prints the submitted post list.
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts: string[] };

if (!Array.isArray(data.posts) || data.posts.length === 0 || data.posts.length > 4) {
  throw new Error("POSTS.json must list 1-4 post URLs");
}
for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`Invalid post URL: ${url}`);
  }
}

console.log(JSON.stringify(data, null, 2));
