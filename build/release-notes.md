`helm package` takes `--set` and `--values`, and `values.yaml` keeps its comments.

```bash
curl -fsSL https://github.com/modjolt/helm-package-values/releases/download/v1/helm-linux-amd64.tar.gz | tar xz helm
./helm package ./mychart --version 1.4.2 --set image.tag=1.4.2
```

This is Helm 4.3.3 with one patch. What it does, its limits and the source are in the [README](https://github.com/modjolt/helm-package-values#readme).
