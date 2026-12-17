// helm package --set and -f change the values in the archive, keep the comments, and leave the chart folder alone.
import { helm, source, VALUES, tgz, same, dir, join, writeFileSync } from './lib.mjs';
writeFileSync(join(dir, 'prod.yaml'), 'replicas: 2\nresources:\n  limits:\n    cpu: 200m\n');
const p = helm('package', 'app', '-f', 'prod.yaml', '--set', 'image.tag=1.4.2');
same(p.code, 0, `helm package failed: ${p.err}`);
same(helm('show', 'values', tgz).out.trimEnd(), `# How many copies run.
replicas: 2  # one is enough for a test

image:
  repository: nginx
  # Defaults to the appVersion.
  tag: "1.4.2"

resources:
  limits:
    cpu: 200m
  # limits:
  #   cpu: 100m`, 'values.yaml in the package');
same(source(), VALUES, 'values.yaml in the chart folder');
console.log('ok');
