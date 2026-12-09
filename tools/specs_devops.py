from specs_auth import tbl, code, box, ul
SPECS4 = []

SPECS4.append(dict(file='devops-cicd.html', anchor='cicd', chname='CI/CD', tab='CI/CD Pipelines',
 title='Deep dive: CI/CD pipelines with GitHub Actions',
 lede='How a GitHub Actions run is put together, how a deploy job gets cloud credentials without storing any secrets, and how to protect the pipeline itself from supply-chain attacks. The same ideas apply to GitLab CI, Jenkins and the rest.',
 diagrams=[
  ('ghaflow', 'Anatomy of a workflow run', 'Events trigger workflows, workflows contain jobs, and every job runs on a fresh machine. Caches, artifacts and environments connect them.',
   'A push triggers ci.yml; a matrix test job restores a Maven cache, a build job uploads artifacts, and a deploy job waits for approval on the production environment.'),
  ('ghaoidc', 'Deploying without stored secrets (OIDC)', 'Instead of an AWS access key saved as a repository secret, the job proves who it is with a short-lived token from GitHub and trades it for temporary cloud credentials.',
   'The deploy job requests an OIDC token from GitHub, exchanges it with AWS STS, which checks the IAM role trust policy, and receives one-hour credentials to push to ECR and deploy.'),
  ('supply', 'Securing the supply chain', 'The pipeline is a target: it holds secrets and produces what runs in production. Pin what you run, record what you build, and verify before you deploy.',
   'A compromised action tag is avoided by pinning to a commit SHA; the build produces an SBOM and signed provenance, pushes a signed image, and an admission policy verifies it before it runs.')],
 ref=box('A complete workflow for a Java service', code('''
# .github/workflows/ci.yml   (replace each <full-40-char-commit-sha> with the real SHA of the release)
name: ci
on:
  push: { branches: [main] }
  pull_request:

permissions:            # least privilege by default
  contents: read

concurrency:            # cancel superseded runs on the same branch
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix: { java: [17, 21] }
    steps:
      - uses: actions/checkout@<full-40-char-commit-sha>   # v4.x
      - uses: actions/setup-java@<full-40-char-commit-sha> # v4.x
        with: { distribution: temurin, java-version: "${{ matrix.java }}", cache: maven }
      - run: ./mvnw -B verify

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production          # required reviewers + scoped secrets
    permissions:
      contents: read
      id-token: write                # allow OIDC
    steps:
      - uses: actions/checkout@<full-40-char-commit-sha>
      - uses: aws-actions/configure-aws-credentials@<full-40-char-commit-sha> # v4.x
        with:
          role-to-assume: arn:aws:iam::123456789012:role/gh-deploy   # sample
          aws-region: us-east-1
      - run: ./deploy.sh ${{ github.sha }}'''), wide=True)
  + box('GitHub Actions vocabulary', tbl(['Term', 'Meaning'], [
   ['Workflow', 'A YAML file in <code>.github/workflows</code>, triggered by events'],
   ['Job', 'A set of steps on one runner; jobs run in parallel unless linked with <code>needs</code>'],
   ['Step', 'A shell command (<code>run</code>) or a reusable action (<code>uses</code>)'],
   ['Runner', 'The machine: GitHub-hosted (fresh VM) or self-hosted'],
   ['Matrix', 'One job definition fanned out over values such as versions or OSes'],
   ['Environment', 'A deployment target with protection rules and its own secrets'],
   ['Reusable workflow', 'A workflow called by others with <code>workflow_call</code>; shares a pipeline across repositories'],
   ['Artifact / cache', 'Artifact: files kept with a run. Cache: dependencies reused across runs by key']]))
  + box('Pipeline hardening checklist', ul([
   'Set <code>permissions: contents: read</code> at the top; grant more per job only where needed.',
   'Pin third-party actions to a full commit SHA, with the version in a comment; let Dependabot update the pins.',
   'Use OIDC for cloud access; delete long-lived cloud keys from repository secrets.',
   'Never run untrusted pull request code with secrets: be very careful with <code>pull_request_target</code>.',
   'Do not put <code>${{ github.event.* }}</code> text straight into <code>run:</code> scripts; pass it through <code>env:</code> to avoid script injection.',
   'Protect the default branch: required reviews and required status checks.',
   'Use environments with required reviewers for production.',
   'Scan dependencies, images and the repository for secrets on every pull request.']))
  + box('CI/CD tools compared', tbl(['Tool', 'Where it runs', 'Pipeline file', 'Notes'], [
   ['GitHub Actions', 'GitHub-hosted or self-hosted runners', '<code>.github/workflows/*.yml</code>', 'Huge action marketplace; OIDC, environments, artifact attestations'],
   ['GitLab CI/CD', 'GitLab runners', '<code>.gitlab-ci.yml</code>', 'Built-in registry, security scanning and environments'],
   ['Jenkins', 'Your servers', '<code>Jenkinsfile</code>', 'Very flexible, plugin-based; you run and patch it'],
   ['Azure Pipelines', 'Microsoft-hosted or self-hosted agents', '<code>azure-pipelines.yml</code>', 'Strong for .NET and Azure'],
   ['CircleCI, Buildkite', 'Hosted or hybrid', 'YAML', 'Fast, popular with larger engineering teams']]), wide=True)
  + box('Continuous integration, delivery and deployment', tbl(['Practice', 'What is automatic', 'Who decides to release'], [
   ['Continuous integration', 'Build and test of every change, merged to main often', 'Not applicable'],
   ['Continuous delivery', 'Everything up to a production-ready, deployed-to-staging artifact', 'A person presses the button'],
   ['Continuous deployment', 'Everything, including production', 'The pipeline, when all checks pass']]))
  + box('Keeping pipelines fast', ul([
   'Cache dependencies by lockfile hash; use Docker layer caching (BuildKit, <code>cache-from</code>).',
   'Run quick checks (lint, unit tests) first and fail fast.',
   'Split slow test suites across parallel jobs.',
   'Use path filters so docs-only changes skip the build.',
   'Cancel superseded runs with <code>concurrency</code>.',
   'Track pipeline duration like any other metric: under ten minutes keeps people waiting for it rather than context-switching.'])),
 sources=[('GitHub Docs: Security hardening for GitHub Actions', 'https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions'),
  ('GitHub Docs: OpenID Connect', 'https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/about-security-hardening-with-openid-connect'),
  ('GitHub Docs: Secure use reference (pinning actions)', 'https://docs.github.com/en/actions/reference/security/secure-use'),
  ('SLSA framework', 'https://slsa.dev/'), ('Sigstore', 'https://www.sigstore.dev/'), ('DORA research', 'https://dora.dev/')]))

