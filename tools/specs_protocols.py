from specs_auth import tbl, code, box, ul
SPECS9 = []

SPECS9.append(dict(file='proto-ip.html', anchor='npip', chname='IP', tab='IP, Subnets and NAT',
 title='Deep dive: IP addressing, subnets and NAT',
 lede='How address blocks are carved into subnets and wired together with route tables (using a cloud VPC as the example), how NAT lets a whole network share one public address, and how traceroute uses the TTL field to reveal the path a packet takes.',
 diagrams=[
  ('ipsubnet', 'Subnets, CIDR and route tables', 'A VPC is a private address range cut into subnets. Route tables decide which subnets can reach the internet, and firewalls decide which ports are open.',
   'A 10.0.0.0/16 VPC is split into public, private and database subnets; route tables send the public subnet to an internet gateway, the private subnet to a NAT gateway, and keep the database subnet local.'),
  ('ipnat', 'NAT: many devices, one public address', 'Port address translation is why your laptop and phone can share one IPv4 address, and why nobody on the internet can connect to them uninvited.',
   'A laptop and a phone with the same source port connect out through a home router, which maps each to a different public port, routes replies back, and drops an unsolicited inbound connection.'),
  ('iptrace', 'Traceroute: mapping the path with TTL', 'Every router decrements the time-to-live; traceroute sends packets that die one hop further each time.',
   'Probes with TTL 1, 2 and 3 expire at successive routers, which reply with ICMP time exceeded, until the destination answers.')],
 ref=box('CIDR cheat sheet', tbl(['Prefix', 'Addresses', 'Typical use'], [
   ['/32', '1', 'One host (a security group rule for one IP)'],
   ['/28', '16', 'Smallest AWS subnet'],
   ['/24', '256', 'A typical subnet'],
   ['/20', '4,096', 'A large subnet (Kubernetes pods)'],
   ['/16', '65,536', 'A typical VPC'],
   ['/8', '16.7 million', '10.0.0.0/8, the largest private range'],
   ['/0', 'everything', 'The default route']]))
  + box('Address ranges to know', tbl(['Range', 'Meaning'], [
   ['10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16', 'Private (RFC 1918), not routed on the internet'],
   ['100.64.0.0/10', 'Carrier-grade NAT'],
   ['127.0.0.0/8, ::1', 'Loopback (this machine)'],
   ['169.254.0.0/16, fe80::/10', 'Link-local; 169.254.169.254 is the cloud metadata service'],
   ['192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24', 'Documentation examples (used on these pages)'],
   ['2001:db8::/32', 'IPv6 documentation range'],
   ['fc00::/7', 'IPv6 unique local (private)']]))
  + box('IPv4 vs IPv6', tbl(['', 'IPv4', 'IPv6'], [
   ['Address size', '32 bits', '128 bits'],
   ['Written as', '203.0.113.20', '2001:db8::20'],
   ['NAT', 'Everywhere', 'Normally unnecessary'],
   ['Address config', 'DHCP', 'SLAAC or DHCPv6'],
   ['Local discovery', 'ARP', 'Neighbor Discovery (ICMPv6)'],
   ['Header', 'Variable, has checksum', 'Fixed 40 bytes, no checksum']]))
  + box('Useful commands', code('''
ip addr                     # addresses on this machine (ipconfig on Windows)
ip route                    # routing table and default gateway
ip neigh                    # ARP / neighbour cache
traceroute -n shop.example.com
mtr shop.example.com        # continuous traceroute with loss per hop
curl -4 ifconfig.me ; curl -6 ifconfig.me   # your public IPv4 / IPv6''')),
 sources=[('RFC 791: Internet Protocol', 'https://www.rfc-editor.org/rfc/rfc791'),
  ('RFC 8200: IPv6 specification', 'https://www.rfc-editor.org/rfc/rfc8200'),
  ('RFC 1918: Address allocation for private internets', 'https://www.rfc-editor.org/rfc/rfc1918'),
  ('RFC 4632: Classless inter-domain routing (CIDR)', 'https://www.rfc-editor.org/rfc/rfc4632'),
  ('AWS: VPC subnets and route tables', 'https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html')]))

