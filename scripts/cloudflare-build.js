const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const output = path.join(root, "dist");
const excludedDirs = new Set([
  ".git", ".github", ".netlify", "node_modules", "api", "netlify",
  "functions", "content", "scripts", "dist", "coverage"
]);
const excludedFiles = new Set([
  "README.md", "netlify.toml", "vercel.json", "package.json",
  "package-lock.json", "yarn.lock", "pnpm-lock.yaml"
]);

function copyDirectory(source, destination) {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || excludedDirs.has(entry.name) || excludedFiles.has(entry.name)) continue;
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) copyDirectory(from, to);
    else if (entry.isFile()) fs.copyFileSync(from, to);
  }
}

fs.rmSync(output, { recursive: true, force: true });
copyDirectory(root, output);
if (!fs.existsSync(path.join(output, "index.html"))) throw new Error("Build failed: index.html is missing from the static output.");
fs.writeFileSync(path.join(output, "_routes.json"), JSON.stringify({
  version: 1,
  include: ["/api/*"],
  exclude: []
}, null, 2));
console.log("Cloudflare Pages static site prepared in dist/. Only /api/* invokes Pages Functions.");
