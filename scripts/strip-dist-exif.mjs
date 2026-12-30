import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const DIST_ASSETS_DIR = path.join(ROOT, 'dist', 'assets');
const STRICT_MODE =
  process.env.REQUIRE_EXIF_STRIP === 'true' ||
  process.env.CI === 'true' ||
  process.env.NETLIFY === 'true';

function hasBinary(cmd) {
  try {
    execFileSync(cmd, ['-version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function walkImages(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkImages(full, out);
    } else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function readMetadata(filePath) {
  return execFileSync('identify', ['-format', '%[EXIF:*]|%[IPTC:*]|%[XMP:*]', filePath], {
    encoding: 'utf8',
  }).trim();
}

function main() {
  if (!fs.existsSync(DIST_ASSETS_DIR)) {
    console.log('[strip-dist-exif] dist/assets not found, skipping.');
    return;
  }

  if (!hasBinary('identify') || !hasBinary('convert')) {
    const msg =
      '[strip-dist-exif] ImageMagick (identify/convert) is not available; cannot verify EXIF/GPS metadata removal on published images.';
    if (STRICT_MODE) {
      console.error(`ERROR: ${msg}`);
      process.exit(1);
    }
    console.warn(`WARN: ${msg}`);
    return;
  }

  const files = walkImages(DIST_ASSETS_DIR).sort();
  let stripped = 0;
  let clean = 0;
  const residualFailures = [];

  for (const filePath of files) {
    const meta = readMetadata(filePath);
    if (!meta || meta === '||') {
      clean++;
      continue;
    }

    const ext = path.extname(filePath).toLowerCase();
    const tmpPath = `${filePath}.stripped${ext}`;
    const args =
      ext === '.png'
        ? [filePath, '-strip', tmpPath]
        : [filePath, '-auto-orient', '-strip', '-quality', '90', tmpPath];

    execFileSync('convert', args);
    fs.renameSync(tmpPath, filePath);
    stripped++;

    const verifyMeta = readMetadata(filePath);
    if (verifyMeta && verifyMeta !== '||') {
      residualFailures.push(path.relative(ROOT, filePath));
    }
  }

  if (residualFailures.length > 0) {
    console.error(
      `[strip-dist-exif] ERROR: Residual EXIF/IPTC/XMP metadata detected after strip in ${residualFailures.length} file(s): ${residualFailures.join(', ')}`,
    );
    process.exit(1);
  }

  console.log(
    `[strip-dist-exif] Verified ${files.length} published dist images (${stripped} stripped of EXIF/IPTC/XMP, ${clean} already clean, 0 residual). Source originals untouched.`,
  );
}

main();
