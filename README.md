# DevOps & Platform Engineering

[Open the course](https://snowwulf96.github.io/devops-platform-engineering/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Containers, Kubernetes, Terraform, Helm, Argo, delivery pipelines, and operational evidence.

36 lessons across 9 modules. Each lesson includes a core explanation, a worked example, an exercise, hints, a solution, and a quiz. The course also has a searchable reference, downloads, and browser-local progress.

## Learning path

Useful first: [Systems & Tooling](https://snowwulf96.github.io/systems-and-tooling/), [Security & Governance](https://snowwulf96.github.io/security-and-governance/).

| Module | Topic | Lessons | Coverage |
| --- | --- | --- | --- |
| 1 | DevOps and delivery feedback | 3 | DevOps is a feedback system, not a tool list; CI, continuous delivery, deployment, and GitOps; Promote the tested object, not a moving label |
| 2 | Containers and image delivery | 4 | An image is not a running container; Names, tags, digests, and registries; Containers, VMs, and persistent state; Build context, multi-stage images, and secrets |
| 3 | Kubernetes desired state | 6 | Controllers reconcile desired and observed state; Pods, Deployments, labels, and selectors; Services, ports, and external routing; Requests, limits, and scheduling assumptions; Readiness is not liveness; PVCs, StatefulSets, and real recovery |
| 4 | Terraform core concepts | 7 | Providers, resources, and data sources; Plan, review, apply, and replacement actions; State binds configuration addresses to objects; Backends, locking, and concurrent writers; Sensitive output does not encrypt state; Variables, outputs, and reusable modules; Drift, import, and destructive-change guardrails |
| 5 | Helm packaging and releases | 4 | A chart packages Kubernetes templates and defaults; Values precedence and intentional false values; Render and inspect before installing; Upgrade, rollback, and CRD responsibilities |
| 6 | Argo CD and GitOps reconciliation | 4 | Argo CD compares Git intent with cluster state; Sync status and health are different signals; Prune and self-heal require explicit intent; Gate promotion and avoid competing writers |
| 7 | Argo Workflows is a workflow engine | 3 | Argo CD and Argo Workflows do different jobs; DAGs, dependencies, and ready tasks; Parameters, artifacts, and repeatable task effects |
| 8 | Release controls and least privilege | 3 | Record provenance and verify the release path; RBAC, workload identity, and secret handling; Environment promotion needs policy and compatibility |
| 9 | Operate and diagnose the platform | 2 | Capacity, cost, and rollout headroom; Project: review a release without confusing its signals |

## Practice environment

Browser exercises run locally in a pinned Pyodide 0.27.7 Python runtime, with SQLite when needed. They do not connect to a production database or cloud account. SQL practice uses SQLite; database-specific syntax and behaviour are labelled. Each run starts with fresh sample data and temporary files.

5 lessons also include explicitly labelled external-tool labs. Those need the named tool or platform and suitable access; they are not executed by the browser or the local curriculum test suite. Cloud labs may incur costs if you choose to run them.

Progress and drafts are saved in this browser only, without an account or cross-device sync. Clearing browser storage clears progress. Download code you want to retain. Do not paste secrets.

## Develop and verify

Use Node.js 22+ and Python 3 with SQLite. There are no npm dependencies.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The server prints a localhost URL. Serve over HTTP rather than opening index.html directly. GitHub Actions checks the course and deploys main-branch pushes to GitHub Pages.

Content is in curriculum.js. Branding is in course.js. Static output is built into dist/.

## Verification and limits

The recorded run passed 152 execution checks and 8 engine/metadata tests. See [REVIEW.md](REVIEW.md) and [verification.json](verification.json). These checks catch specified mistakes, not every possible incorrect program.

## Primary references

- [GitHub Actions and artifacts](https://docs.github.com/en/actions/tutorials/store-and-share-data)
- [Argo CD core concepts](https://argo-cd.readthedocs.io/en/stable/core_concepts/)
- [Docker image references by digest](https://docs.docker.com/reference/cli/docker/image/pull/)
- [Docker image layers and build cache](https://docs.docker.com/learn/content/how-image-layers-and-the-build-cache-work/)
- [Docker volumes](https://docs.docker.com/engine/storage/volumes/)
- [Kubernetes persistent volumes](https://kubernetes.io/docs/concepts/storage/persistent-volumes/)
- [Docker multi-stage builds](https://docs.docker.com/build/building/multi-stage/)
- [Kubernetes Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
- [Kubernetes Services](https://kubernetes.io/docs/concepts/services-networking/service/)
- [Kubernetes Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/)
- [Kubernetes resource requests and limits](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/)
- [Kubernetes probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/)
- [Terraform providers](https://developer.hashicorp.com/terraform/language/providers)
- [Terraform data sources](https://developer.hashicorp.com/terraform/language/data-sources)
- [Terraform built-in terraform_data](https://developer.hashicorp.com/terraform/language/resources/terraform-data)
- [Terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan)
- [Terraform state](https://developer.hashicorp.com/terraform/language/state)
- [Terraform state locking](https://developer.hashicorp.com/terraform/language/state/locking)
- [Terraform sensitive data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data)
- [Terraform modules](https://developer.hashicorp.com/terraform/language/modules)
- [Terraform import](https://developer.hashicorp.com/terraform/language/import)
- [Terraform lifecycle](https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle)
- [Helm charts](https://helm.sh/docs/topics/charts/)
- [Helm template](https://helm.sh/docs/helm/helm_template/)
