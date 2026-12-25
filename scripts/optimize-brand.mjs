import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const BRAND_DIR = path.join(process.cwd(), "public", "brand");
const BACKUP_DIR = path.join(process.cwd(), "brand-originals");
const SRC_DIR = path.join(process.cwd(), "src");

const BELOW_FOLD_FILES = new Set([
  "ManifestoSection.tsx",
  "CrestLoreSection.tsx",
  "CollectionSection.tsx",
  "RoyalLedgerForm.tsx",
  "RoyalFooter.tsx",
]);

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else if (/\.(tsx|ts|css)$/.test(entry.name)) results.push(full);
  }
  return results;
}

async function run() {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  const files = fs.readdirSync(BRAND_DIR);
  const replacements = [];

  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (![".png", ".jpg", ".jpeg"].includes(ext)) continue;

    const inputPath = path.join(BRAND_DIR, file);
    const backupPath = path.join(BACKUP_DIR, file);
    const baseName = file.slice(0, -ext.length);
    const webpName = `${baseName}.webp`;
    const outputPath = path.join(BRAND_DIR, webpName);

    const beforeBytes = fs.statSync(inputPath).size;
    totalBefore += beforeBytes;

    // Preserve raw original safely outside public/
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(inputPath, backupPath);
    }

    const isLogo = baseName.toLowerCase().includes("logo");
    const maxWidth = isLogo ? 1200 : 1600;
    const quality = isLogo ? 88 : 80;

    await sharp(inputPath)
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toFile(outputPath);

    const afterBytes = fs.statSync(outputPath).size;
    totalAfter += afterBytes;

    fs.unlinkSync(inputPath);
    replacements.push([`/brand/${file}`, `/brand/${webpName}`]);

    console.log(
      `✓ ${file} (${(beforeBytes / 1024).toFixed(0)} KB) -> ${webpName} (${(
        afterBytes / 1024
      ).toFixed(0)} KB)`
    );
  }

  for (const filePath of walkFiles(SRC_DIR)) {
    let content = fs.readFileSync(filePath, "utf8");
    const original = content;

    for (const [oldRef, newRef] of replacements) {
      content = content.split(oldRef).join(newRef);
    }

    if (BELOW_FOLD_FILES.has(path.basename(filePath))) {
      content = content.replace(
        /<(motion\.img|img)(?![^>]*loading=)/g,
        '<$1 loading="lazy" decoding="async"'
      );
    }

    if (content !== original) {
      fs.writeFileSync(filePath, content, "utf8");
      console.log(`Updated ${path.relative(process.cwd(), filePath)}`);
    }
  }

  console.log(
    `\nDone! Total brand assets: ${(totalBefore / 1024 / 1024).toFixed(
      2
    )} MB -> ${(totalAfter / 1024 / 1024).toFixed(2)} MB`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
