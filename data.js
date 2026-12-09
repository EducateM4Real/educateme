/* Diagram data for EducateMe explainers. See engine.js for the format. */
window.DIAGRAMS={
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