SPECS4.append(dict(file='devops-iac.html', anchor='iac', chname='Infrastructure as Code', tab='Terraform',
 title='Deep dive: Infrastructure as Code with Terraform',
 lede='What Terraform state really is and why drift happens, how modules let one design serve dev, staging and production, and how infrastructure changes go through pull requests like application code. Everything here applies equally to OpenTofu, the open-source fork.',
 diagrams=[
  ('tfstate', 'State, reality and drift', 'Every plan compares three things: your code, the state file, and what actually exists. Most surprises come from the last two disagreeing.',
   'terraform plan compares main.tf, the state and the real resources; a console change causes drift that the next plan reverts; an import block adopts a hand-made bucket into state.'),
  ('tfmodules', 'Modules and environments', 'Write the network once as a module, call it from each environment with different inputs, and keep each environment’s state separate.',
   'Dev, staging and prod folders each call the same versioned network module with their own inputs and keep their own state in separate accounts; prod applies only after approval.'),
  ('tfpipeline', 'Terraform in a pull request', 'The plan is generated, checked against policy, priced and reviewed before anyone applies it.',
   'A pull request triggers CI to run fmt, validate and plan; the plan goes through policy checks and a cost estimate and is posted for review; merging applies it with OIDC credentials.')],
 ref=box('A small but realistic configuration', code('''
# versions.tf
terraform {
  required_version = ">= 1.10"
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 6.0" }
  }
  backend "s3" {
    bucket       = "acme-tf-state"          # sample names
    key          = "prod/network.tfstate"
    region       = "us-east-1"
    use_lockfile = true                     # S3-native state locking
    encrypt      = true
  }
}

# main.tf
module "network" {
  source = "git::https://github.com/acme/tf-modules.git//network?ref=v2.3.0"
  cidr   = "10.30.0.0/16"
  azs    = ["us-east-1a", "us-east-1b"]
}

resource "aws_db_instance" "main" {
  identifier          = "orders"
  engine              = "postgres"
  instance_class      = var.db_class
  allocated_storage   = 50
  db_subnet_group_name = module.network.db_subnet_group
  manage_master_user_password = true        # password kept in Secrets Manager
  lifecycle { prevent_destroy = true }
}

output "db_endpoint" { value = aws_db_instance.main.endpoint }'''), wide=True)
  + box('Everyday commands', tbl(['Command', 'What it does'], [
   ['<code>terraform init</code>', 'Download providers and modules, configure the backend'],
   ['<code>terraform fmt -check</code> / <code>validate</code>', 'Formatting and syntax checks for CI'],
   ['<code>terraform plan -out=tfplan</code>', 'Show and save the changes'],
   ['<code>terraform apply tfplan</code>', 'Apply exactly the saved plan'],
   ['<code>terraform plan -detailed-exitcode</code>', 'Exit 0 no changes, 1 error, 2 changes: drift detection'],
   ['<code>terraform state list</code> / <code>show</code>', 'Inspect what is tracked'],
   ['<code>terraform output</code>', 'Print outputs, e.g. for other tools'],
   ['<code>terraform force-unlock ID</code>', 'Release a stuck lock (only if no apply is running)']]))
  + box('Plan symbols', tbl(['Symbol', 'Meaning', 'Watch for'], [
   ['<code>+</code>', 'Create', 'Unexpected new resources'],
   ['<code>~</code>', 'Update in place', 'Usually safe'],
   ['<code>-/+</code>', 'Destroy and recreate', 'Databases and volumes: data loss'],
   ['<code>-</code>', 'Destroy', 'Always read twice'],
   ['<code>&lt;=</code>', 'Read a data source', 'Harmless']]))
  + box('Terraform and OpenTofu', tbl(['', 'Terraform', 'OpenTofu'], [
   ['Licence', 'Business Source License (since 1.6, 2023)', 'MPL 2.0, open source; a CNCF project'],
   ['Maintainer', 'HashiCorp (an IBM company)', 'Linux Foundation community'],
   ['State encryption', 'Backend encryption only', 'Built in, client-side, since 1.7'],
   ['Versions (Dec 2026)', '1.15', '1.13 (Sept 2026)'],
   ['Compatibility', '', 'Drop-in for most configurations and providers']]), wide=True)
  + box('State: rules worth following', ul([
   'Always use a remote backend with locking; never commit state to Git.',
   'Treat state as secret: it can contain passwords and keys. Encrypt it and restrict who can read it.',
   'Split state by environment and by blast radius (network, data, apps), not one giant file.',
   'Change state structure with <code>moved</code>, <code>import</code> and <code>removed</code> blocks in code, not by hand-editing.',
   'Run a scheduled plan to detect drift, and fix the cause rather than repeatedly overwriting it.']))
  + box('Other IaC tools', tbl(['Tool', 'Style', 'Best for'], [
   ['Pulumi', 'Real languages (TypeScript, Python, Go, Java)', 'Teams who want loops and tests in a general-purpose language'],
   ['AWS CloudFormation / CDK', 'YAML or code that generates it', 'AWS-only shops'],
   ['Azure Bicep', 'Concise language over ARM', 'Azure-only'],
   ['Crossplane', 'Kubernetes custom resources', 'Platform teams managing cloud resources through Kubernetes'],
   ['Ansible', 'Procedural playbooks', 'Configuring servers after they exist']])),
 sources=[('Terraform docs: State', 'https://developer.hashicorp.com/terraform/language/state'),
  ('Terraform docs: Import blocks', 'https://developer.hashicorp.com/terraform/language/import'),
  ('Terraform docs: S3 backend', 'https://developer.hashicorp.com/terraform/language/backend/s3'),
  ('OpenTofu docs: State encryption', 'https://opentofu.org/docs/language/state/encryption/'),
  ('OpenTofu releases', 'https://github.com/opentofu/opentofu/releases')]))

