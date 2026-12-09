from specs_auth import tbl, code, box, ul, Y, N
SPECS2=[]
SPECS2.append(dict(file='docker-deep.html',anchor='docker',chname='Docker',tab='Docker Deep Dive',
 title='Deep dive: Docker internals',
 lede='How images are built from cached layers, how container networking and port publishing really work, which kernel features stand between a container and its host, and the everyday commands with what each one does.',
 diagrams=[('dlayers','Images, layers and the build cache','An image is a stack of read-only layers. Knowing how the cache works makes builds fast; knowing copy-on-write explains where data goes.','BuildKit turns Dockerfile instructions into layers, reusing cached ones until a change forces rebuilds; a running container adds a writable layer with copy-on-write.'),
  ('dnet','Networking and published ports','What -p 8080:80 actually does, and how containers find each other by name.','A request to the host port is rewritten by a DNAT rule to the web container on a bridge network; the web container resolves db through the embedded DNS server and connects over the bridge.'),
  ('dsecure','Isolation and security','Containers are processes, not small VMs. These are the kernel features that isolate them, and the defaults worth tightening.','An application process uses the shared host kernel, which applies namespaces, cgroups, capabilities, seccomp and the process user ID to isolate it.')],
 ref=box('<span id="commands"></span>Commands: Images',tbl(['Command','What it does'],[['<code>docker build -t shop:1.4 .</code>', 'Build an image from the Dockerfile in the current folder and tag it'], ['<code>docker images</code>', 'List images on this machine (same as docker image ls)'], ['<code>docker pull postgres:17</code>', 'Download an image from a registry'], ['<code>docker tag shop:1.4 ghcr.io/me/shop:1.4</code>', 'Give an image another name, such as a registry address'], ['<code>docker push ghcr.io/me/shop:1.4</code>', 'Upload an image to a registry (docker login first)'], ['<code>docker rmi shop:1.4</code>', 'Remove an image'], ['<code>docker image history shop:1.4</code>', 'Show the layers and the instruction that made each one']]))
  +box('Commands: Running containers',tbl(['Command','What it does'],[['<code>docker run -d --name web -p 8080:80 nginx</code>', 'Start in the background, name it, map host port 8080 to container port 80'], ['<code>docker run -it --rm alpine sh</code>', 'Interactive shell in a throwaway container, deleted on exit'], ['<code>docker run -e DB_URL=… -v data:/var/lib/app …</code>', 'Pass an environment variable and mount a named volume'], ['<code>docker ps / docker ps -a</code>', 'List running containers / all, including stopped'], ['<code>docker stop web / docker start web</code>', 'Stop gracefully (SIGTERM, SIGKILL after 10 s) / start again'], ['<code>docker restart web</code>', 'Stop and start'], ['<code>docker rm web</code>', 'Delete a stopped container (-f stops it first)']]))
  +box('Commands: Looking inside',tbl(['Command','What it does'],[['<code>docker logs -f web</code>', 'Show output and keep following it'], ['<code>docker exec -it web sh</code>', 'Open a shell inside a running container'], ['<code>docker inspect web</code>', 'Full details as JSON: IP, mounts, environment, health'], ['<code>docker stats</code>', 'Live CPU, memory and network per container'], ['<code>docker top web</code>', 'Processes running inside the container'], ['<code>docker cp web:/etc/nginx/nginx.conf .</code>', 'Copy files between container and host'], ['<code>docker port web</code>', 'Which host ports map to the container']]))
  +box('Commands: Networks and volumes',tbl(['Command','What it does'],[['<code>docker network create shop-net</code>', 'Create a network; containers on it reach each other by name'], ['<code>docker run --network shop-net …</code>', 'Attach a container to that network'], ['<code>docker network inspect shop-net</code>', 'Show which containers are attached'], ['<code>docker volume create data / ls</code>', 'Create / list named volumes, which outlive containers'], ['<code>docker volume rm data</code>', 'Delete a volume and its data']]))
  +box('Commands: Compose',tbl(['Command','What it does'],[['<code>docker compose up -d</code>', 'Build if needed and start every service in the background'], ['<code>docker compose ps</code>', 'List the project’s containers'], ['<code>docker compose logs -f web</code>', 'Follow one service’s logs'], ['<code>docker compose exec db psql -U postgres</code>', 'Run a command in a running service'], ['<code>docker compose down</code>', 'Stop and remove containers and network (-v also removes volumes)'], ['<code>docker compose build / pull</code>', 'Rebuild images / pull newer ones']]))
  +box('Commands: Cleaning up',tbl(['Command','What it does'],[['<code>docker system df</code>', 'Disk used by images, containers, volumes and build cache'], ['<code>docker container prune</code>', 'Delete all stopped containers'], ['<code>docker image prune -a</code>', 'Delete images no container uses'], ['<code>docker system prune</code>', 'Delete stopped containers, unused networks, dangling images and build cache (--volumes includes volumes: careful)']]))
  +box('Command gotchas',ul(['<code>-p 8080:80</code> publishes on every host interface; use <code>-p 127.0.0.1:8080:80</code> for local-only.','Data written inside a container’s own filesystem disappears with <code>docker rm</code>; keep it in a volume.','<code>docker compose</code> (with a space) is current; <code>docker-compose</code> with a hyphen is the retired v1 tool.']),wide=True)
  +box('The pieces of a Docker installation',tbl(['Component','Job'],[
   ['docker CLI','Client; talks to the Engine API over a Unix socket (or TCP/SSH)'],
   ['dockerd (Moby engine)','API, builds (BuildKit), networking, volumes'],
   ['containerd','Image store (default for new installs since Engine 29) and container lifecycle'],
   ['containerd-shim','Keeps each container running independently of the daemons'],
   ['runc','OCI runtime: creates namespaces and cgroups, then execs the process'],
   ['Registry','Stores images by digest: Docker Hub, GHCR, ECR, Harbor']]))
  +box('Network drivers',tbl(['Driver','Use'],[
   ['bridge','Default single-host networking; create your own for DNS by container name'],
   ['host','Shares the host’s network stack; no isolation, no port mapping'],
   ['none','No networking at all'],['overlay','Multi-host networking for Swarm services'],
   ['macvlan / ipvlan','Container appears directly on the physical network']]))
  +box('Where data lives',tbl(['Type','Managed by','Use for'],[
   ['Volume','Docker (<code>/var/lib/docker/volumes</code>)','Databases and any data that must outlive the container'],
   ['Bind mount','You (any host path)','Source code during development, host config files'],
   ['tmpfs','Memory','Secrets and scratch data that must never touch disk'],
   ['Container layer','Docker','Nothing important: deleted with the container']]))
  +box('Hardening flags for docker run',tbl(['Flag','Effect'],[
   ['<code>--user 10001:10001</code>','Run as an unprivileged user'],['<code>--read-only</code>','Read-only root filesystem (add <code>--tmpfs /tmp</code> if needed)'],
   ['<code>--cap-drop ALL</code>','Remove all capabilities; add back only what is needed'],['<code>--security-opt no-new-privileges</code>','Block privilege gain through setuid binaries'],
   ['<code>--memory 512m --cpus 1 --pids-limit 200</code>','Resource limits'],['<code>-p 127.0.0.1:8080:80</code>','Publish to localhost only'],
   ['<code>--privileged</code>','Avoid: disables nearly all isolation']]))
  +box('A production Dockerfile for a Java service',code('''
# syntax=docker/dockerfile:1
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY pom.xml .
RUN --mount=type=cache,target=/root/.m2 mvn -q dependency:go-offline   # cached unless pom.xml changes
COPY src ./src
RUN --mount=type=cache,target=/root/.m2 mvn -q package -DskipTests

FROM eclipse-temurin:21-jre                 # runtime image: no compiler, no Maven
WORKDIR /app
COPY --from=build /src/target/app.jar app.jar
USER 10001                                  # numeric, non-root
EXPOSE 8080
HEALTHCHECK CMD wget -qO- http://localhost:8080/actuator/health || exit 1
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]''')+'<p>Multi-stage builds keep build tools out of the final image; dependency download is a separate cached layer. Check that the HEALTHCHECK tool exists in your base image.</p>',wide=True)
  +box('Compose: services that wait for each other',code('''
services:
  web:
    build: .
    ports: ["127.0.0.1:8080:8080"]
    environment:
      DB_URL: jdbc:postgresql://db:5432/shop
    depends_on:
      db:
        condition: service_healthy     # start only once db passes its healthcheck
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    secrets: [db_password]
    volumes: [dbdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 10
volumes:
  dbdata:
secrets:
  db_password:
    file: ./db_password.txt'''),wide=True),
 sources=[('Docker Engine v29 announcement','https://www.docker.com/blog/docker-engine-version-29/'),('Docker docs: containerd image store','https://docs.docker.com/engine/storage/containerd'),('Docker docs: Port publishing and mapping','https://docs.docker.com/engine/network/port-publishing/'),('Docker docs: Docker with iptables','https://docs.docker.com/engine/network/firewall-iptables/'),('Docker docs: Networking overview','https://docs.docker.com/network/')]))

