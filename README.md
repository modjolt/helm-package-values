# Helm, with values for helm package

<!-- modjolt:generated start -->
<img src="images/modjolt-mark.png" alt="ModJolt" width="160">

**Official [ModJolt](https://github.com/modjolt/modjolt) mod.** ModJolt: you describe the feature you want in an app, Claude Code builds it, and ModJolt keeps it working when the app updates. Not endorsed by Helm.

![A terminal: helm package with --set, then helm show values prints the packaged values.yaml with the two new values and every comment](images/helm-package.gif)

Put the image tag into the chart while you package it: `helm package` takes `--set` and `--values`, the way `helm install` does, and `values.yaml` keeps its comments. For [Helm](https://github.com/helm/helm) **4.3.3**.

```bash
helm package ./mychart --version 1.4.2 --set image.tag=1.4.2
```

[150 people asked for this](https://github.com/helm/helm/issues/3141) between November 2017 and December 2026. On 18 December 2026 the Helm maintainers [closed the request as not planned](https://github.com/helm/helm/issues/3141#issuecomment-7830676765): they would rather not look after a comment-keeping YAML editor inside Helm, and may look again if a shared mechanism for it appears. Until then, this mod is the way to have it.

**Get it.** One file, next to the Helm you have. On Linux, in a CI job for example:

```bash
curl -fsSL https://github.com/modjolt/helm-package-values/releases/download/v1/helm-linux-amd64.tar.gz | tar xz helm
```

On a Mac with Apple silicon:

```bash
curl -fsSL https://github.com/modjolt/helm-package-values/releases/download/v1/helm-darwin-arm64.tar.gz | tar xz helm
```

Then use it as `./helm package`. [All downloads](https://github.com/modjolt/helm-package-values/releases/latest): Linux, macOS and Windows, each for Intel and ARM.

**Asked for in** [helm #3141](https://github.com/helm/helm/issues/3141) ([our answer](https://github.com/helm/helm/issues/3141#issuecomment-7822095586)).

## Install

**Runs on macOS.** Not tried on Linux yet.

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** Paste:

```text
Give me helm/helm with this exact mod: https://github.com/modjolt/helm-package-values/tree/82729efa9c5834718bc7cd17c4dbb8dfb29bdb67/package-values and nothing else. Use ModJolt from its Claude Code plugin; if ModJolt is not installed, stop and ask me to run /plugin install modjolt --marketplace modjolt/modjolt first. Use a fresh copy of the Helm version the mod names. Show me what the mod changes and stop for my own approval before any third-party code runs. Then open the working app.
```

Nothing from the mod runs until you approve it in your own terminal. The link is pinned to commit `82729efa9c5834718bc7cd17c4dbb8dfb29bdb67`.

## What it does and does not do

All the value options of `helm install` work: `--values`, `--set`, `--set-string`, `--set-json`, `--set-file` and `--set-literal`. The values go into the `values.yaml` inside the package. The chart folder is not changed.

- **Comments stay.** Only the lines of the values you set are written again. Comments, blank lines, the order of the keys and the quotes stay as they were.
- **The result is what you expect.** The packaged chart renders like the original chart installed with the same values.
- **Null removes a default**, as it does in `helm install --set port=null`. A comment directly above the removed value goes with it. A default of a dependency cannot be removed this way, and the command says so.
- **Values for dependencies** work too, for example `--set postgresql.enabled=false`.

**Good to know.**

- The same values go into every chart of the command, when you package more than one.
- The values are not checked against `values.schema.json` while packaging. `helm lint` on the package does that.
- A few files cannot be edited line by line, for example when a value is removed that another place fills in with `<<`. Helm then writes `values.yaml` again without comments, and says so.
- It is Helm 4. There is no Helm 3 version.

**Tests.** 8,100 random changes to the `values.yaml` files of 20 public charts and their dependencies, among them Argo CD, GitLab, Cilium, Datadog, Grafana and kube-prometheus-stack: 8,096 gave exactly the expected values with the comments in place, and the other 4 are the case above. Then 500 rounds of "package with values" against "install with values" on the same charts: in 371 both rendered the same, apart from passwords and ids that those charts generate on each run. In 124 the chart refused the random values both times, and 5 tried to remove a default of a dependency. Helm's own tests pass with the mod. It adds no dependency to Helm.

**Where the download comes from.** [A public workflow](https://github.com/modjolt/helm-package-values/blob/main/.github/workflows/release.yml) builds it from Helm's source and [the patch here](package-values/patch.diff), runs Helm's tests, and tries the result on Linux (Intel and ARM), Windows and an Intel Mac before the release. The file for Apple silicon I tried by hand. The one for Windows on ARM is built but not tried. `gh attestation verify <file> --repo modjolt/helm-package-values` shows where a file was built. `helm version` says `v4.3.3+modjolt.1`.

**Other ways to do this.** Change `values.yaml` with [yq](https://github.com/mikefarah/yq) before you package, which is what Helm's maintainers recommend: [they decided against this option for Helm 4](https://github.com/helm/helm/pull/11460#issuecomment-2836832666), because it needed a second YAML library. The plugin [helm-pack](https://github.com/thynquest/helm-pack) has `--set`; it was last changed in 2020.

To go back, use your ordinary `helm` again. Packages made with this one work with every Helm.

**Create.** Ask Claude to extend this mod and keep these checks. That stays on your machine until you share it.

**Share.** A mod you publish is a community mod under your name. It is not an official ModJolt mod.

## Checks and the tested code

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. | 2026-12-17, on a Mac. Code: Helm v4.3.3, mod tree `82729efa9c5834718bc7cd17c4dbb8dfb29bdb67`. Evidence: `package-values/images/helm-package.gif` in that tree. Checks: `values-in-package`, `same-as-install`, `null-in-package` and `plain-package`. |
| Linux | The app can run on Linux. | Not recorded. |

No Node.js requirement. Needs Go 1.27 or newer. The download at the top needs neither Go nor ModJolt.

## Licence

Independent mod, not endorsed by Helm; the code change follows Helm's Apache-2.0 licence ([UPSTREAM-LICENSE](package-values/UPSTREAM-LICENSE)); this repository's own files (checks, docs) are MIT ([LICENSE](LICENSE)).

Made with [ModJolt](https://github.com/modjolt/modjolt). Make the feature. Keep the change. Share the feature, not the fork.
<!-- modjolt:generated end -->
