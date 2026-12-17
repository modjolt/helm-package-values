<!-- modjolt:generated start -->

# helm/helm: helm package accepts --values and --set, like install and upgrade, and keeps…

**Author not named**

A community mod. Not reviewed by ModJolt. Not endorsed by helm.

helm package accepts --values and --set, like install and upgrade, and keeps the comments in values.yaml

![A terminal: helm package with --set, then helm show values prints the packaged values.yaml with the two new values and every comment](images/helm-package.gif)

_A terminal: helm package with --set, then helm show values prints the packaged values.yaml with the two new values and every comment (mod content `3234001d7cf3`, 2026-12-17)._

## Use

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** There is no link to paste. The request appears when the mod is published. Until then this copy is the mod.

To run it yourself: approve it in your own terminal, then `modjolt use`.

Nothing from the mod runs until you approve it in your own terminal. ModJolt is tested with Node.js 20, 22 and 24.

## Share

Nothing is sent until you approve a publish plan in your own terminal. The repository would be under your GitHub account. The description would not call it an official ModJolt mod.

## Where it runs, and what was checked

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. The checks ran the app on the host. | Code: commit `cd79a8946f4c` (from tag `v4.3.3`), mod content `3234001d7cf3`. Environment: macOS 27.3 (Apple silicon), on the host. Checks: values-in-package passed, same-as-install passed, plain-package passed, null-in-package passed. Date: 2026-12-17. ModJolt 0.4.0-rc.6. |
| Linux | Not recorded. | Not recorded. |

ModJolt has not reviewed this mod. The author's own verification is not assumed: ModJolt runs every check again on your machine when you import it.

## What it does and does not do

It changes these files of helm/helm at commit `cd79a8946f4c` (from tag `v4.3.3`):

- `pkg/action/package.go`
- `pkg/action/package_values.go`
- `pkg/action/package_values_test.go`
- `pkg/action/testdata/charts/values-package/Chart.yaml`
- `pkg/action/testdata/charts/values-package/values.yaml`
- `pkg/cmd/package.go`
- `pkg/cmd/package_test.go`

| Check | What it shows | Command |
|---|---|---|
| `values-in-package` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/values-in-package.mjs"` |
| `same-as-install` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/same-as-install.mjs"` |
| `plain-package` | guard: passed with and without the mod | `node "$MODJOLT_CHECKS/plain-package.mjs"` |
| `null-in-package` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/null-in-package.mjs"` |

Flagged by the automatic screen (shown again before you approve):

- names a new network address: www.apache.org (pkg/action/package_values.go, pkg/action/package_values_test.go)

It does not touch your existing copies of helm or their data: your agent fetches a fresh copy. Undo restores code, not data the app stored while the mod ran. A check proves the behaviour it tests, not that the code is safe.

**Safety.** Someone else's code. Its checks, dependency install and build then run in the operating system's sandbox and with no network (the dependency download alone reaches package hosts, pinned by the lock file, and runs nothing; the rest of the install and builds then run sandboxed without network). The app then runs with your own rights.

## Licence

- Upstream: [helm/helm](https://github.com/helm/helm), Apache-2.0; its licence file: [UPSTREAM-LICENSE](UPSTREAM-LICENSE) (`LICENSE`). The change follows the upstream licence.
- This repository's own files (checks, docs) are MIT ([LICENSE](LICENSE)), unless their creator says otherwise.
- Independent of the helm/helm project. Licence notices stay if the credit below is removed.

<!-- modjolt:generated end -->

Made with [ModJolt](https://github.com/modjolt/modjolt). This line may be removed. The licence notice stays.