SPECS2.append(dict(file='kubernetes-deep.html',anchor='kubernetes',chname='Kubernetes',tab='Kubernetes Deep Dive',
 title='Deep dive: Kubernetes in production',
 lede='How Services route traffic, how rolling updates avoid downtime, how clusters scale themselves, what checks every API request must pass, and how to troubleshoot when something breaks.',
 diagrams=[('ksvc','Services and cluster networking','A Service gives a changing set of pods one stable name and IP. Here is the machinery that makes that work.','A pod resolves a Service name with CoreDNS, connects to its virtual ClusterIP, and node rules programmed by kube-proxy from EndpointSlices rewrite the connection to a ready backend pod.'),
  ('krollout','Rolling updates and probes','Deploying a new version without dropping requests depends on readiness probes and graceful shutdown.','A Deployment creates a new ReplicaSet, surges a new pod, waits for its readiness probe, adds it to the Service, then drains and removes an old pod, repeating until done.'),
  ('khpa','Autoscaling pods and nodes','Two autoscalers work together: one adds pods, the other adds machines for them to run on.','metrics-server reports CPU, the HPA raises replicas from 3 to 6, new pods wait for room, and a node autoscaler adds a node so they can be scheduled.'),
  ('kapi','The API request pipeline','Every change to a cluster passes authentication, RBAC authorization and admission control before it is stored.','A kubectl request is authenticated, authorized by RBAC, mutated and validated by admission, rejected once by a Pod Security policy, and finally stored in etcd.'),
  ('kfail','Troubleshooting: where a pod\u2019s life breaks','Almost every \u201cmy app doesn\u2019t work\u201d problem is one of seven stages failing. Find the first broken stage and the symptom tells you where to look.','A pod passes through seven stages, accepted, scheduled, image pulled, started, ready, in the Service and reachable, and each step shows the typical failure at that stage and how to diagnose it.'),
  ('kdebug','Troubleshooting: getting inside a running pod','When logs are not enough, test the app directly and look around from inside the pod, even when the image has no shell.','kubectl port-forward tunnels through the API server and kubelet to the pod; exec fails on a distroless image, so kubectl debug adds an ephemeral busybox container inside the pod for inspection.')],
 ref=box('Troubleshooting: symptom, cause, fix',tbl(['Symptom','Likely cause','Look with','Fix'],[
   ['<code>Pending</code>','No node has room; taint, selector or affinity mismatch; unbound PVC','<code>kubectl describe pod</code> (Events)','Lower requests, add nodes, fix selectors or tolerations, check the StorageClass'],
   ['<code>ImagePullBackOff</code> / <code>ErrImagePull</code>','Wrong image name or tag; private registry; rate limit','<code>describe pod</code> (Events)','Fix the tag, add <code>imagePullSecrets</code>, authenticate or mirror'],
   ['<code>CrashLoopBackOff</code>','App exits on start: bad config, missing secret, dependency down','<code>kubectl logs POD --previous</code>','Fix config; make the app retry dependencies instead of exiting'],
   ['<code>OOMKilled</code> (exit 137)','Memory limit too low or a leak','<code>describe pod</code> (Last State), <code>kubectl top pod</code>','Raise the limit, fix the leak; for Java set <code>-XX:MaxRAMPercentage</code>'],
   ['<code>CreateContainerConfigError</code>','Referenced ConfigMap, Secret or key does not exist','<code>describe pod</code>','Create it or fix the name; mind the namespace'],
   ['Running but <code>0/1</code> ready','Readiness probe failing: wrong port or path, slow start','<code>describe pod</code> (probe events)','Fix the probe; add a <code>startupProbe</code>'],
   ['Restarts with no errors in logs','Liveness probe too strict, or killed for memory','<code>describe pod</code>','Relax liveness timing; never check dependencies in liveness'],
   ['Service unreachable','Selector does not match labels; wrong <code>targetPort</code>','<code>kubectl get endpointslices</code>','Align labels and ports'],
   ['Name does not resolve','CoreDNS down, wrong namespace in the name','<code>nslookup</code> from a debug pod; CoreDNS logs','Use <code>svc.namespace</code>; fix CoreDNS'],
   ['Calls between pods time out','NetworkPolicy default-deny','<code>kubectl get networkpolicy -A</code>','Add an allow rule for that traffic'],
   ['External URL gives 404 or 502','Route not attached, wrong hostname, backend not ready','<code>kubectl describe httproute</code>, <code>gateway</code>','Fix parentRefs and hostnames; check the backend\u2019s endpoints'],
   ['Pods evicted','Node under memory or disk pressure','<code>kubectl describe node</code> (Conditions)','Set requests and limits honestly, clean images, grow disks'],
   ['Node <code>NotReady</code>','kubelet or container runtime down, network lost','<code>describe node</code>; kubelet logs on the node','Restart or replace the node; pods move after a timeout'],
   ['Deployment stuck mid-rollout','New pods never become ready','<code>kubectl rollout status</code>, <code>describe deploy</code>','Fix the new version, or <code>kubectl rollout undo</code>'],
   ['<code>Forbidden</code> from kubectl or a pod','Missing RBAC permission','<code>kubectl auth can-i … --as …</code>','Add a Role and RoleBinding with the exact verb']]),wide=True)
  +box('Troubleshooting commands',code('''
# What is wrong, and where?
kubectl get pods -n shop -o wide                  # STATUS, RESTARTS, node
kubectl describe pod cart-7d9f -n shop            # events, last state, exit code, probes
kubectl get events -n shop --sort-by=.lastTimestamp
kubectl logs cart-7d9f -n shop --previous         # output of the crashed run
kubectl logs deploy/cart -n shop -f --all-containers

# Is the traffic path intact?
kubectl get endpointslices -n shop -l kubernetes.io/service-name=cart
kubectl port-forward -n shop pod/cart-7d9f 8080:8080
kubectl run tmp -n shop --rm -it --image=busybox:1.36 -- nslookup cart

# Get inside
kubectl debug -it cart-7d9f -n shop --image=busybox:1.36 --target=cart
kubectl debug node/worker-2 -it --image=busybox:1.36   # node filesystem at /host

# Resources and permissions
kubectl top pod -n shop                            # needs metrics-server
kubectl describe node worker-2                     # Conditions, allocated resources
kubectl auth can-i create deployments -n shop --as ana
kubectl rollout undo deploy/cart -n shop'''),wide=True)
  +box('Workload and networking objects',tbl(['Object','Use it for'],[
   ['Deployment','Stateless services; rolling updates and rollbacks'],['StatefulSet','Stable names and per-pod storage: databases, Kafka'],
   ['DaemonSet','One pod per node: log shippers, CNI, node agents'],['Job / CronJob','Run to completion, once or on a schedule'],
   ['Service','Stable name and virtual IP for a set of pods'],['Gateway + HTTPRoute','HTTP routing from outside the cluster (Gateway API)'],
   ['ConfigMap / Secret','Configuration and credentials (Secrets are only base64 unless etcd encryption or an external store is used)'],
   ['PersistentVolumeClaim','Request storage; a StorageClass and CSI driver provision it'],
   ['HorizontalPodAutoscaler','Scale replicas on metrics'],['NetworkPolicy','Firewall rules between pods (needs a CNI that enforces them)']]))
  +box('Service types',tbl(['Type','Reachable from'],[
   ['ClusterIP','Inside the cluster only (default)'],['NodePort','Every node’s IP on a port in 30000–32767'],
   ['LoadBalancer','A cloud or MetalLB load balancer in front of NodePorts'],['ExternalName','A DNS alias to a name outside the cluster'],
   ['Headless (clusterIP: None)','DNS returns pod IPs directly; used by StatefulSets']]))
  +box('Probes',tbl(['Probe','Question','On failure'],[
   ['startupProbe','Has the app finished starting?','Keep waiting, up to failureThreshold × periodSeconds; then restart'],
   ['readinessProbe','Can it take traffic right now?','Removed from Service endpoints; not restarted'],
   ['livenessProbe','Is it stuck?','Container restarted; never point it at dependencies like the database']]))
  +box('Recent changes worth knowing',tbl(['Change','Status'],[
   ['Ingress NGINX controller','Retired by Kubernetes SIG Network in March 2026: no further fixes; migrate to Gateway API or another controller'],
   ['kube-proxy nftables mode','GA since 1.33; iptables still the default'],
   ['kube-proxy IPVS mode','Deprecated in 1.35; removal planned'],
   ['Native sidecar containers','Stable since 1.33'],
   ['In-place pod resize','Stable since 1.35: change CPU and memory without recreating the pod'],
   ['ValidatingAdmissionPolicy (CEL)','Stable since 1.30']]),wide=True)
  +box('A Deployment with the essentials',code('''
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cart
  namespace: shop
spec:
  replicas: 3
  selector:
    matchLabels: {app: cart}
  strategy:
    rollingUpdate: {maxSurge: 1, maxUnavailable: 0}   # never drop below 3 ready pods
  template:
    metadata:
      labels: {app: cart}
    spec:
      securityContext:
        runAsNonRoot: true
        seccompProfile: {type: RuntimeDefault}
      containers:
      - name: cart
        image: ghcr.io/educateme/cart:1.5
        ports: [{containerPort: 8080}]
        resources:
          requests: {cpu: 250m, memory: 512Mi}           # what the scheduler and HPA use
          limits: {memory: 512Mi}
        startupProbe:
          httpGet: {path: /actuator/health/liveness, port: 8080}
          failureThreshold: 30
          periodSeconds: 2
        readinessProbe:
          httpGet: {path: /actuator/health/readiness, port: 8080}
        livenessProbe:
          httpGet: {path: /actuator/health/liveness, port: 8080}
        lifecycle:
          preStop: {sleep: {seconds: 5}}                 # let endpoints update before shutdown
        securityContext:
          allowPrivilegeEscalation: false
          readOnlyRootFilesystem: true
          capabilities: {drop: ["ALL"]}'''),wide=True)
  +box('Service and Gateway API route',code('''
apiVersion: v1
kind: Service
metadata: {name: cart, namespace: shop}
spec:
  selector: {app: cart}
  ports: [{port: 80, targetPort: 8080}]
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata: {name: shop, namespace: shop}
spec:
  parentRefs: [{name: public-gateway, namespace: infra}]
  hostnames: ["shop.example.com"]
  rules:
  - matches: [{path: {type: PathPrefix, value: /cart}}]
    backendRefs: [{name: cart, port: 80}]'''))
  +box('RBAC and autoscaling',code('''
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata: {name: deployer, namespace: shop}
rules:
- apiGroups: ["apps"]
  resources: ["deployments"]
  verbs: ["get", "list", "create", "update", "patch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata: {name: dev-deployer, namespace: shop}
subjects: [{kind: Group, name: dev, apiGroup: rbac.authorization.k8s.io}]
roleRef: {kind: Role, name: deployer, apiGroup: rbac.authorization.k8s.io}
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: {name: cart, namespace: shop}
spec:
  scaleTargetRef: {apiVersion: apps/v1, kind: Deployment, name: cart}
  minReplicas: 3
  maxReplicas: 20
  metrics:
  - type: Resource
    resource: {name: cpu, target: {type: Utilization, averageUtilization: 70}}''')),
 sources=[('Kubernetes v1.36 release (April 2026)','https://kubernetes.io/blog/2026/04/22/kubernetes-v1-36-release/'),('Ingress NGINX retirement: what you need to know','https://www.kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/'),('NFTables mode for kube-proxy','https://kubernetes.io/blog/2025/02/28/nftables-kube-proxy/'),('Scheduling the removal of the kube-proxy IPVS backend','https://kubernetes.io/blog/2026/11/16/ipvs-removal/'),('Kubernetes 1.35: In-place pod resize graduates to stable','https://kubernetes.io/blog/2025/12/19/kubernetes-v1-35-in-place-pod-resize-ga/')]))
