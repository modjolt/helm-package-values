// Guard: without values, helm package keeps values.yaml byte for byte, and --version and --app-version work as before.
import { helm, tgz, same, VALUES, dir, join, existsSync } from './lib.mjs';
const p = helm('package', 'app');
same(p.code, 0, `helm package failed: ${p.err}`);
same(helm('show', 'values', tgz).out.trimEnd(), VALUES.trimEnd(), 'values.yaml in the package');
same(helm('package', 'app', '--version', '0.2.0', '--app-version', '9').code, 0, 'helm package --version failed');
same(existsSync(join(dir, 'app-0.2.0.tgz')), true, 'no app-0.2.0.tgz');
same(/^appVersion: "?9"?$/m.test(helm('show', 'chart', join(dir, 'app-0.2.0.tgz')).out), true, 'appVersion');
console.log('ok');
