import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const DIST_ASSETS_DIR = path.join(ROOT, 'dist', 'assets', 'aistudio');

function hasBinary(cmd) {
  try {
    execFileSync(cmd, ['-version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function main() {
  if (!fs.existsSync(DIST_ASSETS_DIR)) {
    console.log('[strip-dist-exif] dist/assets/aistudio not found, skipping.');
    return;
  }

  if (!hasBinary('identify') || !hasBinary('convert')) {
    console.log(
      '[strip-dist-exif] ImageMagick (identify/convert) not available in this build environment; skipping post-build metadata strip.',
    );
    return;
  }

  const files = fs
    .readdirSync(DIST_ASSETS_DIR)
    .filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
    .sort();

  let stripped = 0;
  let clean = 0;

  for (const name of files) {
    const filePath = path.join(DIST_ASSETS_DIR, name);
    const meta = execFileSync(
      'identify',
      ['-format', '%[EXIF:*]|%[IPTC:*]|%[XMP:*]', filePath],
      { encoding: 'utf8' },
    ).trim();

    if (!meta || meta === '||') {
      clean++;
      continue;
    }

    const ext = path.extname(name).toLowerCase();
    const tmpPath = `${filePath}.stripped${ext}`;
    const args =
      ext === '.png'
        ? [filePath, '-strip', tmpPath]
        : [filePath, '-auto-orient', '-strip', '-quality', '90', tmpPath];

    execFileSync('convert', args);
    fs.renameSync(tmpPath, filePath);
    stripped++;
  }

  console.log(
    `[strip-dist-exif] Verified ${files.length} published dist assets (${stripped} stripped of EXIF/IPTC/XMP, ${clean} already clean). Source originals untouched.`,
  );
}

main();
