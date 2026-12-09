/* Diagram data for EducateMe explainers. See engine.js for the format. */
window.DIAGRAMS={
cicd:{
 nodes:{push:{x:8,y:40,w:150,h:58,t:'git push',s:'PR or main'},build:{x:180,y:40,w:150,h:58,t:'Build',s:'compile, image'},test:{x:352,y:40,w:150,h:58,t:'Test',s:'unit, integration'},scan:{x:524,y:40,w:180,h:58,t:'Scan',s:'deps, image, secrets'},registry:{x:524,y:330,w:180,h:62,t:'Artifact registry',s:'image@sha256:…'},staging:{x:352,y:330,w:150,h:62,t:'Staging',s:'deployed automatically'},approve:{x:180,y:330,w:150,h:62,t:'Approval',s:'release gate'},prod:{x:8,y:330,w:150,h:62,t:'Production',s:'rolled out gradually'}},
 steps:[
 {ph:'From commit to production'},
 {a:'push',b:'build',m:'workflow triggered',h:'A push starts the pipeline',p:'Continuous integration means every change is built and tested automatically. Pull requests run the same checks before anything merges.'},
 {a:'build',b:'test',m:'build once',h:'Build one artifact',p:'Compile and package once, for example a container image tagged with the commit SHA. That same artifact is promoted through every environment; nothing is rebuilt later.'},
 {a:'test',b:'scan',m:'tests pass',h:'Test, fastest first',p:'Run quick unit tests first so failures arrive in minutes, then slower integration tests. Flaky tests are bugs: they teach people to ignore red builds.'},
 {a:'scan',b:'registry',m:'push image@sha256',h:'Scan, sign, publish',p:'Check dependencies and the image for known vulnerabilities, look for leaked secrets, then push the image, ideally signed and with an SBOM. Deploy by digest, not by a movable tag.'},
 {a:'registry',b:'staging',m:'same digest',h:'Continuous delivery to staging',p:'The pipeline deploys automatically to a production-like environment and runs smoke tests against it.'},
 {a:'staging',b:'approve',m:'smoke tests green',h:'A release gate',p:'Continuous delivery means every change is ready to release and a person decides when. Continuous deployment removes that step: green builds go straight to production.'},
 {a:'approve',b:'prod',m:'promote',h:'Production, gradually',p:'Roll out with a canary or blue-green switch (next chapters). Teams track the DORA metrics here: deployment frequency, lead time for changes, change failure rate and time to restore service.'}
 ]},
iac:{
 zones:[{x:205,y:12,w:180,h:416,t:'Terraform'},{x:455,y:12,w:257,h:416,t:'Cloud'}],
 nodes:{code:{x:8,y:190,w:150,h:62,t:'main.tf',s:'desired infrastructure'},state:{x:220,y:44,w:150,h:62,t:'State',s:'what exists, real IDs'},cli:{x:220,y:190,w:150,h:62,t:'plan / apply',s:'Terraform core'},lock:{x:220,y:330,w:150,h:62,t:'State lock',s:'one apply at a time'},provider:{x:470,y:120,w:190,h:62,t:'Provider (AWS)',s:'turns plans into API calls'},cloud:{x:470,y:290,w:190,h:62,t:'Real resources',s:'VPC, database, buckets'}},
 steps:[
 {ph:'terraform plan'},
 {a:'code',b:'cli',m:'terraform plan',h:'Declare what you want',p:'HCL files describe resources and how they connect. terraform init downloads the providers and configures where the state lives.'},
 {a:'cli',b:'lock',m:'acquire lock',h:'Lock the state',p:'With a shared remote backend, such as S3 with locking or HCP Terraform, a lock stops two people from applying at the same moment and corrupting the state.'},
 {a:'cli',b:'state',m:'read last known state',h:'Read the state',p:'State maps each resource in your code (aws_db_instance.main) to the real object it manages (db-7XK2…). Without it Terraform cannot tell what it owns.'},
 {a:'cli',b:'provider',m:'refresh: read reality',h:'Compare with reality',p:'The provider asks the cloud APIs for each resource’s current settings, which reveals any manual changes (drift).'},
 {a:'provider',b:'cli',m:'+1 create, ~1 update',h:'The plan is a diff',p:'Terraform shows what it will create (+), change in place (~), replace (-/+) or destroy (-). Reviewing this output is the most important step.'},
 {ph:'terraform apply'},
 {a:'cli',b:'provider',m:'apply the saved plan',h:'Apply exactly what was reviewed',p:'terraform apply plan.tfplan executes the saved plan, so nothing changes between review and apply.'},
 {a:'provider',b:'cloud',m:'CreateDBInstance …',h:'API calls in dependency order',p:'Terraform builds a dependency graph (the subnet before the database) and runs independent changes in parallel.'},
 {a:'cli',b:'state',m:'write new state',h:'Record the result',p:'The new IDs and attributes are saved. State can contain secrets such as generated passwords, so encrypt and restrict it; the OpenTofu fork can encrypt state itself.'}
 ]},
gitops:{
 zones:[{x:205,y:12,w:180,h:416,t:'Git and the agent',end:1},{x:455,y:12,w:257,h:416,t:'Kubernetes'}],
 nodes:{ci:{x:8,y:44,w:150,h:62,t:'App CI',s:'built image 1.5'},repo:{x:220,y:44,w:150,h:62,t:'Config repo',s:'manifests in Git'},argo:{x:220,y:240,w:150,h:62,t:'Argo CD',s:'reconcile loop'},cluster:{x:470,y:240,w:190,h:62,t:'Cluster',s:'live state'},human:{x:8,y:340,w:150,h:58,t:'kubectl edit',s:'a manual change'}},
 steps:[
 {ph:'Git is the source of truth'},
 {a:'ci',b:'repo',m:'PR: 1.4 → 1.5',h:'Changes are pull requests',p:'CI does not touch the cluster. It proposes a change to the manifests in Git (or an image-updater bot does), so every deploy is reviewed, recorded and revertible.'},
 {a:'repo',b:'argo',m:'new commit',h:'The agent watches Git',p:'Argo CD (or Flux) runs inside the cluster and pulls from Git on a webhook or a timer. CI never needs cluster credentials: a pull model, not a push.'},
 {a:'argo',b:'cluster',m:'sync: apply the diff',h:'Sync',p:'It renders the manifests (plain YAML, Helm or Kustomize), compares them with what is running, and applies the difference.'},
 {a:'cluster',b:'argo',m:'Synced, Healthy',h:'Health checks',p:'Argo CD reports both whether the cluster matches Git and whether the resources are healthy, for example all pods ready.'},
 {ph:'Drift'},
 {a:'human',b:'cluster',m:'scale --replicas=10',mark:{cluster:'warn'},h:'Someone changes the cluster by hand',p:'The live state no longer matches Git, and the app shows as OutOfSync.'},
 {a:'argo',b:'cluster',m:'self-heal: back to Git',mark:{cluster:''},h:'Drift is reverted',p:'With selfHeal enabled the change is undone within minutes. To change production you change Git; to roll back you git revert.'}
 ]},
observ:{
 zones:[{x:205,y:12,w:180,h:416,t:'Pipeline'},{x:455,y:12,w:257,h:416,t:''}],
 nodes:{app:{x:8,y:190,w:150,h:62,t:'checkout service',s:'OpenTelemetry SDK'},coll:{x:220,y:190,w:150,h:62,t:'OTel Collector',s:'receive, process, export'},metrics:{x:470,y:44,w:190,h:56,t:'Metrics',s:'Prometheus'},alert:{x:470,y:130,w:190,h:56,t:'Alerts → on-call',s:'SLO burn rate'},logs:{x:470,y:216,w:190,h:56,t:'Logs',s:'Loki, Elasticsearch'},traces:{x:470,y:302,w:190,h:56,t:'Traces',s:'Tempo, Jaeger'}},
 steps:[
 {ph:'Three signals, one pipeline'},
 {a:'app',b:'coll',m:'OTLP: metrics, logs, spans',h:'Instrument once',p:'The OpenTelemetry SDK, or zero-code auto-instrumentation, emits all three signals in one protocol (OTLP), sharing context so logs carry the trace ID.'},
 {a:'coll',b:'metrics',m:'http_requests_total',h:'Metrics: is something wrong?',p:'Cheap numbers over time: request rate, errors, duration. Prometheus 3 can ingest OTLP metrics directly.'},
 {a:'coll',b:'logs',m:'level=error',h:'Logs: what happened?',p:'Structured events with detail. Expensive at volume, so sample or drop noise in the Collector.'},
 {a:'coll',b:'traces',m:'spans for request 7f3a',h:'Traces: where?',p:'One request followed across every service, showing which hop was slow or failed.'},
 {a:'metrics',b:'alert',m:'error budget burning fast',h:'Alert on symptoms users feel',p:'Page people when the service-level objective is at risk, not for every high CPU reading. The deep dive covers error budgets and burn rates.'},
 {a:'logs',b:'traces',m:'same trace_id',h:'Signals link together',p:'Exemplars link a metric spike to a sample trace, and the trace ID links that trace to its log lines, so on-call can go from alert to cause in a few clicks.'}
 ]},
ghaflow:{
 zones:[{x:205,y:12,w:180,h:416,t:'Workflow'},{x:455,y:12,w:257,h:416,t:''}],
 init:{},
 nodes:{event:{x:8,y:190,w:150,h:62,t:'Event',s:'push, pull_request'},cache:{x:220,y:44,w:150,h:58,t:'Cache',s:'~/.m2 by pom hash'},wf:{x:220,y:190,w:150,h:62,t:'ci.yml',s:'.github/workflows'},art:{x:220,y:330,w:150,h:58,t:'Artifacts',s:'jar, test reports'},job1:{x:470,y:44,w:190,h:56,t:'job: test',s:'matrix: Java 17, 21'},job2:{x:470,y:130,w:190,h:56,t:'job: build',s:'needs: test'},job3:{x:470,y:216,w:190,h:56,t:'job: deploy',s:'needs: build'},env:{x:470,y:302,w:190,h:56,t:'Environment',s:'reviewers + secrets'}},
 steps:[
 {ph:'Anatomy of a GitHub Actions run'},
 {a:'event',b:'wf',m:'push to main',h:'Events trigger workflows',p:'on: push, pull_request, schedule, workflow_dispatch and more, filtered by branch or changed paths.'},
 {a:'wf',b:'job1',m:'runs-on: ubuntu-latest',h:'Jobs run on fresh runners',p:'Each job gets a clean virtual machine. Jobs run in parallel unless linked with needs:, and a matrix fans one job out, here once per Java version.'},
 {a:'job1',b:'cache',m:'restore by pom.xml hash',h:'Cache dependencies',p:'actions/cache (or setup-java’s cache option) restores ~/.m2 when the key, a hash of pom.xml, matches. A changed pom.xml means a fresh download.'},
 {a:'job1',b:'job2',m:'needs: test',h:'needs: sets the order',p:'build waits for every test matrix leg to pass.'},
 {a:'job2',b:'art',m:'upload jar + reports',h:'Artifacts move files between jobs',p:'Runners share nothing, so jobs pass files with upload-artifact and download-artifact; test reports stay attached to the run.'},
 {a:'job2',b:'job3',m:'needs: build',h:'The deploy job',p:'Only runs on main, never on pull requests from forks.'},
 {a:'job3',b:'env',m:'environment: production',mark:{env:'warn'},h:'Environments gate deployments',p:'Required reviewers, wait timers and branch rules. The environment’s secrets are released to the job only after approval.'},
 {a:'env',b:'job3',m:'approved',mark:{env:''},h:'Approved: deploy',p:'The job resumes with production credentials, ideally short-lived ones from OIDC (next diagram).'}
 ]},
ghaoidc:{
 zones:[{x:205,y:12,w:180,h:416,t:'GitHub'},{x:455,y:12,w:257,h:416,t:'AWS account'}],
 nodes:{job:{x:8,y:190,w:150,h:62,t:'Deploy job',s:'id-token: write'},gh:{x:220,y:44,w:150,h:62,t:'GitHub OIDC',s:'signs short-lived JWTs'},sts:{x:470,y:44,w:190,h:62,t:'AWS STS',s:'AssumeRoleWithWebIdentity'},iam:{x:470,y:190,w:190,h:62,t:'IAM role trust policy',s:'only this repo + env'},aws:{x:470,y:330,w:190,h:62,t:'ECR, EKS, S3',s:'what the role may touch'}},
 steps:[
 {ph:'Deploying without stored cloud secrets'},
 {a:'job',b:'gh',m:'request ID token',h:'Ask GitHub for an identity',p:'With permissions: id-token: write, the job can request a token whose audience is the cloud provider.'},
 {a:'gh',b:'job',m:'JWT: repo + environment',h:'A signed, short-lived JWT',p:'Its claims say exactly which repository, branch or environment, and workflow is running.'},
 {a:'job',b:'sts',m:'exchange the JWT',h:'Trade it with the cloud',p:'aws-actions/configure-aws-credentials sends the token to AWS STS and asks to assume a role.'},
 {a:'sts',b:'iam',m:'check trust conditions',h:'The cloud verifies',p:'AWS checks the signature against GitHub’s public keys and the role’s trust policy, for example that sub equals repo:org/app:environment:production. A fork or another branch is refused.'},
 {a:'sts',b:'job',m:'temporary credentials, 1 h',h:'Short-lived credentials',p:'Nothing long-lived exists to leak from logs or a compromised action. Azure and Google Cloud offer the same through workload identity federation.'},
 {a:'job',b:'aws',m:'push image, deploy',h:'Least privilege',p:'The role grants only what this deploy needs, such as pushing to one ECR repository and updating one cluster.'}
 ]},
supply:{
 zones:[{x:205,y:12,w:180,h:416,t:'Build'},{x:455,y:12,w:257,h:416,t:'Publish and run'}],
 init:{att:'off'},
 nodes:{src:{x:8,y:190,w:150,h:62,t:'Source',s:'reviewed commit'},sbom:{x:220,y:44,w:150,h:62,t:'SBOM',s:'what is inside'},build:{x:220,y:190,w:150,h:62,t:'CI build',s:'pinned actions'},prov:{x:220,y:330,w:150,h:62,t:'Provenance',s:'who built it, how'},att:{x:470,y:44,w:190,h:62,t:'Compromised action',s:'tag moved to malware'},reg:{x:470,y:190,w:190,h:62,t:'Registry',s:'image + signature'},adm:{x:470,y:330,w:190,h:62,t:'Admission policy',s:'verify before running'}},
 steps:[
 {ph:'Securing the software supply chain'},
 {a:'att',b:'build',m:'uses: …@v4 now malicious',mark:{att:'bad'},h:'The risk: mutable tags',p:'In 2025 and 2026 attackers rewrote version tags of popular actions (tj-actions, then Trivy’s action), so every workflow using @v4 ran their code and leaked secrets. A tag is a pointer anyone with write access can move.'},
 {a:'src',b:'build',m:'uses: …@<full SHA>',mark:{att:'off'},h:'Pin every action to a commit SHA',p:'A full commit SHA cannot be moved. GitHub can enforce SHA pinning by policy, workflow lockfiles reached general availability in October 2026, and Dependabot keeps the pins current.'},
 {a:'build',b:'sbom',m:'generate SBOM',h:'Record what is inside',p:'A software bill of materials (SPDX or CycloneDX) lists every package in the image, so when a new CVE drops you can find affected images in minutes.'},
 {a:'build',b:'prov',m:'signed provenance',h:'Record how it was built',p:'A provenance attestation (the SLSA format) records the source commit, the builder and the workflow, signed with Sigstore or GitHub artifact attestations.'},
 {a:'build',b:'reg',m:'push image + signature',h:'Sign the image',p:'The signature and attestations are stored next to the image in the registry.'},
 {a:'reg',b:'adm',m:'verify signature + provenance',h:'Verify before it runs',p:'An admission controller (Kyverno, Sigstore policy-controller) only admits images signed by your pipeline from your repository. A tampered or unknown image is refused.'}
 ]},
tfstate:{
 zones:[{x:205,y:12,w:180,h:416,t:'Terraform'},{x:455,y:12,w:257,h:416,t:'AWS account'}],
 nodes:{code:{x:8,y:190,w:150,h:62,t:'main.tf',s:'what you want'},state:{x:220,y:44,w:150,h:62,t:'State',s:'what TF manages'},plan:{x:220,y:190,w:150,h:62,t:'terraform plan',s:'compares all three'},imp:{x:220,y:330,w:150,h:62,t:'import block',s:'adopt existing'},console:{x:470,y:44,w:190,h:62,t:'Console click',s:'a manual change'},cloud:{x:470,y:190,w:190,h:62,t:'Real resources',s:'what actually exists'},legacy:{x:470,y:330,w:190,h:62,t:'Old S3 bucket',s:'made by hand in 2019'}},
 steps:[
 {ph:'Three views of the same infrastructure'},
 {a:'code',b:'plan',m:'desired',h:'Code: what you want',p:'The configuration is the target.'},
 {a:'state',b:'plan',m:'recorded',h:'State: what Terraform thinks exists',p:'A map from resource addresses to real IDs and their last known attributes.'},
 {a:'cloud',b:'plan',m:'actual (refresh)',h:'Reality: what actually exists',p:'Every plan reads the real resources first.'},
 {ph:'Drift'},
 {a:'console',b:'cloud',m:'instance size changed by hand',mark:{cloud:'warn'},h:'Someone edits production in the console',p:'Reality now differs from both code and state.'},
 {a:'plan',b:'cloud',m:'~ update in place: revert',mark:{cloud:''},h:'The next plan exposes the drift',p:'Terraform proposes setting it back. Either accept that or update the code to match. Scheduled drift detection runs terraform plan -detailed-exitcode, where exit code 2 means changes are pending.'},
 {ph:'Adopting existing resources'},
 {a:'imp',b:'legacy',m:'import { id = "logs-2019" }',h:'Import blocks',p:'Declare an import block pointing at the existing resource; the plan shows the import and apply records it in state. terraform plan -generate-config-out=generated.tf can draft the matching HCL.'},
 {a:'legacy',b:'cloud',m:'managed from now on',mark:{state:'lead'},h:'Managed like everything else',p:'From the next plan on, changes to the bucket go through code review. moved and removed blocks handle renames and letting go of resources without destroying them.'}
 ]},
tfmodules:{
 zones:[{x:455,y:90,w:257,h:338,t:'Separate state'}],
 nodes:{module:{x:8,y:30,w:170,h:58,t:'modules/network',s:'reusable, versioned'},dev:{x:220,y:130,w:150,h:58,t:'envs/dev',s:'small, cheap'},stg:{x:220,y:230,w:150,h:58,t:'envs/staging',s:'prod-like'},prod:{x:220,y:330,w:150,h:58,t:'envs/prod',s:'large, protected'},sdev:{x:470,y:130,w:190,h:58,t:'dev state',s:'dev account'},sstg:{x:470,y:230,w:190,h:58,t:'staging state',s:'staging account'},sprod:{x:470,y:330,w:190,h:58,t:'prod state',s:'prod account'}},
 steps:[
 {ph:'One module, many environments'},
 {a:'dev',b:'module',m:'calls the module',h:'Modules are reusable folders',p:'A module takes variables and returns outputs. Each environment calls the same module with its own inputs, so dev and prod are built the same way.'},
 {a:'stg',b:'module',m:'its own inputs',h:'Different inputs per environment',p:'Sizes, counts and address ranges differ; the structure does not.'},
 {a:'prod',b:'module',m:'pinned: v2.3.0',h:'Pin module versions',p:'Reference modules by Git tag or registry version so a module change reaches prod only when you bump it there, after it has run in dev and staging.'},
 {a:'dev',b:'sdev',m:'own backend key',h:'Separate state per environment',p:'Separate state, ideally separate cloud accounts, limits the blast radius: a mistake in dev cannot plan a change to prod.'},
 {a:'stg',b:'sstg',m:'promote after dev',h:'Promote, don’t copy',p:'The same module version moves dev → staging → prod.'},
 {a:'prod',b:'sprod',m:'apply after approval',mark:{sprod:'lead'},h:'Protect production',p:'CI posts the prod plan on the pull request and applies only after approval. lifecycle { prevent_destroy = true } guards resources such as databases from accidental deletion.'}
 ]},
tfpipeline:{
 zones:[{x:205,y:12,w:180,h:416,t:'CI checks'},{x:455,y:12,w:257,h:416,t:'People'}],
 nodes:{pr:{x:8,y:190,w:150,h:62,t:'Pull request',s:'changes main.tf'},policy:{x:220,y:44,w:150,h:62,t:'Policy checks',s:'OPA, Checkov, tflint'},ci:{x:220,y:190,w:150,h:62,t:'CI: plan',s:'fmt, validate, plan'},cost:{x:220,y:330,w:150,h:62,t:'Cost estimate',s:'e.g. Infracost'},review:{x:470,y:190,w:190,h:62,t:'Reviewer',s:'reads the plan'},apply:{x:470,y:330,w:190,h:62,t:'Apply on merge',s:'CI role via OIDC'}},
 steps:[
 {ph:'Infrastructure changes like code changes'},
 {a:'pr',b:'ci',m:'pull request opened',h:'Every change starts as a PR',p:'Nobody runs terraform apply from a laptop against production.'},
 {a:'ci',b:'policy',m:'plan as JSON',h:'Policy as code',p:'Rules run against the plan: no public buckets, required tags, allowed regions and instance types. Misconfiguration scanners such as Checkov, tflint or Trivy catch the common mistakes.'},
 {a:'ci',b:'cost',m:'plan as JSON',h:'Know the cost before merging',p:'A comment such as "+$412 per month" appears on the pull request.'},
 {a:'ci',b:'review',m:'plan posted as a comment',h:'Review the plan, not only the code',p:'A one-line code change can replace a database. The plan output shows exactly that, so reviewers read it.'},
 {a:'review',b:'apply',m:'approve and merge',h:'Apply the reviewed plan',p:'CI applies the saved plan from the same commit, using short-lived credentials from OIDC for a role only the pipeline can assume. Tools like Atlantis, HCP Terraform or Spacelift package this workflow.'}
 ]},
strategies:{
 zones:[{x:455,y:12,w:257,h:416,t:'Versions running'}],
 init:{green:'off'},
 nodes:{users:{x:8,y:190,w:150,h:62,t:'Users',s:'all traffic'},lb:{x:220,y:190,w:150,h:62,t:'Load balancer',s:'or service mesh'},metrics:{x:220,y:330,w:150,h:62,t:'Metrics',s:'errors, p99 latency'},blue:{x:470,y:44,w:190,h:62,t:'Blue: v1.4',s:'current version'},green:{x:470,y:190,w:190,h:62,t:'Green: v1.5',s:'new version'}},
 steps:[
 {ph:'Blue-green'},
 {a:'users',b:'lb',m:'all traffic',h:'Two complete environments',p:'Blue runs the current version; green is an identical environment for the new one.'},
 {a:'lb',b:'blue',m:'100%',h:'Blue serves everyone',p:'Users see no change while green is prepared.'},
 {a:'lb',b:'green',m:'0%: deploy and test v1.5',mark:{green:''},h:'Deploy green alongside',p:'Smoke-test green privately before any user reaches it.'},
 {a:'lb',b:'green',m:'switch: 100%',mark:{blue:'off'},h:'Flip all traffic at once',p:'Rollback is flipping back. The cost is double capacity during the switch, and the database must work with both versions at once.'},
 {ph:'Canary'},
 {a:'lb',b:'green',m:'5% of traffic',mark:{blue:'',green:'warn'},h:'A small slice first',p:'Most users stay on v1.4; a few get v1.5.'},
 {a:'green',b:'metrics',m:'error rate, latency',h:'Compare with the stable version',p:'Automated analysis (Argo Rollouts, Flagger) compares the canary’s metrics with the stable version’s over each step.'},
 {a:'metrics',b:'lb',m:'healthy: 25% → 50% → 100%',mark:{green:''},h:'Step up, or abort automatically',p:'If errors rise, traffic returns to the stable version on its own. Only the canary’s slice of users was ever affected.'}
 ]},
flags:{
 zones:[{x:455,y:12,w:257,h:416,t:'Who sees what'}],
 nodes:{code:{x:8,y:190,w:150,h:62,t:'Deployed v1.5',s:'new code behind flag'},svc:{x:220,y:44,w:150,h:62,t:'Flag service',s:'rules + targeting'},sdk:{x:220,y:190,w:150,h:62,t:'Flag SDK',s:'evaluates locally'},internal:{x:470,y:44,w:190,h:62,t:'Employees',s:'flag on'},beta:{x:470,y:190,w:190,h:62,t:'5% of customers',s:'gradual rollout'},rest:{x:470,y:330,w:190,h:62,t:'Everyone else',s:'old checkout'}},
 steps:[
 {ph:'Deploying is not releasing'},
 {a:'svc',b:'sdk',m:'rules streamed',h:'Ship the code dark',p:'The new checkout is already in production, switched off. A flag service (LaunchDarkly, Unleash, flagd) pushes rules to an SDK in each app.'},
 {a:'code',b:'sdk',m:'isEnabled("new-checkout", user)',h:'Evaluate per request',p:'The SDK decides locally in microseconds; no network call per check. OpenFeature is the CNCF vendor-neutral API for this.'},
 {a:'sdk',b:'internal',m:'on',h:'Try it internally first',p:'Staff use the new flow in real production conditions.'},
 {a:'sdk',b:'beta',m:'on for 5%',h:'Percentage rollouts',p:'Hashing the user ID keeps each user’s experience consistent from request to request as the percentage grows.'},
 {a:'sdk',b:'rest',m:'off',h:'A kill switch',p:'If something goes wrong, turn the flag off in seconds, with no deploy or rollback. Delete flags once fully rolled out; old flags become hidden complexity.'}
 ]},
dbmigrate:{
 zones:[{x:455,y:12,w:257,h:416,t:'Schema migrations'}],
 nodes:{v1:{x:8,y:44,w:150,h:62,t:'App v1',s:'uses name'},v2:{x:8,y:190,w:150,h:62,t:'App v2',s:'writes both'},v3:{x:8,y:330,w:150,h:62,t:'App v3',s:'new columns only'},db:{x:220,y:190,w:150,h:62,t:'customers table',s:'live database'},m1:{x:470,y:44,w:190,h:62,t:'1. Expand',s:'add first, last'},m2:{x:470,y:190,w:190,h:62,t:'2. Backfill',s:'copy name → first, last'},m3:{x:470,y:330,w:190,h:62,t:'3. Contract',s:'drop name'}},
 steps:[
 {ph:'Changing a schema with zero downtime'},
 {a:'m1',b:'db',m:'ADD COLUMN first_name, last_name',h:'Expand: only add',p:'New columns are nullable and nothing is removed, so v1, still running, keeps working.'},
 {a:'v2',b:'db',m:'write name AND first/last',h:'Deploy code that writes both',p:'During a rolling update v1 and v2 run side by side, so every row stays valid for both.'},
 {a:'m2',b:'db',m:'backfill in batches',h:'Backfill old rows',p:'Copy existing data in small batches to avoid long locks.'},
 {a:'v3',b:'db',m:'read and write new columns',h:'Switch reads',p:'Once every row is backfilled, v3 stops touching the old column.'},
 {a:'m3',b:'db',m:'DROP COLUMN name',h:'Contract, later',p:'Only after no running version uses it. Every step can be rolled back on its own. Migration tools such as Flyway and Liquibase version these scripts with the app.'}
 ]},
tracing:{
 zones:[{x:205,y:12,w:180,h:290,t:'Services',end:1},{x:455,y:12,w:257,h:290,t:'Downstream'}],
 nodes:{user:{x:8,y:44,w:150,h:62,t:'Browser',s:'POST /checkout'},gw:{x:220,y:44,w:150,h:62,t:'API gateway',s:'span A: root'},checkout:{x:220,y:190,w:150,h:62,t:'checkout',s:'span B'},pay:{x:470,y:44,w:190,h:62,t:'payments',s:'span C: 1.8 s'},inv:{x:470,y:190,w:190,h:62,t:'inventory',s:'span D: 40 ms'},coll:{x:220,y:340,w:150,h:58,t:'Collector',s:'tail sampling'},backend:{x:470,y:340,w:190,h:58,t:'Trace backend',s:'Tempo, Jaeger'}},
 steps:[
 {ph:'Following one request across services'},
 {a:'user',b:'gw',m:'POST /checkout',h:'A trace begins',p:'The gateway creates trace ID 4bf9… and a root span recording start time, duration and attributes.'},
 {a:'gw',b:'checkout',m:'traceparent: 00-4bf9…-a1-01',h:'Context travels in a header',p:'The W3C traceparent header carries the trace ID and the caller’s span ID to the next service. OpenTelemetry instrumentation adds and reads it automatically.'},
 {a:'checkout',b:'pay',m:'traceparent: 00-4bf9…-b2-01',h:'Each hop adds a child span',p:'Same trace ID, new parent span ID. Message queues carry the context in message headers.'},
 {a:'checkout',b:'inv',m:'same trace ID',h:'Calls in parallel show as siblings',p:'The trace becomes a tree of timed spans.'},
 {a:'checkout',b:'coll',m:'spans (OTLP), batched',also:[['pay','coll','']],h:'Spans are exported in the background',p:'Each service sends its spans asynchronously. Head sampling decides at the start (keep 10%); tail sampling in the Collector waits for the whole trace and keeps every error and slow request.'},
 {a:'coll',b:'backend',m:'assembled trace',h:'One waterfall view',p:'Payments took 1.8 of the 2.1 seconds: that is where to look. Log lines carrying trace_id 4bf9… show what payments was doing.'}
 ]},
slo:{
 zones:[{x:455,y:12,w:257,h:416,t:'Alerting'}],
 nodes:{sli:{x:8,y:190,w:150,h:62,t:'SLI',s:'good ÷ total requests'},slo:{x:220,y:44,w:150,h:62,t:'SLO',s:'99.9% over 30 days'},budget:{x:220,y:190,w:150,h:62,t:'Error budget',s:'43 min per 30 days'},oncall:{x:220,y:330,w:150,h:62,t:'On-call',s:'acknowledge, mitigate'},fast:{x:470,y:44,w:190,h:62,t:'Fast burn',s:'14.4× for 1 h: page'},slow:{x:470,y:190,w:190,h:62,t:'Slow burn',s:'1× for 3 days: ticket'},freeze:{x:470,y:330,w:190,h:62,t:'Budget spent',s:'reliability first'}},
 steps:[
 {ph:'Alerting on what users feel'},
 {a:'sli',b:'slo',m:'successful ÷ total',h:'Measure what users experience',p:'A service level indicator is a ratio of good events: for example requests that succeed and finish in under 300 ms.'},
 {a:'slo',b:'budget',m:'0.1% may fail',h:'The error budget',p:'99.9% over 30 days leaves 0.1% of requests, about 43 minutes of full downtime, that may fail. Aiming for 100% would freeze all change.'},
 {a:'budget',b:'fast',m:'burning 14.4× too fast',mark:{fast:'bad'},h:'A fast burn pages someone',p:'At 14.4 times the sustainable rate, 2% of the monthly budget goes in one hour. Burn-rate alerts over a long and a short window catch real problems quickly without paging for blips.'},
 {a:'fast',b:'oncall',m:'page',h:'On-call responds',p:'Acknowledge, mitigate first (roll back, turn off a flag, shed load), investigate after. Larger incidents get an incident commander and a status page update.'},
 {a:'budget',b:'slow',m:'burning 1× for 3 days',mark:{fast:'',slow:'warn'},h:'A slow burn opens a ticket',p:'Steady low-level errors that would exhaust the budget by month end get fixed in working hours, without waking anyone.'},
 {a:'budget',b:'freeze',m:'budget exhausted',mark:{slow:'',freeze:'bad'},h:'Spend the budget deliberately',p:'When it runs out, the team prioritises reliability work over features until it recovers. Each incident ends with a blameless postmortem and follow-up actions.'}
 ]},
incident:{
 zones:[{x:455,y:12,w:257,h:416,t:''}],
 nodes:{alert:{x:8,y:190,w:150,h:62,t:'Alert fires',s:'checkout SLO burn'},status:{x:220,y:44,w:150,h:62,t:'Status page',s:'tell customers'},oncall:{x:220,y:190,w:150,h:62,t:'On-call engineer',s:'incident lead'},pm:{x:220,y:330,w:150,h:62,t:'Postmortem',s:'blameless'},dash:{x:470,y:44,w:190,h:56,t:'Dashboard',s:'rate, errors, duration'},trace:{x:470,y:130,w:190,h:56,t:'Exemplar trace',s:'one failing request'},deploys:{x:470,y:216,w:190,h:56,t:'Recent changes',s:'v1.5 deployed 14:02'},rollback:{x:470,y:302,w:190,h:56,t:'Rollback',s:'or flag off'}},
 steps:[
 {ph:'An incident, start to finish'},
 {a:'alert',b:'oncall',m:'page: checkout errors',h:'Reach the right person',p:'The alert links to a runbook and the relevant dashboard. Acknowledge it so others know someone is on it.'},
 {a:'oncall',b:'dash',m:'what changed, and when?',h:'Start from the symptoms',p:'Errors on checkout jumped at 14:03; latency is normal; only the payment path is affected.'},
 {a:'dash',b:'trace',m:'open an exemplar',h:'Drill into one bad request',p:'The trace shows payments returning 500 with "unknown field currency".'},
 {a:'oncall',b:'deploys',m:'correlate with changes',h:'Most incidents follow a change',p:'v1.5 of checkout went out at 14:02, one minute before the errors began.'},
 {a:'oncall',b:'rollback',m:'roll back to v1.4',h:'Mitigate before diagnosing',p:'Restore service first; the full root cause can wait until users are no longer affected. Errors drop within minutes.'},
 {a:'oncall',b:'status',m:'investigating → resolved',h:'Communicate as you go',p:'Regular, honest updates to customers and stakeholders, even when there is little news.'},
 {a:'oncall',b:'pm',m:'timeline, causes, actions',h:'A blameless postmortem',p:'What happened, why the safeguards missed it (no contract test between checkout and payments), and concrete follow-ups with owners. Blame people and they stop reporting problems.'}
 ]},
vdom:{
 zones:[{x:205,y:12,w:180,h:416,t:'In memory (cheap)'},{x:455,y:12,w:257,h:416,t:'Browser'}],
 nodes:{state:{x:8,y:190,w:150,h:62,t:'State change',s:'qty: 3 → 4'},newv:{x:220,y:60,w:150,h:62,t:'New virtual tree',s:'plain JS objects'},oldv:{x:220,y:320,w:150,h:62,t:'Previous tree',s:'from last render'},dom:{x:470,y:44,w:190,h:62,t:'Real DOM',s:'expensive to change'},diff:{x:470,y:190,w:190,h:62,t:'Diff',s:'compare node by node'}},
 steps:[
 {ph:'Why a virtual DOM exists'},
 {a:'state',b:'newv',m:'setQty(4)',h:'Describe the whole UI again',p:'React re-runs the components and gets a fresh tree of plain objects, such as { type: "span", props: { children: "4" } }. Creating objects is cheap; changing the real DOM triggers style, layout and paint work, which is not.'},
 {a:'newv',b:'diff',m:'new tree',h:'Compare it…',p:'The new description goes to the reconciler.'},
 {a:'oldv',b:'diff',m:'previous tree',h:'…with the previous one',p:'React compares level by level in linear time, using two rules: the same element type in the same place is kept and its props compared; a different type replaces the whole subtree. Children in lists are matched by key.'},
 {a:'diff',b:'dom',m:'span.textContent = "4"',h:'Patch only what changed',p:'One DOM write instead of rebuilding the list. Untouched elements keep their focus, scroll position and typed text.'},
 {a:'newv',b:'oldv',m:'becomes the previous tree',h:'Keep it for next time',p:'Inside React these are the “current” and “work-in-progress” Fiber trees, which swap roles after each commit.'},
 {ph:'Why keys matter'},
 {a:'diff',b:'dom',m:'new item at top: 1 insert',h:'Lists need stable keys',p:'Insert an item at the top of a list. Matched by index, every row looks changed and is rewritten, and an input’s text can jump to the wrong row. With key={item.id}, React sees one new row and inserts just that. Avoid array indexes as keys for lists that change order.'},
 {ph:'Angular takes another route'},
 {a:'state',b:'dom',m:'compiled update: no tree to diff',h:'No virtual DOM in Angular',p:'Angular compiles each template into instructions that create the DOM once, then on each check compare every binding’s value with its previous value and write only the changed ones. Signals narrow which components get checked. Svelte and Solid also compile to direct DOM updates.'}
 ]},
tsnarrow:{
 zones:[{x:205,y:12,w:220,h:416,t:'Code the checker follows'},{x:455,y:12,w:257,h:416,t:'Type of x at that point'}],
 nodes:{code:{x:8,y:200,w:170,h:62,t:'label(x)',s:'string | number | null'},g1:{x:215,y:60,w:200,h:56,t:'if (x === null) return',s:'early exit'},g2:{x:215,y:150,w:200,h:56,t:'typeof x === "string"',s:'if branch'},g3:{x:215,y:240,w:200,h:56,t:'else',s:'what is left'},g4:{x:215,y:330,w:200,h:56,t:'switch (shape.kind)',s:'default branch'},t1:{x:470,y:60,w:190,h:56,t:'string | number',s:'null removed'},t2:{x:470,y:150,w:190,h:56,t:'string',s:'x.toUpperCase() ok'},t3:{x:470,y:240,w:190,h:56,t:'number',s:'x.toFixed(2) ok'},t4:{x:470,y:330,w:190,h:56,t:'never',s:'every case handled'}},
 steps:[
 {ph:'One variable, different types on different lines'},
 {a:'code',b:'g1',m:'x: string | number | null',h:'Start from a union',p:'The parameter could be any of three things. Calling x.toUpperCase() here is an error: it might be a number or null.'},
 {a:'g1',b:'t1',m:'after the return',h:'Early returns remove possibilities',p:'TypeScript follows control flow. After if (x === null) return, null is impossible for the rest of the function, so x is now string | number.'},
 {a:'g2',b:'t2',m:'inside the if',h:'typeof narrows',p:'Inside if (typeof x === "string"), x is a string and string methods are allowed. instanceof, the in operator, equality checks and truthiness checks narrow the same way.'},
 {a:'g3',b:'t3',m:'in the else',h:'The rest is what remains',p:'Only number is left, so in the else branch x is a number. No cast needed anywhere.'},
 {ph:'Objects: discriminated unions'},
 {a:'code',b:'g4',m:'type Shape = Circle | Square',h:'Switch on a literal field',p:'Give each object type a literal kind field ("circle", "square"). Inside case "circle" the shape is a Circle and shape.radius is allowed.'},
 {a:'g4',b:'t4',m:'const _: never = shape',h:'Exhaustiveness checks',p:'In the default branch nothing is left, so the type is never. Assigning it to a never variable means that adding a Triangle later turns every switch that forgets it into a compile error.'}
 ]},
tsboundary:{
 zones:[{x:205,y:12,w:180,h:416,t:'The boundary'},{x:455,y:12,w:257,h:416,t:'Outcomes'}],
 init:{crash:'off'},
 nodes:{api:{x:8,y:44,w:130,h:62,t:'External API',s:'returns JSON'},anyv:{x:220,y:44,w:150,h:62,t:'res.json()',s:'type: any'},unknown:{x:220,y:190,w:150,h:62,t:'unknown',s:'must check first'},zod:{x:220,y:330,w:150,h:62,t:'CartSchema',s:'runtime validation'},crash:{x:470,y:44,w:190,h:62,t:'Runtime crash',s:'total.toFixed is not…'},app:{x:470,y:190,w:190,h:62,t:'Typed code',s:'a real Cart'},err:{x:470,y:330,w:190,h:62,t:'Rejected at the edge',s:'clear error'}},
 steps:[
 {ph:'Where types stop protecting you'},
 {a:'api',b:'anyv',m:'GET /cart',h:'Data from outside has no type',p:'The compiler never saw this JSON. response.json() returns Promise<any>, and any switches checking off for everything it touches.'},
 {a:'anyv',b:'crash',m:'as Cart',mark:{crash:'bad'},h:'An assertion is a promise, not a check',p:'Writing as Cart only silences the compiler. If the API sends total as a string or drops a field, nothing notices until the code crashes far from the cause.'},
 {a:'anyv',b:'unknown',m:'treat it as unknown',mark:{crash:'off'},h:'Start from unknown',p:'unknown is the safe opposite of any: you cannot use it until you have checked what it is. Turn on strict mode and lint against explicit any.'},
 {a:'unknown',b:'zod',m:'CartSchema.safeParse(data)',h:'Validate at the boundary',p:'A schema checks the actual shape at runtime. With Zod, type Cart = z.infer<typeof CartSchema> derives the TypeScript type from the schema, so the two can never drift apart.'},
 {a:'zod',b:'app',m:'success: data is Cart',h:'Typed from here on',p:'Everything past this point really is a Cart, so the compiler’s guarantees hold again.'},
 {a:'zod',b:'err',m:'failure: list of issues',h:'Fail fast and clearly',p:'Bad data is rejected where it enters, with a message saying which field is wrong. Treat environment variables, URL parameters, localStorage, form input and queue messages the same way; types generated from OpenAPI help but do not replace validation of untrusted input.'}
 ]},
reactlife:{
 nodes:{trigger:{x:8,y:40,w:150,h:58,t:'Trigger',s:'mount or setState'},render:{x:180,y:40,w:150,h:58,t:'Render phase',s:'call components'},diff:{x:352,y:40,w:150,h:58,t:'Reconcile',s:'diff vs last tree'},dom:{x:524,y:40,w:180,h:58,t:'Commit: DOM',s:'insert, update, refs'},layout:{x:524,y:320,w:180,h:62,t:'useLayoutEffect',s:'sync, before paint'},paint:{x:352,y:320,w:150,h:62,t:'Browser paints',s:'pixels on screen'},effects:{x:180,y:320,w:150,h:62,t:'useEffect',s:'after paint'},unmount:{x:8,y:320,w:150,h:62,t:'Unmount',s:'cleanups'}},
 steps:[
 {ph:'Mounting <App> → <CartList> → <CartItem>'},
 {a:'trigger',b:'render',m:'root.render(<App />)',h:'Mount starts at the root',p:'createRoot(el).render(<App />) schedules the first render. Nothing is on screen yet.'},
 {a:'render',b:'diff',m:'App → CartList → CartItem',h:'Render: parents first, top-down',p:'React calls App, finds <CartList> in what it returned, calls CartList, then CartItem: depth-first, a child only renders after its parent has returned it. Render must be pure, because React may pause, repeat or discard it.'},
 {a:'diff',b:'dom',m:'create 3 DOM elements',h:'Commit the DOM in one go',p:'On mount every element is new, so React creates and inserts them all at once and attaches refs. From here on nothing can be interrupted.'},
 {a:'dom',b:'layout',m:'CartItem → CartList → App',h:'Layout effects: children first',p:'useLayoutEffect callbacks (and class componentDidMount) run bottom-up, so a parent can measure children that are already set up. They run before the browser paints and block it, so keep them short.'},
 {a:'layout',b:'paint',m:'first frame',h:'The browser paints',p:'The user sees the page now.'},
 {a:'paint',b:'effects',m:'CartItem → CartList → App',h:'Effects: children first, after paint',p:'useEffect callbacks also run bottom-up, but after paint, so they never delay the first frame. This is the place for fetching data, subscriptions and timers.'},
 {ph:'Updating: setQty() inside CartItem'},
 {a:'trigger',b:'render',m:'CartItem only',h:'Only the state owner and below re-render',p:'React re-renders the component whose state changed and everything under it, never its parents. Components reading a context re-render when the Provider’s value changes; React.memo or the React Compiler lets unchanged children skip.'},
 {a:'paint',b:'effects',m:'cleanup old, then run new',h:'Cleanup before re-running',p:'For each effect whose dependencies changed, React first runs the previous cleanup, then the effect again. Effects with unchanged dependencies are skipped entirely.'},
 {ph:'Unmounting <CartList>'},
 {a:'effects',b:'unmount',m:'CartList → CartItem',h:'Cleanups: parents first',p:'Removing a subtree runs every layout-effect and effect cleanup in it, walking from the removed component down to its children (the reverse of mount). In development, StrictMode mounts, unmounts and remounts each component once to expose missing cleanups.'}
 ]},
nglife:{
 nodes:{create:{x:8,y:40,w:150,h:58,t:'Create',s:'constructor, inject()'},changes:{x:180,y:40,w:150,h:58,t:'ngOnChanges',s:'inputs set or changed'},init:{x:352,y:40,w:150,h:58,t:'ngOnInit',s:'once, inputs ready'},docheck:{x:524,y:40,w:180,h:58,t:'ngDoCheck',s:'every check'},content:{x:524,y:320,w:180,h:62,t:'AfterContent…',s:'Init (once), Checked'},child:{x:352,y:320,w:150,h:62,t:'Child components',s:'same sequence, fully'},view:{x:180,y:320,w:150,h:62,t:'AfterView…',s:'Init (once), Checked'},render:{x:8,y:320,w:150,h:62,t:'afterNextRender',s:'whole app, browser'},destroy:{x:200,y:180,w:150,h:58,t:'ngOnDestroy',s:'or DestroyRef'}},
 steps:[
 {ph:'First render of <cart-page> with <cart-item> in its template'},
 {a:'create',b:'changes',m:'CartPage: inputs bound',h:'Create, then inputs',p:'The constructor (or inject() in field initialisers) is for getting dependencies only: inputs are not set yet. ngOnChanges receives a SimpleChanges object each time a bound input changes, the first time just before ngOnInit.'},
 {a:'changes',b:'init',m:'CartPage',h:'ngOnInit, exactly once',p:'Inputs are available now, so this is where to start loading data. These “before” hooks run on the parent before any of its children.'},
 {a:'init',b:'docheck',m:'CartPage',h:'ngDoCheck on every check',p:'Runs every time Angular checks this component, for custom change detection. With signals it is rarely needed.'},
 {a:'docheck',b:'content',m:'projected <ng-content> ready',h:'AfterContentInit, AfterContentChecked',p:'Content passed in from the parent’s template (<ng-content>) has been checked, and contentChild() and @ContentChild queries are set.'},
 {a:'content',b:'child',m:'render CartPage’s own template',h:'Children run their whole sequence',p:'Angular now processes CartPage’s template. Each child, here CartItem, goes through ngOnChanges, ngOnInit, ngDoCheck, AfterContent and AfterView completely, before the parent continues.'},
 {a:'child',b:'view',m:'CartPage AfterViewInit',h:'AfterViewInit, AfterViewChecked: after children',p:'The parent’s own view and all child views are ready, and viewChild() and @ViewChild are set. Do not change bound state here: in development that triggers ExpressionChangedAfterItHasBeenCheckedError.'},
 {a:'view',b:'render',m:'every component rendered',h:'afterNextRender, afterEveryRender',p:'These run once Angular has rendered every component and written the DOM, in the browser only (never during server-side rendering). Use them to measure the DOM or start third-party libraries.'},
 {ph:'Later'},
 {a:'render',b:'destroy',m:'component removed',h:'ngOnDestroy',p:'Unsubscribe and clear timers here, or register cleanup with inject(DestroyRef).onDestroy(); takeUntilDestroyed() ends RxJS subscriptions automatically. Signals and effect()s created in the component are cleaned up for you.'}
 ]},
react:{
 zones:[{x:205,y:12,w:180,h:416,t:'Render phase'},{x:455,y:12,w:257,h:416,t:'Reconcile and commit'}],
 nodes:{user:{x:8,y:190,w:150,h:62,t:'Browser event',s:'click on +1'},sched:{x:220,y:60,w:150,h:62,t:'Scheduler',s:'batches updates'},comp:{x:220,y:200,w:150,h:62,t:'Component',s:'Cart(props, state)'},vtree:{x:470,y:44,w:190,h:56,t:'New element tree',s:'JSX → plain objects'},recon:{x:470,y:136,w:190,h:56,t:'Reconciler (Fiber)',s:'diff vs last tree'},commit:{x:470,y:228,w:190,h:56,t:'Commit phase',s:'apply DOM changes'},dom:{x:470,y:320,w:190,h:56,t:'Real DOM',s:'one text node changes'}},
 steps:[
 {ph:'One state update, end to end'},
 {a:'user',b:'sched',m:'setCount(c + 1)',h:'An event changes state',p:'State lives inside React, not in your variables. Calling the setter queues an update and asks React to re-render; several updates in one event are batched into one render.'},
 {a:'sched',b:'comp',m:'re-render Cart',h:'React schedules a render',p:'React decides when to render. Urgent updates such as typing go first; updates wrapped in startTransition can be paused and resumed, which is what concurrent rendering means.'},
 {a:'comp',b:'vtree',m:'return <JSX/>',h:'Your component runs again',p:'A component is a function. React calls it with the latest props and state, and hooks like useState return values tied to their call order. The JSX it returns compiles to plain objects describing the UI. Rendering must be pure: no side effects here.'},
 {a:'vtree',b:'recon',m:'compare with last tree',h:'Reconciliation',p:'The Fiber reconciler walks the new tree against the previous one. Same element type and key: update in place. Different type: throw the subtree away and build a new one. Keys tell list items apart.'},
 {a:'recon',b:'commit',m:'1 change: "3" → "4"',h:'Compute the minimal changes',p:'The render phase only produces a list of changes; it touches no DOM yet, so React can interrupt it safely.'},
 {a:'commit',b:'dom',m:'nodeValue = "4"',h:'Commit to the DOM',p:'The commit phase is synchronous: all changes apply at once, so the screen never shows half an update.'},
 {a:'commit',b:'comp',m:'run effects',h:'Then effects run',p:'useLayoutEffect runs before the browser paints, useEffect after. Effects are for syncing with things outside React: fetching data, subscriptions, timers.'},
 {ph:'Skipping work'},
 {a:'sched',b:'comp',m:'props unchanged: skip',h:'Memoization',p:'By default a parent’s re-render re-renders all its children. React.memo, useMemo and useCallback let unchanged parts skip work; React Compiler (stable since 1.0 in October 2025) inserts that memoization automatically at build time.'}
 ]},
typescript:{
 zones:[{x:205,y:12,w:180,h:416,t:'The compiler (tsc)'},{x:455,y:12,w:257,h:416,t:'Outputs'}],
 nodes:{src:{x:8,y:190,w:150,h:62,t:'cart.ts',s:'your source'},parser:{x:220,y:44,w:150,h:56,t:'Parser',s:'text → syntax tree'},binder:{x:220,y:136,w:150,h:56,t:'Binder',s:'names → declarations'},checker:{x:220,y:228,w:150,h:56,t:'Type checker',s:'infer + check'},emitter:{x:220,y:320,w:150,h:56,t:'Emitter',s:'strip types'},errors:{x:470,y:44,w:190,h:56,t:'Editor and CI',s:'errors, exit code'},dts:{x:470,y:136,w:190,h:56,t:'cart.d.ts',s:'types for other code'},js:{x:470,y:228,w:190,h:56,t:'cart.js',s:'plain JavaScript'},runtime:{x:470,y:320,w:190,h:56,t:'Browser or Node',s:'runs JavaScript only'}},
 steps:[
 {ph:'From .ts to running code'},
 {a:'src',b:'parser',m:'let total: number',h:'Parse',p:'Source text becomes an abstract syntax tree. TypeScript’s syntax is JavaScript’s plus type annotations, interfaces and generics.'},
 {a:'parser',b:'binder',m:'syntax tree',h:'Bind',p:'The binder connects every name to its declaration: which total is meant, across scopes, files and imports.'},
 {a:'binder',b:'checker',m:'symbols',h:'Check types',p:'Typing is structural: a value fits a type if it has the required shape, whatever it is called. Inference fills in most types, and checks like typeof or if (x) narrow a type inside a branch.'},
 {a:'checker',b:'errors',m:'TS2322: string → number',mark:{errors:'bad'},h:'Report errors',p:'Errors appear as red squiggles in the editor (the same checker runs as a language service) and as a non-zero exit code in CI. By default JavaScript is still emitted unless noEmitOnError is set.'},
 {a:'checker',b:'emitter',m:'checked program',mark:{errors:''},h:'Emit',p:'Once the code is fixed, the emitter writes output for the target JavaScript version you configured.'},
 {a:'emitter',b:'js',m:'types erased',h:'Types disappear',p:'The output is ordinary JavaScript with the annotations removed. Nothing checks types at runtime, so validate outside data (JSON from APIs, form input) with a schema library such as Zod.'},
 {a:'emitter',b:'dts',m:'declarations',h:'Declaration files',p:'.d.ts files carry the types alongside the JavaScript, so other projects get type checking and autocomplete for your library.'},
 {a:'js',b:'runtime',m:'just JavaScript',h:'Runs wherever JavaScript runs',p:'Bundlers (Vite, esbuild) and recent Node versions often strip types without checking them, so run tsc --noEmit in CI. TypeScript 7.0 (July 2026) moved the compiler to a native Go implementation, typically about 10 times faster, with the same language.'}
 ]},
angular:{
 zones:[{x:205,y:12,w:180,h:416,t:'Component'},{x:455,y:12,w:257,h:416,t:'Change detection'}],
 init:{},
 nodes:{user:{x:8,y:190,w:150,h:62,t:'Click event',s:'(click)="add()"'},signal:{x:220,y:44,w:150,h:62,t:'Signals',s:'count → total'},comp:{x:220,y:190,w:150,h:62,t:'CartComponent',s:'count = signal(3)'},di:{x:220,y:330,w:150,h:62,t:'Injector',s:'CartService'},sched:{x:470,y:44,w:190,h:62,t:'Scheduler',s:'zoneless, notified'},tree:{x:470,y:190,w:190,h:62,t:'Component tree',s:'dirty views only'},dom:{x:470,y:330,w:190,h:62,t:'DOM',s:'{{ total() }} updated'}},
 steps:[
 {ph:'Wiring the app'},
 {a:'di',b:'comp',m:'inject(CartService)',h:'Dependency injection',p:'Angular creates services and hands them to components through a hierarchy of injectors. providedIn: \'root\' gives one shared instance for the whole app.'},
 {ph:'One click with signals'},
 {a:'user',b:'comp',m:'(click)="add()"',h:'A template event',p:'Templates are compiled ahead of time into instructions that create the DOM and update individual bindings; there is no template parsing in the browser.'},
 {a:'comp',b:'signal',m:'count.set(4)',h:'Write a signal',p:'A signal holds a value and tracks who reads it. computed() derives values such as total lazily; effect() runs side effects when what it reads changes.'},
 {a:'signal',b:'sched',m:'readers are dirty',h:'Signals notify Angular',p:'New apps run without zone.js since Angular 21: instead of patching every async API to guess when something changed, Angular schedules work when signals change, template events fire or AsyncPipe emits.'},
 {a:'sched',b:'tree',m:'check marked views',h:'Targeted change detection',p:'Since Angular 22, components default to OnPush: only views that read a changed signal, or got an event or new input, are checked. The rest of the tree is skipped.'},
 {a:'tree',b:'dom',m:'patch the binding',h:'Patch the DOM',p:'Compiled update instructions compare each binding’s new value with the old one and write only what changed. RxJS still fits for event streams and HTTP, bridged with toSignal().'}
 ]},
gitobjects:{
 zones:[{x:205,y:12,w:180,h:416,t:'Staging'},{x:455,y:12,w:257,h:416,t:'.git object store'}],
 nodes:{wd:{x:8,y:190,w:150,h:62,t:'Working tree',s:'files you edit'},index:{x:220,y:190,w:150,h:62,t:'Index',s:'the staging area'},ref:{x:470,y:44,w:190,h:56,t:'main → c3f1',s:'branch = pointer'},commit:{x:470,y:136,w:190,h:56,t:'commit c3f1',s:'tree, parent, message'},tree:{x:470,y:228,w:190,h:56,t:'tree 5b0e',s:'folder listing'},blob:{x:470,y:320,w:190,h:56,t:'blob 8a2c',s:'file contents'}},
 steps:[
 {ph:'git add'},
 {a:'wd',b:'index',m:'git add cart.js',h:'Stage a snapshot of the file',p:'git add hashes the file’s current contents and records path → object in the index. Edit the file again and the staged version stays as it was.'},
 {a:'index',b:'blob',m:'store contents as blob',h:'Content-addressed storage',p:'An object’s name is the hash of its contents (SHA-1 today; Git 3.0 plans SHA-256 for new repositories). Identical content is stored once, however many files or commits use it.'},
 {ph:'git commit'},
 {a:'index',b:'tree',m:'write tree',h:'Write a tree',p:'A tree lists names, modes and object hashes for one folder. Git stores snapshots, not diffs: unchanged files simply point at the blobs they already had.'},
 {a:'tree',b:'commit',m:'commit = tree + parent',h:'Write the commit',p:'The commit records its tree, its parent commit(s), author, time and message. Because each commit includes its parent’s hash, changing anything in history changes every later hash.'},
 {a:'commit',b:'ref',m:'main → c3f1',h:'Move the branch',p:'A branch is just a name holding a commit hash, and HEAD names the branch you are on. Creating a branch writes one small reference; nothing is copied.'},
 {a:'ref',b:'wd',m:'git switch: rewrite files',h:'Switching branches',p:'git switch (or checkout) reads the target commit’s tree and rewrites the working tree and index to match. Uncommitted changes that would be overwritten stop the switch.'}
 ]},
gitbranch:{
 zones:[{x:8,y:20,w:704,h:110,t:'main'},{x:8,y:300,w:704,h:110,t:'feature'}],
 init:{m:'off',f1r:'off',f2r:'off'},
 nodes:{c1:{x:20,y:52,w:100,h:56,t:'C1',s:'main'},c2:{x:150,y:52,w:100,h:56,t:'C2',s:'main'},c3:{x:280,y:52,w:100,h:56,t:'C3',s:'main'},m:{x:480,y:192,w:130,h:56,t:'M',s:'merge commit'},f1:{x:280,y:332,w:100,h:56,t:'F1',s:'feature'},f2:{x:410,y:332,w:100,h:56,t:'F2',s:'feature'},f1r:{x:400,y:52,w:120,h:56,t:'F1′',s:'feature, rebased'},f2r:{x:545,y:52,w:120,h:56,t:'F2′',s:'feature, rebased'}},
 steps:[
 {ph:'Diverging history'},
 {a:'c1',b:'c2',m:'commit',h:'Main has history',p:'Each commit points back to its parent; arrows here show the order they were made.'},
 {a:'c2',b:'f1',m:'switch -c feature, commit',h:'Branch off',p:'feature starts at C2. New commits F1 and F2 move only the feature branch.'},
 {a:'f1',b:'f2',m:'commit',h:'Work on the branch',p:'Meanwhile nothing happens to main because of this work.'},
 {a:'c2',b:'c3',m:'someone else commits',h:'Main moves on',p:'A teammate’s change lands on main as C3. The two lines of work have diverged from their common ancestor C2.'},
 {ph:'Option 1: merge'},
 {a:'f2',b:'m',m:'git merge feature',also:[['c3','m','']],mark:{m:'lead'},h:'A merge commit',p:'Git does a three-way merge of C3 and F2 against their common ancestor C2 and records the result as M, a commit with two parents. History shows exactly what happened, and conflicts are resolved once, in M.'},
 {ph:'Option 2: rebase instead'},
 {a:'c3',b:'f1r',m:'git rebase main',mark:{m:'off',f1r:''},h:'Replay the commits',p:'Rebase re-applies F1’s changes on top of C3 as a brand new commit F1′, with a new hash.'},
 {a:'f1r',b:'f2r',m:'replay F2',mark:{f2r:'',f1:'off',f2:'off'},h:'A straight line, new hashes',p:'F2′ follows, giving a linear history; main can then fast-forward to it. The originals F1 and F2 are abandoned (recoverable via git reflog). Never rebase commits others have already pulled; if you must update a pushed branch, use git push --force-with-lease.'}
 ]},
gitremote:{
 zones:[{x:8,y:12,w:377,h:416,t:'Your computer'},{x:455,y:12,w:257,h:416,t:'Server and team'}],
 nodes:{wd:{x:20,y:190,w:150,h:62,t:'Your branches',s:'main, feature'},rt:{x:220,y:330,w:150,h:62,t:'origin/main',s:'remote-tracking'},pr:{x:470,y:44,w:190,h:62,t:'Pull request',s:'review + CI'},origin:{x:470,y:190,w:190,h:62,t:'origin (GitHub)',s:'shared repository'},mate:{x:470,y:330,w:190,h:62,t:'Teammate',s:'their clone'}},
 steps:[
 {ph:'Staying in sync'},
 {a:'mate',b:'origin',m:'push to main',h:'Someone else pushes',p:'The shared repository is just another Git repository. Its main has moved; yours has not.'},
 {a:'origin',b:'rt',m:'git fetch',h:'Fetch downloads, changes nothing',p:'fetch copies new commits and updates origin/main, a read-only bookmark of where the remote was. Your own branches and files are untouched.'},
 {a:'rt',b:'wd',m:'merge or rebase origin/main',h:'Pull = fetch + integrate',p:'git pull is fetch followed by a merge, or a rebase if pull.rebase is set. Doing the two steps separately lets you look before you integrate.'},
 {ph:'Sharing your work'},
 {a:'wd',b:'origin',m:'git push -u origin feature',h:'Push your branch',p:'push sends the objects the remote lacks and asks it to move the branch. It is rejected if that would not be a fast-forward, meaning someone pushed first: fetch, integrate, push again.'},
 {a:'origin',b:'pr',m:'open pull request',h:'Review on the forge',p:'Pull requests are a GitHub or GitLab feature, not part of Git. CI runs, reviewers comment, and branch protection can require both before merging.'},
 {a:'pr',b:'origin',m:'merge into main',h:'Merge the change',p:'Forges offer a merge commit, squash (one commit), or rebase-and-merge. Everyone else gets it with their next fetch.'}
 ]},
kfail:{
 nodes:{create:{x:8,y:40,w:150,h:58,t:'1. Accepted',s:'API + admission'},sched:{x:180,y:40,w:150,h:58,t:'2. Scheduled',s:'node chosen'},pull:{x:352,y:40,w:150,h:58,t:'3. Image pulled',s:'from registry'},start:{x:524,y:40,w:180,h:58,t:'4. Started',s:'container runs'},ready:{x:524,y:330,w:180,h:62,t:'5. Ready',s:'readiness probe'},svc:{x:352,y:330,w:150,h:62,t:'6. In the Service',s:'endpoints'},traffic:{x:180,y:330,w:150,h:62,t:'7. Reachable',s:'DNS, policy, route'},user:{x:8,y:330,w:150,h:62,t:'Users',s:'requests work'}},
 steps:[
 {ph:'Walk the pod through its life'},
 {a:'create',b:'sched',m:'Pending: FailedScheduling',mark:{sched:'bad'},h:'Stuck in Pending',p:'kubectl describe pod shows an event like "0/5 nodes are available: Insufficient cpu". Causes: requests larger than any node has free, an untolerated taint, a nodeSelector or affinity no node matches, an unbound PersistentVolumeClaim. Fix the request or selector, or add capacity.'},
 {a:'sched',b:'pull',m:'ImagePullBackOff',mark:{sched:'',pull:'bad'},h:'The image cannot be pulled',p:'Events say why: "manifest unknown" or "not found" (wrong name or tag), "unauthorized" or "pull access denied" (private registry: add imagePullSecrets), "429 Too Many Requests" (registry rate limit: authenticate or mirror).'},
 {a:'pull',b:'start',m:'CrashLoopBackOff',mark:{pull:'',start:'bad'},h:'It starts, then dies',p:'kubectl logs POD --previous shows the crashed run; describe shows Last State with the exit code. 1: application error such as a missing env var or secret, or an unreachable database. 137 with OOMKilled: memory limit too low or a leak. 127: command not found. Restarts back off up to 5 minutes.'},
 {a:'start',b:'ready',m:'Running, but 0/1 Ready',mark:{start:'',ready:'bad'},h:'Never becomes Ready',p:'Events show "Readiness probe failed": wrong port or path, or the app is still starting (add a startupProbe). Probes must not depend on a database. An over-eager liveness probe causes restart loops instead.'},
 {a:'ready',b:'svc',m:'Service has no endpoints',mark:{ready:'',svc:'bad'},h:'Ready, but the Service is empty',p:'kubectl get endpointslices -l kubernetes.io/service-name=cart lists no pods. The Service selector does not match the pod labels, or targetPort does not match the container port.'},
 {a:'svc',b:'traffic',m:'timeouts, 404, 502',mark:{svc:'',traffic:'bad'},h:'Not reachable',p:'Test DNS from a throwaway pod (nslookup cart.shop). Look for a default-deny NetworkPolicy, and check kubectl describe httproute for Accepted and ResolvedRefs conditions and the right hostname.'},
 {a:'traffic',b:'user',m:'200 OK',mark:{traffic:''},h:'Healthy',p:'Work left to right through these stages: the first one that is broken is the one to fix. Everything after it is just a symptom.'}
 ]},
kdebug:{
 zones:[{x:455,y:12,w:257,h:416,t:'Node'}],
 init:{eph:'off'},
 nodes:{you:{x:8,y:190,w:150,h:62,t:'You',s:'kubectl'},api:{x:220,y:190,w:150,h:62,t:'API server',s:'authn + RBAC'},pod:{x:470,y:44,w:190,h:62,t:'cart pod',s:'distroless image'},kubelet:{x:470,y:190,w:190,h:62,t:'kubelet',s:'runs the pod'},eph:{x:470,y:330,w:190,h:62,t:'Debug container',s:'busybox, same pod'}},
 steps:[
 {ph:'Getting inside a running pod'},
 {a:'you',b:'api',m:'port-forward pod/cart 8080',h:'Port-forward',p:'Opens a tunnel from localhost:8080 through the API server and kubelet to the pod, bypassing the Service and gateway. If curl localhost:8080 works here, the problem is in front of the pod.'},
 {a:'api',b:'kubelet',m:'stream',h:'Through the kubelet',p:'port-forward, exec, logs and debug all flow API server → kubelet, so they need RBAC rights on the pods subresources.'},
 {a:'kubelet',b:'pod',m:'connect :8080',h:'Reach the app',p:'The connection lands inside the pod’s network namespace.'},
 {a:'you',b:'api',m:'exec -it cart -- sh',mark:{pod:'warn'},h:'Exec, if there is a shell',p:'Minimal and distroless images have no shell or tools, which is good for security but leaves nothing to debug with.'},
 {a:'api',b:'kubelet',m:'debug -it cart --image=busybox --target=cart',h:'Add an ephemeral container',p:'kubectl debug adds a temporary container to the running pod, sharing its network and, with --target, its process namespace. No rebuild, no restart.'},
 {a:'kubelet',b:'eph',m:'start busybox',mark:{eph:'',pod:''},h:'Inspect from inside',p:'From the debug container: nslookup, wget localhost:8080/health, ps to see the app’s processes. kubectl debug node/NAME does the same for a node, mounting its filesystem at /host.'}
 ]},
docker:{
 zones:[{x:205,y:12,w:180,h:416,t:'Docker Engine'},{x:455,y:12,w:257,h:416,t:'Runtime and kernel'}],
 nodes:{cli:{x:8,y:190,w:150,h:62,t:'docker CLI',s:'you'},daemon:{x:220,y:190,w:150,h:62,t:'dockerd',s:'Engine API'},registry:{x:470,y:44,w:180,h:56,t:'Registry',s:'Docker Hub, GHCR, ECR'},containerd:{x:470,y:136,w:180,h:56,t:'containerd',s:'images + lifecycle'},runc:{x:470,y:228,w:180,h:56,t:'runc',s:'OCI runtime'},kernel:{x:470,y:320,w:180,h:56,t:'Linux kernel',s:'namespaces + cgroups'}},
 steps:[
 {ph:'Build and share an image'},
 {a:'cli',b:'daemon',m:'docker build -t shop:1.4 .',h:'Build an image',p:'The CLI sends the build context to the Engine, where BuildKit runs the Dockerfile. Each filesystem-changing instruction produces a layer: a content-addressed diff identified by its sha256 digest.'},
 {a:'daemon',b:'registry',m:'push layers + manifest',h:'Push to a registry',p:'Layers are uploaded once and deduplicated by digest. A manifest lists the layers and config; the tag shop:1.4 is just a movable name pointing at it.'},
 {ph:'Run a container'},
 {a:'cli',b:'daemon',m:'docker run -p 8080:80 shop:1.4',h:'Ask for a container',p:'The CLI is only a client of the Engine’s REST API, locally over a Unix socket.'},
 {a:'daemon',b:'registry',m:'pull missing layers',h:'Pull what is missing',p:'Only layers not already on the host are downloaded. Since Engine 29, new installs keep images in containerd’s image store.'},
 {a:'daemon',b:'containerd',m:'create + start container',h:'Hand off to containerd',p:'dockerd sets up networking and volumes, then asks containerd, the same runtime Kubernetes nodes use, to create the container. A small shim process keeps it running even if dockerd restarts.'},
 {a:'containerd',b:'runc',m:'OCI bundle: rootfs + config.json',h:'runc creates the process',p:'containerd assembles the root filesystem from the layers and an OCI runtime spec, then calls runc.'},
 {a:'runc',b:'kernel',m:'clone(): namespaces, cgroups',h:'It is just an isolated process',p:'runc asks the kernel for new namespaces (PID, network, mount, hostname, IPC), puts the process in a cgroup with resource limits, and execs your entrypoint. No guest OS boots: the container shares the host kernel.'},
 {a:'daemon',b:'cli',m:'container ID',h:'Running',p:'From here the Engine manages restarts, logs and port mappings. Running many of these across many machines is the job of an orchestrator: the next chapter.'}
 ]},
dlayers:{
 zones:[{x:455,y:12,w:257,h:416,t:'Image layers (bottom up)'}],
 init:{rw:'off'},
 nodes:{df:{x:8,y:190,w:150,h:62,t:'Dockerfile',s:'FROM, RUN, COPY'},bk:{x:220,y:190,w:150,h:62,t:'BuildKit',s:'builds + caches'},rw:{x:470,y:44,w:190,h:56,t:'Container layer',s:'writable, per container'},app:{x:470,y:136,w:190,h:56,t:'Layer 3: COPY app.jar',s:'changes every build'},deps:{x:470,y:228,w:190,h:56,t:'Layer 2: RUN apt-get',s:'changes rarely'},base:{x:470,y:320,w:190,h:56,t:'Layer 1: FROM',s:'eclipse-temurin:21-jre'}},
 steps:[
 {ph:'Building with the layer cache'},
 {a:'df',b:'bk',m:'docker build -t shop:1.5 .',h:'Instructions become layers',p:'FROM, RUN, COPY and ADD change the filesystem and create layers. ENV, EXPOSE, CMD and similar only change the image’s metadata.'},
 {a:'bk',b:'base',m:'FROM eclipse-temurin:21-jre',h:'Start from a base image',p:'Pin it by digest (image@sha256:…) when you need fully reproducible builds; a tag can be moved to different content.'},
 {a:'bk',b:'deps',m:'RUN apt-get install … (cached)',h:'Cache hit',p:'The cache key is the parent layer plus the instruction, plus the checksums of copied files for COPY. Nothing changed, so the layer is reused instantly.'},
 {a:'bk',b:'app',m:'COPY app.jar (changed)',h:'A miss rebuilds everything after it',p:'Once one step misses, every later step re-runs. Order instructions from least to most frequently changing: dependencies first, your code last.'},
 {ph:'Running a container'},
 {a:'bk',b:'rw',m:'docker run: add writable layer',mark:{rw:''},h:'A thin writable layer on top',p:'An overlay filesystem stacks the read-only image layers under one writable layer per container. Ten containers from one image share the same image layers on disk.'},
 {a:'rw',b:'app',m:'write to a file: copy-up',h:'Copy-on-write',p:'Changing a file from a lower layer first copies it up into the writable layer; deleting one leaves a whiteout marker. The writable layer is discarded with the container, so keep data in volumes.'}
 ]},
dnet:{
 zones:[{x:200,y:12,w:512,h:416,t:'Docker host 192.168.1.10'}],
 nodes:{client:{x:8,y:190,w:150,h:62,t:'Client',s:'on the LAN'},fw:{x:215,y:190,w:160,h:62,t:'Host firewall',s:'iptables or nftables'},dns:{x:215,y:44,w:160,h:58,t:'Embedded DNS',s:'127.0.0.11'},web:{x:470,y:50,w:180,h:58,t:'web container',s:'172.18.0.2:80'},bridge:{x:470,y:190,w:180,h:62,t:'Bridge network',s:'shop-net 172.18.0.0/16'},db:{x:470,y:336,w:180,h:58,t:'db container',s:'172.18.0.3:5432'}},
 steps:[
 {ph:'Publishing a port'},
 {a:'client',b:'fw',m:'GET 192.168.1.10:8080',h:'Traffic arrives at the host',p:'The web container was started with -p 8080:80, publishing container port 80 on host port 8080.'},
 {a:'fw',b:'bridge',m:'DNAT → 172.18.0.2:80',h:'Destination NAT',p:'Docker writes firewall rules (iptables by default; nftables is available since Engine 29). A DNAT rule rewrites host port 8080 to the container’s private IP and port.'},
 {a:'bridge',b:'web',m:'into the container’s eth0',h:'Into the container’s namespace',p:'Each container has its own network namespace. A veth pair connects its eth0 to a Linux bridge on the host.'},
 {ph:'Container to container'},
 {a:'web',b:'dns',m:'resolve "db"',h:'Names via embedded DNS',p:'On user-defined networks, Docker’s DNS server at 127.0.0.11 resolves container names and aliases. The default bridge network has no name resolution, one reason to always create your own network.'},
 {a:'dns',b:'web',m:'172.18.0.3',h:'Answer',p:'Lookups for other names are forwarded to the host’s DNS servers.'},
 {a:'web',b:'bridge',m:'TCP to db:5432',h:'Talk across the bridge',p:'Containers on the same network reach each other directly, on any port.'},
 {a:'bridge',b:'db',m:'no published port needed',h:'Private unless published',p:'Publishing is only for traffic from outside. And -p 8080:80 listens on every host interface: use -p 127.0.0.1:8080:80 for local-only access, and filter in the DOCKER-USER chain, because Docker’s NAT rules take effect before many host firewall tools see the traffic.'}
 ]},
dsecure:{
 zones:[{x:455,y:12,w:257,h:416,t:'Isolation mechanisms'}],
 nodes:{proc:{x:8,y:190,w:150,h:62,t:'App process',s:'PID 1 in container'},kernel:{x:220,y:190,w:150,h:62,t:'Host kernel',s:'shared by all'},ns:{x:470,y:36,w:190,h:56,t:'Namespaces',s:'pid, net, mnt, uts, ipc, user'},cg:{x:470,y:110,w:190,h:56,t:'cgroups v2',s:'cpu, memory, pids'},caps:{x:470,y:184,w:190,h:56,t:'Capabilities',s:'pieces of root'},sec:{x:470,y:258,w:190,h:56,t:'seccomp + LSM',s:'syscall filter, AppArmor'},user:{x:470,y:332,w:190,h:56,t:'User ID',s:'root or not?'}},
 steps:[
 {ph:'What actually isolates a container'},
 {a:'proc',b:'kernel',m:'every system call',h:'One kernel for everyone',p:'A container is an ordinary Linux process that shares the host kernel; a VM has its own. So a kernel bug can be a container escape, and isolation depends entirely on the features below.'},
 {a:'kernel',b:'ns',m:'what can it see?',h:'Namespaces limit what it sees',p:'Its own process tree, network stack, mounts, hostname and IPC. A user namespace (rootless mode, or userns-remap) maps root inside the container to an unprivileged user on the host.'},
 {a:'kernel',b:'cg',m:'how much can it use?',h:'cgroups limit what it uses',p:'--memory, --cpus and --pids-limit cap resources; exceeding the memory limit triggers the OOM killer inside that cgroup only. cgroup v2 is now the standard on current distributions.'},
 {a:'kernel',b:'caps',m:'may it do that?',h:'Capabilities split up root',p:'Docker keeps a reduced default set (such as CHOWN and NET_BIND_SERVICE) and withholds powerful ones like SYS_ADMIN. Better: --cap-drop ALL and add back only what is needed. --privileged switches nearly all protections off.'},
 {a:'kernel',b:'sec',m:'is this syscall allowed?',h:'seccomp and AppArmor or SELinux',p:'Docker’s default seccomp profile blocks dozens of rarely needed, risky system calls, and a Linux Security Module adds mandatory access control on files and operations.'},
 {a:'kernel',b:'user',m:'running as root?',mark:{user:'warn'},h:'Do not run as root',p:'Many images default to root. Add a USER line with a numeric UID, use a read-only root filesystem (--read-only) and --security-opt no-new-privileges, and never bake secrets into images or ENV.'}
 ]},
ksvc:{
 zones:[{x:8,y:12,w:184,h:416,t:'Client pod'},{x:205,y:12,w:180,h:416,t:'Cluster plumbing'},{x:455,y:12,w:257,h:416,t:'Backend pods'}],
 nodes:{client:{x:20,y:190,w:160,h:62,t:'checkout pod',s:'10.244.1.7'},dns:{x:220,y:44,w:150,h:58,t:'CoreDNS',s:'cluster DNS'},kp:{x:220,y:190,w:150,h:62,t:'Node rules',s:'kube-proxy'},es:{x:220,y:336,w:150,h:58,t:'EndpointSlice',s:'ready pod IPs'},p1:{x:480,y:80,w:180,h:58,t:'cart pod A',s:'10.244.2.4:8080'},p2:{x:480,y:300,w:180,h:58,t:'cart pod B',s:'10.244.3.9:8080'}},
 steps:[
 {ph:'Calling a Service by name'},
 {a:'client',b:'dns',m:'cart.shop.svc.cluster.local?',h:'Look up the Service',p:'Pods resolve Service names through CoreDNS. Inside the shop namespace, plain cart works thanks to search domains.'},
 {a:'dns',b:'client',m:'ClusterIP 10.96.12.34',h:'A stable virtual IP',p:'The Service keeps this IP for its whole life, however often its pods change.'},
 {a:'es',b:'kp',m:'ready endpoints: A, B',h:'EndpointSlices list ready pods',p:'A controller tracks pods matching the Service’s selector that pass their readiness probe, and writes their IPs into EndpointSlices. kube-proxy on every node watches them.'},
 {a:'client',b:'kp',m:'TCP 10.96.12.34:80',h:'Nobody listens on a ClusterIP',p:'It is virtual: rules in the node’s kernel intercept packets to it before they leave the node.'},
 {a:'kp',b:'p2',m:'DNAT → 10.244.3.9:8080',h:'Rewritten to a real pod',p:'kube-proxy programs iptables (the default) or nftables (GA since 1.33 and the recommended mode; IPVS was deprecated in 1.35 with removal planned). eBPF data planes such as Cilium can replace kube-proxy entirely.'},
 {a:'p2',b:'client',m:'response',h:'The pod network carries it back',p:'The CNI plugin gives every pod an IP routable from every other pod, across nodes, without NAT.'},
 {a:'kp',b:'p1',m:'next connection → pod A',h:'Balanced per connection',p:'A backend is picked per new connection, not per request. Long-lived HTTP/2 or gRPC connections stay on one pod, so balance those at the client or with a mesh or gateway.'}
 ]},
krollout:{
 zones:[{x:205,y:12,w:180,h:416,t:'Controllers'},{x:455,y:12,w:257,h:416,t:'Pods and traffic'}],
 init:{new:'off'},
 nodes:{dep:{x:8,y:190,w:150,h:62,t:'Deployment',s:'image 1.4 → 1.5'},rsold:{x:220,y:60,w:150,h:62,t:'ReplicaSet 1.4',s:'3 → 0 pods'},rsnew:{x:220,y:320,w:150,h:62,t:'ReplicaSet 1.5',s:'0 → 3 pods'},old:{x:480,y:60,w:180,h:62,t:'Pods v1.4',s:'serving traffic'},svc:{x:480,y:190,w:180,h:62,t:'Service',s:'ready pods only'},new:{x:480,y:320,w:180,h:62,t:'Pods v1.5',s:'starting up'}},
 steps:[
 {ph:'Rolling out version 1.5'},
 {a:'dep',b:'rsnew',m:'new pod template',h:'Change the image',p:'Any change to the pod template creates a new ReplicaSet named after the template’s hash. The old one stays, scaled down, for rollbacks.'},
 {a:'rsnew',b:'new',m:'create 1 pod (maxSurge)',mark:{new:''},h:'Surge a new pod',p:'By default a rollout may run 25% extra pods (maxSurge) and have 25% unavailable (maxUnavailable), rounded so progress is always possible.'},
 {a:'new',b:'svc',m:'readiness: not yet',mark:{new:'warn'},h:'Wait for readiness',p:'A startup probe gives slow starters time; the readiness probe decides when a pod gets traffic; a liveness probe restarts a container that hangs. Without readiness, traffic hits pods that are still booting.'},
 {a:'new',b:'svc',m:'ready: add endpoint',mark:{new:''},h:'Ready, so it joins the Service',p:'Its IP is added to the EndpointSlice and traffic starts flowing to it.'},
 {a:'dep',b:'rsold',m:'scale down by 1',h:'Then retire an old pod',p:'Only after a new pod is ready does an old one go, so capacity never drops below the limits you set.'},
 {a:'rsold',b:'old',m:'SIGTERM, drain',h:'Graceful shutdown',p:'The pod is removed from endpoints and sent SIGTERM; it has terminationGracePeriodSeconds (30 by default) to finish in-flight work. A short preStop sleep covers the moment before every node has updated its rules.'},
 {a:'dep',b:'rsnew',m:'repeat until 3 of 3',mark:{old:'off'},h:'Repeat, keep history',p:'kubectl rollout status follows progress; kubectl rollout undo switches back to the previous ReplicaSet. progressDeadlineSeconds flags rollouts that stall, for example on failing probes.'}
 ]},
khpa:{
 zones:[{x:455,y:12,w:257,h:416,t:'Workload and nodes'}],
 nodes:{ms:{x:8,y:190,w:150,h:62,t:'metrics-server',s:'CPU, memory'},hpa:{x:220,y:190,w:150,h:62,t:'HPA',s:'target 70% CPU'},dep:{x:470,y:44,w:190,h:58,t:'Deployment',s:'replicas 3 → 6'},pend:{x:470,y:190,w:190,h:58,t:'New pods',s:'waiting for a node'},ca:{x:470,y:336,w:190,h:58,t:'Node autoscaler',s:'Cluster Autoscaler, Karpenter'}},
 steps:[
 {ph:'Horizontal scaling'},
 {a:'ms',b:'hpa',m:'average CPU 120% of request',h:'Measure',p:'The HorizontalPodAutoscaler checks metrics every 15 seconds by default. Utilization is measured against each container’s CPU request, so without requests the HPA cannot work.'},
 {a:'hpa',b:'dep',m:'replicas: 3 → 6',h:'Compute the replica count',p:'desired = ceil(current × actual / target) = ceil(3 × 120 / 70) = 6. Custom and external metrics (queue length, requests per second) work the same way.'},
 {a:'dep',b:'pend',m:'3 new pods: Pending',mark:{pend:'warn'},h:'Not enough room',p:'The scheduler finds no node with enough unrequested CPU and memory, so the new pods wait in Pending.'},
 {a:'pend',b:'ca',m:'unschedulable pods',h:'Add nodes',p:'Cluster Autoscaler grows a node group, or Karpenter launches a node sized for the waiting pods. This takes minutes, not seconds, so keep some headroom.'},
 {a:'ca',b:'pend',m:'new node ready',mark:{pend:''},h:'Pods scheduled',p:'The pods start, pass readiness and join the Service.'},
 {a:'hpa',b:'dep',m:'scale down, slowly',h:'Shrink cautiously',p:'Scale-down waits through a 5-minute stabilization window by default to avoid flapping. To make pods bigger instead of more numerous, use the Vertical Pod Autoscaler; in-place resize (GA in 1.35) can change CPU and memory without restarting the pod.'}
 ]},
kapi:{
 nodes:{user:{x:8,y:40,w:150,h:58,t:'kubectl',s:'ana@corp'},authn:{x:180,y:40,w:150,h:58,t:'1. Authenticate',s:'cert, OIDC, token'},authz:{x:352,y:40,w:150,h:58,t:'2. Authorize',s:'RBAC'},adm:{x:524,y:40,w:180,h:58,t:'3. Admission',s:'mutate, then validate'},rbac:{x:180,y:180,w:150,h:58,t:'RBAC rules',s:'Role + RoleBinding'},policy:{x:352,y:330,w:150,h:62,t:'Policies',s:'Pod Security, CEL'},etcd:{x:524,y:330,w:180,h:62,t:'etcd',s:'persisted state'}},
 steps:[
 {ph:'What every API request goes through'},
 {a:'user',b:'authn',m:'apply deploy.yaml',h:'Who are you?',p:'The API server accepts client certificates, bearer tokens, OIDC tokens from your identity provider, and ServiceAccount tokens for pods. Kubernetes has no user objects; identity comes only from these credentials.'},
 {a:'authn',b:'authz',m:'user=ana, groups=[dev]',h:'Identity established',p:'From here on, only the username and groups matter.'},
 {a:'authz',b:'rbac',m:'create deployments in shop?',h:'RBAC check',p:'A Role lists verbs on resources in one namespace; a RoleBinding grants it to users, groups or ServiceAccounts. ClusterRoles cover cluster-wide resources. Everything is denied unless some binding allows it; there are no deny rules.'},
 {a:'rbac',b:'authz',m:'allowed by RoleBinding dev-edit',h:'Allowed',p:'kubectl auth can-i create deployments -n shop --as ana asks the same question by hand.'},
 {a:'authz',b:'adm',m:'authorized request',h:'Admission control',p:'Mutating admission runs first (defaults, sidecar injection), then schema validation, then validating admission.'},
 {a:'adm',b:'policy',m:'check pod security',h:'Policy checks',p:'Pod Security Admission enforces the restricted, baseline or privileged profile per namespace. ValidatingAdmissionPolicy (CEL rules, GA since 1.30) and webhooks such as Kyverno or OPA Gatekeeper add your own rules.'},
 {a:'policy',b:'adm',m:'denied: may run as root',mark:{policy:'bad'},h:'Violations are rejected',p:'The restricted profile requires runAsNonRoot, allowPrivilegeEscalation: false, all capabilities dropped and a RuntimeDefault seccomp profile.'},
 {a:'adm',b:'etcd',m:'store the fixed manifest',mark:{policy:''},h:'Only then is it stored',p:'With a proper securityContext the request passes, the object is written to etcd, and the controllers from the overview chapter take over.'}
 ]},
pwstore:{
 zones:[{x:205,y:12,w:180,h:416,t:'Server'},{x:455,y:12,w:257,h:416,t:'Supporting stores'}],
 nodes:{user:{x:8,y:190,w:150,h:62,t:'Sign-up form',s:'the user'},app:{x:220,y:190,w:150,h:62,t:'Auth service',s:'hash + verify'},breach:{x:470,y:44,w:190,h:56,t:'Breached passwords',s:'k-anonymity range API'},users:{x:470,y:136,w:190,h:56,t:'Users table',s:'PHC hash strings'},limiter:{x:470,y:228,w:190,h:56,t:'Rate limiter',s:'per account + per IP'},pepper:{x:470,y:320,w:190,h:56,t:'Secrets vault',s:'pepper key'}},
 steps:[
 {ph:'Choosing a password'},
 {a:'user',b:'app',m:'new password, 15+ chars',h:'Length beats complexity',p:'NIST SP 800-63B-4 (final, 2025): at least 15 characters when the password is the only factor, at least 8 when it is part of MFA, allow at least 64, impose no composition rules, no scheduled forced changes, and allow paste so password managers work.'},
 {a:'app',b:'breach',m:'first 5 hex of SHA-1',h:'Screen against breached passwords',p:'NIST requires a blocklist of common and compromised passwords. A k-anonymity range query (as Have I Been Pwned offers) sends only a 5-character hash prefix and compares the returned suffixes locally, so the password never leaves the server.'},
 {a:'breach',b:'app',m:'~800 suffixes, no match',h:'Not found: accept it',p:'If the full hash had appeared, the sign-up would be refused with advice to pick something else.'},
 {a:'app',b:'pepper',m:'fetch pepper (optional)',h:'Optional pepper',p:'A pepper is a secret key kept outside the database, in a vault or HSM, and mixed in with an HMAC. A stolen database alone is then useless. It is optional because rotating it is awkward.'},
 {a:'app',b:'users',m:'$argon2id$v=19$m=19456,t=2,p=1$…',h:'Store a self-describing hash',p:'The PHC string records algorithm, parameters, salt and hash together, so settings can change row by row. OWASP minimum for Argon2id is 19 MiB of memory, 2 iterations, parallelism 1. Then scrypt; PBKDF2-HMAC-SHA256 at 600,000 iterations where FIPS is required; bcrypt only for legacy systems.'},
 {ph:'Logging in'},
 {a:'user',b:'app',m:'email + password',h:'A login attempt',p:'The same endpoint will also see credential-stuffing bots replaying leaked passwords from other sites.'},
 {a:'app',b:'limiter',m:'attempts for ana / this IP?',h:'Throttle guessing',p:'Limit attempts per account and per IP with backoff or a challenge. NIST caps consecutive failures at 100 before an account must be locked. Hard lockouts after a few tries let anyone lock out a victim.'},
 {a:'app',b:'users',m:'fetch hash for ana',h:'Verify in constant time',p:'Re-hash the submitted password with the stored salt and parameters and compare in constant time. Return the same error for an unknown email and a wrong password, and hash a dummy value for unknown emails so response times match.'},
 {a:'app',b:'users',m:'rehash with current params',h:'Upgrade on login',p:'If the row uses older settings (PBKDF2, or a lower cost), re-hash it now while the plaintext is in memory. Hashes migrate as users log in, with no forced resets.'}
 ]},
passkeys:{
 zones:[{x:8,y:12,w:444,h:416,t:'Your device'},{x:526,y:12,w:186,h:416,t:'Server'}],
 nodes:{auth:{x:20,y:180,w:160,h:66,t:'Authenticator',s:'phone, laptop, key'},br:{x:285,y:180,w:150,h:66,t:'Browser',s:'WebAuthn API'},rp:{x:540,y:64,w:160,h:62,t:'Relying party',s:'your server'},db:{x:540,y:310,w:160,h:62,t:'Credential store',s:'public keys only'}},
 steps:[
 {ph:'Registering a passkey'},
 {a:'br',b:'rp',m:'start registration',h:'Ask for options',p:'A signed-in user (or a new one) chooses to create a passkey.'},
 {a:'rp',b:'br',m:'challenge, rp.id, user.id',h:'Server sends a challenge',p:'Options include a random single-use challenge, the relying party ID (your domain), a user handle, accepted algorithms, and existing credential IDs to avoid duplicates.'},
 {a:'br',b:'auth',m:'create(): rpIdHash + clientDataHash',h:'A key pair is born',p:'The user unlocks the authenticator with a fingerprint, face or PIN. It makes a new key pair scoped to this rpId. The private key never leaves the device, or the passkey provider’s end-to-end encrypted sync.'},
 {a:'auth',b:'br',m:'public key + signed authData',h:'Public half comes back',p:'authData carries the rpId hash, user-presence and user-verification flags, a signature counter and the public key.'},
 {a:'br',b:'rp',m:'registration response',h:'Server verifies',p:'Check the challenge, the origin recorded in clientDataJSON, the rpId hash and the flags. Then store the credential ID and public key.'},
 {a:'rp',b:'db',m:'credential ID + public key',h:'Store only public data',p:'A breach of this table leaks nothing an attacker can log in with.'},
 {ph:'Signing in'},
 {a:'rp',b:'br',m:'fresh challenge',h:'New challenge every time',p:'Replay is pointless: an old signature covers an old challenge.'},
 {a:'br',b:'auth',m:'get(): sign challenge',h:'Phishing-resistant by design',p:'The browser passes the origin it actually sees. On a look-alike domain the rpId does not match, so the passkey is never offered. The user cannot be tricked into using it there.'},
 {a:'auth',b:'br',m:'signature',h:'The key signs',p:'The signature covers authData and the hash of clientDataJSON (challenge + origin).'},
 {a:'br',b:'rp',m:'assertion',h:'Verify with the stored public key',p:'Check signature, challenge, origin, rpId hash and flags. Synced passkeys usually report a counter of 0, so counter checks only help with hardware keys. No shared secret ever travelled.'}
 ]},
csrf:{
 zones:[{x:8,y:12,w:184,h:416,t:'Attacker'},{x:270,y:12,w:180,h:416,t:'User’s browser'},{x:526,y:12,w:186,h:416,t:'Your site'}],
 nodes:{evil:{x:20,y:50,w:160,h:62,t:'evil.example',s:'attacker’s page'},br:{x:285,y:190,w:150,h:62,t:'Browser',s:'logged in to bank'},bank:{x:540,y:190,w:160,h:62,t:'bank.example',s:'your app'},check:{x:540,y:340,w:160,h:62,t:'CSRF check',s:'token + Origin'}},
 steps:[
 {ph:'The attack'},
 {a:'evil',b:'br',m:'hidden form auto-submits',h:'A page on another site',p:'The user, still signed in to bank.example in another tab, opens the attacker’s page. It contains a hidden form that posts to bank.example/transfer.'},
 {a:'br',b:'bank',m:'POST /transfer + cookie',mark:{bank:'bad'},h:'The browser adds the cookie',p:'Cookies were traditionally sent with every request to their site, whichever page triggered it. The server sees a valid session and moves the money. That is cross-site request forgery.'},
 {ph:'Defence 1: SameSite cookies'},
 {a:'br',b:'bank',m:'POST /transfer, no cookie',mark:{bank:''},h:'SameSite withholds the cookie',p:'With SameSite=Lax or Strict the cookie is not sent on cross-site POSTs, so the forged request arrives anonymous. Chrome and Edge treat unset cookies as Lax, but set it explicitly. Lax still sends on top-level GET navigations, so GETs must never change state.'},
 {ph:'Defence 2: tokens and origin checks'},
 {a:'bank',b:'br',m:'form with csrf_token',h:'Synchronizer token',p:'Your own pages embed a random token tied to the session. Another site cannot read it, because the same-origin policy blocks it from reading your pages.'},
 {a:'br',b:'bank',m:'POST + cookie + csrf_token',h:'A genuine request',p:'Your page submits the form with the token in a hidden field or header.'},
 {a:'bank',b:'check',m:'token ok? Origin ok?',h:'Check before acting',p:'Compare the token with the session, and check the Origin or Sec-Fetch-Site header names your own site. The forged request lacks the token and gets 403. Token-in-header APIs (Bearer) are not exposed to CSRF at all, because browsers never attach them automatically.'}
 ]},
jwtverify:{
 zones:[{x:8,y:276,w:704,h:152,t:'After the signature',end:1}],
 nodes:{tok:{x:8,y:30,w:150,h:58,t:'Incoming token',s:'Bearer eyJ…'},parse:{x:180,y:30,w:150,h:58,t:'1. Parse',s:'3 base64url parts'},alg:{x:352,y:30,w:150,h:58,t:'2. Pin algorithm',s:'allow RS256 only'},kid:{x:524,y:30,w:180,h:58,t:'3. Find key',s:'kid → key'},jwks:{x:524,y:150,w:180,h:58,t:'JWKS cache',s:'refetch on unknown kid'},sig:{x:524,y:320,w:180,h:62,t:'4. Signature',s:'verify bytes as sent'},claims:{x:352,y:320,w:150,h:62,t:'5. Claims',s:'iss aud exp typ'},authz:{x:180,y:320,w:150,h:62,t:'6. Authorize',s:'scope, roles, object'},handler:{x:8,y:320,w:150,h:62,t:'Handler',s:'runs the request'}},
 steps:[
 {ph:'Verifying an access token, check by check'},
 {a:'tok',b:'parse',m:'header.payload.sig',h:'Split and decode',p:'A signed JWT has exactly three dot-separated parts. Reject anything else (an encrypted JWE has five), cap the size, and base64url-decode the header and payload.'},
 {a:'parse',b:'alg',m:'alg RS256 · kid k2',h:'Pin the algorithm',p:'Compare the header’s alg with an allowlist configured on the server. Never let the token choose. The classic attacks, alg none and RS256-to-HS256 confusion, both come from trusting this field (RFC 8725).'},
 {a:'alg',b:'kid',m:'kid = k2',h:'Pick the key by its ID',p:'kid says which of the issuer’s keys signed the token, which is what makes key rotation possible.'},
 {a:'kid',b:'jwks',m:'k2 cached?',h:'Look in the JWKS cache',p:'Keys come from the issuer’s jwks_uri and are cached. An unknown kid triggers one rate-limited refetch, to pick up a newly rotated key.'},
 {a:'jwks',b:'sig',m:'RSA public key k2',h:'Verify the signature',p:'Verify over the base64url header and payload exactly as received, never re-encoded.'},
 {a:'sig',b:'claims',m:'signature valid',h:'Validate the claims',p:'iss equals the expected issuer; aud includes this API; exp is in the future and nbf has passed, allowing about a minute of clock skew; typ is at+jwt (RFC 9068), so an ID token cannot be replayed as an access token.'},
 {a:'claims',b:'authz',m:'sub 42 · scope orders:read',h:'Only now, authorize',p:'A valid token proves who is calling, not that they may do this. Check scopes or roles for the endpoint, and ownership of the object being touched.'},
 {a:'authz',b:'handler',m:'allowed',h:'Run the request',p:'Pass the verified claims along. Don’t re-parse the raw token further down the stack.'},
 {ph:'Attack: algorithm confusion'},
 {a:'tok',b:'parse',m:'forged: alg HS256, role admin',h:'A forged token',p:'The attacker downloads the server’s RSA public key (it is public) and uses its bytes as an HMAC secret to sign a token claiming role admin with alg HS256.'},
 {a:'parse',b:'alg',m:'alg HS256',mark:{alg:'bad'},h:'Stopped at the allowlist',p:'A naive library would compute HMAC with that public key, find a match, and accept the token. Pinning RS256 rejects it before any key is used. The same pin stops alg none.'}
 ]},
jwtrotate:{
 zones:[{x:8,y:12,w:444,h:416,t:'Identity provider'},{x:526,y:12,w:186,h:416,t:'APIs'}],
 nodes:{issuer:{x:20,y:180,w:160,h:66,t:'Auth server',s:'private keys k1, k2'},jwks:{x:285,y:180,w:150,h:66,t:'JWKS endpoint',s:'public k1 + k2'},api:{x:540,y:64,w:160,h:62,t:'Orders API',s:'JWKS cache'},api2:{x:540,y:300,w:160,h:62,t:'Billing API',s:'JWKS cache'}},
 steps:[
 {ph:'Rotating signing keys without downtime'},
 {a:'issuer',b:'jwks',m:'publish k2, keep signing k1',h:'Publish the new key first',p:'Add k2’s public key to the JWKS next to k1. Tokens are still signed with k1.'},
 {a:'api',b:'jwks',m:'refresh cache',also:[['api2','jwks','refresh cache']],h:'Let caches learn k2',p:'Wait at least as long as the APIs cache the JWKS (its Cache-Control max-age), so every verifier knows k2 before any token uses it.'},
 {a:'issuer',b:'api',m:'token with kid k2',h:'Switch signing to k2',p:'New tokens carry kid k2. Tokens signed with k1 still verify, because k1 is still published.'},
 {a:'api2',b:'jwks',m:'unknown kid: refetch once',h:'Self-healing caches',p:'If a token names a kid that is not cached, refetch the JWKS once, rate-limited, before rejecting. That covers APIs whose cache missed the overlap.'},
 {a:'issuer',b:'jwks',m:'remove k1',h:'Retire the old key',p:'After the longest-lived k1 token has expired, drop k1. In an emergency (a leaked key) remove it at once and accept that sessions signed with it will fail.'}
 ]},
refreshrot:{
 zones:[{x:8,y:12,w:184,h:416,t:'Clients'},{x:285,y:12,w:427,h:416,t:'Authorization server'}],
 nodes:{app:{x:20,y:60,w:160,h:62,t:'Legitimate app',s:'holds RT1'},thief:{x:20,y:320,w:160,h:62,t:'Attacker',s:'copied RT1'},as:{x:300,y:190,w:160,h:62,t:'Token endpoint',s:'rotates on use'},fam:{x:540,y:190,w:160,h:62,t:'Token family',s:'RT1 → RT2 → …'}},
 steps:[
 {ph:'Rotation'},
 {a:'app',b:'as',m:'refresh with RT1',h:'Use the refresh token',p:'The access token expired, so the app trades its refresh token for a new one.'},
 {a:'as',b:'fam',m:'RT1 used → issue RT2',h:'Rotate on every use',p:'Every refresh returns a new refresh token and marks the old one used. All tokens descended from one login share a family ID.'},
 {a:'as',b:'app',m:'new access token + RT2',h:'App keeps going',p:'The app stores RT2 and forgets RT1.'},
 {ph:'Theft detected'},
 {a:'thief',b:'as',m:'refresh with RT1',mark:{thief:'bad'},h:'Someone replays RT1',p:'RT1 was copied earlier, through XSS, malware or a leaked log, and is now presented a second time.'},
 {a:'as',b:'fam',m:'RT1 already used!',mark:{fam:'bad'},h:'Reuse detected',p:'The server cannot tell which caller is genuine, so it revokes the whole family, RT2 included.'},
 {a:'as',b:'thief',m:'invalid_grant',h:'Attacker locked out',p:'The stolen token is worthless from now on.'},
 {a:'app',b:'as',m:'refresh with RT2',mark:{app:'warn'},h:'User signs in again',p:'The genuine app is cut off too and must re-authenticate: a small price for containing a theft. RFC 9700 requires refresh tokens for public clients to be either sender-constrained (DPoP or mTLS) or rotated with reuse detection like this.'}
 ]},
clientcred:{
 zones:[{x:8,y:12,w:184,h:416,t:'Your service'},{x:285,y:12,w:180,h:416,t:'Identity'},{x:526,y:12,w:186,h:416,t:'Other service'}],
 nodes:{svc:{x:20,y:190,w:160,h:62,t:'Billing service',s:'confidential client'},vault:{x:300,y:330,w:150,h:62,t:'Credential',s:'key, cert or workload ID'},as:{x:300,y:50,w:150,h:62,t:'Authorization server',s:'token endpoint'},api:{x:540,y:190,w:160,h:62,t:'Invoices API',s:'resource server'}},
 steps:[
 {ph:'Machine to machine, no user'},
 {a:'svc',b:'vault',m:'load credential',h:'The service is the client',p:'No person is involved; the service authenticates as itself. Prefer private_key_jwt or mutual TLS (RFC 8705) over a shared client secret, and on Kubernetes or a cloud platform use workload identity instead of stored secrets.'},
 {a:'svc',b:'as',m:'grant_type=client_credentials',h:'Ask for a token',p:'The request names the scopes needed, such as invoices.read, and proves the client’s identity.'},
 {a:'as',b:'svc',m:'access token, 5 minutes',h:'Short-lived, no refresh token',p:'There is no refresh token in this grant: when the token nears expiry the service simply asks again. Cache it until then rather than requesting one per call.'},
 {a:'svc',b:'api',m:'GET /invoices  Bearer …',h:'Call the API',p:'The API validates the token’s audience and scope, and records the client_id as the actor in its logs.'},
 {a:'api',b:'svc',m:'200 OK',h:'Least privilege per service',p:'Give each service its own client and only the scopes it needs, so one compromised service cannot reach everything.'}
 ]},
device:{
 zones:[{x:8,y:12,w:184,h:416,t:'Living room'},{x:270,y:12,w:180,h:416,t:'Second device'},{x:526,y:12,w:186,h:416,t:'Provider'}],
 nodes:{tv:{x:20,y:180,w:160,h:66,t:'Smart TV app',s:'no keyboard'},phone:{x:285,y:330,w:150,h:62,t:'Your phone',s:'any browser'},as:{x:540,y:180,w:160,h:66,t:'Authorization server',s:'device + token endpoints'}},
 steps:[
 {ph:'Signing in on a TV or CLI'},
 {a:'tv',b:'as',m:'POST /device_authorization',h:'Ask for codes',p:'Typing a password with a remote is miserable, so the device asks the provider to start a device authorization (RFC 8628).'},
 {a:'as',b:'tv',m:'device_code + user_code WDJB-MJHT',h:'Two codes',p:'device_code is secret and stays on the TV. user_code is short and meant for a human. The response also carries verification_uri, expires_in and a polling interval.'},
 {a:'tv',b:'as',m:'poll with device_code',h:'Poll politely',p:'The TV shows the code (often with a QR code) and polls every interval seconds, 5 by default. The answer is authorization_pending until the user acts; slow_down means wait 5 seconds longer from now on.'},
 {a:'phone',b:'as',m:'enter code, sign in, approve',h:'Approve on another device',p:'On the phone the user opens the verification URL, signs in with full MFA, checks that the code matches the TV, and approves.'},
 {a:'tv',b:'as',m:'poll with device_code',h:'The next poll succeeds',p:'The provider now links the approval to the device_code.'},
 {a:'as',b:'tv',m:'access + refresh token',h:'Signed in, with one known risk',p:'Device-code phishing: an attacker starts a flow and persuades a victim to enter the code. Show which device and app is asking on the approval screen, and keep codes short-lived.'}
 ]},
bff:{
 zones:[{x:8,y:12,w:184,h:416,t:'Browser'},{x:270,y:12,w:180,h:416,t:'Your backend'},{x:526,y:12,w:186,h:416,t:'Provider + APIs'}],
 nodes:{spa:{x:20,y:180,w:160,h:66,t:'Single-page app',s:'holds no tokens'},bff:{x:285,y:180,w:150,h:66,t:'BFF',s:'same-site backend'},as:{x:540,y:60,w:160,h:62,t:'Authorization server',s:'issues tokens'},api:{x:540,y:300,w:160,h:62,t:'Orders API',s:'resource server'}},
 steps:[
 {ph:'Keeping tokens out of JavaScript'},
 {a:'spa',b:'bff',m:'GET /login',h:'Log in through your backend',p:'The SPA sends the user to its own backend-for-frontend instead of running OAuth in the browser.'},
 {a:'bff',b:'as',m:'auth code + PKCE + secret',h:'The backend runs the flow',p:'The browser still visits the provider to sign in, but the code comes back to the BFF, which exchanges it as a confidential client with its own credentials.'},
 {a:'as',b:'bff',m:'access + refresh tokens',h:'Tokens stay server-side',p:'The BFF keeps the tokens in its session store and refreshes them itself.'},
 {a:'bff',b:'spa',m:'Set-Cookie: __Host-sid; HttpOnly',h:'The browser gets only a cookie',p:'A __Host- prefixed, HttpOnly, Secure, SameSite cookie: JavaScript cannot read it, and other sites cannot send it.'},
 {a:'spa',b:'bff',m:'GET /api/orders + cookie',h:'API calls go through the BFF',p:'Malicious script injected into the page could still make calls while the page is open, but it cannot steal a token to use elsewhere or later.'},
 {a:'bff',b:'api',m:'Bearer access token',h:'The BFF attaches the token',p:'The BFF proxies the call and adds the access token on the way out.'},
 {a:'api',b:'bff',m:'orders JSON',h:'The recommended pattern',p:'RFC 10017, OAuth 2.0 for Browser-Based Applications (a Best Current Practice, August 2026), presents its patterns in decreasing order of security with the BFF first, ahead of a token-mediating backend and of tokens held in the browser.'}
 ]},
dpop:{
 zones:[{x:8,y:12,w:184,h:416,t:'Client'},{x:270,y:12,w:180,h:416,t:'Network'},{x:526,y:12,w:186,h:416,t:'Servers'}],
 nodes:{client:{x:20,y:180,w:160,h:66,t:'Client',s:'holds DPoP key pair'},thief:{x:285,y:330,w:150,h:62,t:'Attacker',s:'copied the token'},as:{x:540,y:60,w:160,h:62,t:'Authorization server',s:'binds tokens'},rs:{x:540,y:300,w:160,h:62,t:'Resource server',s:'checks proofs'}},
 steps:[
 {ph:'Bearer tokens versus proof of possession'},
 {a:'client',b:'as',m:'token request + DPoP proof',h:'Prove you hold a key',p:'The client makes a key pair. Each request carries a DPoP header: a small JWT signed with the private key, containing the public key, the HTTP method and URL, a timestamp and a unique ID (RFC 9449).'},
 {a:'as',b:'client',m:'token bound to key (cnf.jkt)',h:'The token is bound to that key',p:'The access token records the thumbprint of the client’s public key.'},
 {a:'client',b:'rs',m:'DPoP token + fresh proof',h:'Every call carries a new proof',p:'The proof also includes ath, a hash of the access token. The server checks the signature, method and URL, freshness, that the ID has not been seen, and that the key thumbprint matches the token.'},
 {a:'rs',b:'client',m:'200 OK',h:'Accepted',p:'Only the holder of the private key could have produced that proof.'},
 {a:'thief',b:'rs',m:'stolen token, no key',mark:{thief:'bad'},h:'A stolen token is useless',p:'A plain bearer token works for whoever holds it. A DPoP-bound token also needs a proof signed by the client’s private key, which the attacker does not have.'},
 {a:'rs',b:'thief',m:'401 invalid_dpop_proof',h:'Rejected',p:'Mutual-TLS-bound tokens (RFC 8705) achieve the same at the TLS layer; DPoP works at the application layer, so it also suits SPAs and mobile apps.'}
 ]},
oidcdisc:{
 zones:[{x:8,y:12,w:184,h:416,t:'Your app'},{x:526,y:12,w:186,h:416,t:'OpenID provider'}],
 nodes:{app:{x:20,y:190,w:160,h:62,t:'Your app',s:'OIDC library'},val:{x:285,y:330,w:150,h:62,t:'Validator',s:'your checks'},disc:{x:540,y:44,w:160,h:56,t:'Discovery',s:'.well-known/openid-…'},jwks:{x:540,y:136,w:160,h:56,t:'JWKS',s:'signing keys'},token:{x:540,y:228,w:160,h:56,t:'Token endpoint',s:'code → tokens'},ui:{x:540,y:320,w:160,h:56,t:'UserInfo',s:'profile claims'}},
 steps:[
 {ph:'Self-configuring clients'},
 {a:'app',b:'disc',m:'GET openid-configuration',h:'Discovery',p:'From the issuer URL alone, a library fetches /.well-known/openid-configuration: issuer, authorization, token, userinfo and end-session endpoints, jwks_uri, and supported scopes and algorithms.'},
 {a:'disc',b:'app',m:'issuer, endpoints, jwks_uri',h:'Configuration in one request',p:'Keep the issuer value: every ID token must name exactly this issuer.'},
 {a:'app',b:'jwks',m:'GET jwks_uri',h:'Fetch and cache keys',p:'Cache the keys, refetch on an unknown kid, as with any JWT.'},
 {a:'app',b:'token',m:'code + code_verifier',h:'Exchange the code',p:'After the browser round trip (previous chapter), the server exchanges the authorization code with PKCE.'},
 {a:'token',b:'app',m:'id_token + access_token',h:'Receive the ID token',p:'Optionally also a refresh token, if offline_access was requested and allowed.'},
 {a:'app',b:'val',m:'run every check',h:'Validate it every time',p:'Signature with an allowlisted algorithm and a JWKS key; iss equals the discovered issuer exactly; aud contains your client_id (and azp is you, if there are several audiences); exp in the future; nonce equals the value stored in the user’s session.'},
 {a:'val',b:'app',m:'iss + sub = user',h:'Key users by iss + sub',p:'sub is stable and unique per issuer. Email can change or be reassigned, so it must never be the primary key.'},
 {a:'app',b:'ui',m:'Bearer access token',h:'Optional: more profile',p:'If you need claims not in the ID token, call UserInfo with the access token. Its sub must match the ID token’s.'}
 ]},
oidclogout:{
 zones:[{x:8,y:12,w:184,h:416,t:'User side'},{x:526,y:12,w:186,h:416,t:'Provider and other apps'}],
 nodes:{br:{x:20,y:60,w:160,h:62,t:'Browser',s:'the user'},app1:{x:20,y:320,w:160,h:62,t:'App A',s:'relying party'},op:{x:540,y:60,w:160,h:62,t:'OpenID provider',s:'SSO session sid 7f'},app2:{x:540,y:320,w:160,h:62,t:'App B',s:'another RP'}},
 steps:[
 {ph:'RP-initiated logout'},
 {a:'br',b:'app1',m:'click Log out',h:'User logs out of App A',p:'Deleting App A’s own session is not enough: the provider’s session would sign the user straight back in.'},
 {a:'app1',b:'br',m:'302 to end_session_endpoint',h:'Clear locally, then visit the provider',p:'App A deletes its session and redirects with id_token_hint and a registered post_logout_redirect_uri (OpenID Connect RP-Initiated Logout).'},
 {a:'br',b:'op',m:'end session',h:'Provider ends the SSO session',p:'The provider may ask the user to confirm, then deletes its session sid 7f.'},
 {ph:'Back-channel logout'},
 {a:'op',b:'app2',m:'POST logout_token',h:'Tell the other apps directly',p:'A server-to-server POST to App B’s registered backchannel_logout_uri carrying a logout token: a JWT with iss, aud, iat, jti, sid and/or sub, and an events claim naming the back-channel logout event. It must not contain a nonce.'},
 {a:'app2',b:'op',m:'200 OK',h:'App B ends matching sessions',p:'App B validates the token like an ID token, then deletes every local session with that sid. Unlike front-channel logout, which uses hidden iframes, this works even when third-party cookies are blocked or the browser is closed.'},
 {a:'op',b:'br',m:'302 to post_logout_redirect_uri',h:'Logged out everywhere',p:'The user lands back on App A’s signed-out page.'}
 ]},
linking:{
 zones:[{x:8,y:12,w:184,h:416,t:'Attacker'},{x:270,y:12,w:180,h:416,t:'Some identity provider'},{x:526,y:12,w:186,h:416,t:'Your app'}],
 nodes:{att:{x:20,y:190,w:160,h:62,t:'Attacker',s:'browser'},idpx:{x:285,y:60,w:150,h:62,t:'Identity provider',s:'lax about email'},app:{x:540,y:190,w:160,h:62,t:'Your app',s:'links by email'},acct:{x:540,y:340,w:160,h:62,t:'Victim’s account',s:'victim@corp.com'}},
 steps:[
 {ph:'Linking accounts by email: the trap'},
 {a:'att',b:'idpx',m:'sign up as victim@corp.com',h:'The attacker claims an email',p:'Some providers let users set an email without verifying it, or recycle addresses after accounts are deleted.'},
 {a:'idpx',b:'app',m:'ID token: email victim@corp.com',h:'The app trusts the email claim',p:'email_verified may even be false, or the issuer may not be authoritative for corp.com, but the app only reads email.'},
 {a:'app',b:'acct',m:'merge into existing account',mark:{acct:'bad'},h:'Account takeover',p:'victim@corp.com already has an account (password or another provider), so the app links the new login to it. The attacker is now inside the victim’s account.'},
 {ph:'The fix'},
 {a:'idpx',b:'app',m:'identity = iss + sub',mark:{acct:''},h:'Identify by issuer and subject',p:'Keep a table of external identities (iss, sub) mapped to users. A new (iss, sub) is a new identity, whatever email it claims.'},
 {a:'app',b:'att',m:'log in first to link',h:'Link only from a signed-in session',p:'Attach an external identity to an existing account only when the user is already signed in to that account, or completes a confirmation sent to the address. Never merge silently on a matching email.'}
 ]},
keycloak:{
 zones:[{x:8,y:12,w:184,h:416,t:'Service provider'},{x:270,y:12,w:180,h:416,t:'Ana’s browser'},{x:526,y:12,w:186,h:416,t:'Keycloak (IdP)'}],
 nodes:{app:{x:20,y:200,w:160,h:66,t:'Spring Boot app',s:'localhost:8081'},br:{x:285,y:200,w:150,h:66,t:'Browser',s:'Ana'},kc:{x:540,y:120,w:160,h:62,t:'Keycloak',s:'realm educateme'},kcusers:{x:540,y:330,w:160,h:62,t:'Users + mappers',s:'ana, email, roles'}},
 deco:'<path class="deco" d="M100 200V152H540"/><text class="decot" x="110" y="144">metadata-uri: /realms/educateme/protocol/saml/descriptor</text>',
 steps:[
 {ph:'Ana opens the app'},
 {a:'br',b:'app',m:'GET localhost:8081/',h:'No session yet',p:'Spring Security’s saml2Login filter sees an unauthenticated request. At startup it already loaded Keycloak’s certificate and SSO URL from the metadata URL (dashed line).'},
 {a:'app',b:'br',m:'302 + SAMLRequest',h:'AuthnRequest to Keycloak',p:'Issuer is the SP entity ID, …/saml2/service-provider-metadata/keycloak; AssertionConsumerServiceURL is …/login/saml2/sso/keycloak; the ID is random and remembered. It is deflated, base64-encoded and sent with the Redirect binding, signed if Keycloak requires client signatures.'},
 {a:'br',b:'kc',m:'GET …/protocol/saml?SAMLRequest=…',h:'Keycloak finds the client',p:'The Issuer must equal a SAML client’s Client ID exactly, and the ACS URL must match the configured POST binding URL or a valid redirect URI pattern. Otherwise Keycloak shows an invalid requester or redirect error.'},
 {a:'kc',b:'kcusers',m:'verify ana, run mappers',h:'Login and attribute mappers',p:'Ana signs in, with OTP if the realm requires it. Protocol mappers add attributes such as email and a role list to the assertion.'},
 {a:'kc',b:'br',m:'auto-POST: signed SAMLResponse',h:'A signed response',p:'Keycloak signs the document and/or assertion with the realm key (RSA-SHA256 by default), sets NameID in the configured format, and adds Conditions: Audience equals the entity ID, NotOnOrAfter a few minutes ahead.'},
 {a:'br',b:'app',m:'POST /login/saml2/sso/keycloak',h:'The ACS endpoint receives it',p:'A small script in the returned page submits the form automatically.'},
 {a:'app',b:'br',m:'JSESSIONID + 302 /',h:'Spring validates and signs Ana in',p:'OpenSAML checks the signature against the metadata certificate, then Destination, Audience, the time window with a little skew, and that InResponseTo equals the remembered ID. Then it builds an authenticated principal with the attributes.'}
 ]},
idpinit:{
 zones:[{x:8,y:12,w:184,h:416,t:'Service provider'},{x:270,y:12,w:180,h:416,t:'Browser'},{x:526,y:12,w:186,h:416,t:'Identity provider'}],
 nodes:{app:{x:20,y:180,w:160,h:66,t:'App',s:'ACS endpoint'},br:{x:285,y:180,w:150,h:66,t:'Browser',s:'the user'},kc:{x:540,y:180,w:160,h:66,t:'IdP portal',s:'app tiles'},att:{x:285,y:340,w:150,h:62,t:'Attacker',s:'captured a response'}},
 steps:[
 {ph:'IdP-initiated SSO'},
 {a:'br',b:'kc',m:'click the app’s tile',h:'Start from the portal',p:'Users often start from a dashboard of tiles in Okta, Entra ID or Keycloak’s account console.'},
 {a:'kc',b:'br',m:'unsolicited SAMLResponse',h:'A response nobody asked for',p:'There is no AuthnRequest, so the assertion has no InResponseTo the app can match against.'},
 {a:'br',b:'app',m:'POST to ACS',h:'The app accepts it',p:'The app can only check signature, audience, recipient, time window and whether it has already seen this assertion ID.'},
 {ph:'Why it is riskier'},
 {a:'att',b:'app',m:'replay a captured response',mark:{att:'bad'},h:'Replay and login CSRF',p:'A response leaked from logs, a proxy or a shared computer can be replayed within its validity window. An attacker can also post their own valid response into a victim’s browser, signing the victim into the attacker’s account.'},
 {a:'app',b:'att',m:'rejected: assertion ID seen',h:'Defences',p:'Keep assertions valid for minutes, remember assertion IDs until they expire and refuse repeats, and if you can, turn IdP-initiated login off and let tiles deep-link to the app so it starts an SP-initiated flow.'}
 ]},
xsw:{
 zones:[{x:8,y:12,w:184,h:416,t:'Attacker'},{x:270,y:12,w:180,h:416,t:'The XML document'},{x:526,y:12,w:186,h:416,t:'Service provider code'}],
 nodes:{att:{x:20,y:190,w:160,h:62,t:'Attacker',s:'has one valid login'},legit:{x:285,y:120,w:150,h:62,t:'Signed assertion',s:'ID=a1, user=attacker'},evil:{x:285,y:260,w:150,h:62,t:'Injected assertion',s:'no signature, admin'},sigchk:{x:540,y:60,w:160,h:62,t:'Signature check',s:'follows Reference #a1'},logic:{x:540,y:300,w:160,h:62,t:'Login logic',s:'reads an Assertion'}},
 steps:[
 {ph:'How signature wrapping works'},
 {a:'att',b:'legit',m:'keep the signed part',h:'Start from a genuine response',p:'The attacker signs in normally and keeps the validly signed assertion for their own account.'},
 {a:'att',b:'evil',m:'insert a forged assertion',h:'Wrap a forgery around it',p:'They add a new, unsigned assertion naming admin, and move the signed one somewhere it is still found by its ID, for example inside an extensions element.'},
 {a:'legit',b:'sigchk',m:'Reference URI=#a1: digest ok',h:'The signature check passes',p:'XML Signature locates what it signed by ID reference. The signed element is still intact, so the check succeeds wherever it now sits.'},
 {a:'evil',b:'logic',m:'first Assertion: admin',mark:{logic:'bad'},h:'The logic reads a different element',p:'The login code picks an assertion by position or XPath, not “the element the signature covered”. The two disagree and the attacker is admin. ruby-saml’s CVE-2024-45409 and the 2025 parser-differential bugs (CVE-2025-25291/25292) were variations on this.'},
 {ph:'Defences'},
 {a:'sigchk',b:'logic',m:'use only the verified node',mark:{logic:''},h:'Process exactly what was verified',p:'Hand the verified element itself to the business logic, reject documents with more than one assertion, validate against the schema, use one XML parser throughout, and keep the SAML library patched.'}
 ]},
opa:{
 zones:[{x:8,y:12,w:184,h:416,t:'Service'},{x:270,y:12,w:180,h:416,t:'Same pod'},{x:526,y:12,w:186,h:416,t:'Policy control plane'}],
 nodes:{svc:{x:20,y:190,w:160,h:62,t:'Orders service',s:'enforcement point'},opa:{x:285,y:190,w:150,h:62,t:'OPA sidecar',s:'decision point'},bundle:{x:540,y:44,w:160,h:58,t:'Bundle server',s:'policies + data'},git:{x:540,y:192,w:160,h:58,t:'Policy repo',s:'Rego + tests in git'},logs:{x:540,y:340,w:160,h:58,t:'Decision logs',s:'audit trail'}},
 steps:[
 {ph:'Policy as code with Open Policy Agent'},
 {a:'git',b:'bundle',m:'CI: opa test, build bundle',h:'Policies live in git',p:'Rego files are reviewed in pull requests, unit-tested with opa test, and built into a (signed) bundle.'},
 {a:'bundle',b:'opa',m:'download bundle',h:'Distribute to every OPA',p:'OPA runs beside each service and polls the bundle server, so decisions are local, fast and keep working if the control plane is briefly down.'},
 {a:'svc',b:'opa',m:'input: user, action, resource',h:'Ask with structured input',p:'The service POSTs JSON input to /v1/data/orders/allow: who is asking (from the verified token), the action, and the resource’s attributes.'},
 {a:'opa',b:'svc',m:'{"result": false}',h:'Default deny',p:'allow starts false; only a matching rule makes it true. The service enforces the answer.'},
 {a:'opa',b:'logs',m:'decision log',h:'Every decision recorded',p:'Input, policy version and result are shipped for audit, so “why was this allowed?” has an answer.'}
 ]},
rebac:{
 zones:[{x:8,y:276,w:704,h:152,t:'Stored relationship tuples',end:1}],
 nodes:{q:{x:20,y:40,w:160,h:62,t:'Docs service',s:'can ana view plan?'},fga:{x:285,y:40,w:150,h:62,t:'OpenFGA',s:'walks the graph'},doc:{x:540,y:160,w:160,h:62,t:'document:plan',s:'parent: folder q3'},folder:{x:540,y:330,w:160,h:62,t:'folder:q3',s:'editors: sales members'},group:{x:285,y:330,w:150,h:62,t:'group:sales',s:'members: ana'},ana:{x:20,y:330,w:160,h:62,t:'user:ana',s:'the requester'}},
 steps:[
 {ph:'Relationship-based access, Zanzibar style'},
 {a:'q',b:'fga',m:'check(user:ana, viewer, document:plan)',h:'Ask about a relationship',p:'The question is a tuple: does user:ana have relation viewer on object document:plan?'},
 {a:'fga',b:'doc',m:'who can view plan?',h:'Read the model',p:'The model says a document’s viewers are its direct viewers, its editors, or viewers of its parent folder; a folder’s editors are also its viewers.'},
 {a:'doc',b:'folder',m:'parent = folder:q3',h:'Follow the parent',p:'The tuple (folder:q3, parent, document:plan) is stored, so look at the folder.'},
 {a:'folder',b:'group',m:'editor = group:sales#member',h:'Follow the group grant',p:'The folder was shared with everyone in the sales group, as a single tuple.'},
 {a:'group',b:'ana',m:'member = user:ana',h:'A path exists',p:'Ana is a member of sales, so she edits the folder, so she can view the document.'},
 {a:'fga',b:'q',m:'{"allowed": true}',h:'Allowed',p:'Sharing writes one tuple; checking walks the graph. Google’s Zanzibar paper (2019) describes this for Drive and YouTube; OpenFGA and SpiceDB are open-source implementations.'}
 ]},
bola:{
 zones:[{x:8,y:12,w:184,h:416,t:'Client'},{x:270,y:12,w:180,h:416,t:'Edge'},{x:526,y:12,w:186,h:416,t:'Service and data'}],
 nodes:{att:{x:20,y:190,w:160,h:62,t:'User 42',s:'valid token'},gw:{x:285,y:190,w:150,h:62,t:'API gateway',s:'token + scope'},svc:{x:540,y:60,w:160,h:62,t:'Orders service',s:'checks the object'},db:{x:540,y:330,w:160,h:62,t:'Database',s:'row-level security'}},
 steps:[
 {ph:'Broken object level authorization'},
 {a:'att',b:'gw',m:'GET /orders/1001 (own)',h:'A normal request',p:'User 42 views one of their own orders.'},
 {a:'att',b:'gw',m:'GET /orders/1002 (not theirs)',mark:{att:'warn'},h:'Change one number',p:'OWASP’s API Security Top 10 (2023) ranks this first: the token is valid and the scope orders:read is right, but the object belongs to someone else.'},
 {a:'gw',b:'svc',m:'token valid, scope ok',h:'The gateway cannot know',p:'Coarse checks at the edge see the token and the route, not who owns order 1002.'},
 {a:'svc',b:'db',m:'… WHERE id=1002 AND owner=42',h:'Check ownership in the service',p:'Every handler that takes an object ID must check the caller’s relationship to that object, ideally through one shared policy call rather than ad-hoc checks.'},
 {a:'db',b:'svc',m:'0 rows',h:'Defence in depth',p:'PostgreSQL row-level security can enforce owner or tenant filters even when application code forgets.'},
 {a:'svc',b:'att',m:'404 Not Found',h:'Don’t confirm it exists',p:'Answering 404 rather than 403 avoids telling the caller that order 1002 is real. Unguessable IDs (UUIDs) help, but are not a substitute for the check.'}
 ]},
sessions:{
 zones:[{x:215,y:12,w:180,h:416,t:'Server'},{x:505,y:12,w:207,h:416,t:'Storage'}],
 nodes:{br:{x:8,y:190,w:140,h:62,t:'Browser',s:'the user'},app:{x:230,y:190,w:150,h:62,t:'Web app',s:'login + routes'},users:{x:520,y:44,w:180,h:58,t:'Users table',s:'email, password hash'},sess:{x:520,y:192,w:180,h:58,t:'Session store',s:'sid → user, expiry'},perms:{x:520,y:340,w:180,h:58,t:'Permissions',s:'roles per user'}},
 steps:[
 {ph:'Authentication: who are you?'},
 {a:'br',b:'app',m:'POST /login',h:'Credentials arrive over TLS',p:'The browser sends email and password in the body of an HTTPS request. TLS keeps them unreadable on the wire.'},
 {a:'app',b:'users',m:'look up by email',h:'Fetch the stored hash',p:'The database never holds the password itself, only a slow, salted hash made with bcrypt, scrypt or Argon2.'},
 {a:'users',b:'app',m:'$argon2id$v=19$…',h:'Hash and compare',p:'The app hashes the submitted password with the stored salt and settings and compares. A match means authenticated. Deliberately slow hashing makes a stolen table very expensive to crack.'},
 {a:'app',b:'sess',m:'create sid=7f3a…',h:'Remember the login',p:'Rather than ask for the password on every request, the server creates a random, unguessable session ID and stores it with the user ID and an expiry.'},
 {a:'app',b:'br',m:'Set-Cookie: sid; HttpOnly; Secure',h:'Cookie handed back',p:'HttpOnly hides the cookie from JavaScript (limiting XSS damage), Secure keeps it to HTTPS, and SameSite stops most cross-site request forgery.'},
 {ph:'Authorization: what may you do?'},
 {a:'br',b:'app',m:'GET /admin + cookie',h:'Every request carries the cookie',p:'The browser attaches the cookie automatically to each request to this site.'},
 {a:'app',b:'sess',m:'sid → user 42',h:'Look up the session',p:'The server resolves the cookie to a user. Authentication is now done for this request.'},
 {a:'app',b:'perms',m:'may user 42 open /admin?',h:'Check permission',p:'A separate question: authentication proved who this is; authorization decides what they may do. User 42 has the role viewer.'},
 {a:'app',b:'br',m:'403 Forbidden',mark:{br:'bad'},h:'Known, but not allowed',p:'401 Unauthorized really means not authenticated: we don’t know who you are. 403 Forbidden means we know exactly who you are, and the answer is no.'},
 {ph:'Logging out'},
 {a:'app',b:'sess',m:'DELETE sid',mark:{br:''},h:'Logout is instant',p:'Deleting the session row revokes it everywhere at once. Easy revocation is the big strength of server-side sessions, and exactly what self-contained tokens give up.'}
 ]},
jwt:{
 zones:[{x:235,y:12,w:190,h:120,t:'Issuer'},{x:505,y:12,w:207,h:416,t:'APIs'}],
 nodes:{client:{x:8,y:170,w:150,h:62,t:'Client',s:'SPA or mobile app'},auth:{x:250,y:58,w:160,h:58,t:'Auth service',s:'signs with private key'},jwks:{x:520,y:58,w:180,h:58,t:'Public keys',s:'JWKS endpoint'},api1:{x:520,y:170,w:180,h:62,t:'Orders API',s:'verifies locally'},api2:{x:520,y:290,w:180,h:62,t:'Billing API',s:'verifies locally'}},
 deco:'<text class="jwt" x="20" y="392"><tspan class="j1">eyJhbGciOiJSUzI1NiJ9</tspan>.<tspan class="j2">eyJzdWIiOiI0MiIsInJvbGUi…</tspan>.<tspan class="j3">SflKxwRJSMeKKF2Q…</tspan></text><text class="decot" x="20" y="414">header  .  payload {sub: 42, role: editor, exp}  .  signature</text>',
 steps:[
 {ph:'Issuing a token'},
 {a:'client',b:'auth',m:'login (password + MFA)',h:'Authenticate once',p:'The user signs in to the auth service, the same checks as chapter 1.'},
 {a:'auth',b:'client',m:'access JWT + refresh token',h:'A signed, self-contained token',p:'A JWT is three base64url parts: a header naming the algorithm, a payload of claims (sub, role, iss, aud, exp), and a signature over both made with the auth service’s private key. Anyone can read it; only the issuer can create it. Signed is not encrypted, so never put secrets in it.'},
 {ph:'Using it'},
 {a:'client',b:'api1',m:'Authorization: Bearer eyJ…',h:'Sent with every API call',p:'The client keeps the token, ideally in memory, and adds it as a header. No cookie, no server-side session.'},
 {a:'jwks',b:'api1',m:'public key (cached)',h:'Verify without a database',p:'The API checks the signature with the issuer’s public key, fetched once and cached, then checks exp, iss and aud. No call to the auth service and no session lookup, which is why JWTs suit microservices.'},
 {a:'client',b:'api2',m:'same token',h:'Any service can verify',p:'Billing verifies the same token independently and reads the role claim to make its decision.'},
 {a:'api2',b:'client',m:'403: editors can’t see billing',h:'Claims drive authorization',p:'Because the role travels inside the token, each service can authorize without asking anyone. But it only knows what the token said when it was issued.'},
 {ph:'Expiry and revocation'},
 {a:'client',b:'api1',m:'expired token',mark:{api1:'warn'},h:'Short lifetimes',p:'Access tokens usually live 5 to 15 minutes. After exp the API answers 401 and the client must get a new one.'},
 {a:'client',b:'auth',m:'refresh token',mark:{api1:''},h:'Refresh quietly',p:'The longer-lived refresh token goes back to the auth service, which can check whether the user was disabled and should rotate the refresh token on every use.'},
 {a:'auth',b:'client',m:'new access JWT',h:'The revocation trade-off',p:'A stolen access token keeps working until it expires, because APIs don’t consult a central list. Mitigate with short lifetimes, refresh-token rotation, and a denylist of token IDs (jti) for emergencies.'}
 ]},
oauth:{
 zones:[{x:8,y:12,w:184,h:416,t:'Client app'},{x:270,y:12,w:180,h:416,t:'Your device'},{x:526,y:12,w:186,h:416,t:'PhotoCloud'}],
 nodes:{client:{x:20,y:180,w:160,h:66,t:'PrintShop',s:'OAuth client'},br:{x:285,y:180,w:150,h:66,t:'Browser',s:'you'},as:{x:540,y:64,w:160,h:62,t:'Authorization server',s:'login + consent'},rs:{x:540,y:300,w:160,h:62,t:'Photo API',s:'resource server'}},
 steps:[
 {ph:'Asking for permission'},
 {a:'br',b:'client',m:'Import from PhotoCloud',h:'An app wants your data',p:'PrintShop wants to read your photos stored at PhotoCloud. The old way was to hand PrintShop your PhotoCloud password. OAuth 2.0 exists so you never do that.'},
 {a:'client',b:'br',m:'302 to /authorize',h:'Redirect with a request',p:'The redirect carries client_id, redirect_uri, scope=photos.read, a random state value against CSRF, and a PKCE code_challenge: the hash of a secret verifier that PrintShop keeps.'},
 {a:'br',b:'as',m:'/authorize?scope=photos.read',h:'You sign in at the provider',p:'You log in on PhotoCloud’s own page. PrintShop never sees your PhotoCloud password.'},
 {a:'as',b:'br',m:'Allow photos.read?',h:'Consent',p:'Scopes limit what the app may do: read photos, not delete them or read your email. You approve exactly that.'},
 {a:'br',b:'client',m:'302 ?code=abc&state=…',h:'A one-time code comes back',p:'The browser is sent back to PrintShop with an authorization code. It is short-lived, single-use and worthless on its own. PrintShop checks that state matches.'},
 {a:'client',b:'as',m:'code + code_verifier',h:'Back-channel exchange',p:'PrintShop’s server trades the code directly with PhotoCloud, proving with the PKCE verifier (and a client secret, if it has one) that it started this flow. An intercepted code is useless.'},
 {a:'as',b:'client',m:'access token + refresh token',h:'Token issued',p:'The access token is scoped to photos.read and short-lived. It is often a JWT, but to the client it is just an opaque string.'},
 {ph:'Using the access'},
 {a:'client',b:'rs',m:'GET /photos  Bearer …',h:'Call the API',p:'The Photo API validates the token and its scope before returning anything.'},
 {a:'rs',b:'client',m:'your photos',h:'Delegated, limited, revocable',p:'You can revoke PrintShop’s access in PhotoCloud’s settings at any time without changing your password. Note that OAuth answers what an app may access, not who you are. Identity is the next chapter.'}
 ]},
oidc:{
 zones:[{x:8,y:12,w:184,h:416,t:'You and your app'},{x:526,y:12,w:186,h:416,t:'OpenID provider'}],
 nodes:{br:{x:20,y:46,w:160,h:62,t:'Browser',s:'the user'},app:{x:20,y:300,w:160,h:62,t:'Your app',s:'relying party'},op:{x:540,y:46,w:160,h:62,t:'Authorize + token',s:'Google, Apple, Entra'},jwks:{x:540,y:180,w:160,h:58,t:'JWKS',s:'signing keys'},ui:{x:540,y:310,w:160,h:58,t:'UserInfo',s:'profile endpoint'}},
 steps:[
 {ph:'Sign in with an account you already have'},
 {a:'br',b:'app',m:'Sign in with Google',h:'Federated login',p:'Your app doesn’t want to store passwords at all. It lets an OpenID provider vouch for the user.'},
 {a:'app',b:'br',m:'302 scope=openid email',h:'OAuth, plus one scope',p:'OpenID Connect is OAuth 2.0 with scope=openid added, plus a nonce that will be echoed back to stop replays.'},
 {a:'br',b:'op',m:'/authorize (openid email)',h:'Sign in at the provider',p:'The user signs in at the provider, often with an existing session, so it takes one click.'},
 {a:'op',b:'br',m:'302 back with code',h:'Code goes to your app',p:'Exactly as in OAuth, the browser carries a one-time code back to your app’s callback URL.'},
 {a:'app',b:'op',m:'code + verifier',h:'Exchange the code',p:'Your server swaps the code for tokens over a direct HTTPS call.'},
 {a:'op',b:'app',m:'ID token + access token',h:'The ID token is the new part',p:'The ID token is a JWT about the user: iss (provider), sub (a stable user ID), aud (your client ID), exp, nonce, and claims such as email. The access token is for calling APIs.'},
 {a:'jwks',b:'app',m:'public keys (cached)',h:'Verify the ID token',p:'Check the signature against the provider’s JWKS, then iss, aud equal to your client ID, exp and nonce. Identify the user by iss + sub, never by email alone, since emails can change or be reused.'},
 {a:'app',b:'ui',m:'Bearer access token',h:'Optional: more profile',p:'If the ID token lacks a claim you need, the UserInfo endpoint returns the profile for the access token.'},
 {a:'app',b:'br',m:'Set-Cookie: session',h:'Then your own session',p:'Your app creates its own session (chapter 1). OIDC and SAML do the same job; OIDC uses JSON and JWTs and works well for mobile apps and SPAs, while SAML dominates older enterprise SSO.'}
 ]},
access:{
 zones:[{x:205,y:12,w:180,h:416,t:'Enforcement'},{x:455,y:12,w:257,h:416,t:'Decision + data'}],
 nodes:{user:{x:8,y:190,w:150,h:62,t:'Request',s:'token: sub 42'},gw:{x:220,y:190,w:150,h:62,t:'API gateway',s:'enforces'},pdp:{x:480,y:44,w:180,h:58,t:'Policy engine',s:'OPA, Cedar'},attrs:{x:480,y:146,w:180,h:58,t:'Attributes',s:'roles, owner, dept'},audit:{x:480,y:248,w:180,h:58,t:'Audit log',s:'every decision'},svc:{x:480,y:350,w:180,h:58,t:'Documents service',s:'the resource'}},
 steps:[
 {ph:'Role-based access (RBAC)'},
 {a:'user',b:'gw',m:'DELETE /docs/9  role=editor',h:'A request with an identity',p:'By now we know who is asking, from a session or a verified token. The question is whether they may do this.'},
 {a:'gw',b:'pdp',m:'may editor delete docs?',h:'Ask, don’t hard-code',p:'The gateway or middleware is the enforcement point. It asks a separate decision point instead of scattering if-statements through every service.'},
 {a:'pdp',b:'gw',m:'deny: editors can’t delete',mark:{user:'bad'},h:'Roles map to permissions',p:'RBAC: users get roles, roles get permissions. Simple and easy to audit, but it can’t express rules about a particular document.'},
 {ph:'Attribute-based access (ABAC)'},
 {a:'user',b:'gw',m:'DELETE /docs/9  sub=42',mark:{user:''},h:'But user 42 wrote doc 9',p:'A better rule: owners may delete their own documents. That needs facts about this user and this document.'},
 {a:'pdp',b:'attrs',m:'owner of doc 9?',h:'Gather attributes',p:'ABAC policies combine attributes of the user (role, department), the resource (owner, classification), the action and the context (time, network).'},
 {a:'attrs',b:'pdp',m:'owner = 42',h:'Evaluate the policy',p:'The policy (owner == subject) holds. Policies are written as code, in Rego for OPA or Cedar, kept in git, reviewed and tested like any other code.'},
 {a:'pdp',b:'gw',m:'allow (rule: owner)',h:'Decision returned',p:'The engine answers allow or deny, with the rule that decided, in a millisecond or two.'},
 {a:'gw',b:'svc',m:'DELETE /docs/9',h:'Enforce',p:'Only allowed requests reach the service. The service can still apply its own checks: defence in depth.'},
 {a:'gw',b:'audit',m:'allow · user 42 · doc 9',h:'Log every decision',p:'An audit trail answers “who could, and who did”. For sharing graphs like Google Docs, relationship-based access (ReBAC: Zanzibar, OpenFGA) extends the same idea.'}
 ]},
tables:{
 zones:[{x:165,y:12,w:190,h:416,t:'customers'},{x:375,y:12,w:190,h:416,t:'orders'}],
 init:{c3:'off'},
 nodes:{app:{x:8,y:190,w:140,h:62,t:'Application',s:'sends SQL'},c1:{x:180,y:70,w:160,h:60,t:'id 1 · Ana',s:'ana@mail.com'},c2:{x:180,y:170,w:160,h:60,t:'id 2 · Ben',s:'ben@mail.com'},c3:{x:180,y:270,w:160,h:60,t:'id 3 · Cai',s:'cai@mail.com'},o1:{x:390,y:70,w:160,h:60,t:'#501 · cust 1',s:'$40'},o2:{x:390,y:170,w:160,h:60,t:'#503 · cust 1',s:'$22'},o3:{x:390,y:270,w:160,h:60,t:'#502 · cust 2',s:'$15'},res:{x:582,y:170,w:130,h:70,t:'Result',s:'joined rows'}},
 steps:[
 {ph:'Storing data'},
 {a:'app',b:'c3',m:"INSERT (3,'Cai')",mark:{c3:''},h:'Rows go into a table',p:'A table is a set of rows that share the same columns. Each customer gets a primary key, id, that is unique and never changes, so everything else can point at it.'},
 {a:'app',b:'c2',m:'INSERT id 2 again',mark:{c2:'bad'},h:'Duplicates are refused',p:'The primary key is a constraint. A second row with id 2 is rejected before it is stored, so a key always identifies exactly one row.'},
 {ph:'Relating tables'},
 {a:'o1',b:'c1',m:'customer_id = 1',mark:{c2:''},h:'Foreign keys point across',p:'Orders do not copy the customer’s name and email. They store customer_id, a foreign key that references customers.id. Change Ana’s email once and every order sees it.'},
 {a:'o2',b:'c1',m:'customer_id = 1',h:'One customer, many orders',p:'Several orders can reference the same customer. This one-to-many shape, kept in separate tables, is what normalisation means.'},
 {a:'app',b:'c1',m:"WHERE name = 'Ana'",h:'A join starts from one table',p:'SELECT … FROM customers JOIN orders ON orders.customer_id = customers.id finds Ana first.'},
 {a:'c1',b:'o1',m:'match',also:[['c1','o2','match']],h:'…and follows the keys',p:'The database finds every order whose customer_id equals Ana’s id. Order #502 belongs to Ben, so it is skipped.'},
 {a:'o1',b:'res',m:'Ana · #501 · $40',also:[['o2','res','Ana · #503 · $22']],h:'Columns are combined on the way out',p:'Each result row carries columns from both tables. Nothing was duplicated in storage; the combination exists only in the answer.'},
 {ph:'Keeping links valid'},
 {a:'app',b:'c2',m:'DELETE customer 2',mark:{c2:'bad'},h:'Integrity protects the links',p:'Order #502 still points at Ben. The foreign key blocks the delete unless it was declared ON DELETE CASCADE, which removes his orders too. Orphaned rows never appear.'}
 ]},
indexes:{
 zones:[{x:8,y:300,w:704,h:128,t:'Table: heap pages',end:1}],
 nodes:{exec:{x:8,y:125,w:150,h:56,t:'Executor',s:"email = 'cai@…'"},root:{x:355,y:30,w:150,h:56,t:'Root',s:'a–l | m–z'},b1:{x:225,y:125,w:150,h:52,t:'Branch',s:'a–f | g–l'},b2:{x:485,y:125,w:150,h:52,t:'Branch',s:'m–r | s–z'},l1:{x:175,y:215,w:120,h:52,t:'Leaf a–f',s:'cai → page 4'},l2:{x:305,y:215,w:120,h:52,t:'Leaf g–l',s:'keys + pointers'},l3:{x:435,y:215,w:120,h:52,t:'Leaf m–r',s:'keys + pointers'},l4:{x:565,y:215,w:120,h:52,t:'Leaf s–z',s:'keys + pointers'},
  p1:{x:18,y:352,w:102,h:58,t:'Page 1',s:'rows 1–170'},p2:{x:135,y:352,w:102,h:58,t:'Page 2',s:'171–340'},p3:{x:252,y:352,w:102,h:58,t:'Page 3',s:'341–510'},p4:{x:369,y:352,w:102,h:58,t:'Page 4',s:'511–680'},p5:{x:486,y:352,w:102,h:58,t:'Page 5',s:'681–850'},p6:{x:603,y:352,w:102,h:58,t:'Page 6',s:'851–1020'}},
 steps:[
 {ph:'Without an index'},
 {a:'exec',b:'p1',m:'read page 1',h:'Full table scan',p:'Rows sit in pages in no particular order. With no index on email, the only way to find Cai is to read every page and check every row.'},
 {a:'p1',b:'p2',m:'no match',h:'Keep reading…',p:'Each page is a disk or memory read. This toy table has 6 pages; a real table with 50 million rows has hundreds of thousands.'},
 {a:'p2',b:'p3',m:'no match',h:'…and reading',p:'Cost grows in a straight line with the table: double the rows, double the work. That is O(n).'},
 {a:'p3',b:'p4',m:'found Cai',h:'Found, but not done',p:'The database cannot stop here. Unless email is declared UNIQUE, another row further on might match too.'},
 {a:'p4',b:'p5',m:'no match',h:'Still scanning',p:'Every remaining page must be checked.'},
 {a:'p5',b:'p6',m:'6 reads total',h:'Every page touched',p:'Scans are fine for small tables or when you need most rows anyway. For finding one row they waste nearly all their reads.'},
 {ph:'With a B-tree index'},
 {a:'exec',b:'root',m:'find cai@…',h:'Start at the root',p:'An index on email is a separate, sorted tree. The root page says which branch holds which range of keys.'},
 {a:'root',b:'b1',m:'c < m: go left',h:'Narrow the range',p:'Each level cuts the search space by the number of children per page, often several hundred.'},
 {a:'b1',b:'l1',m:'c is in a–f',h:'Reach the leaf',p:'Leaves hold every key in sorted order with a pointer to the row’s location, and link to their neighbours for range scans.'},
 {a:'l1',b:'p4',m:'pointer → page 4',h:'Jump straight to the row',p:'Four reads instead of all of them. Because each level fans out hundreds of ways, even a billion rows needs only about four levels: O(log n).'},
 {ph:'The trade-off'},
 {a:'exec',b:'root',m:"INSERT 'zoe@…'",h:'Writes pay for reads',p:'Every INSERT, UPDATE of the column and DELETE must update each index on the table as well as the table itself.'},
 {a:'b2',b:'l4',m:'add key, maybe split',h:'Indexes cost space and write time',p:'A full leaf splits in two and pushes a key up. So index the columns you filter, join and sort on, not every column.'}
 ]},
transactions:{
 zones:[{x:268,y:12,w:184,h:416,t:'Database engine'},{x:548,y:12,w:164,h:416,t:'Data'}],
 nodes:{t1:{x:8,y:120,w:150,h:60,t:'Transaction 1',s:'move $100 A → B'},t2:{x:8,y:290,w:150,h:60,t:'Transaction 2',s:'reads balances'},lock:{x:285,y:50,w:150,h:56,t:'Lock manager',s:'row locks'},log:{x:285,y:350,w:150,h:56,t:'Write-ahead log',s:'commit records'},accA:{x:560,y:120,w:142,h:60,t:'Account A',s:'balance $500'},accB:{x:560,y:290,w:142,h:60,t:'Account B',s:'balance $200'}},
 steps:[
 {ph:'A transfer that must be all or nothing'},
 {a:'t1',b:'lock',m:'BEGIN; lock A and B',h:'Begin and lock',p:'A transaction groups statements into one unit. Row locks stop another writer changing A or B halfway through.'},
 {a:'t1',b:'accA',m:'A = A − 100',h:'Debit A',p:'A now holds $400, but only inside this transaction. Nobody else can see that yet.'},
 {a:'t2',b:'accA',m:'read A',mark:{t2:'warn'},h:'Isolation: no half-finished views',p:'Transaction 2 reads A and gets the last committed value, $500, not $400. Engines with MVCC (PostgreSQL, InnoDB, Oracle) keep old row versions so readers never wait for writers.'},
 {a:'t1',b:'accB',m:'B = B + 100',mark:{t2:''},h:'Credit B',p:'Both changes now exist, still uncommitted. The total of A + B is the same $700 it started at: that invariant is the consistency part of ACID.'},
 {a:'t1',b:'log',m:'COMMIT record, fsync',h:'Commit is a log write',p:'COMMIT appends one record to the write-ahead log and forces it to disk. Once that returns, the transfer is durable.'},
 {a:'t1',b:'lock',m:'release locks',h:'Now everyone sees it',p:'Locks are released. Transaction 2 now reads A = $400 and B = $300, both changes at once, never one without the other.'},
 {ph:'If it crashes halfway'},
 {a:'t1',b:'accA',m:'A = A − 100',mark:{t1:'bad'},h:'Crash after the debit',p:'Another transfer debits A, then the server loses power before B is credited and before any COMMIT record is written.'},
 {a:'log',b:'accA',m:'no COMMIT: undo',mark:{t1:'off'},h:'Recovery rolls it back',p:'On restart the engine replays the log. Work from transactions with a COMMIT record is redone; work without one is undone. A is back to $500. Atomic: all or nothing.'}
 ]},
replication:{
 zones:[{x:200,y:12,w:180,h:416,t:'Primary'},{x:455,y:12,w:257,h:416,t:'Replicas'}],
 nodes:{app:{x:8,y:190,w:140,h:62,t:'Application',s:'reads + writes'},primary:{x:215,y:190,w:150,h:62,t:'Primary',s:'accepts writes'},r1:{x:470,y:50,w:150,h:58,t:'Replica 1',s:'sync, same region'},r2:{x:552,y:190,w:150,h:58,t:'Replica 2',s:'async'},r3:{x:470,y:330,w:150,h:58,t:'Replica 3',s:'async, other region'}},
 init:{primary:'lead'},
 steps:[
 {ph:'Copying every change'},
 {a:'app',b:'primary',m:'INSERT order #900',h:'Writes go to one place',p:'In single-leader replication, one server, the primary, accepts all writes. That keeps ordering simple: there is one history of changes.'},
 {a:'primary',b:'r1',m:'WAL stream',also:[['primary','r2','WAL stream'],['primary','r3','WAL stream']],h:'The log is shipped',p:'Replicas receive the primary’s change log and replay it, ending up with identical data. Physical replication ships WAL bytes; logical replication ships row changes.'},
 {a:'r1',b:'primary',m:'ack: received',h:'Synchronous replica answers',p:'Replica 1 is synchronous: the primary waits for its acknowledgement before confirming the commit. No acknowledged write can be lost, at the cost of one network round trip per commit.'},
 {a:'primary',b:'app',m:'COMMIT ok',h:'Commit confirmed',p:'Replicas 2 and 3 are asynchronous. The primary did not wait for them, so they may be milliseconds or seconds behind.'},
 {ph:'Scaling reads'},
 {a:'app',b:'r1',m:'SELECT (read only)',h:'Reads fan out',p:'Replicas serve read-only queries, so read capacity grows by adding replicas. Writes still all land on the primary.'},
 {a:'app',b:'r3',m:'SELECT order #900',mark:{r3:'warn'},h:'Replication lag',p:'Replica 3 is in another region and has not replayed #900 yet. The user who just placed the order is told it does not exist.'},
 {a:'r3',b:'app',m:'not found (300 ms behind)',h:'Read-your-writes',p:'Common fixes: send a user’s reads to the primary for a few seconds after they write, or wait until the replica has replayed past the write’s log position.'},
 {ph:'Failover'},
 {a:'app',b:'primary',m:'INSERT …',mark:{primary:'bad',r3:''},h:'The primary fails',p:'The primary crashes. Writes fail until a replacement takes over.'},
 {a:'r1',b:'app',m:'promoted: new primary',mark:{r1:'lead'},h:'Promote a replica',p:'A failover manager (Patroni, Orchestrator, RDS Multi-AZ, SQL Server Always On) detects the failure, promotes the synchronous replica, which has every committed write, and repoints clients. Fencing makes sure the old primary cannot come back and accept writes.'},
 {a:'r1',b:'r2',m:'WAL stream',also:[['r1','r3','WAL stream']],h:'The others follow the new leader',p:'Remaining replicas resubscribe to Replica 1. Replication copies data for safety and read scale; it does not add write capacity. For that, you shard.'}
 ]},
sharding:{
 zones:[{x:200,y:12,w:180,h:416,t:'Routing layer'},{x:455,y:12,w:257,h:416,t:'Shards'}],
 init:{s4:'off'},
 nodes:{app:{x:8,y:190,w:140,h:62,t:'Application',s:'one logical DB'},router:{x:215,y:190,w:150,h:62,t:'Router',s:'key → shard'},map:{x:215,y:345,w:150,h:58,t:'Shard map',s:'config store'},s1:{x:480,y:44,w:160,h:62,t:'Shard 1',s:'hash 00–55'},s2:{x:480,y:136,w:160,h:62,t:'Shard 2',s:'hash 55–AA'},s3:{x:480,y:228,w:160,h:62,t:'Shard 3',s:'hash AA–FF'},s4:{x:480,y:320,w:160,h:62,t:'Shard 4',s:'new capacity'}},
 steps:[
 {ph:'Splitting data by a key'},
 {a:'app',b:'router',m:'INSERT user 8812',h:'One database, many servers',p:'Sharding splits a table’s rows across independent databases. The app still sees one database: a router (Vitess, Citus, MongoDB mongos) or a client library hides the split.'},
 {a:'router',b:'map',m:'hash(8812) = 3F',h:'The shard key decides',p:'Every row has a shard key, here user_id. Hashing it spreads users evenly. Range sharding (A–F, G–M…) keeps neighbours together but invites hotspots.'},
 {a:'router',b:'s1',m:'INSERT user 8812',h:'The row lands on one shard',p:'3F falls in 00–55, so Shard 1 stores it. Each shard is a complete database, usually with its own replicas, holding only its slice of the rows.'},
 {a:'router',b:'s1',m:'orders WHERE user_id=8812',h:'Single-shard queries are fast',p:'A query that includes the shard key goes to exactly one shard. Keep a user’s orders on the same shard as the user, and joins stay local too.'},
 {ph:'What gets harder'},
 {a:'router',b:'s1',m:'top 10 products?',also:[['router','s2','top 10 products?'],['router','s3','top 10 products?']],h:'Scatter-gather',p:'A query without the shard key has to ask every shard. Latency becomes that of the slowest shard, and load multiplies with the shard count.'},
 {a:'s1',b:'router',m:'partial top 10',also:[['s2','router','partial top 10'],['s3','router','partial top 10']],h:'Merge at the router',p:'Each shard returns its own top 10, and the router merges them. Cross-shard transactions need two-phase commit, which is slow, so most designs avoid them.'},
 {a:'router',b:'s3',m:'celebrity user: 40% of traffic',mark:{s3:'bad'},h:'Hot shard',p:'One key can be far busier than the rest. A good shard key has many distinct values and spreads access evenly, not just storage.'},
 {ph:'Growing'},
 {a:'router',b:'s4',m:'provision shard 4',mark:{s4:''},h:'Add a shard',p:'When shards fill up or run hot, a new one is added, empty at first.'},
 {a:'s3',b:'s4',m:'copy range D4–FF',h:'Rebalance in the background',p:'Half of Shard 3’s range is copied to Shard 4 while Shard 3 keeps serving. New writes are captured and replayed until the copy has caught up. Consistent hashing keeps the amount of data that moves small.'},
 {a:'router',b:'map',m:'D4–FF → shard 4',mark:{s3:''},h:'Cut over',p:'The shard map is updated in one atomic switch, and the router starts sending D4–FF traffic to Shard 4. The old copy on Shard 3 is then deleted.'}
 ]},
query:{
 zones:[{x:165,y:12,w:180,h:416,t:'Query engine'},{x:362,y:12,w:190,h:416,t:'Storage engine'},{x:570,y:12,w:142,h:416,t:'Disk'}],
 nodes:{app:{x:8,y:190,w:140,h:62,t:'Application',s:'sends SQL'},parser:{x:180,y:60,w:150,h:62,t:'Parser',s:'SQL → tree'},opt:{x:180,y:190,w:150,h:62,t:'Optimizer',s:'picks a plan'},exec:{x:180,y:320,w:150,h:62,t:'Executor',s:'runs the plan'},idx:{x:382,y:60,w:150,h:62,t:'B-tree index',s:'key → page'},buf:{x:382,y:190,w:150,h:62,t:'Buffer pool',s:'pages in RAM'},wal:{x:382,y:320,w:150,h:62,t:'WAL buffer',s:'log records'},data:{x:582,y:125,w:118,h:62,t:'Data files',s:'8 KB pages'},log:{x:582,y:320,w:118,h:62,t:'Log file',s:'append-only'}},
 steps:[
 {ph:'Reading a row'},
 {a:'app',b:'parser',m:'SELECT … WHERE id=42',h:'Query arrives as text',p:'The parser checks the syntax and turns the text into a tree, then resolves table and column names against the system catalog.'},
 {a:'parser',b:'opt',m:'parse tree',h:'Plan candidates',p:'The optimizer lists ways to run the query and costs each one using table statistics: row counts, value distribution, index depth.'},
 {a:'opt',b:'exec',m:'plan: index seek',h:'Cheapest plan wins',p:'One row out of millions means an index seek beats a full scan by orders of magnitude, so that is the plan handed to the executor.'},
 {a:'exec',b:'idx',m:'seek key 42',h:'Walk the B-tree',p:'From root to branch to leaf, each level narrows the key range. Three or four page reads find any key, even in a billion-row table.'},
 {a:'idx',b:'buf',m:'need page 1187',h:'Is the page in memory?',p:'The leaf points to the page that holds row 42. The storage engine looks it up in the buffer pool, a cache of pages in RAM.'},
 {a:'buf',b:'data',m:'cache miss: read',h:'Cache miss',p:'Not cached, so the engine reads the whole page from disk, not just the row. Neighbouring rows ride along for free.'},
 {a:'data',b:'buf',m:'8 KB page',h:'Page lands in RAM',p:'The page now stays cached; the next query for a nearby id is served from memory without touching disk.'},
 {a:'buf',b:'exec',m:'row 42',h:'Row extracted',p:'The executor reads the row out of the page, applies any remaining filters and projects the requested columns.'},
 {a:'exec',b:'app',m:'result set',h:'Results stream back',p:'Rows are sent over the connection, often in batches, while the executor is still producing more.'},
 {ph:'Writing a row'},
 {a:'app',b:'exec',m:"UPDATE … SET status='paid'",h:'An update arrives',p:'It is parsed and planned the same way, then the executor locates the row with the same index seek.'},
 {a:'exec',b:'wal',m:'log record',h:'Log first',p:'Before changing anything, the engine writes a record describing the change into the write-ahead log buffer.'},
 {a:'exec',b:'buf',m:'modify page (dirty)',h:'Change in memory only',p:'The cached page is updated and marked dirty. Nothing has been written to the data file yet, which keeps writes fast.'},
 {a:'wal',b:'log',m:'fsync on COMMIT',h:'Commit means the log is on disk',p:'On COMMIT the log is flushed and fsynced. That sequential append is the one disk write the user waits for; after it, the change survives a crash.'},
 {a:'exec',b:'app',m:'COMMIT ok',h:'Acknowledged',p:'The client is told the transaction is durable, even though the data page is still only in memory.'},
 {a:'buf',b:'data',m:'checkpoint, later',h:'Lazy flush',p:'A background checkpoint writes dirty pages out in bulk. After a crash, recovery replays the log from the last checkpoint.'}
 ]},
kubernetes:{
 zones:[{x:168,y:12,w:362,h:228,t:'Control plane'},{x:168,y:252,w:176,h:176,t:'Node 1'},{x:354,y:252,w:176,h:176,t:'Node 2'}],
 nodes:{kubectl:{x:8,y:100,w:135,h:62,t:'kubectl',s:'you'},api:{x:182,y:100,w:146,h:62,t:'API server',s:'the front door'},etcd:{x:368,y:42,w:148,h:52,t:'etcd',s:'cluster state'},sched:{x:368,y:108,w:148,h:52,t:'Scheduler',s:'places pods'},ctrl:{x:368,y:174,w:148,h:52,t:'Controllers',s:'reconcile loops'},k1:{x:182,y:288,w:148,h:52,t:'kubelet',s:'node agent'},pa:{x:182,y:362,w:148,h:52,t:'Pod A',s:'web:1.4'},k2:{x:368,y:288,w:148,h:52,t:'kubelet',s:'node agent'},pb:{x:368,y:362,w:148,h:52,t:'Pod B',s:'web:1.4'},user:{x:570,y:200,w:140,h:56,t:'Clients',s:'HTTP traffic'},svc:{x:570,y:358,w:140,h:58,t:'Service',s:'stable IP + DNS'}},
 steps:[
 {ph:'Deploying'},
 {a:'kubectl',b:'api',m:'apply: replicas 2',h:'Declare what you want',p:'kubectl sends a Deployment object. The API server authenticates you, checks RBAC, runs admission webhooks and validates the schema.'},
 {a:'api',b:'etcd',m:'store desired state',h:'Persist it',p:'The object is written to etcd, a consistent key-value store and the single source of truth. Nothing is running yet.'},
 {a:'api',b:'ctrl',m:'watch: new Deployment',h:'A controller notices',p:'The Deployment and ReplicaSet controllers are watching. They see 2 pods wanted and 0 existing.'},
 {a:'ctrl',b:'api',m:'create 2 Pods',h:'Close the gap',p:'The controller creates two Pod objects. They have a spec but no node yet, so they sit in Pending.'},
 {a:'api',b:'sched',m:'unscheduled pods',h:'Scheduler wakes up',p:'The scheduler watches for pods with no node assigned.'},
 {a:'sched',b:'api',m:'bind A→node1, B→node2',h:'Filter, then score',p:'It filters out nodes without enough CPU or memory, or that break taints and affinity rules, then scores the rest and binds each pod to the best node.'},
 {a:'api',b:'k1',m:'pod spec for node1',h:'The node agent sees its work',p:'Each kubelet watches for pods bound to its own node.'},
 {a:'k1',b:'pa',m:'pull image, start',h:'Containers start',p:'The kubelet asks the container runtime (containerd) to pull the image and start the containers, then runs the readiness probe.'},
 {a:'k2',b:'pb',m:'pull image, start',h:'Same on node 2',p:'Node 2 does the same for Pod B, in parallel.'},
 {a:'k1',b:'api',m:'status: Running, Ready',h:'Report back',p:'Kubelets write pod status to the API server. Actual state now matches desired state: 2 of 2.'},
 {ph:'Serving and self-healing'},
 {a:'user',b:'svc',m:'GET /',h:'Traffic arrives',p:'Clients hit the Service, a stable virtual IP and DNS name that does not change when pods come and go.'},
 {a:'svc',b:'pb',m:'route to ready pod',h:'Load-balanced',p:'The Service forwards to pods whose labels match its selector and that pass readiness; Pod A is in the pool too.'},
 {a:'k2',b:'api',m:'Pod B failed',mark:{pb:'bad'},h:'A pod dies',p:'Pod B is evicted after an out-of-memory kill. Its kubelet reports the failure, and the Service stops sending it traffic.'},
 {a:'api',b:'ctrl',m:'1 of 2 running',h:'Drift detected',p:'The ReplicaSet controller sees actual state (1) no longer matches desired state (2). No human is paged.'},
 {a:'ctrl',b:'api',m:'create replacement',h:'Reconcile',p:'It creates a new pod. The scheduler places it, the same path as steps 5 and 6, here back on node 2.'},
 {a:'k2',b:'pb',m:'start new pod',mark:{pb:'ok'},h:'Healed',p:'A fresh pod with a new name and IP starts. Once ready it joins the Service. Back to 2 of 2.'}
 ]},
saml:{
 zones:[{x:8,y:12,w:186,h:416,t:'App (service provider)'},{x:268,y:12,w:184,h:416,t:'User’s device'},{x:526,y:12,w:186,h:416,t:'Identity provider'}],
 nodes:{sp:{x:22,y:180,w:158,h:66,t:'Service provider',s:'the app you want'},br:{x:285,y:180,w:150,h:66,t:'Browser',s:'the user'},idp:{x:540,y:180,w:158,h:66,t:'Identity provider',s:'Okta, Entra ID…'},sess:{x:22,y:340,w:158,h:60,t:'App session',s:'session cookie'},dir:{x:540,y:340,w:158,h:60,t:'Directory',s:'users, MFA'}},
 deco:'<path class="deco" d="M101 180V92H619V180"/><text class="decot" x="360" y="84" text-anchor="middle">trust set up once: metadata + signing certificate</text>',
 steps:[
 {ph:'Signing in'},
 {a:'br',b:'sp',m:'GET /dashboard',h:'User opens the app',p:'The service provider finds no session cookie, so it doesn’t know who this is.'},
 {a:'sp',b:'br',m:'302 + AuthnRequest',h:'Redirect to the IdP',p:'The app builds an AuthnRequest (who it is, where to send the answer, a unique ID), deflates and encodes it, and redirects the browser to the IdP’s SSO URL.'},
 {a:'br',b:'idp',m:'AuthnRequest',h:'Browser carries the request',p:'The IdP checks that the issuer is an app it has metadata for, and that the ACS URL matches the registered one.'},
 {a:'idp',b:'dir',m:'password + MFA',h:'The IdP authenticates',p:'The user signs in at the IdP, never at the app. If they already have an IdP session from another app this morning, this step is skipped: that’s the single sign-on.'},
 {a:'dir',b:'idp',m:'email, groups',h:'Attributes gathered',p:'The IdP pulls the attributes this app is configured to receive, such as email, name and group membership.'},
 {a:'idp',b:'br',m:'form: signed SAMLResponse',h:'Signed assertion issued',p:'The IdP returns an HTML form containing a base64 SAMLResponse. Its assertion holds NameID, attributes and conditions (audience, NotOnOrAfter), signed with the IdP’s private key.'},
 {a:'br',b:'sp',m:'POST to ACS URL',h:'Form auto-submits',p:'A line of JavaScript posts the form to the app’s Assertion Consumer Service URL. The browser is the only courier.'},
 {a:'sp',b:'sess',m:'verify, then create',h:'The app validates',p:'The app checks the signature with the IdP certificate from metadata, then the audience, the time window and that InResponseTo matches its request ID. Only then does it trust the identity and create a session.'},
 {a:'sp',b:'br',m:'Set-Cookie + 302',h:'Signed in',p:'The browser gets the app’s own session cookie and lands on /dashboard.'},
 {ph:'Afterwards'},
 {a:'br',b:'sp',m:'GET /reports + cookie',h:'SAML is done',p:'Later requests use the app’s session cookie. SAML runs again only when that session expires.'}
 ]}
};