SPECS4.append(dict(file='devops-deploy.html', anchor='gitops', chname='Deployments and GitOps', tab='Deployments',
 title='Deep dive: releasing safely',
 lede='Three ways to limit the damage a bad release can do: deployment strategies that shift traffic gradually, feature flags that separate deploying code from turning it on, and database migrations that let old and new versions run side by side.',
 diagrams=[
  ('strategies', 'Blue-green and canary', 'Both run the new version next to the old one. Blue-green switches everyone at once; canary moves traffic in steps while watching metrics.',
   'A load balancer sends all traffic to blue v1.4, deploys green v1.5 at 0%, switches 100% to green; then in canary mode sends 5% to v1.5, compares metrics, and steps up to 100% or aborts.'),
  ('flags', 'Feature flags', 'Ship code switched off, then turn it on for staff, then a percentage of users, with an instant off switch.',
   'A flag service streams rules to an SDK in the app, which evaluates new-checkout per user: on for employees, on for 5% of customers, off for everyone else.'),
  ('dbmigrate', 'Zero-downtime schema changes', 'During a rolling update two app versions share one database, so every schema change must work for both. The expand-and-contract pattern makes that possible.',
   'Splitting a name column into first and last name: expand by adding columns, deploy code that writes both, backfill, switch reads, and only later drop the old column.')],
 ref=box('Deployment strategies compared', tbl(['Strategy', 'How', 'Rollback', 'Extra capacity', 'Risk'], [
   ['Recreate', 'Stop old, start new', 'Redeploy old', 'None', 'Downtime'],
   ['Rolling update', 'Replace pods a few at a time (Kubernetes default)', 'Roll back the Deployment', 'A little (maxSurge)', 'Both versions live briefly'],
   ['Blue-green', 'Full new environment, switch traffic', 'Switch back, seconds', 'Double', 'All users switch at once'],
   ['Canary', 'Small share of traffic first, step up', 'Automatic abort', 'Small', 'Only the canary slice is affected'],
   ['Shadow / mirroring', 'Copy real traffic to new version, discard responses', 'Nothing to roll back', 'Double for that service', 'Side effects must be disabled'],
   ['Feature flag', 'Code deployed off, turned on per user', 'Flip the flag', 'None', 'Flag debt if not cleaned up']]), wide=True)
  + box('A canary with Argo Rollouts', code('''
apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata: { name: checkout }
spec:
  replicas: 10
  selector: { matchLabels: { app: checkout } }
  template:          # same pod template as a Deployment
    metadata: { labels: { app: checkout } }
    spec:
      containers:
        - name: app
          image: registry.example.com/checkout:1.5.0
  strategy:
    canary:
      analysis:
        templates: [{ templateName: success-rate }]   # queries Prometheus
      steps:
        - setWeight: 5
        - pause: { duration: 10m }
        - setWeight: 25
        - pause: { duration: 10m }
        - setWeight: 50
        - pause: { duration: 10m }''')+'<p>If the success-rate analysis fails at any step, the rollout aborts and traffic returns to the stable version.</p>')
  + box('An Argo CD Application', code('''
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata: { name: checkout, namespace: argocd }
spec:
  project: default
  source:
    repoURL: https://github.com/acme/deploy-config.git   # sample
    path: apps/checkout/overlays/prod
    targetRevision: main
  destination:
    server: https://kubernetes.default.svc
    namespace: checkout
  syncPolicy:
    automated:
      prune: true      # delete resources removed from Git
      selfHeal: true   # revert manual drift''')+'<p>Flux expresses the same with a <code>GitRepository</code> and a <code>Kustomization</code> or <code>HelmRelease</code>.</p>')
  + box('Argo CD and Flux', tbl(['', 'Argo CD', 'Flux'], [
   ['Interface', 'Web UI with app tree and diffs, plus CLI', 'CLI and Kubernetes resources; UIs are add-ons'],
   ['Model', 'Application and ApplicationSet resources', 'Composable controllers: source, kustomize, helm, notification'],
   ['Multi-cluster', 'One Argo CD managing many clusters', 'Usually one Flux per cluster'],
   ['Progressive delivery', 'Argo Rollouts', 'Flagger'],
   ['Versions (Dec 2026)', '3.x', '2.8'],
   ['Status', 'CNCF graduated', 'CNCF graduated']]), wide=True)
  + box('GitOps principles', ul([
   '<b>Declarative</b>: the whole system is described as desired state.',
   '<b>Versioned and immutable</b>: that state lives in Git, with full history.',
   '<b>Pulled automatically</b>: agents fetch the desired state; nothing pushes into the cluster.',
   '<b>Continuously reconciled</b>: agents keep correcting drift.',
   'Keep application code and deployment config in separate repositories, or at least separate folders with their own owners.']))
  + box('Migration rules of thumb', ul([
   'Never rename or drop a column in the same release that stops using it.',
   'Add columns as nullable or with a default; add constraints later, once data is valid.',
   'Create indexes without locking writes (<code>CREATE INDEX CONCURRENTLY</code> in PostgreSQL, <code>ONLINE = ON</code> in SQL Server).',
   'Backfill in batches; long single transactions lock tables and fill logs.',
   'Version migrations with the app (Flyway, Liquibase, Rails or EF Core migrations) and run them as a separate step before the rollout.'])),
 sources=[('Argo CD documentation', 'https://argo-cd.readthedocs.io/'), ('Argo Rollouts documentation', 'https://argoproj.github.io/argo-rollouts/'),
  ('Flux documentation', 'https://fluxcd.io/flux/'), ('OpenGitOps principles', 'https://opengitops.dev/'),
  ('OpenFeature', 'https://openfeature.dev/'), ('Martin Fowler: Parallel change (expand and contract)', 'https://martinfowler.com/bliki/ParallelChange.html')]))