SPECS9.append(dict(file='proto-tcp.html', anchor='nptcp', chname='TCP and UDP', tab='TCP, UDP and QUIC',
 title='Deep dive: TCP, UDP and QUIC',
 lede='The TCP connection lifecycle from SYN to TIME_WAIT, how flow control and congestion control decide how fast data may be sent, and how QUIC rebuilds reliable transport on UDP for HTTP/3.',
 diagrams=[
  ('tcphs', 'Opening and closing a connection', 'The three-way handshake, the queues behind listen(), the four-way close and why TIME_WAIT exists.',
   'A client sends SYN with options, the server holds a half-open connection, replies SYN-ACK and receives ACK; the connection closes with FIN and ACK, the client waits in TIME_WAIT, and RST aborts.'),
  ('tcpcc', 'Flow control and congestion control', 'Two windows limit how much data can be in flight: one protects the receiver, the other protects the network.',
   'A sender in slow start sends segments through a bottleneck; the receiver advertises its window; a segment is dropped, duplicate ACKs trigger a fast retransmit and the sender halves its congestion window.'),
  ('npquic', 'QUIC and HTTP/3', 'A new transport on UDP: faster handshakes, independent streams and connections that survive network changes.',
   'A phone opens a QUIC connection combining transport and TLS handshakes, resumes with 0-RTT, sends three streams where a lost packet only delays one, and keeps the connection when it moves from Wi-Fi to 5G.')],
 ref=box('TCP vs UDP vs QUIC', tbl(['', 'TCP', 'UDP', 'QUIC'], [
   ['Connection setup', '1 RTT (+1 for TLS 1.3)', 'None', '1 RTT including TLS; 0-RTT on resume'],
   ['Reliable, ordered', 'Yes, one byte stream', 'No', 'Yes, per stream'],
   ['Head-of-line blocking', 'Yes', 'n/a', 'Only within a stream'],
   ['Encryption', 'Separate (TLS)', 'None (DTLS optional)', 'Built in, mandatory'],
   ['Congestion control', 'Yes, in the kernel', 'No', 'Yes, in user space'],
   ['Survives IP change', 'No', 'n/a', 'Yes (connection IDs)'],
   ['Used by', 'HTTP/1.1, HTTP/2, databases, SSH', 'DNS, VoIP, games, video', 'HTTP/3, DNS over QUIC']]), wide=True)
  + box('TCP states you will see', tbl(['State', 'Meaning'], [
   ['LISTEN', 'Server waiting for connections'],
   ['SYN_SENT / SYN_RCVD', 'Handshake in progress'],
   ['ESTABLISHED', 'Open; data flows'],
   ['FIN_WAIT_1/2', 'We closed; waiting for the peer'],
   ['CLOSE_WAIT', 'Peer closed; our app has not. Many of these = a socket leak in your code'],
   ['TIME_WAIT', 'We closed first; waiting out stray segments'],
   ['LAST_ACK', 'Waiting for the final ACK']]))
  + box('Tuning knobs that matter in applications', ul([
   'Reuse connections: HTTP keep-alive and database connection pools avoid a handshake per request.',
   'Set connect and read timeouts on every client; the OS defaults are minutes.',
   'Enable TCP keep-alive (or application pings) for long idle connections through NAT and load balancers.',
   '<code>TCP_NODELAY</code> disables Nagle’s algorithm for small, latency-sensitive messages.',
   'Long, fat links (high bandwidth × high RTT) need large socket buffers to fill the pipe.',
   'Many CLOSE_WAIT sockets mean your code is not closing connections; many TIME_WAIT on a client mean it is not reusing them.']))
  + box('Commands', code('''
ss -tan                          # all TCP sockets with states
ss -tan state close-wait         # find leaks
ss -ti dst 203.0.113.20          # cwnd, rtt, retransmits per connection
sysctl net.ipv4.tcp_congestion_control   # cubic or bbr
curl --http3 -I https://example.com      # test HTTP/3 (QUIC)''')),
 sources=[('RFC 9293: Transmission Control Protocol', 'https://www.rfc-editor.org/rfc/rfc9293'),
  ('RFC 768: User Datagram Protocol', 'https://www.rfc-editor.org/rfc/rfc768'),
  ('RFC 9000: QUIC', 'https://www.rfc-editor.org/rfc/rfc9000'),
  ('RFC 9438: CUBIC congestion control', 'https://www.rfc-editor.org/rfc/rfc9438'),
  ('Google: BBR congestion control', 'https://research.google/pubs/bbr-congestion-based-congestion-control-2/'),
  ('High Performance Browser Networking: Building blocks of TCP', 'https://hpbn.co/building-blocks-of-tcp/')]))

