# DevOps & Platform Engineering

[Open the course](https://snowwulf96.github.io/devops-platform-engineering/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Containers, Kubernetes, Terraform, Helm, Argo, delivery pipelines, and operational evidence.

38 focused lessons in 10 modules, with 23 linked concept guides. Each guide uses a course example and links to primary documentation. Lessons keep definitions optional rather than inserting a glossary wall into the exercise. Related commands and methods are grouped around useful tasks.

Practice includes runnable examples, challenges, hints, solutions, and a quick concept question. Progress stays in this browser only; there is no account or cross-device sync.

## Learning path

Useful first: [Systems & Tooling](https://snowwulf96.github.io/systems-and-tooling/), [Security & Governance](https://snowwulf96.github.io/security-and-governance/).

| Module | Topic | Lessons |
| --- | --- | --- |
| 1 | DevOps and delivery feedback | DevOps is a feedback system, not a tool list; CI, continuous delivery, deployment, and GitOps; Promote the tested object, not a moving label |
| 2 | Cloud responsibility and resilience | Know what a managed cloud service still leaves you responsible for; Design for a failure domain, not just a replica count |
| 3 | Containers and image delivery | An image is not a running container; Names, tags, digests, and registries; Containers, VMs, and persistent state; Build context, multi-stage images, and secrets |
| 4 | Kubernetes desired state | Controllers reconcile desired and observed state; Pods, Deployments, labels, and selectors; Services, ports, and external routing; Requests, limits, and scheduling assumptions; Readiness is not liveness; PVCs, StatefulSets, and real recovery |
| 5 | Terraform core concepts | Providers, resources, and data sources; Plan, review, apply, and replacement actions; State binds configuration addresses to objects; Backends, locking, and concurrent writers; Sensitive output does not encrypt state; Variables, outputs, and reusable modules; Drift, import, and destructive-change guardrails |
| 6 | Helm packaging and releases | A chart packages Kubernetes templates and defaults; Values precedence and intentional false values; Render and inspect before installing; Upgrade, rollback, and CRD responsibilities |
| 7 | Argo CD and GitOps reconciliation | Argo CD compares Git intent with cluster state; Sync status and health are different signals; Prune and self-heal require explicit intent; Gate promotion and avoid competing writers |
| 8 | Argo Workflows is a workflow engine | Argo CD and Argo Workflows do different jobs; DAGs, dependencies, and ready tasks; Parameters, artifacts, and repeatable task effects |
| 9 | Release controls and least privilege | Record provenance and verify the release path; RBAC, workload identity, and secret handling; Environment promotion needs policy and compatibility |
| 10 | Operate and diagnose the platform | Capacity, cost, and rollout headroom; Project: review a release without confusing its signals |

## Practice environment

Python and SQLite exercises run in pinned Pyodide 0.27.7 with fresh sample data. Vendor-specific syntax and platform labs are labelled. Browser models do not run DAX/M, Spark, Terraform, Kubernetes, Argo, or cloud administration.

5 lessons have optional external labs with their required tools and permissions stated. AD, Microsoft 365, Power BI, cloud, and other vendor services were not provisioned or changed by this course. Some portable Bash/CMD/Git examples were separately run in isolated practice folders; the central release report records that exact scope.

## Develop and check

Use Node.js 22+ and Python 3 with SQLite. No npm dependencies are required.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The build writes dist/. GitHub Actions checks and publishes main-branch updates to Pages. Use HTTP localhost, rather than opening index.html as a file. Lessons are in curriculum.js and any imported lesson files; linked guide content is in concepts.js.

## Recorded verification

11 engine/metadata tests and 162 execution checks passed. These establish the specified contracts, not correctness of arbitrary submissions or production configuration. See [REVIEW.md](REVIEW.md), [verification.json](verification.json), and the [central coverage review](https://github.com/SnowWulf96/data-learning-hub/blob/main/COVERAGE.md).
