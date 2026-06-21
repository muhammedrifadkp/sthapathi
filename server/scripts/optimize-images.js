/**
 * optimize-images.js
 * ─────────────────────────────────────────────────────────────
 * Compresses and converts all existing uploads to WebP on the VPS.
 * Run ONCE after deployment, then sharp auto-runs on each new upload.
 *
 * Usage on VPS:
 *   npm install sharp  (one-time)
 *   node scripts/optimize-images.js
 * ─────────────────────────────────────────────────────────────
 */
const fs = require('fs');
const path = require('path');

let sharp;
try {
  sharp = require('sharp');
} catch {
  console.error('❌ sharp not installed. Run: npm install sharp');
  process.exit(1);
}

const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');
const SUPPORTED    = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff'];

async function optimizeDir(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await optimizeDir(fullPath); // recurse into cv/, images/ etc
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!SUPPORTED.includes(ext)) continue;

    // Skip already-processed files
    const webpPath = fullPath.replace(ext, '.webp');
    if (fs.existsSync(webpPath)) {
      console.log(`⏭  Already optimized: ${entry.name}`);
      continue;
    }

    try {
      const originalSize = fs.statSync(fullPath).size;

      // ✅ Create WebP version (80% quality = great quality, ~70% smaller)
      await sharp(fullPath)
        .webp({ quality: 80 })
        .toFile(webpPath);

      const newSize = fs.statSync(webpPath).size;
      const saved   = Math.round((1 - newSize / originalSize) * 100);
      console.log(`✅ ${entry.name} → ${path.basename(webpPath)} (${saved}% smaller)`);

      // ✅ Also resize the original: max 1200px wide (keeps aspect ratio)
      await sharp(fullPath)
        .resize({ width: 1200, withoutEnlargement: true })
        .jpeg({ quality: 82, progressive: true })
        .toFile(fullPath + '.opt');

      // Replace original with optimized version
      fs.renameSync(fullPath + '.opt', fullPath);
    } catch (err) {
      console.warn(`⚠️  Could not optimize ${entry.name}: ${err.message}`);
    }
  }
}

(async () => {
  console.log('\n🖼  Optimizing uploaded images...\n');
  await optimizeDir(UPLOADS_DIR);
  console.log('\n✅ Image optimization complete.\n');
})();
