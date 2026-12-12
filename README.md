# EducateMe: How Systems Work

Animated diagrams that follow one request at a time through common systems.

- `index.html`: home page: links to all eleven series, plus three sample diagrams (life of a database query, Kubernetes, SAML single sign-on)
- `containers.html`: container orchestration series (Docker, Kubernetes), with deep dives in `docker-deep.html` (including a command cheat sheet) and `kubernetes-deep.html` (including troubleshooting: where a pod's life breaks, debugging inside a pod, and a symptom → cause → fix table)
- `frontend.html`: frontend frameworks series: React (render, reconcile, commit), TypeScript (checked, then erased), Angular (signals and change detection)
  - `frontend-lifecycle.html`: how React and Angular render: the virtual DOM, React's render and effect order, Angular's lifecycle hook order
  - `typescript-deep.html`: TypeScript narrowing and exhaustiveness, and validating outside data at the boundary (unknown + Zod)
  - `frontend-projects.html`: how React (Vite), Angular CLI and TypeScript projects are laid out: every file and config, dev and production builds, tsconfig, organising src/ by feature
- `git.html`: Git series: what a commit really is, branches with merge and rebase, remotes with fetch, pull and push
- `devops.html`: DevOps series: CI/CD pipelines, Infrastructure as Code with Terraform, deployments and GitOps, observability
  - `devops-cicd.html`: a GitHub Actions run, secretless deploys with OIDC, supply-chain security
  - `devops-iac.html`: Terraform state and drift, modules and environments, Terraform in pull requests
  - `devops-deploy.html`: blue-green and canary, feature flags, zero-downtime schema migrations
  - `devops-observability.html`: distributed tracing, SLOs and burn-rate alerts, incident response
- `ai.html`: AI and ML series: how models learn, transformers/CNNs/RNNs, embedding spaces, RAG, production agents, evals and observability, MCP, fine-tuning
  - `ai-fundamentals.html`: backpropagation, overfitting and regularization, evaluation metrics
  - `ai-architectures.html`: tokenization, self-attention, CNNs, RNNs and LSTMs
  - `ai-embeddings.html`: similarity and dimensionality, uses of embeddings, vector search at scale
  - `ai-rag.html`: ingestion pipelines, hybrid search and reranking, context engineering
  - `ai-agents.html`: tool calling, orchestration patterns, memory and state, why agents fail
  - `ai-evals.html`: eval harnesses, agent traces, guardrails, cost and latency
  - `ai-mcp.html`: MCP 2026-07-28 requests, OAuth for remote servers, multi round-trip requests
  - `ai-finetune.html`: LoRA and QLoRA, how assistants are trained, tuning embedding models
- `distributed.html`: distributed systems design: scaling a service, consensus with Raft, resilience (timeouts, retries, bulkheads, circuit breakers), rate limiting and load shedding, plus a system design reference (latency numbers, availability nines, estimates)
  - `ds-loadbalancing.html`: round robin, weighted, least connections, power of two choices, hashing; Layer 4 vs Layer 7; health checks, draining, slow start; DNS and anycast
  - `ds-caching.html`: caching layers; cache-aside, read-through, refresh-ahead; write-through, write-behind, write-around; invalidation races and CDC; stampedes and hot keys
- `security.html`: security series: encryption, certificates and PKI with OpenSSL, secrets management, cloud IAM, Active Directory
  - `sec-crypto.html`: AES-GCM (nonces, associated data, tags); envelope encryption with KMS; HMAC-signed webhooks
  - `sec-pki.html`: running an internal CA; PEM, DER, PKCS#12 and keystores; debugging certificate errors with openssl s_client
  - `sec-secrets.html`: inside Vault and OpenBao; rotating secrets without downtime; responding to a leaked key
  - `sec-iam.html`: cross-account roles; workload identity (EKS Pod Identity, OIDC federation); getting to least privilege
  - `sec-ad.html`: AD attack paths and defences; LDAP for applications; hybrid identity with Entra ID
- `protocols.html`: internet protocols series: what happens when you type a URL, IP, TCP and UDP, DNS, TLS, HTTP
  - `proto-ip.html`: subnets, CIDR and route tables; NAT; traceroute
  - `proto-tcp.html`: TCP handshake and close; flow and congestion control; QUIC and HTTP/3
  - `proto-dns.html`: record types; TTLs and migrations; DNSSEC and encrypted DNS
  - `proto-tls.html`: certificates and chains; mutual TLS; HSTS
  - `proto-http.html`: verbs and nouns (methods and resources); status codes; caching and ETags; HTTP/1.1, 2 and 3; CORS; WebSockets, SSE and gRPC
- `messaging.html`: messaging platforms series: why messaging, message queues (RabbitMQ), event streaming (Apache Kafka), delivery guarantees (idempotent consumers, outbox, dead-letter queues), plus a table for choosing a platform
  - `kafka-internals.html`: a partition on disk, replication with the ISR and high watermark, the KRaft controller quorum, tiered storage
  - `kafka-clients.html`: inside the producer, consumer groups and KIP-848 rebalancing, offsets and duplicates, share groups (Kafka as a queue)
  - `kafka-streaming.html`: transactions and exactly-once, Kafka Streams state, Connect with Debezium CDC and Schema Registry, troubleshooting consumer lag
- `databases.html`: a nine-chapter database series: tables and keys, relational and non-relational data modeling, indexes, the life of a query, query optimization, transactions, replication, sharding, NoSQL databases
  - `db-modeling.html`: normalisation, document modelling (embed or reference), key design for DynamoDB-style stores
  - `db-schema.html`: schema design choices, composite index column order, covering indexes and index cost
  - `db-query.html`: reading execution plans, join algorithms, query anti-patterns
  - `db-transactions.html`: isolation anomalies, MVCC, deadlocks, sagas and the transactional outbox
  - `db-nosql.html`: LSM-tree storage, Dynamo-style rings and quorums (Cassandra), MongoDB replica sets, Redis as cache and data-structure server
  1. Tables, keys and joins
  2. Indexes: from scan to seek
  3. The life of a query
  4. Transactions and ACID
  5. Replication
  6. Sharding
  7. NoSQL databases
- `auth.html`: a six-chapter series on authentication and authorization
  1. Passwords, sessions and cookies
  2. JSON Web Tokens
  3. OAuth 2.0: delegated access
  4. OpenID Connect
  5. SAML single sign-on
  6. Access control: RBAC, ABAC and policy engines

  Each chapter has a deep-dive page (`auth-sessions.html`, `auth-jwt.html`, `auth-oauth.html`, `auth-oidc.html`, `auth-saml.html`, `auth-access.html`) with 3–4 more diagrams, reference tables, code samples and sources.

Open any HTML file in a browser. There is no build step and no dependencies apart from a Google Font.

## Files

| File | Purpose |
|---|---|
| `data.js` | Every diagram's nodes, zones and steps, in `window.DIAGRAMS` |
| `engine.js` | Draws and animates any `.fig[data-k]` on the page |
| `diagrams.css` | Shared look: survey-map colours, light and dark themes |

## Adding a diagram

1. Add an entry to `window.DIAGRAMS` in `data.js`:
   - `zones`: background regions `{x, y, w, h, t}` in a 720×440 viewBox (add `end:1` to right-align the title)
   - `nodes`: boxes `{x, y, w, h, t, s}` (title, subtitle)
   - `init`: optional starting node states, e.g. `{s4: 'off'}`
   - `steps`: `{a, b, m, h, p}` = from node, to node, message on the token, step title, explanation.
     Optional `also: [[a, b, m], ...]` sends parallel tokens; `mark: {id: 'bad'|'warn'|'lead'|'off'|''}` changes node states from that step on.
     `{ph: 'Heading'}` starts a new phase in the step list.
2. Add a `<section>` containing `<div class="card fig" data-k="yourKey">` (copy an existing section).

## Narration

Every diagram has a **Narrate** button. It reads each step aloud with the browser's built-in text-to-speech and moves to the next step when the narration finishes. Only one diagram narrates at a time, and narration stops when you scroll away. While narrating, a speed menu (0.8× to 1.5×) and a voice menu appear; both choices are remembered in the browser. The voice menu lists the English voices installed on the device, natural-sounding ones first; Edge and Safari offer the widest choice. The code is in `engine.js`.

## Tools

The deep-dive pages (`auth-*.html`, `docker-deep.html`, `kubernetes-deep.html`, `frontend-lifecycle.html`, `typescript-deep.html`, `frontend-projects.html`, `devops-*.html`, `ai-*.html`, `db-*.html`, `kafka-*.html`, `ds-*.html`, `proto-*.html`, `sec-*.html`) are generated. Edit the specs in `tools/specs_*.py`, then run `python3 tools/build_deep_dives.py`. `python3 tools/check_diagrams.py` (needs Node.js) lists every diagram and the pages that use it, and flags broken references.

## Search and export

Every page has a search box (press `/`) and an Export button, both added by `site-tools.js`.

- **Search** reads `search-index.js`, one entry per page section, including diagram steps. Rebuild it after adding or changing pages: `python3 tools/build_search_index.py` (needs Node.js).
- **Export** downloads the whole page or chosen sections as a **PDF** or a **Word `.docx`** file, with the text, tables, code and a picture of each diagram followed by its steps. Both are generated in the browser from bundled libraries in `vendor/`, loaded only when you export: [pdfmake](https://github.com/bpampuch/pdfmake) 0.3.16 for PDF (with its Roboto fonts) and [docx](https://github.com/dolanmiu/docx) 9.16.2 for Word, both MIT-licensed. Printing a page (Ctrl+P / Cmd+P) still works too, with print-friendly styles.

