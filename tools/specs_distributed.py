from specs_auth import tbl, code, box, ul
SPECS8 = []

SPECS8.append(dict(file='ds-loadbalancing.html', anchor='dsscale', chname='Scaling a service', tab='Load Balancing',
 title='Deep dive: load balancing',
 lede='How a load balancer chooses a server (round robin and its alternatives), the difference between Layer 4 and Layer 7 balancing, how health checks, draining and slow start keep deployments invisible to users, and how traffic is spread across regions with DNS and anycast.',
 diagrams=[
  ('lbalgo', 'Choosing a server: round robin and beyond', 'Round robin is the default for good reason, but real request costs vary. Here is when to use weights, least connections, power of two choices and hashing.',
   'A load balancer sends requests round robin to four servers, gives a bigger server double weight, sends the next request to the least busy server, samples two servers, hashes a user to one server, and loses that user’s session when the server dies.'),
  ('lbl4l7', 'Layer 4 vs Layer 7', 'Balancing connections or balancing requests: the choice decides what the balancer can see, route and protect.',
   'A Layer 4 balancer forwards a whole TCP connection to one backend; a Layer 7 balancer terminates TLS, reads each HTTP request and routes /api to the API pool and everything else to the web pool.'),
  ('lbhealth', 'Health checks, draining and slow start', 'The difference between a deployment users never notice and one that drops requests.',
   'A load balancer health-checks servers, removes a failing one, ejects outliers, drains a server before a deployment replaces it, and ramps traffic slowly to a new cold server.'),
  ('lbglobal', 'Global load balancing: DNS and anycast', 'Sending each user to the nearest healthy region, and moving them when a region fails.',
   'GeoDNS returns the nearest region to a user in Paris, stops returning it when it fails and returns another region; anycast routes one IP address to the nearest edge site through BGP.')],
 ref=box('Algorithms and where to find them', tbl(['Algorithm', 'Best for', 'NGINX', 'HAProxy', 'Envoy', 'AWS ALB'], [
   ['Round robin', 'Identical servers, similar requests', 'default', '<code>roundrobin</code>', '<code>ROUND_ROBIN</code>', 'default'],
   ['Weighted', 'Mixed server sizes, canaries', '<code>weight=</code>', '<code>weight</code>', 'endpoint weights', 'weighted target groups'],
   ['Least connections / requests', 'Variable request cost, long requests', '<code>least_conn</code>', '<code>leastconn</code>', '<code>LEAST_REQUEST</code> (two choices)', 'least outstanding requests'],
   ['Random with two choices', 'Many balancers, large pools', '<code>random two least_conn</code>', '<code>random(2)</code>', '<code>LEAST_REQUEST</code>', 'weighted random'],
   ['Hash / consistent hash', 'Cache locality, session affinity', '<code>hash $key consistent</code>', '<code>hash-type consistent</code>', '<code>RING_HASH</code>, <code>MAGLEV</code>', 'sticky sessions (cookie)']]), wide=True)
  + box('Layer 4 vs Layer 7', tbl(['', 'Layer 4', 'Layer 7'], [
   ['Unit balanced', 'Connection or flow', 'Request'],
   ['Sees', 'IP addresses and ports', 'Full HTTP: path, headers, cookies'],
   ['TLS', 'Usually passed through', 'Terminated (and optionally re-encrypted)'],
   ['Routing', 'By port', 'By host, path, header, method'],
   ['Extras', 'Static IPs, client IP preserved, very high throughput', 'WAF, auth, retries, rate limits, compression'],
   ['Examples', 'AWS NLB, Azure Load Balancer, IPVS, HAProxy TCP mode', 'AWS ALB, NGINX, Envoy, Traefik, API gateways']]))
  + box('An NGINX upstream with health and draining basics', code('''
upstream orders {
    least_conn;                            # or omit for round robin
    server 10.0.1.10:8080 weight=2;        # bigger instance
    server 10.0.1.11:8080 max_fails=3 fail_timeout=30s;
    server 10.0.1.12:8080 max_fails=3 fail_timeout=30s;
    server 10.0.1.13:8080 backup;          # only if all others fail
    keepalive 64;                          # reuse upstream connections
}
server {
    listen 443 ssl;
    location /api/ {
        proxy_pass http://orders;
        proxy_next_upstream error timeout http_502 http_503;
        proxy_next_upstream_tries 2;       # bounded retry on another server
        proxy_connect_timeout 1s;
        proxy_read_timeout 5s;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}'''))
  + box('AWS target group health check defaults', tbl(['Setting', 'Default', 'Typical change'], [
   ['Interval', '30 s', '10 s for faster detection'],
   ['Timeout', '5 s', 'Keep below the interval'],
   ['Unhealthy threshold', '2', 'Keep'],
   ['Healthy threshold', '5', '2–3 for faster recovery'],
   ['Deregistration delay', '300 s', '30–60 s for short requests'],
   ['Slow start', 'Off', '30–120 s for JVM and cache-heavy apps']]))
  + box('Checklist', ul([
   'Keep servers stateless; put sessions in a signed token or a shared store, not in sticky memory.',
   'Use least-requests (or power of two choices) when request times vary a lot.',
   'Make health checks cheap and local; do not fail them because a shared dependency is slow.',
   'Handle SIGTERM: stop accepting new work, finish in-flight requests, then exit.',
   'Set connect and read timeouts on the balancer, and limit retries to idempotent requests.',
   'Long-lived HTTP/2, gRPC and WebSocket connections need Layer 7 balancing or client-side balancing, or load ends up uneven.',
   'Blue-green and canary releases are built on the same weights and target groups: see the <a href="devops-deploy.html">DevOps deployments deep dive</a>.'])),
 sources=[('NGINX: HTTP load balancing', 'https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/'),
  ('Envoy: Load balancing overview', 'https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/upstream/load_balancing/overview'),
  ('HAProxy configuration manual: balance', 'https://docs.haproxy.org/'),
  ('AWS: Application Load Balancer target groups', 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html'),
  ('AWS: Network Load Balancer', 'https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html'),
  ('Mitzenmacher: The power of two choices in randomized load balancing', 'https://www.eecs.harvard.edu/~michaelm/postscripts/mythesis.pdf'),
  ('Google: Maglev, a fast and reliable software network load balancer', 'https://research.google/pubs/maglev-a-fast-and-reliable-software-network-load-balancer/'),
  ('Cloudflare: What is anycast?', 'https://www.cloudflare.com/learning/cdn/glossary/anycast-network/')]))

SPECS8.append(dict(file='ds-caching.html', anchor='dsscale', chname='Scaling a service', tab='Caching Strategies',
 title='Deep dive: caching strategies',
 lede='Where caches live, the read and write strategies (cache-aside, read-through, refresh-ahead, write-through, write-behind, write-around), how stale data creeps in and how to invalidate it, and how to stop a hot key from taking down the database. Redis itself is covered in the NoSQL deep dive.',
 diagrams=[
  ('clayers', 'The layers of caching', 'A request can be answered by the browser, a CDN, the app’s own memory, a distributed cache or the database’s buffer pool. Each layer trades freshness for speed.',
   'A user request checks the browser cache, then the CDN, the in-process cache, the distributed cache and finally the database, and the hit ratio of each layer is measured.'),
  ('cread', 'Read strategies', 'Who loads the cache, and when: the application on a miss, the cache itself, or a background refresher before anything expires.',
   'Cache-aside: the application misses, reads the database and fills the cache with a TTL; read-through: the cache’s loader fetches on a miss; refresh-ahead: popular keys are reloaded before they expire.'),
  ('cwrite', 'Write strategies', 'What happens to the cache when data changes: write to both, write later, or skip the cache and invalidate.',
   'Write-through writes to the cache and synchronously to the database; write-behind acknowledges at once and flushes batched updates later; write-around writes to the database and deletes the cached key.'),
  ('cinval', 'Invalidation and the stale-data race', 'Why deleting a key after a write can still leave stale data, and the defences: TTLs, versions and invalidation from the database change log.',
   'A slow reader reads an old price, a writer updates the database and deletes the key, and the reader writes the stale price into the cache; a change-data-capture stream later invalidates the key reliably.'),
  ('cstampede', 'Stampedes and hot keys', 'The moment a popular key expires, every request can hit the database at once. Four ways to prevent it.',
   'Thousands of requests miss on an expired hot key and overload the database; a single-flight lock lets one request rebuild, TTLs get jitter, readers refresh early, and a local cache absorbs a hot key.')],
 ref=box('Strategies compared', tbl(['Strategy', 'How it works', 'Strengths', 'Weaknesses', 'Good for'], [
   ['Cache-aside', 'App reads cache, loads DB on miss, fills cache', 'Simple, resilient to cache outages, caches only what is used', 'First read is slow; app code owns the logic', 'The default for most reads'],
   ['Read-through', 'Cache library loads on miss', 'Clean code, coalesces concurrent misses', 'Needs a cache that supports loaders', 'In-process caches, frameworks'],
   ['Refresh-ahead', 'Reload before expiry', 'No misses on hot keys', 'Wasted reloads on cold keys', 'A known hot set'],
   ['Write-through', 'Write cache and DB synchronously', 'Cache always fresh after writes', 'Slower writes; caches unread data', 'Read-after-write heavy data'],
   ['Write-behind', 'Write cache now, DB later in batches', 'Very fast writes, far fewer DB writes', 'Data loss if the cache fails before flushing', 'Counters, metrics, activity'],
   ['Write-around', 'Write DB only; invalidate cache', 'No cache pollution', 'Next read misses', 'Write-heavy, rarely re-read data']]), wide=True)
  + box('Eviction policies', tbl(['Policy', 'Evicts', 'Notes'], [
   ['LRU', 'Least recently used', 'Good general default'],
   ['LFU', 'Least frequently used', 'Better when popularity is stable; resists one-off scans'],
   ['W-TinyLFU', 'Admission by frequency + LRU window', 'Caffeine’s policy; near-optimal hit ratios'],
   ['TTL-based', 'Soonest to expire', '<code>volatile-ttl</code> in Redis'],
   ['FIFO / random', 'Oldest / any', 'Cheap; fine when keys are equally useful'],
   ['No eviction', 'Nothing: writes fail when full', 'Redis default; right for data you cannot lose']]))
  + box('HTTP caching headers (RFC 9111)', tbl(['Header', 'Meaning'], [
   ['<code>Cache-Control: max-age=60</code>', 'Fresh for 60 s in any cache'],
   ['<code>s-maxage=300</code>', 'Fresh for 300 s in shared caches (CDN) only'],
   ['<code>private</code>', 'Browser only; never in a shared cache'],
   ['<code>no-store</code>', 'Do not cache at all (sensitive data)'],
   ['<code>no-cache</code>', 'May store, but must revalidate before each use'],
   ['<code>stale-while-revalidate=30</code>', 'Serve stale for 30 s while refreshing in the background (RFC 5861)'],
   ['<code>ETag</code> / <code>If-None-Match</code>', 'Revalidate; 304 Not Modified if unchanged'],
   ['<code>Vary: Accept-Encoding</code>', 'Separate cache entries per header value']]))
  + box('Cache-aside with a local and a shared tier (Java)', code('''
// L1: Caffeine in-process, L2: Redis, source: database
LoadingCache<Long, Product> l1 = Caffeine.newBuilder()
    .maximumSize(10_000)
    .expireAfterWrite(Duration.ofSeconds(30))      // short: each instance has its own copy
    .build(this::loadFromRedisOrDb);              // coalesces concurrent misses

Product loadFromRedisOrDb(long id) {
  String key = "product:" + id;
  String json = redis.get(key);
  if (json != null) return mapper.readValue(json, Product.class);
  Product p = repo.findById(id).orElseThrow();
  int ttl = 600 + ThreadLocalRandom.current().nextInt(60);   // jitter
  redis.setex(key, ttl, mapper.writeValueAsString(p));
  return p;
}

@Transactional
void updatePrice(long id, BigDecimal price) {
  repo.updatePrice(id, price);
  afterCommit(() -> { redis.del("product:" + id); l1.invalidate(id); });  // delete, don’t update
}'''), wide=True)
  + box('What not to cache, and other rules', ul([
   'Do not cache what must be exactly right at read time (balances, stock at checkout) unless you can tolerate the staleness window.',
   'Never put personalised or authorised responses in a shared cache without a cache key that includes the user or role.',
   'Every entry gets a TTL; add jitter.',
   'Invalidate after the database commit, not before, and delete rather than update.',
   'Size the cache for the working set, and alert on hit ratio, evictions and memory.',
   'Plan for the cache being empty: after a restart or failover the database must survive the cold start (warm it, or limit concurrency).',
   'Cache negative results (“not found”) briefly, or a flood of requests for missing IDs bypasses the cache.']))
  + box('Choosing a strategy', tbl(['Situation', 'Start with'], [
   ['Read-heavy, tolerates seconds of staleness', 'Cache-aside + TTL + delete on write'],
   ['Very hot keys', 'Single flight + jitter + small local cache'],
   ['Must be fresh right after a write', 'Write-through, or read from the database for that user'],
   ['Huge write rate on counters', 'Write-behind with periodic flush'],
   ['Many writers and code paths', 'Invalidate from CDC (Debezium)'],
   ['Static assets and public pages', 'CDN with long max-age and versioned file names']])),
 sources=[('AWS: Caching best practices', 'https://aws.amazon.com/caching/best-practices/'),
  ('AWS Builders’ Library: Caching challenges and strategies', 'https://aws.amazon.com/builders-library/caching-challenges-and-strategies/'),
  ('RFC 9111: HTTP Caching', 'https://www.rfc-editor.org/rfc/rfc9111'),
  ('RFC 5861: stale-while-revalidate and stale-if-error', 'https://www.rfc-editor.org/rfc/rfc5861'),
  ('Redis: Key eviction', 'https://redis.io/docs/latest/develop/reference/eviction/'),
  ('Nishtala et al.: Scaling Memcache at Facebook (leases)', 'https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/nishtala'),
  ('Vattani, Chierichetti, Lowenstein: Optimal probabilistic cache stampede prevention (XFetch)', 'https://www.vldb.org/pvldb/vol8/p886-vattani.pdf'),
  ('Caffeine: design and efficiency (W-TinyLFU)', 'https://github.com/ben-manes/caffeine/wiki/Efficiency')]))
