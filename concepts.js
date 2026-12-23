// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "devops-feedback-and-ownership",
    "title": "DevOps, feedback, and ownership",
    "pattern": "DevOps|feedback|small.change|ownership",
    "explanation": "DevOps is a way of organising development and operations around shared responsibility and useful feedback. A small change is easier to test, explain, and recover than a large unexplained batch. A tool installation alone does not create that working practice.",
    "example": "A team records which change caused a failure, restores service, and improves its tests rather than treating deployment as someone else’s unexplained handoff.",
    "reading": "https://learn.microsoft.com/en-us/devops/what-is-devops"
  },
  {
    "id": "ci-continuous-delivery-deployment-and-gitops",
    "title": "CI, continuous delivery, deployment, and GitOps",
    "pattern": "CI|CD|continuous|GitOps",
    "explanation": "CI, continuous integration, checks integrated changes frequently. Continuous delivery keeps a verified release ready for promotion; continuous deployment automates promotion under its policy. GitOps uses a versioned declared desired state with automated reconciliation. These terms describe different responsibilities.",
    "example": "A successful CI test does not mean production was deployed. Argo CD can reconcile an approved Git change after separate build and review stages.",
    "reading": "https://opengitops.dev/"
  },
  {
    "id": "artifacts-registries-tags-digests-and-provenance",
    "title": "Artifacts, registries, tags, digests, and provenance",
    "pattern": "artifact|registr|tag|digest|provenance|immutab",
    "explanation": "An artifact is a built item such as a container image. A registry stores and distributes images or related artifacts. A tag is a movable name; a digest identifies particular content. Provenance records how an artifact was produced, supporting a reviewable release path.",
    "example": "A tag named latest can point to a different image tomorrow. Promoting a verified fixed reference avoids silently selecting an unrelated rebuild.",
    "reading": "https://docs.docker.com/get-started/docker-concepts/building-images/build-tag-and-publish-an-image/"
  },
  {
    "id": "images-layers-build-context-and-containers",
    "title": "Images, layers, build context, and containers",
    "pattern": "image|layer|build.context|container|Docker",
    "explanation": "An image packages a starting filesystem and configuration, commonly in reusable layers. Build context is the set of files supplied to the builder. A container is a running environment based on an image, with runtime state distinct from that image.",
    "example": "Copying a secret into an image layer and deleting it in a later layer does not make that earlier packaged content safe to publish.",
    "reading": "https://docs.docker.com/build/concepts/context/"
  },
  {
    "id": "yaml-hcl-and-declarative-configuration",
    "title": "YAML, HCL, and declarative configuration",
    "pattern": "YAML|HCL|declarative|configuration",
    "explanation": "YAML is a structured text format commonly used for Kubernetes manifests and Helm values; indentation affects its structure. HCL is the configuration language used by Terraform. Declarative configuration states the intended arrangement, rather than only an ordered sequence of shell commands.",
    "example": "A YAML Boolean false is different from the text \"false\". A controller may act on a reviewed configuration after it is submitted.",
    "reading": "https://developer.hashicorp.com/terraform/language/syntax/configuration"
  },
  {
    "id": "desired-state-controllers-and-reconciliation",
    "title": "Desired state, controllers, and reconciliation",
    "pattern": "desired|observed|controller|reconcil",
    "explanation": "Desired state is the approved target arrangement. Observed state is what the system currently reports. A controller repeatedly compares them and takes supported actions to reduce differences; this is reconciliation. Reaching a declared state does not automatically prove the business service is healthy.",
    "example": "A controller can create three Pods because the configuration asks for three, while all three still fail their application checks.",
    "reading": "https://kubernetes.io/docs/concepts/architecture/controller/"
  },
  {
    "id": "pods-deployments-labels-and-selectors",
    "title": "Pods, Deployments, labels, and selectors",
    "pattern": "Pod|Deployment|label|selector",
    "explanation": "A Pod is a Kubernetes scheduling unit containing one or more closely related containers. A Deployment manages a replaceable set of Pods through controllers. Labels attach identifying metadata; selectors choose objects whose labels match.",
    "example": "A Service selector matching the wrong label can route traffic to the wrong Pods or to none, even while the Deployment exists.",
    "reading": "https://kubernetes.io/docs/concepts/workloads/pods/"
  },
  {
    "id": "services-ingress-dns-and-ports",
    "title": "Services, ingress, DNS, and ports",
    "pattern": "Service|ingress|DNS|routing|port",
    "explanation": "A Kubernetes Service provides a defined way to reach selected backends. Ingress describes supported HTTP(S) routing through an installed controller; other routing APIs may also be used. DNS resolves service names, and ports identify endpoints. Each layer needs its own configuration and evidence.",
    "example": "A ready Pod does not prove external routing works: a Service selector, target port, route, or DNS record can still be wrong.",
    "reading": "https://kubernetes.io/docs/concepts/services-networking/service/"
  },
  {
    "id": "requests-limits-scheduling-and-headroom",
    "title": "Requests, limits, scheduling, and headroom",
    "pattern": "request|limit|schedul|capacity|headroom",
    "explanation": "A resource request informs scheduling of the declared resource need. A limit caps supported resource consumption, with behaviour depending on the resource. Headroom is spare capacity for bursts, failures, and rollout overlap. Declaring a limit is not a promise that a node has spare capacity.",
    "example": "CPU can be throttled at a limit; exceeding a memory limit can lead to termination. A rolling update may temporarily need old and new Pods together.",
    "reading": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
  },
  {
    "id": "readiness-liveness-and-startup-probes",
    "title": "Readiness, liveness, and startup probes",
    "pattern": "readiness|liveness|startup|probe|health",
    "explanation": "Readiness asks whether a workload should receive traffic. Liveness asks whether it needs restarting under the chosen health contract. A startup probe allows for application startup before other checks take effect. Using the same superficial check for every purpose can create restart loops or route traffic too early.",
    "example": "A process can be alive while its required dependency makes it unready; restarting it repeatedly may not repair that dependency.",
    "reading": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/"
  },
  {
    "id": "persistent-volumes-pvcs-statefulsets-and-recovery",
    "title": "Persistent volumes, PVCs, StatefulSets, and recovery",
    "pattern": "persistent|PVC|StatefulSet|volume|state",
    "explanation": "A persistent volume provides storage under a supported storage system. A PVC, persistent volume claim, requests storage. A StatefulSet manages Pods with stable identity patterns for suitable stateful workloads. None of these objects alone supplies an independent backup or a tested data-recovery plan.",
    "example": "A database can keep files across Pod replacement yet still lose data after a damaging logical change that is replicated into those same files.",
    "reading": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/"
  },
  {
    "id": "terraform-providers-resources-and-data-sources",
    "title": "Terraform providers, resources, and data sources",
    "pattern": "Terraform|provider|resource|data.source",
    "explanation": "Terraform uses providers to interact with platform APIs. A resource describes an object Terraform manages. A data source reads information under a provider’s supported interface. Terraform configuration addresses name objects in configuration; they are not necessarily the same as remote object identifiers.",
    "example": "A managed network is a resource; reading an existing network’s ID can be a data-source operation.",
    "reading": "https://developer.hashicorp.com/terraform/language/providers"
  },
  {
    "id": "terraform-plan-apply-replacement-and-drift",
    "title": "Terraform plan, apply, replacement, and drift",
    "pattern": "plan|apply|replace|drift|import",
    "explanation": "A Terraform plan describes proposed actions based on configuration, state, and provider observations. Apply performs approved actions under current conditions. Replacement can destroy and recreate an object. Drift means actual infrastructure differs from recorded or intended state; import associates an existing object with configuration/state rather than magically completing its design.",
    "example": "Review a proposed database replacement as a data and availability change, rather than approving it because the configuration diff is small.",
    "reading": "https://developer.hashicorp.com/terraform/cli/commands/plan"
  },
  {
    "id": "terraform-state-backends-and-locking",
    "title": "Terraform state, backends, and locking",
    "pattern": "state|backend|lock|concurrent",
    "explanation": "Terraform state records bindings and metadata used to manage remote objects. A backend stores state using its supported capabilities. Locking coordinates writers so competing operations do not corrupt that management process. State can contain sensitive values and needs access protection and recovery arrangements.",
    "example": "Marking an output sensitive reduces some display exposure; it does not mean that value was encrypted away inside every state representation.",
    "reading": "https://developer.hashicorp.com/terraform/language/state"
  },
  {
    "id": "modules-variables-and-outputs",
    "title": "Modules, variables, and outputs",
    "pattern": "module|variable|output|reus",
    "explanation": "A Terraform module packages related configuration. Input variables supply choices; outputs expose selected results to callers. Reuse requires a documented contract and versioning so consumers know what changes are compatible.",
    "example": "A network module might accept a region and address range, then output a network ID; its callers should not need to edit hidden internal resource names.",
    "reading": "https://developer.hashicorp.com/terraform/language/modules"
  },
  {
    "id": "helm-charts-templates-values-and-releases",
    "title": "Helm charts, templates, values, and releases",
    "pattern": "Helm|chart|template|values|release",
    "explanation": "A Helm chart packages Kubernetes templates and metadata. Values supply inputs; rendering combines them into manifests. A release is an installed instance managed by Helm. Values precedence decides which override wins; an intentional false must not be treated as an absent value.",
    "example": "helm template lets you inspect rendered objects before installation. Rendering successfully does not prove the cluster will accept them or the application will work.",
    "reading": "https://helm.sh/docs/topics/charts/"
  },
  {
    "id": "crds-and-helm-rollback-limits",
    "title": "CRDs and Helm rollback limits",
    "pattern": "CRD|rollback|upgrade",
    "explanation": "A CRD, custom resource definition, extends the Kubernetes API with a new object type. Its lifecycle and compatibility need explicit ownership. A Helm rollback changes release-managed configuration under its rules; it does not automatically restore databases or reverse every external effect.",
    "example": "Rolling back a workload manifest does not undo a database schema migration or guarantee a compatible CRD downgrade.",
    "reading": "https://helm.sh/docs/chart_best_practices/custom_resource_definitions/"
  },
  {
    "id": "argo-cd-sync-health-prune-and-self-heal",
    "title": "Argo CD sync, health, prune, and self-heal",
    "pattern": "Argo.CD|sync|health|prun|self.heal",
    "explanation": "Argo CD reconciles application definitions with cluster resources. Sync compares intended and live configuration; health evaluates supported operational signals. Prune removes resources no longer desired under policy, while self-heal can correct live drift. These are different capabilities requiring deliberate settings.",
    "example": "An application can be Synced but unhealthy. Removing a file from Git should not be treated as a harmless edit if pruning will delete a live resource.",
    "reading": "https://argo-cd.readthedocs.io/en/stable/core_concepts/"
  },
  {
    "id": "argo-workflows-dags-parameters-and-artifacts",
    "title": "Argo Workflows, DAGs, parameters, and artifacts",
    "pattern": "Argo.Workflows|workflow|DAG|artifact|dependenc",
    "explanation": "Argo Workflows executes task workflows; Argo CD handles GitOps application delivery. A DAG is a directed acyclic graph of task dependencies. Parameters supply task inputs; artifacts carry produced files or objects. A retry repeats task effects, so those effects need a safe repetition policy.",
    "example": "A task can produce a validated file for a dependent task. That is workflow execution, not the same thing as synchronising a Deployment manifest.",
    "reading": "https://argo-workflows.readthedocs.io/en/latest/"
  },
  {
    "id": "rbac-workload-identity-and-secret-references",
    "title": "RBAC, workload identity, and secret references",
    "pattern": "RBAC|identity|secret|least.privilege",
    "explanation": "RBAC means role-based access control: permissions are granted through roles. Workload identity authenticates software using a supported platform identity mechanism. A secret reference points to managed sensitive material, instead of embedding its value in a repository or image.",
    "example": "A build job should receive the permissions required for its release task, rather than unrelated cluster-wide administrative access.",
    "reading": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/"
  },
  {
    "id": "promotion-supply-chain-evidence-and-operational-gates",
    "title": "Promotion, supply-chain evidence, and operational gates",
    "pattern": "promotion|supply.chain|evidence|gate|capstone|cost",
    "explanation": "Promotion advances a verified release to another environment. Supply-chain evidence records what was built, from which inputs, and through which controls. Operational gates check compatibility, ownership, capacity, health, and recovery rather than relying on one green status.",
    "example": "A verified image still needs the intended environment settings, identity, data compatibility, and rollout headroom.",
    "reading": "https://slsa.dev/spec/v1.0/provenance"
  },
  {
    "id": "cloud-shared-responsibility-iaas-paas-saas",
    "title": "Cloud shared responsibility: IaaS, PaaS, SaaS",
    "pattern": "IaaS|PaaS|SaaS|customer duties",
    "explanation": "IaaS means infrastructure as a service, PaaS platform as a service, and SaaS software as a service. More managed layers can transfer some operations to a provider, but your data, identities, access choices, and supported configuration still need ownership. Read the specific service contract.",
    "example": "In the illustrative checklist, IaaS also leaves guest_os work with the customer. That small table explains the boundary; it is not a complete cloud security or maintenance audit.",
    "reading": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility",
    "lessons": [
      "cloud-responsibility"
    ]
  },
  {
    "id": "failure-domains-regions-zones-and-surviving-capacity",
    "title": "Failure domains, regions, zones, and surviving capacity",
    "pattern": "failure domain|region|zone",
    "explanation": "A failure domain groups components that can fail together. Regions and availability zones define different placement boundaries under a provider’s design. A zone is not universally one building, and supported redundancy is a service/configuration choice rather than a property of a name.",
    "example": "With capacity a=5 and b=1, losing zone a leaves only 1. Two zones therefore do not meet demand=2 in this model. Routing, data, identity, and other dependencies still need separate verification.",
    "reading": "https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview",
    "lessons": [
      "failure-domains-capacity"
    ]
  }
];