SPECS4.append(dict(file='devops-observability.html', anchor='observ', chname='Observability', tab='Observability',
 title='Deep dive: tracing, SLOs and incidents',
 lede='How a trace follows one request through many services, how service level objectives and error budgets turn monitoring into a small number of meaningful alerts, and how a team uses all of it during an incident.',
 diagrams=[
  ('tracing', 'Distributed tracing', 'Each service records a span and passes the trace context to the next in a header. Put together, the spans show exactly where time went.',
   'A checkout request passes through a gateway, the checkout service, payments and inventory with a traceparent header; spans are exported to a Collector that tail-samples and sends the assembled trace to the backend.'),
  ('slo', 'SLOs, error budgets and burn rates', 'Decide how reliable the service must be, measure it from the user’s side, and alert on how fast you are using up the allowed failures.',
   'An SLI feeds a 99.9% SLO, giving an error budget of 43 minutes a month; a fast burn pages on-call, a slow burn opens a ticket, and an exhausted budget shifts work to reliability.'),
  ('incident', 'An incident, start to finish', 'Telemetry earns its keep here: from a page to the cause and a fix, then lessons learned.',
   'An alert pages the on-call engineer, who checks the dashboard, opens an exemplar trace, correlates with a recent deploy, rolls back, updates the status page and writes a blameless postmortem.')],
 ref=box('Metrics, logs, traces and profiles', tbl(['Signal', 'Answers', 'Cost', 'Typical tools'], [
   ['Metrics', 'Is something wrong? How much, since when?', 'Low; watch label cardinality', 'Prometheus, Mimir, Datadog, CloudWatch'],
   ['Logs', 'What exactly happened in this request?', 'High at volume', 'Loki, Elasticsearch/OpenSearch, Splunk'],
   ['Traces', 'Where in the system is the time or the error?', 'Medium; sample', 'Tempo, Jaeger, Zipkin, X-Ray'],
   ['Profiles', 'Which code uses the CPU or memory?', 'Low with continuous profilers', 'Pyroscope, Parca; OTel profiles signal in alpha']]), wide=True)
  + box('Collector configuration', code('''
# otel-collector.yaml
receivers:
  otlp:
    protocols: { grpc: {}, http: {} }

processors:
  memory_limiter: { check_interval: 1s, limit_percentage: 80 }
  batch: {}
  tail_sampling:
    policies:
      - { name: errors, type: status_code, status_code: { status_codes: [ERROR] } }
      - { name: slow,   type: latency,     latency: { threshold_ms: 1000 } }
      - { name: some,   type: probabilistic, probabilistic: { sampling_percentage: 10 } }

exporters:
  otlphttp/prometheus: { endpoint: http://prometheus:9090/api/v1/otlp }
  otlphttp/tempo:      { endpoint: http://tempo:4318 }
  otlphttp/loki:       { endpoint: http://loki:3100/otlp }

service:
  pipelines:
    metrics: { receivers: [otlp], processors: [memory_limiter, batch], exporters: [otlphttp/prometheus] }
    traces:  { receivers: [otlp], processors: [memory_limiter, tail_sampling, batch], exporters: [otlphttp/tempo] }
    logs:    { receivers: [otlp], processors: [memory_limiter, batch], exporters: [otlphttp/loki] }'''))
  + box('Zero-code instrumentation for Java', code('''
# Attach the OpenTelemetry Java agent; HTTP, JDBC, Kafka and more are traced automatically
java -javaagent:opentelemetry-javaagent.jar \\
     -Dotel.service.name=checkout \\
     -Dotel.exporter.otlp.endpoint=http://otel-collector:4318 \\
     -jar app.jar''')+'<p>Similar agents or auto-instrumentation exist for .NET, Python, Node.js and Go (eBPF). The Kubernetes OpenTelemetry Operator can inject them into pods.</p>')
  + box('Availability targets and their budgets', tbl(['SLO', 'Allowed failure per 30 days', 'Per year'], [
   ['99%', '7 h 12 min', '3.65 days'], ['99.5%', '3 h 36 min', '1.8 days'], ['99.9%', '43 min', '8.8 h'],
   ['99.95%', '22 min', '4.4 h'], ['99.99%', '4.3 min', '53 min']]))
  + box('Multi-window burn-rate alerts', tbl(['Severity', 'Burn rate', 'Long window', 'Short window', 'Budget used'], [
   ['Page', '14.4×', '1 h', '5 min', '2% in 1 hour'],
   ['Page', '6×', '6 h', '30 min', '5% in 6 hours'],
   ['Ticket', '1×', '3 days', '6 h', '10% in 3 days']])+'<p>Both windows must exceed the threshold, so the alert fires quickly and clears quickly. Values from the Google SRE Workbook.</p>')
  + box('PromQL you will use', code('''
# Request rate per service
sum by (service) (rate(http_server_request_duration_seconds_count[5m]))

# Error ratio (5xx share)
sum(rate(http_server_request_duration_seconds_count{http_response_status_code=~"5.."}[5m]))
  / sum(rate(http_server_request_duration_seconds_count[5m]))

# 99th percentile latency
histogram_quantile(0.99,
  sum by (le) (rate(http_server_request_duration_seconds_bucket[5m])))'''), wide=True)
  + box('Good alerts, healthy on-call', ul([
   'Page only for user-visible symptoms that need a human now; everything else is a ticket or a dashboard.',
   'Every page links to a runbook and a dashboard.',
   'If an alert fired and nobody needed to act, fix or delete the alert.',
   'Keep metric labels bounded: never user IDs, request IDs or raw URLs.',
   'Put the trace ID in every log line, and use exemplars to link metrics to traces.']))
  + box('Incident roles and postmortems', ul([
   '<b>Incident commander</b>: coordinates, decides, does not debug.',
   '<b>Operations lead</b>: hands on keyboard, mitigates.',
   '<b>Communications lead</b>: status page and stakeholder updates.',
   'Postmortem: timeline, impact, contributing causes, what went well, action items with owners and dates.',
   'Blameless: ask what made the mistake easy to make, not who made it.'])),
 sources=[('OpenTelemetry documentation', 'https://opentelemetry.io/docs/'),
  ('CNCF project page: OpenTelemetry', 'https://www.cncf.io/projects/opentelemetry/'),
  ('W3C Trace Context', 'https://www.w3.org/TR/trace-context/'),
  ('Google SRE Workbook: Alerting on SLOs', 'https://sre.google/workbook/alerting-on-slos/'),
  ('Prometheus 3.0 announcement', 'https://prometheus.io/blog/2024/11/14/prometheus-3-0/'),
  ('Google SRE Book: Postmortem culture', 'https://sre.google/sre-book/postmortem-culture/')]))
