from specs_auth import tbl, code, box, ul
SPECS6 = []

SPECS6.append(dict(file='db-modeling.html', anchor='modeling', chname='Data modeling', tab='Data Modeling',
 title='Deep dive: relational and non-relational data modeling',
 lede='How to turn a business into tables with normalisation, how document databases decide what to embed, and how key-value and wide-column stores are designed around their queries. Ends with a guide to choosing between them.',
 diagrams=[
  ('dbnorm', 'Normalisation', 'Store each fact once. The normal forms are a checklist for finding facts stored in the wrong place.',
   'A spreadsheet-style table causes update anomalies; first normal form splits lists into rows, second moves the customer to its own table, third removes facts about non-key columns, giving normalised tables; deliberate denormalisation follows only for measured needs.'),
  ('dbdoc', 'Document modelling', 'Embed what is read together and bounded; reference what is shared or grows without limit.',
   'Access patterns decide whether to embed order items inside the order document, reference shared products by ID, or keep a bounded subset of reviews, avoiding unbounded arrays.'),
  ('dbnosql', 'Key design for key-value and wide-column stores', 'No joins, no ad-hoc queries: every access pattern becomes a key lookup or a range read on a key you designed.',
   'Get customer, customer’s orders and order by ID map to a partition key, a sort key and a secondary index; items for customer 42 share a partition; one heavily used key creates a hot partition.')],
 ref=box('The same orders, relational', code('''
CREATE TABLE customers (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      text NOT NULL UNIQUE,
  name       text NOT NULL
);

CREATE TABLE products (
  sku        text PRIMARY KEY,
  name       text NOT NULL,
  price      numeric(12,2) NOT NULL CHECK (price >= 0)
);

CREATE TABLE orders (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id bigint NOT NULL REFERENCES customers(id),
  placed_at   timestamptz NOT NULL DEFAULT now(),
  status      text NOT NULL CHECK (status IN ('open','paid','shipped','cancelled'))
);
CREATE INDEX ON orders (customer_id, placed_at DESC);

CREATE TABLE order_items (               -- the many-to-many between orders and products
  order_id    bigint NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  sku         text   NOT NULL REFERENCES products(sku),
  qty         int    NOT NULL CHECK (qty > 0),
  unit_price  numeric(12,2) NOT NULL,     -- price paid, frozen at order time
  PRIMARY KEY (order_id, sku)
);'''))
  + box('…and as a document', code('''
// orders collection (MongoDB)
{
  _id: ObjectId("…"),
  customer: { id: 42, name: "Ada Lovelace" },     // snapshot for display
  placedAt: ISODate("2026-12-01T14:02:00Z"),
  status: "paid",
  items: [                                        // embedded: bounded, read together
    { sku: "KB-01", name: "Keyboard", qty: 1, unitPrice: NumberDecimal("89.00") },
    { sku: "MS-02", name: "Mouse",    qty: 2, unitPrice: NumberDecimal("25.00") }
  ],
  total: NumberDecimal("139.00")
}
db.orders.createIndex({ "customer.id": 1, placedAt: -1 })''')+'<p>The single-table DynamoDB version stores <code>PK=CUST#42, SK=PROFILE</code> and <code>PK=CUST#42, SK=ORDER#2026-12-01#1182</code> items side by side.</p>')
  + box('Relationships in each model', tbl(['Relationship', 'Relational', 'Document', 'Key-value / wide-column', 'Graph'], [
   ['One-to-one', 'Same table, or a table sharing the key', 'Embed', 'Same item', 'Edge'],
   ['One-to-many (bounded)', 'Foreign key on the many side', 'Embed an array', 'Same partition, sort key per child', 'Edges'],
   ['One-to-many (unbounded)', 'Foreign key', 'Reference from the child', 'Same partition, paginate the range', 'Edges'],
   ['Many-to-many', 'Junction table', 'Arrays of IDs on one or both sides', 'Adjacency list items + an index', 'Edges (natural fit)'],
   ['Hierarchies, networks', 'Recursive CTEs, closure tables', 'Parent references, materialized paths', 'Hard', 'Traversals']]), wide=True)
  + box('Choosing a data model', tbl(['Model', 'Strong at', 'Weak at', 'Examples'], [
   ['Relational', 'Integrity, ad-hoc queries, joins, transactions', 'Horizontal write scaling (without extra tooling)', 'PostgreSQL, SQL Server, MySQL, Oracle'],
   ['Document', 'Aggregates read as a unit, evolving fields', 'Cross-document queries and constraints', 'MongoDB, Cosmos DB, Couchbase'],
   ['Key-value', 'Huge scale, single-digit-millisecond lookups', 'Anything not by key', 'DynamoDB, Redis'],
   ['Wide-column', 'Massive write throughput, time series', 'Joins, ad-hoc queries', 'Cassandra, ScyllaDB, Bigtable'],
   ['Graph', 'Deep relationship traversals', 'Bulk analytics, simple CRUD', 'Neo4j, Neptune'],
   ['Search engine', 'Full text, relevance, facets', 'Being the system of record', 'Elasticsearch, OpenSearch']]), wide=True)
  + box('Modelling checklist', ul([
   'Write down the entities, relationships and the top access patterns with their frequency.',
   'Relational: normalise to 3NF first; denormalise only for a measured need.',
   'Document: embed bounded, read-together data; reference shared or growing data.',
   'Key-value and wide-column: one key design per access pattern; check for hot keys.',
   'Decide what must be strongly consistent and transactional (money, inventory).',
   'Many systems combine models: relational system of record, search index and cache built from it.']))
  + box('Normal forms in one line each', tbl(['Form', 'Rule'], [
   ['1NF', 'Atomic values, no repeating groups, a key per row'],
   ['2NF', 'No column depends on only part of a composite key'],
   ['3NF', 'No column depends on another non-key column'],
   ['BCNF', 'Every determinant is a candidate key'],
   ['4NF, 5NF', 'No independent multi-valued facts or join dependencies in one table (rarely needed in practice)']])),
 sources=[('PostgreSQL docs: Data definition', 'https://www.postgresql.org/docs/current/ddl.html'),
  ('MongoDB docs: Data modeling', 'https://www.mongodb.com/docs/manual/data-modeling/'),
  ('AWS docs: DynamoDB data modeling', 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/data-modeling.html'),
  ('Apache Cassandra: Data modeling', 'https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/'),
  ('Neo4j: Graph data modeling', 'https://neo4j.com/docs/getting-started/data-modeling/')]))

SPECS6.append(dict(file='db-schema.html', anchor='indexes', chname='Indexes', tab='Schema and Index Design',
 title='Deep dive: schema and index design',
 lede='The decisions you make when creating a table, from keys and types to constraints, partitions and history. Then how to design indexes that match real queries: column order, covering indexes, and what every index costs.',
 diagrams=[
  ('dbschema', 'Schema design decisions', 'Keys, types and constraints are cheap to get right on day one and expensive to change on a table with a billion rows.',
   'A new orders table needs a primary key choice, precise types, and constraints; these lead to planning for schema changes, partitioning very large tables, and handling history and deletes.'),
  ('dbcomp', 'Composite index column order', 'An index on several columns helps only through its leftmost columns. Put equality columns first, then the sort column, then ranges.',
   'For customer 42’s open orders newest first, an index on placed_at scans millions of entries, an index on customer_id, status, placed_at seeks and reads 20 entries, and an index starting with placed_at cannot use the customer filter.'),
  ('dbcover', 'Covering indexes and index cost', 'An index that contains every column a query needs never touches the table. But every index slows every write.',
   'A plain index on customer_id needs one table lookup per matching row; adding INCLUDE (total) makes an index-only scan; each index adds write cost, so unused indexes should be dropped.')],
 ref=box('Index types', tbl(['Type', 'Good for', 'Engines'], [
   ['B-tree', 'Equality, ranges, sorting, prefixes: the default', 'All'],
   ['Hash', 'Equality only', 'PostgreSQL, MySQL MEMORY'],
   ['GIN / inverted', 'Arrays, JSONB containment, full-text search', 'PostgreSQL; full-text indexes elsewhere'],
   ['GiST / SP-GiST', 'Geometry, ranges, nearest neighbour', 'PostgreSQL (PostGIS)'],
   ['BRIN', 'Huge, naturally ordered tables (time series)', 'PostgreSQL'],
   ['Columnstore', 'Analytics over many rows, few columns', 'SQL Server, Oracle, column stores'],
   ['Vector (HNSW, IVF)', 'Nearest-neighbour similarity search', 'pgvector, dedicated vector stores (AI series)']]), wide=True)
  + box('Index patterns in SQL', code('''
-- Composite: equality, then sort, then range (ESR)
CREATE INDEX orders_cust_status_date ON orders (customer_id, status, placed_at DESC);

-- Covering: add selected columns without making them part of the key
CREATE INDEX orders_cust_cover ON orders (customer_id) INCLUDE (total, status);

-- Partial: index only the rows queries care about
CREATE INDEX orders_open ON orders (placed_at) WHERE status = 'open';

-- Expression: match a function used in WHERE
CREATE INDEX users_email_lower ON users (lower(email));

-- Unique: enforce a rule, and get an index for free
CREATE UNIQUE INDEX users_email_unique ON users (lower(email));

-- Build without blocking writes on a live table
CREATE INDEX CONCURRENTLY orders_sku ON order_items (sku);   -- PostgreSQL
-- SQL Server: CREATE INDEX … WITH (ONLINE = ON)'''))
  + box('Choosing a primary key', tbl(['Key', 'Pros', 'Cons'], [
   ['bigint identity / sequence', 'Small, fast, ordered inserts', 'Guessable; needs coordination across shards'],
   ['UUIDv4', 'Generated anywhere, unguessable', 'Random inserts fragment B-trees; 16 bytes'],
   ['UUIDv7 / ULID', 'Generated anywhere, time-ordered inserts', 'Reveals creation time; 16 bytes'],
   ['Natural key (email, SKU)', 'Meaningful', 'Changes over time; often composite and wide']]))
  + box('Type choices that matter', tbl(['Data', 'Use', 'Avoid'], [
   ['Money', 'numeric(12,2) / decimal, or integer cents', 'float, real'],
   ['Moments in time', 'timestamptz / datetimeoffset (store UTC)', 'Local time without zone; strings'],
   ['Status values', 'Small text with CHECK, enum, or lookup table', 'Free text'],
   ['Flexible attributes', 'jsonb with a GIN index, for truly variable data', 'jsonb for core fields you filter on'],
   ['Large text, files', 'Object storage + a URL column', 'Multi-megabyte blobs in hot tables']]))
  + box('Index design checklist', ul([
   'Start from the slowest and most frequent queries, not from the columns.',
   'Index foreign keys used in joins and cascading deletes.',
   'One well-ordered composite index often replaces several single-column ones.',
   'Prefer selective leading columns for equality filters; low-cardinality flags work as leading columns only with other filters, or as partial indexes.',
   'Cover hot read queries; avoid covering everything.',
   'Review usage statistics quarterly and drop unused or duplicate indexes.',
   'Rebuild or reindex only when measurements show bloat or fragmentation hurting reads.']), wide=True),
 sources=[('PostgreSQL docs: Indexes', 'https://www.postgresql.org/docs/current/indexes.html'),
  ('Use The Index, Luke (Markus Winand)', 'https://use-the-index-luke.com/'),
  ('SQL Server: Index architecture and design guide', 'https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide'),
  ('RFC 9562: UUID versions, including v7', 'https://www.rfc-editor.org/rfc/rfc9562'),
  ('MongoDB: The ESR (Equality, Sort, Range) rule', 'https://www.mongodb.com/docs/manual/tutorial/equality-sort-range-guideline/')]))

SPECS6.append(dict(file='db-query.html', anchor='optimize', chname='Query optimization', tab='Query Optimization',
 title='Deep dive: query optimization',
 lede='How to read an execution plan and spot where the optimizer went wrong, how the three join algorithms work and when each wins, and the anti-patterns behind most slow application queries.',
 diagrams=[
  ('qplan', 'Reading an execution plan', 'A plan is a tree of operators. The most useful thing to look for is a step where estimated and actual row counts disagree.',
   'A query plan with Limit, Sort and Nested Loop nodes; a sequential scan on orders was estimated at 10 rows but returned 80,000, causing 80,000 index lookups on customers; buffers show cache hits and disk reads.'),
  ('qjoin', 'Join algorithms', 'Nested loop, hash join and merge join each win in different conditions. The optimizer picks from its row estimates.',
   'Two inputs can be joined by a nested loop, best for few outer rows with an index on the inner side; a hash join, best for large unsorted inputs; or a merge join, best when both inputs are already sorted.'),
  ('qanti', 'Query anti-patterns', 'Three habits that make fast databases slow, and the rewrites that fix them.',
   'N plus 1 queries are fixed by joining or batching; functions on indexed columns are fixed with sargable predicates or expression indexes; SELECT star and deep OFFSET are fixed with named columns and keyset pagination.')],
 ref=box('Reading EXPLAIN ANALYZE output', code('''
EXPLAIN (ANALYZE, BUFFERS)
SELECT o.id, o.placed_at, c.name
FROM orders o JOIN customers c ON c.id = o.customer_id
WHERE o.status = 'open' AND o.placed_at >= now() - interval '7 days'
ORDER BY o.placed_at DESC LIMIT 20;

Limit  (cost=… rows=20) (actual time=1840.2..1840.3 rows=20 loops=1)
  ->  Sort  (rows=10) (actual rows=20 loops=1)
        Sort Key: o.placed_at DESC   Sort Method: top-N heapsort
        ->  Nested Loop  (rows=10) (actual rows=80112 loops=1)        <- estimate 10, actual 80,112
              ->  Seq Scan on orders o  (rows=10) (actual rows=80112)
                    Filter: (status = 'open' AND placed_at >= …)
                    Rows Removed by Filter: 4919888                    <- read 5M rows to keep 80k
                    Buffers: shared hit=9120 read=41377                <- mostly from disk
              ->  Index Scan using customers_pkey on customers c  (actual rows=1 loops=80112)
Planning Time: 0.4 ms
Execution Time: 1840.9 ms'''), wide=True)
  + box('What to look for', tbl(['In the plan', 'Usually means', 'Try'], [
   ['Seq Scan / Table Scan with many rows removed by filter', 'No usable index', 'Composite or partial index on the filter'],
   ['Estimated rows far from actual', 'Stale or missing statistics, correlated columns', 'ANALYZE, extended statistics'],
   ['Nested loop with a huge loops count', 'Wrong join choice from a bad estimate', 'Fix the estimate; index the inner side'],
   ['Sort with "external merge" or spills', 'Sort larger than working memory', 'Index that delivers the order; raise work_mem for that query'],
   ['Key Lookup / heap fetches per row', 'Index not covering', 'INCLUDE the needed columns'],
   ['Large Buffers read', 'Data not in memory', 'Better indexes; check cache size']]), wide=True)
  + box('Finding slow queries', tbl(['Engine', 'Tool'], [
   ['PostgreSQL', '<code>pg_stat_statements</code>, <code>auto_explain</code>, <code>log_min_duration_statement</code>'],
   ['SQL Server', 'Query Store, Extended Events, <code>sys.dm_exec_query_stats</code>'],
   ['MySQL', 'Slow query log, <code>performance_schema</code>, <code>EXPLAIN ANALYZE</code>'],
   ['MongoDB', 'Database profiler, <code>explain("executionStats")</code>'],
   ['Any', 'APM traces showing the SQL behind slow requests (DevOps series)']]))
  + box('Rewrites that help', ul([
   '<b>Sargable filters</b>: compare bare columns; move functions to the constant side.',
   '<b>EXISTS instead of IN or DISTINCT joins</b> when you only need to know a match exists.',
   '<b>UNION ALL</b> instead of UNION when duplicates are impossible.',
   '<b>Keyset pagination</b> instead of large OFFSET.',
   '<b>Batch writes</b>: multi-row INSERT or COPY instead of row-by-row.',
   '<b>Parameterised queries</b> so plans are reused; beware a cached plan tuned for an unusual first value (parameter sniffing in SQL Server).',
   '<b>Pre-aggregate</b> heavy reports into summary tables or materialized views.']))
  + box('Fixing N + 1 in ORMs', tbl(['ORM', 'Eager loading'], [
   ['Entity Framework Core', '<code>.Include(o =&gt; o.Customer)</code>'],
   ['Hibernate / JPA', '<code>JOIN FETCH</code>, entity graphs, batch fetching'],
   ['Django', '<code>select_related</code>, <code>prefetch_related</code>'],
   ['ActiveRecord (Rails)', '<code>includes</code>, <code>preload</code>'],
   ['Prisma', '<code>include</code>'],
   ['Sequelize', '<code>include</code>']])+'<p>Log SQL per request in development and fail tests when a request issues more than a set number of queries.</p>')
  + box('When the query is fine but the database is not', ul([
   'Lock waits: long transactions blocking others (see the transactions deep dive).',
   'Connection storms: use a pool (PgBouncer, HikariCP) sized to the database, not the app.',
   'Bloat and missing VACUUM, or fragmented indexes.',
   'Memory too small for the working set: rising disk reads.',
   'Read-heavy load: add read replicas or a cache (Redis).']))
 ,
 sources=[('PostgreSQL docs: Using EXPLAIN', 'https://www.postgresql.org/docs/current/using-explain.html'),
  ('PostgreSQL docs: pg_stat_statements', 'https://www.postgresql.org/docs/current/pgstatstatements.html'),
  ('SQL Server: Monitoring performance with Query Store', 'https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store'),
  ('Use The Index, Luke: Join operations', 'https://use-the-index-luke.com/sql/join'),
  ('explain.dalibo.com: visual plan reader', 'https://explain.dalibo.com/')]))

SPECS6.append(dict(file='db-transactions.html', anchor='transactions', chname='Transactions', tab='Transactions',
 title='Deep dive: transactions and concurrency',
 lede='What can go wrong when transactions run at the same time and which isolation level prevents each problem, how MVCC lets readers and writers avoid blocking each other, why deadlocks happen, and how to keep data consistent across services that cannot share a transaction.',
 diagrams=[
  ('txanom', 'Isolation levels and anomalies', 'Each isolation level rules out a class of anomaly. Higher levels are safer and cost more.',
   'Transaction B writes without committing and transaction A reads it, a dirty read prevented by Read Committed; A reads a row twice and sees different values, prevented by Repeatable Read; write skew between two doctors going off call is prevented only by Serializable.'),
  ('txmvcc', 'MVCC: versions instead of read locks', 'Updates create new row versions, so readers keep reading their snapshot while writers work.',
   'A writer locks the row and writes version 2 with price 12 while a reader with an older snapshot still sees version 1 with price 10; after commit new readers see 12; cleanup removes the old version.'),
  ('txlock', 'Deadlocks', 'Two transactions each hold a lock the other needs. The database breaks the cycle by aborting one.',
   'Transaction A locks account 1 and waits for account 2 while transaction B locks account 2 and waits for account 1; the deadlock detector rolls back B, which retries locking rows in a fixed order.'),
  ('txdist', 'Across services: sagas and the outbox', 'When data lives in several services, a business transaction becomes a sequence of local transactions with compensations.',
   'The order service saves the order and an outbox event in one commit; a relay publishes it; payment and inventory services act in turn; when shipping fails, compensations release the items and refund the charge.')],
 ref=box('Isolation levels', tbl(['Level', 'Dirty read', 'Non-repeatable read', 'Phantom', 'Write skew', 'Notes'], [
   ['Read Uncommitted', 'possible', 'possible', 'possible', 'possible', 'PostgreSQL treats it as Read Committed'],
   ['Read Committed', 'prevented', 'possible', 'possible', 'possible', 'Default: PostgreSQL, SQL Server, Oracle'],
   ['Repeatable Read', 'prevented', 'prevented', 'engine-dependent', 'possible', 'Default: MySQL InnoDB; snapshot in PostgreSQL'],
   ['Snapshot (SQL Server)', 'prevented', 'prevented', 'prevented', 'possible', 'Requires row versioning to be enabled'],
   ['Serializable', 'prevented', 'prevented', 'prevented', 'prevented', 'Retry on serialization failure (40001)']]), wide=True)
  + box('Transactions in code', code('''
-- Lock rows you will update, in a consistent order
BEGIN;
SELECT id, balance FROM accounts
 WHERE id IN (1, 2) ORDER BY id FOR UPDATE;      -- lowest ID first, every time
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;

-- Optimistic concurrency: no lock held while the user edits
UPDATE products
   SET price = 12, version = version + 1
 WHERE id = 7 AND version = 3;                     -- 0 rows updated = someone else changed it

-- Work queues without blocking each other
SELECT id FROM jobs WHERE status = 'ready'
 ORDER BY id LIMIT 10 FOR UPDATE SKIP LOCKED;'''))
  + box('Retry wrapper', code('''
RETRYABLE = {"40001", "40P01"}   # serialization failure, deadlock (PostgreSQL SQLSTATE)

def in_transaction(conn, work, attempts=5):
    for i in range(attempts):
        try:
            with conn.transaction():
                return work(conn)
        except DatabaseError as e:
            if e.sqlstate not in RETRYABLE or i == attempts - 1:
                raise
            sleep(0.05 * 2 ** i * random())   # backoff with jitter''')+'<p>Retried work must be safe to repeat: no emails or external calls inside the transaction.</p>')
  + box('ACID in practice', tbl(['Property', 'Means', 'Mechanism'], [
   ['Atomicity', 'All or nothing', 'Write-ahead log (WAL, transaction log), rollback'],
   ['Consistency', 'Constraints hold after every commit', 'Keys, CHECK, foreign keys, triggers'],
   ['Isolation', 'Concurrent transactions do not interfere (to the chosen level)', 'Locks, MVCC snapshots, serializable checks'],
   ['Durability', 'Committed data survives a crash', 'WAL flushed to disk on commit; replicas']]))
  + box('Distributed options compared', tbl(['Approach', 'How', 'Trade-off'], [
   ['One database', 'Keep data that must change together in one service', 'Simplest; limits service boundaries'],
   ['Two-phase commit (XA)', 'Coordinator asks all to prepare, then commit', 'Blocking if the coordinator fails; rare in cloud services'],
   ['Saga, orchestrated', 'A coordinator sends commands, handles failures', 'Clear flow; a central component'],
   ['Saga, choreographed', 'Services react to each other’s events', 'Loose coupling; flow is harder to follow'],
   ['Transactional outbox', 'Event written in the same local transaction', 'Needs a relay or CDC; at-least-once delivery'],
   ['Idempotent consumers', 'Record processed message IDs', 'Required with at-least-once delivery']]), wide=True)
  + box('Rules of thumb', ul([
   'Keep transactions short; never wait for a user or an HTTP call inside one.',
   'Use the default isolation level plus explicit locks where invariants matter, or Serializable with retries.',
   'Lock in a consistent order; index the columns in your WHERE clauses so updates lock fewer rows.',
   'Watch for long-running and idle-in-transaction sessions; they block cleanup and others.',
   'Across services, design compensations and idempotency up front.'])),
 sources=[('PostgreSQL docs: Transaction isolation', 'https://www.postgresql.org/docs/current/transaction-iso.html'),
  ('PostgreSQL docs: Explicit locking and deadlocks', 'https://www.postgresql.org/docs/current/explicit-locking.html'),
  ('SQL Server: Transaction locking and row versioning guide', 'https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide'),
  ('Berenson et al.: A Critique of ANSI SQL Isolation Levels', 'https://arxiv.org/abs/cs/0701157'),
  ('microservices.io: Saga and Transactional outbox patterns', 'https://microservices.io/patterns/data/saga.html')]))


SPECS6.append(dict(file='db-nosql.html', anchor='nosql', chname='NoSQL databases', tab='NoSQL Internals',
 title='Deep dive: how NoSQL databases work',
 lede='The machinery behind the main NoSQL families: the LSM-tree storage engine used by Cassandra, ScyllaDB and RocksDB; how a Dynamo-style ring places data and uses quorums; how a MongoDB replica set keeps writes safe through a failover; and Redis as cache and data-structure server. Data modeling for these stores is covered in the data modeling deep dive.',
 diagrams=[
  ('nslsm', 'LSM trees: fast writes, merged reads', 'Most write-heavy NoSQL stores never update data in place. They log, buffer in memory, flush sorted immutable files, and merge them later.',
   'A write is appended to the commit log and inserted into the memtable, which is flushed to an SSTable; a read checks the memtable, uses Bloom filters to skip files and merges versions; compaction merges SSTables in the background.'),
  ('nsring', 'Rings, replicas and quorums (Cassandra, Dynamo style)', 'No leader, no single point of failure: any node coordinates, consistent hashing places the data, and you choose per request how many replicas must answer.',
   'A coordinator hashes the partition key to a token, writes to three replicas, succeeds with two acknowledgements while one node is down, stores a hint, reads from two replicas, replays the hint, and uses Paxos for a compare-and-set.'),
  ('nsmongo', 'MongoDB replica sets', 'One primary, secondaries that copy its oplog, and write and read concerns that decide what survives a failover.',
   'The application writes to the primary, which records an oplog entry that two secondaries tail; the write is acknowledged by a majority; a report reads from a secondary; the primary fails, a secondary wins an election and the driver retries the write.'),
  ('nsredis', 'Redis: cache and data-structure server', 'An in-memory store that is usually a cache, sometimes much more, and occasionally the cause of an outage when its trade-offs are forgotten.',
   'The application misses in Redis, reads the database and fills the cache with a TTL; Redis also serves sorted sets and other structures, persists to RDB and AOF, replicates asynchronously, and evicts keys when memory is full.')],
 ref=box('The families compared', tbl(['Family', 'Examples', 'Data model', 'Typical use', 'Watch out for'], [
   ['Key-value', 'Redis, Valkey, DynamoDB, etcd', 'Key → value (DynamoDB: partition + sort key)', 'Sessions, caches, carts, counters, config', 'Every access needs the key; hot keys'],
   ['Document', 'MongoDB, Couchbase, Firestore, Cosmos DB', 'JSON-like documents with secondary indexes', 'Catalogues, content, user profiles', 'Unbounded arrays; documents growing without limit'],
   ['Wide-column', 'Cassandra, ScyllaDB, HBase, Bigtable', 'Partition key + sorted clustering columns', 'Time series, events, IoT, messaging at huge write volume', 'Query-first modelling; tombstones; large partitions'],
   ['Graph', 'Neo4j, Amazon Neptune, Memgraph', 'Nodes and relationships with properties', 'Recommendations, fraud rings, network and identity graphs', 'Scaling writes across many machines'],
   ['Search and vector', 'Elasticsearch, OpenSearch, vector databases', 'Inverted indexes, embeddings', 'Full-text and semantic search', 'Usually a secondary copy, not the source of truth']]), wide=True)
  + box('Cassandra consistency levels (RF = 3)', tbl(['Level', 'Replicas that must answer', 'Use'], [
   ['ONE', '1', 'Lowest latency; may read stale data'],
   ['QUORUM', '2 of 3 (across all data centres)', 'Strong when used for both reads and writes'],
   ['LOCAL_QUORUM', 'Majority in the local data centre', 'The usual production choice for multi-region'],
   ['EACH_QUORUM', 'Majority in every data centre', 'Writes that must be in every region at once'],
   ['ALL', '3', 'Rarely: any one node down fails the request'],
   ['SERIAL / LOCAL_SERIAL', 'Paxos round on a majority', 'Lightweight transactions (IF …)']]))
  + box('CAP and PACELC', '<p><strong>CAP:</strong> during a network partition (P) a system must give up either consistency (C) or availability (A). Since partitions cannot be ruled out, the real choice is what happens during one.</p><p><strong>PACELC</strong> adds the everyday case: else (E), when the network is fine, you still trade latency (L) against consistency (C).</p>' + tbl(['System', 'On partition', 'Otherwise'], [
   ['Cassandra, DynamoDB (default)', 'Stay available', 'Favour latency; tunable'],
   ['MongoDB (majority)', 'Minority side stops taking writes', 'Favour consistency'],
   ['Spanner, CockroachDB', 'Stay consistent', 'Pay latency for consensus']]))
  + box('A Cassandra table and query (CQL)', code('''
CREATE TABLE readings_by_device (
  device_id  int,
  day        date,          -- bucket keeps partitions bounded
  ts         timestamp,
  value      double,
  PRIMARY KEY ((device_id, day), ts)
) WITH CLUSTERING ORDER BY (ts DESC)
  AND default_time_to_live = 7776000;   -- 90 days, sample value

-- one partition, one sequential read
SELECT ts, value FROM readings_by_device
 WHERE device_id = 17 AND day = '2026-12-11'
   AND ts > '2026-12-11 10:00:00'
 LIMIT 500;'''))
  + box('MongoDB: write and read concerns (Node.js driver)', code('''
const client = new MongoClient(uri, {
  writeConcern: { w: "majority", wtimeoutMS: 5000 },
  readConcern:  { level: "majority" },
  retryWrites: true
});
const orders = client.db("shop").collection("orders");
await orders.insertOne({ _id: orderId, customerId, items, total });

// read-your-writes across replicas
const session = client.startSession({ causalConsistency: true });
await orders.findOne({ _id: orderId }, { session, readPreference: "secondaryPreferred" });'''))
  + box('Redis commands worth knowing', tbl(['Need', 'Command'], [
   ['Cache with expiry', '<code>SET key value EX 300</code>'],
   ['Distributed lock (single node)', '<code>SET lock:job42 token NX PX 30000</code>'],
   ['Counter / rate limit', '<code>INCR</code> + <code>EXPIRE</code>, or a Lua script'],
   ['Leaderboard', '<code>ZADD</code>, <code>ZINCRBY</code>, <code>ZRANGE … REV LIMIT</code>'],
   ['Work queue with consumer groups', '<code>XADD</code>, <code>XREADGROUP</code>, <code>XACK</code>'],
   ['Find big keys safely', '<code>redis-cli --bigkeys</code> (uses SCAN, never <code>KEYS *</code>)']]))
  + box('Choosing: a short checklist', ul([
   'Start with PostgreSQL or another relational database unless a workload clearly needs something else.',
   'Write down the access patterns first; NoSQL models are designed from queries, not entities.',
   'Huge write rates, multi-region active-active, time series: wide-column (Cassandra, ScyllaDB) or DynamoDB.',
   'Nested, varied objects read whole: a document store, or JSONB in PostgreSQL.',
   'Deep relationship traversal: a graph database, usually beside your main database.',
   'Caching and ephemeral state: Redis or Valkey, with TTLs and a clear eviction policy.',
   'Licensing: Redis 8 is available under AGPLv3 again; Valkey is the BSD-licensed Linux Foundation fork.'])),
 sources=[('Apache Cassandra documentation', 'https://cassandra.apache.org/doc/latest/'),
  ('Apache Cassandra: download page and supported versions', 'https://cassandra.apache.org/_/download.html'),
  ('DeCandia et al.: Dynamo, Amazon’s highly available key-value store (2007)', 'https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf'),
  ('MongoDB 9.0 release notes', 'https://www.mongodb.com/docs/manual/release-notes/9.0/'),
  ('MongoDB: Replication, write concern and read concern', 'https://www.mongodb.com/docs/manual/replication/'),
  ('Redis documentation', 'https://redis.io/docs/latest/'),
  ('Valkey', 'https://valkey.io/'),
  ('Daniel Abadi: Consistency tradeoffs in modern distributed database system design (PACELC)', 'https://www.cs.umd.edu/~abadi/papers/abadi-pacelc.pdf')]))