SPECS9.append(dict(file='proto-dns.html', anchor='npdns', chname='DNS', tab='DNS Records and DNSSEC',
 title='Deep dive: DNS records, caching and security',
 lede='The record types every engineer meets, how TTLs and caching shape what happens when you change a record (and how to migrate a site without downtime), and the two different ways DNS is secured: encryption for privacy and DNSSEC for authenticity.',
 diagrams=[
  ('dnsrec', 'Record types', 'One name can hold many kinds of records: addresses, aliases, mail servers, policy text and hints for browsers.',
   'dig asks the example.com zone for A and AAAA, CNAME, MX, TXT, CAA and HTTPS records, and NS and SOA records about the zone itself.'),
  ('dnsttl', 'TTLs, caching and migrations', 'Caching makes DNS fast and changes slow. Here is how to move a site without stranding users.',
   'Resolvers cache an address for an hour; the owner lowers the TTL to 60 seconds a day early, then changes the record, traffic moves to the new server, and a negative answer is cached too.'),
  ('dnssec', 'Encrypted DNS and DNSSEC', 'Encryption hides your queries; DNSSEC proves the answers are genuine. They solve different problems.',
   'A browser queries a resolver over DNS over HTTPS; the resolver verifies signed records through a chain of DS records up to the root key and rejects a forged answer.')],
 ref=box('Record types', tbl(['Type', 'Holds', 'Example'], [
   ['A / AAAA', 'IPv4 / IPv6 address', '<code>shop.example.com. 300 A 203.0.113.20</code>'],
   ['CNAME', 'Alias to another name', '<code>www 300 CNAME shop.example.com.</code>'],
   ['MX', 'Mail servers with priority', '<code>example.com. MX 10 mail.example.com.</code>'],
   ['TXT', 'Text: SPF, DKIM, DMARC, verification', '<code>"v=spf1 include:_spf.example.net -all"</code>'],
   ['NS', 'Authoritative name servers', '<code>example.com. NS ns1.dnshost.net.</code>'],
   ['SOA', 'Zone serial, timers, negative TTL', 'One per zone'],
   ['CAA', 'CAs allowed to issue certificates', '<code>0 issue "letsencrypt.org"</code>'],
   ['SRV', 'Host and port for a service', '<code>_sip._tcp 10 5 5060 sip.example.com.</code>'],
   ['HTTPS / SVCB', 'Connection hints (HTTP/3, ECH)', '<code>1 . alpn="h3,h2"</code>'],
   ['PTR', 'Reverse lookup: IP to name', '<code>20.113.0.203.in-addr.arpa.</code>']]), wide=True)
  + box('Migration checklist', ul([
   'A day or more ahead, lower the TTL on records you will change (to 60–300 s).',
   'Wait at least the old TTL before changing anything.',
   'Change the record; verify from several public resolvers (<code>dig @1.1.1.1</code>, <code>@8.8.8.8</code>).',
   'Keep the old target running until its traffic drops to zero.',
   'Raise the TTL again once stable.',
   'For CDNs and load balancers, prefer CNAME or ALIAS records to their hostnames over hard-coded IPs.']))
  + box('Privacy vs authenticity', tbl(['', 'DoH / DoT', 'DNSSEC'], [
   ['Protects', 'Query privacy on the client–resolver hop', 'Answer authenticity end to end'],
   ['Stops', 'Eavesdropping, on-path tampering of that hop', 'Spoofing, cache poisoning'],
   ['Configured by', 'Clients and resolvers', 'Zone owners (sign) and resolvers (validate)'],
   ['Port', '443 (DoH), 853 (DoT)', 'Same as normal DNS']]))
  + box('Commands', code('''
dig +trace shop.example.com            # follow root → TLD → authoritative
dig shop.example.com ANY +noall +answer
dig @1.1.1.1 shop.example.com +dnssec  # look for the "ad" flag and RRSIGs
dig -x 203.0.113.20                    # reverse lookup
nslookup -type=MX example.com          # Windows-friendly''')),
 sources=[('RFC 1034 and RFC 1035: DNS concepts and specification', 'https://www.rfc-editor.org/rfc/rfc1035'),
  ('RFC 9460: SVCB and HTTPS resource records', 'https://www.rfc-editor.org/rfc/rfc9460'),
  ('RFC 8484: DNS over HTTPS', 'https://www.rfc-editor.org/rfc/rfc8484'),
  ('RFC 4033: DNSSEC introduction and requirements', 'https://www.rfc-editor.org/rfc/rfc4033'),
  ('IANA: Root servers', 'https://www.iana.org/domains/root/servers')]))

