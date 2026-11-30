import { execFileSync } from 'node:child_process';

// Vercel: exit 0 skips the build; exit 1 builds. Missing history builds safely.
try {
  const previous = process.env.VERCEL_GIT_PREVIOUS_SHA;
  if (!previous) process.exit(1);
  const paths = execFileSync('git', ['diff', '--name-only', previous, 'HEAD'], { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
  const documentation = path => /^(README(?:\.[\w-]+)?\.md|RELEASE\.md|LICENSE|THIRD_PARTY_.*|\.github\/.*|docs\/.*\.md)$/.test(path);
  console.log(paths.every(documentation) ? 'Documentation-only change: skipping deployment.' : 'Application change: building deployment.');
  process.exit(paths.length && paths.every(documentation) ? 0 : 1);
} catch {
  process.exit(1);
}
