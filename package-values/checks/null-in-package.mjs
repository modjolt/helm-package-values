// null removes a default of the chart. For a default of a dependency it cannot, so helm package must say so instead of leaving it out.
import { helm, tgz, same, chart, dir, join, writeFileSync, existsSync } from './lib.mjs';
import { mkdirSync } from 'node:fs';
const sub = join(chart, 'charts', 'db');
mkdirSync(sub, { recursive: true });
writeFileSync(join(sub, 'Chart.yaml'), 'apiVersion: v2\nname: db\nversion: 0.1.0\n');
writeFileSync(join(sub, 'values.yaml'), 'port: 5432\n');
const bad = helm('package', 'app', '--set', 'db.port=null');
same(bad.code !== 0 && /db\.port=null.*default of a dependency/.test(bad.err), true, `no clear error: ${bad.err}`);
same(existsSync(tgz), false, 'a package was written');
const want = helm('template', 'r', 'app', '--set', 'image.tag=null,db.port=1');
same(helm('package', 'app', '--set', 'image.tag=null,db.port=1').code, 0, 'helm package failed');
same(helm('template', 'r', tgz).out, want.out, 'image.tag=null,db.port=1');
console.log('ok');