SPECS9.append(dict(file='proto-tls.html', anchor='nptls', chname='TLS', tab='TLS Certificates and mTLS',
 title='Deep dive: certificates, mutual TLS and HSTS',
 lede='Where certificates come from and how browsers decide to trust them, how mutual TLS gives services verified identities, and how HSTS closes the gap that plain-HTTP first visits leave open.',
 diagrams=[
  ('tlscert', 'Certificates and chains of trust', 'From an ACME order to a padlock: issuance, Certificate Transparency, and the checks a browser makes.',
   'An ACME client proves domain control to a CA, which logs the certificate in CT logs and issues it; the server sends leaf and intermediate, and the browser verifies each signature up to a root in its trust store.'),
  ('tlsmtls', 'Mutual TLS between services', 'When the server also asks for a certificate, both ends know exactly who they are talking to.',
   'An internal CA issues short-lived certificates to two services; in the handshake the payments service requests the orders service’s certificate, both verify, and the identity drives authorization; a service mesh rotates certificates.'),
  ('tlshsts', 'HSTS and SSL stripping', 'HTTPS only protects you once you are on it. HSTS makes sure you never start anywhere else.',
   'An attacker on public Wi-Fi intercepts a first plain-HTTP request and proxies HTTPS to the real site; with HSTS the browser goes straight to HTTPS.')],
 ref=box('TLS 1.2 vs TLS 1.3', tbl(['', 'TLS 1.2', 'TLS 1.3'], [
   ['Full handshake', '2 round trips', '1 round trip'],
   ['Resumption', '1 round trip', '0-RTT possible (replayable)'],
   ['Key exchange', 'RSA or (EC)DHE', '(EC)DHE only: always forward-secret; hybrid post-quantum groups'],
   ['Ciphers', 'Many, some weak', 'Five AEAD suites'],
   ['Certificate', 'Sent in clear', 'Encrypted']]))
  + box('Certificate lifetime limits (CA/Browser Forum)', tbl(['Issued', 'Maximum validity'], [
   ['Before 15 March 2026', '398 days'],
   ['From 15 March 2026', '200 days'],
   ['From 15 March 2027', '100 days'],
   ['From 15 March 2029', '47 days']]) + '<p>Automate renewal (ACME, cert-manager, cloud-managed certificates) and alert on expiry.</p>')
  + box('Inspecting a server', code('''
# chain, protocol, cipher, key exchange group
openssl s_client -connect shop.example.com:443 -servername shop.example.com </dev/null

# expiry date of the leaf certificate
echo | openssl s_client -connect shop.example.com:443 -servername shop.example.com 2>/dev/null \\
  | openssl x509 -noout -dates -subject -issuer -ext subjectAltName

# mutual TLS with curl
curl --cert client.pem --key client.key --cacert internal-ca.pem https://payments.internal/charge'''), wide=True)
  + box('Security headers that work with TLS', tbl(['Header', 'Purpose'], [
   ['<code>Strict-Transport-Security: max-age=31536000; includeSubDomains; preload</code>', 'HTTPS only for a year; eligible for the preload list'],
   ['<code>Content-Security-Policy: upgrade-insecure-requests</code>', 'Upgrade http:// subresources automatically'],
   ['<code>Set-Cookie: …; Secure</code>', 'Never send the cookie over plain HTTP']]))
  + box('Common TLS problems', ul([
   '<strong>Missing intermediate:</strong> works in browsers that cache intermediates, fails in curl and Java. Serve the full chain.',
   '<strong>Expired certificate:</strong> the most common outage cause. Automate and monitor.',
   '<strong>Name mismatch:</strong> the hostname must be in subjectAltName; the Common Name is ignored.',
   '<strong>Java trust stores:</strong> internal CAs must be added to the JVM’s cacerts or a custom trust store.',
   '<strong>Clock skew:</strong> a client with a wrong clock sees valid certificates as expired or not yet valid.'])),
 sources=[('RFC 8446: TLS 1.3', 'https://www.rfc-editor.org/rfc/rfc8446'),
  ('RFC 8555: ACME', 'https://www.rfc-editor.org/rfc/rfc8555'),
  ('RFC 6962: Certificate Transparency', 'https://www.rfc-editor.org/rfc/rfc6962'),
  ('RFC 6797: HTTP Strict Transport Security', 'https://www.rfc-editor.org/rfc/rfc6797'),
  ('DigiCert: TLS certificate validity changes', 'https://www.digicert.com/faq/tls-ssl-certificate-validity'),
  ('Cloudflare: post-quantum encryption adoption', 'https://blog.cloudflare.com/post-quantum-visibility/'),
  ('SPIFFE: secure production identity framework', 'https://spiffe.io/')]))

