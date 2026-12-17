// Makes a small chart in a temporary folder and runs the built helm on it. No cluster and no network.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

export const VALUES = `# How many copies run.
replicas: 1  # one is enough for a test

image:
  repository: nginx
  # Defaults to the appVersion.
  tag: ""

resources: {}
  # limits:
  #   cpu: 100m
`;
export const dir = mkdtempSync(join(tmpdir(), 'helm-'));
process.on('exit', () => rmSync(dir, { recursive: true, force: true }));
export const chart = join(dir, 'app');
mkdirSync(join(chart, 'templates'), { recursive: true });
writeFileSync(join(chart, 'Chart.yaml'), 'apiVersion: v2\nname: app\nversion: 0.1.0\nappVersion: "1.0"\n');
writeFileSync(join(chart, 'values.yaml'), VALUES);
writeFileSync(join(chart, 'templates', 'all.yaml'), 'apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: {{ .Release.Name }}\ndata:\n  all: {{ .Values | toJson | quote }}\n');
const bin = process.env.HELM_BIN || join(process.env.MODJOLT_BUILD, process.platform === 'win32' ? 'helm.exe' : 'helm');
export const helm = (...args) => {
  const r = spawnSync(bin, args, { cwd: dir, encoding: 'utf8', env: { ...process.env, HELM_CONFIG_HOME: join(dir, 'c'), HELM_CACHE_HOME: join(dir, 'h'), HELM_DATA_HOME: join(dir, 'd') } });
  return { code: r.status, out: (r.stdout || '').replace(/\r\n/g, '\n'), err: String(r.stderr || r.error || '') };
};
export const source = () => readFileSync(join(chart, 'values.yaml'), 'utf8');
export const tgz = join(dir, 'app-0.1.0.tgz');
export { existsSync, writeFileSync, join };
export const same = (got, want, what) => { if (got !== want) { console.error(`${what}\n--- expected\n${want}\n--- got\n${got}`); process.exit(1); } };
