// A chart packaged with values renders exactly like the original chart installed with the same values.
import { helm, tgz, same } from './lib.mjs';
const sets = [['--set', 'image.tag=2,replicas=5'], ['--set', 'image.tag=null'], ['--set-string', 'image.tag=0123,replicas=7'], ['--set-json', 'resources={"limits":{"cpu":"1"},"list":[1,"a",null]}'], ['--set', 'new.deep=yes']];
for (const s of sets) {
  const want = helm('template', 'r', 'app', ...s);
  same(want.code, 0, `helm template failed: ${want.err}`);
  const p = helm('package', 'app', ...s);
  same(p.code, 0, `helm package ${s.join(' ')} failed: ${p.err}`);
  same(helm('template', 'r', tgz).out, want.out, s.join(' '));
}
console.log('ok');