SPECS9.append(dict(file='proto-http.html', anchor='nphttp', chname='HTTP', tab='HTTP Methods, Status Codes and Versions',
 title='Deep dive: HTTP, from verbs and nouns to HTTP/3',
 lede='Designing with HTTP’s nouns (resources and URLs) and verbs (methods), reading status codes, making caching and safe updates work with ETags, what changed between HTTP/1.1, HTTP/2 and HTTP/3, how CORS decides what a script may read, and the protocols used for real-time and service-to-service traffic.',
 diagrams=[
  ('httpverbs', 'Nouns and verbs: resources and methods', 'URLs name things; methods say what to do with them. Getting this split right is most of REST API design.',
   'A client lists /orders with GET and a query string, creates an order with POST, then reads, replaces, patches and deletes /orders/9817, reads a sub-collection, and searches with the new QUERY method.'),
  ('httpstatus', 'Status codes', 'The first digit tells the client what kind of thing happened; the rest says exactly what.',
   'Responses from each class reach the client: 200 and 201; 301, 308 and 304; 400, 422, 401, 403, 404, 409 and 429; 500, 502, 503 and 504; and 101 and 103.'),
  ('httpcache', 'Caching, ETags and conditional requests', 'Freshness avoids requests; validation makes the ones you send cheap; preconditions make writes safe.',
   'The origin sends a response with an ETag and max-age; the browser and CDN reuse it, later revalidate with If-None-Match and get 304; a PUT with If-Match is refused with 412 because someone changed the resource.'),
  ('httpvers', 'HTTP/1.1, HTTP/2 and HTTP/3', 'Same methods, headers and status codes, three ways of carrying them.',
   'HTTP/1.1 sends one request at a time per connection; HTTP/2 interleaves streams on one TCP connection; HTTP/3 is advertised with Alt-Svc and carries streams over QUIC.'),
  ('httpcors', 'CORS: cross-origin requests', 'Why a browser refuses to let a script read another site’s response, and how a server opts in.',
   'A page on app.shop.example fetches from api.shop.example; the browser sends an OPTIONS preflight, the API allows the origin, the PUT goes through, and a script on evil.example is refused.'),
  ('httprt', 'Beyond request-response: WebSockets, SSE and gRPC', 'When the server needs to push, or services need fast typed calls.',
   'A client upgrades to a WebSocket and exchanges frames, opens a server-sent event stream that delivers live scores, and calls a gRPC method over HTTP/2 that returns a grpc-status.')],
 ref=box('Methods', tbl(['Method', 'Purpose', 'Safe', 'Idempotent', 'Body', 'Cacheable'], [
   ['GET', 'Read a resource', 'Yes', 'Yes', 'No', 'Yes'],
   ['HEAD', 'GET without the body', 'Yes', 'Yes', 'No', 'Yes'],
   ['QUERY', 'Query with a body (RFC 10008)', 'Yes', 'Yes', 'Yes', 'Yes'],
   ['OPTIONS', 'Capabilities, CORS preflight', 'Yes', 'Yes', 'Optional', 'No'],
   ['POST', 'Create, or process', 'No', 'No', 'Yes', 'Rarely'],
   ['PUT', 'Replace (or create at a known URL)', 'No', 'Yes', 'Yes', 'No'],
   ['PATCH', 'Partial update', 'No', 'Not necessarily', 'Yes', 'No'],
   ['DELETE', 'Remove', 'No', 'Yes', 'Rarely', 'No']]), wide=True)
  + box('Resource naming (nouns)', tbl(['Do', 'Avoid'], [
   ['<code>GET /orders</code>', '<code>GET /getOrders</code>'],
   ['<code>POST /orders</code>', '<code>POST /orders/create</code>'],
   ['<code>DELETE /orders/9817</code>', '<code>POST /deleteOrder?id=9817</code>'],
   ['<code>GET /customers/42/orders</code>', '<code>GET /orders/byCustomer/42/list</code>'],
   ['<code>GET /orders?status=new&amp;sort=-created</code>', 'Filters in the path'],
   ['<code>POST /orders/9817/cancellation</code>', '<code>POST /orders/9817/cancel</code> (an action as a noun resource)']]) + '<p>Plural nouns, lowercase, hyphens; IDs in the path, filters in the query string; version in the path (<code>/v1</code>) or a header, consistently.</p>')
  + box('Status codes you will use most', tbl(['Code', 'Use when'], [
   ['200 OK', 'Success with a body'], ['201 Created', 'POST created something (send Location)'],
   ['202 Accepted', 'Work queued; give a status URL'], ['204 No Content', 'Success, nothing to return'],
   ['301 / 308', 'Moved permanently (308 keeps the method)'], ['302 / 307', 'Temporary redirect (307 keeps the method)'],
   ['304 Not Modified', 'Conditional GET: cache still valid'],
   ['400 Bad Request', 'Malformed syntax'], ['401 Unauthorized', 'Not authenticated'], ['403 Forbidden', 'Authenticated, not allowed'],
   ['404 Not Found', 'No such resource'], ['405 Method Not Allowed', 'Wrong verb for this noun (send Allow)'],
   ['409 Conflict', 'State conflict, duplicate'], ['412 Precondition Failed', 'If-Match failed'],
   ['415 Unsupported Media Type', 'Wrong Content-Type'], ['422 Unprocessable Content', 'Validation failed'],
   ['429 Too Many Requests', 'Rate limited (send Retry-After)'],
   ['500 / 502 / 503 / 504', 'Server error / bad upstream / overloaded / upstream timeout']]))
  + box('An error body (RFC 9457 Problem Details)', code('''
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://api.shop.example/problems/invalid-quantity",
  "title": "Quantity must be positive",
  "status": 422,
  "detail": "Item B-1042 has quantity -3",
  "instance": "/orders/9817"
}''') + '<p>One consistent error format lets every client handle failures the same way.</p>')
  + box('A request and response on the wire (HTTP/1.1)', code('''
PUT /orders/9817 HTTP/1.1
Host: api.shop.example
Authorization: Bearer eyJhbGciOi…
Content-Type: application/json
If-Match: "v7"
Idempotency-Key: 5f1c2e9a-…

{"sku": "B-1042", "qty": 3}

HTTP/1.1 200 OK
Content-Type: application/json
ETag: "v8"
Cache-Control: no-store

{"id": 9817, "sku": "B-1042", "qty": 3, "status": "new"}'''), wide=True)
  + box('HTTP/1.1 vs HTTP/2 vs HTTP/3', tbl(['', 'HTTP/1.1', 'HTTP/2', 'HTTP/3'], [
   ['Format', 'Text', 'Binary frames', 'Binary frames'],
   ['Concurrency', '1 per connection (~6 connections)', 'Many streams, 1 connection', 'Many streams, 1 connection'],
   ['Header compression', 'None', 'HPACK', 'QPACK'],
   ['Transport', 'TCP', 'TCP', 'QUIC over UDP'],
   ['Head-of-line blocking', 'Per connection', 'At the TCP level', 'Per stream only'],
   ['Spec', 'RFC 9112', 'RFC 9113', 'RFC 9114']]))
  + box('Real-time options compared', tbl(['', 'Polling', 'SSE', 'WebSocket', 'gRPC streaming'], [
   ['Direction', 'Client asks', 'Server → client', 'Both', 'Both'],
   ['Transport', 'Plain HTTP', 'Plain HTTP', 'Upgraded connection', 'HTTP/2'],
   ['Browser support', 'Everywhere', 'Everywhere', 'Everywhere', 'Via gRPC-Web'],
   ['Good for', 'Rare updates', 'Feeds, notifications, AI token streams', 'Chat, games, collaboration', 'Service to service']]))
  + box('HTTP API checklist', ul([
   'Nouns in paths, verbs as methods; never change state on GET.',
   'Return 201 with Location on create; 204 when there is nothing to say.',
   'Use 4xx for client mistakes and 5xx for server failures, consistently; never 200 with an error inside.',
   'Use one error format (Problem Details) everywhere.',
   'Support idempotency keys on POST for anything with money or side effects.',
   'Send ETags; honour If-None-Match for caching and If-Match for safe updates.',
   'Paginate collections (cursor-based for large or changing data).',
   'Set Cache-Control deliberately on every response, even if it is <code>no-store</code>.'])),
 sources=[('RFC 9110: HTTP Semantics', 'https://www.rfc-editor.org/rfc/rfc9110'),
  ('RFC 9111: HTTP Caching', 'https://www.rfc-editor.org/rfc/rfc9111'),
  ('RFC 9112, 9113, 9114: HTTP/1.1, HTTP/2, HTTP/3', 'https://www.rfc-editor.org/rfc/rfc9114'),
  ('RFC 10008: The HTTP QUERY method (June 2026)', 'https://www.rfc-editor.org/rfc/rfc10008'),
  ('RFC 9457: Problem Details for HTTP APIs', 'https://www.rfc-editor.org/rfc/rfc9457'),
  ('MDN: HTTP response status codes', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status'),
  ('MDN: Cross-Origin Resource Sharing (CORS)', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS'),
  ('RFC 6455: The WebSocket protocol', 'https://www.rfc-editor.org/rfc/rfc6455'),
  ('gRPC: Core concepts', 'https://grpc.io/docs/what-is-grpc/core-concepts/')]))
