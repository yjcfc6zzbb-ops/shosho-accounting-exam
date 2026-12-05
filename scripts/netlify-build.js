const fs = require("fs");
const path = require("path");

const root = process.cwd();
const output = path.join(root, "dist");
const excluded = new Set([
  ".git", ".netlify", "node_modules", "api", "netlify", "content",
  "scripts", "dist", "coverage"
]);
const excludedFiles = new Set([
  "README.md", "netlify.toml", "vercel.json", "package.json",
  "package-lock.json", "yarn.lock", "pnpm-lock.yaml"
]);

function copyDirectory(source, destination) {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || excluded.has(entry.name) || excludedFiles.has(entry.name)) continue;
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) copyDirectory(from, to);
    else if (entry.isFile()) fs.copyFileSync(from, to);
  }
}

fs.rmSync(output, { recursive: true, force: true });
copyDirectory(root, output);
console.log("Netlify static site prepared in dist/ (server and private content folders excluded).");
