from specs_auth import tbl, code, box, ul, Y, N
SPECS7 = []

SPECS7.append(dict(file='kafka-internals.html', anchor='kafka', chname='Kafka', tab='Inside a Kafka cluster',
 title='Deep dive: inside a Kafka cluster',
 lede='What a partition looks like on disk, how replication and the high watermark keep acknowledged data safe, how the KRaft controller quorum replaced ZooKeeper, and how tiered storage moves old data to object storage. Described for Apache Kafka 4.4, the current release.',
 diagrams=[
  ('kfklog', 'A partition on disk', 'A partition is a set of append-only segment files with sparse indexes. Most of Kafka’s speed comes from sequential writes, the page cache and zero-copy reads.',
   'A producer appends a batch to the active segment through the page cache; segments roll; a consumer finds offset 500 through the sparse index; old segments are deleted by retention or compacted to the newest value per key.'),
  ('kfkisr', 'Replication, the ISR and the high watermark', 'Why acks=all with min.insync.replicas=2 means an acknowledged record survives a broker failure, and why consumers never see a record that later vanishes.',
   'A leader appends records, followers fetch them, the high watermark advances once all in-sync replicas confirm, a lagging follower is dropped from the ISR, and the controller elects a new leader from the ISR.'),
  ('kfkraft', 'KRaft: the controller quorum', 'Since Kafka 4.0, cluster metadata lives in a Raft-replicated log inside Kafka itself. No ZooKeeper.',
   'An admin request reaches the active controller, which appends metadata records that a majority of controllers replicate; brokers fetch and replay the metadata log and heartbeat; a controller failure triggers a Raft election.'),
  ('kfktier', 'Tiered storage', 'Keep a day of data on broker disks and months in object storage, with the same topic and the same client API.',
   'Closed segments are copied from broker disk to object storage with metadata; old reads are fetched from object storage; a new broker copies only the local tail; diskless topics are the proposed next step.')],
 ref=box('Topic and broker settings that matter most', tbl(['Setting', 'Default', 'Recommended / meaning'], [
   ['<code>replication.factor</code>', '1 (cluster default 1)', '3 for anything you care about'],
   ['<code>min.insync.replicas</code>', '1', '2 with RF 3: acks=all then survives one broker loss without losing data'],
   ['<code>unclean.leader.election.enable</code>', 'false', 'Keep false: never elect a replica that may be missing data'],
   ['<code>retention.ms</code>', '604800000 (7 days)', '<code>-1</code> keeps for ever; size it to how far consumers may need to replay'],
   ['<code>cleanup.policy</code>', 'delete', '<code>compact</code> for changelog/latest-state topics; <code>compact,delete</code> for both'],
   ['<code>segment.bytes</code>', '1 GiB', 'Smaller segments let retention and compaction act sooner'],
   ['<code>remote.storage.enable</code>', 'false', 'Turns on tiered storage for the topic (broker must enable it too)'],
   ['<code>local.retention.ms</code>', '-2 (same as retention)', 'How long tiered topics keep data on broker disk'],
   ['<code>replica.lag.time.max.ms</code>', '30000', 'How long a follower may fall behind before leaving the ISR']]), wide=True)
  + box('Create a durable topic', code('''
# Kafka 4.x CLI (all tools take --bootstrap-server)
bin/kafka-topics.sh --bootstrap-server kafka-1:9092 --create \\
  --topic orders --partitions 12 --replication-factor 3 \\
  --config min.insync.replicas=2 \\
  --config retention.ms=1209600000      # 14 days

bin/kafka-topics.sh --bootstrap-server kafka-1:9092 --describe --topic orders
# Topic: orders  Partition: 0  Leader: 1  Replicas: 1,2,3  Isr: 1,2,3

# Partitions that have lost a replica, cluster-wide
bin/kafka-topics.sh --bootstrap-server kafka-1:9092 --describe --under-replicated-partitions'''))
  + box('A KRaft node configuration', code('''
# server.properties for a combined test node; production uses
# separate controller and broker nodes (process.roles=controller / broker)
process.roles=broker,controller
node.id=1
controller.quorum.bootstrap.servers=ctl-1:9093,ctl-2:9093,ctl-3:9093
listeners=PLAINTEXT://:9092,CONTROLLER://:9093
controller.listener.names=CONTROLLER
log.dirs=/var/lib/kafka/data

# format storage once before first start
bin/kafka-storage.sh format -t $(bin/kafka-storage.sh random-uuid) \\
  -c config/server.properties --standalone'''))
  + box('ZooKeeper era vs KRaft', tbl(['', 'ZooKeeper (Kafka ≤ 3.x)', 'KRaft (Kafka 3.3+, only option from 4.0)'], [
   ['Metadata store', 'Separate ZooKeeper ensemble', 'Raft log inside Kafka (<code>__cluster_metadata</code>)'],
   ['Systems to run and secure', 'Two', 'One'],
   ['Controller failover', 'New controller reloads all metadata', 'Standby controllers already have the log'],
   ['Metadata propagation', 'Full updates pushed by RPC', 'Brokers fetch incremental records'],
   ['Partition limit, practical', 'Around 200,000 per cluster', 'Millions']]))
  + box('Durability and sizing checklist', ul([
   'Replication factor 3, <code>min.insync.replicas=2</code>, producers on <code>acks=all</code> (the default).',
   'Spread replicas across availability zones with <code>broker.rack</code>; let consumers read from the nearest replica (<code>client.rack</code>) to cut cross-zone traffic.',
   'Choose partition counts for peak consumer parallelism and per-partition throughput (a partition comfortably handles a few MB/s); adding partitions later remaps keys.',
   'Watch under-replicated partitions, offline partitions, ISR shrink rate and request latency.',
   'Use three or five dedicated controller nodes in production.',
   'Upgrading from 3.x on ZooKeeper: migrate to KRaft on 3.9 first, then upgrade to 4.x.'])),
 sources=[('Apache Kafka documentation', 'https://kafka.apache.org/documentation/'),
  ('Apache Kafka 4.4.0 release announcement', 'https://kafka.apache.org/blog/2026/10/22/apache-kafka-4.4.0-release-announcement/'),
  ('Apache Kafka 4.3.0 release announcement', 'https://kafka.apache.org/blog/2026/05/22/apache-kafka-4.3.0-release-announcement/'),
  ('KIP-500: Replace ZooKeeper with a self-managed metadata quorum', 'https://cwiki.apache.org/confluence/display/KAFKA/KIP-500%3A+Replace+ZooKeeper+with+a+Self-Managed+Metadata+Quorum'),
  ('KIP-405: Kafka tiered storage', 'https://cwiki.apache.org/confluence/display/KAFKA/KIP-405%3A+Kafka+Tiered+Storage'),
  ('KIP-1150: Diskless topics', 'https://cwiki.apache.org/confluence/display/KAFKA/KIP-1150:+Diskless+Topics'),
  ('Aiven: KIP-1150 accepted, and the road ahead (March 2026)', 'https://aiven.io/blog/kip-1150-accepted-and-the-road-ahead')]))

SPECS7.append(dict(file='kafka-clients.html', anchor='kafka', chname='Kafka', tab='Kafka producers and consumers',
 title='Deep dive: Kafka producers, consumers and share groups',
 lede='What happens between producer.send() and a stored record, how consumer groups share partitions and rebalance under the new protocol, where duplicates come from when committing offsets, and how share groups turn Kafka into a work queue.',
 diagrams=[
  ('kfkprod', 'Inside the producer', 'Serialize, partition, batch, compress, send, and retry without creating duplicates.',
   'send() passes a record through the serializer and partitioner into a per-partition batch; the sender thread sends it with a producer ID and sequence number; the leader acknowledges with an offset or the callback receives an error.'),
  ('kfkgroup', 'Consumer groups and rebalancing', 'The consumer rebalance protocol (KIP-848) moves the assignment logic to the broker and moves only the partitions that need to move.',
   'Two consumers heartbeat to the group coordinator; a third joins; the coordinator revokes one partition from each, they commit their offsets, and the new consumer is assigned them; a consumer that stops heartbeating loses its partitions.'),
  ('kfkoffset', 'Offsets, commits and duplicates', 'When you commit decides whether a crash means lost records or repeated ones.',
   'A consumer processes records 100 to 149 and commits 150; it crashes after applying 150 to 199; the replacement resumes at 150 and reprocesses them; a group with no committed offset falls back to auto.offset.reset.'),
  ('kfkshare', 'Share groups: Kafka as a queue', 'Queues for Kafka (KIP-932) lets many workers consume one partition, with per-record acknowledgement, redelivery and a delivery limit.',
   'Three workers acquire different batches from one share partition, accept or release records, a dead worker’s locks expire and records return to the pool, and a record delivered five times goes to a dead-letter topic.')],
 ref=box('Producer settings', tbl(['Setting', 'Default (Kafka 4.x)', 'Notes'], [
   ['<code>acks</code>', 'all', 'Wait for all in-sync replicas'],
   ['<code>enable.idempotence</code>', 'true', 'Dedups retries; needs acks=all'],
   ['<code>linger.ms</code>', '5', 'Wait to fill batches; 10–50 for throughput-heavy producers'],
   ['<code>batch.size</code>', '16384', 'Per-partition batch, bytes; 64–256 KB with higher linger'],
   ['<code>compression.type</code>', 'none', '<code>zstd</code> or <code>lz4</code> usually pays for itself'],
   ['<code>delivery.timeout.ms</code>', '120000', 'Upper bound on send() including retries'],
   ['<code>max.in.flight.requests.per.connection</code>', '5', 'Up to 5 keeps ordering with idempotence']]))
  + box('Consumer settings', tbl(['Setting', 'Default', 'Notes'], [
   ['<code>group.protocol</code>', 'classic', 'Set <code>consumer</code> for the KIP-848 protocol'],
   ['<code>enable.auto.commit</code>', 'true', 'Turn off and commit after processing for clear semantics'],
   ['<code>auto.offset.reset</code>', 'latest', '<code>earliest</code> to read history in a new group'],
   ['<code>max.poll.records</code>', '500', 'Lower it if batches take too long'],
   ['<code>max.poll.interval.ms</code>', '300000', 'Max time between polls before the consumer is removed'],
   ['<code>session.timeout.ms</code>', '45000', 'Heartbeat silence before failure (set on the broker group config for the new protocol)'],
   ['<code>isolation.level</code>', 'read_uncommitted', '<code>read_committed</code> when producers use transactions'],
   ['<code>group.instance.id</code>', 'none', 'Static membership: no rebalance on a quick restart']]))
  + box('A producer and an at-least-once consumer (Java)', code('''
var pp = new Properties();
pp.put("bootstrap.servers", "kafka-1:9092");
pp.put("key.serializer", StringSerializer.class.getName());
pp.put("value.serializer", KafkaAvroSerializer.class.getName());
pp.put("schema.registry.url", "http://schema-registry:8081");
pp.put("compression.type", "zstd");
pp.put("linger.ms", 20);
try (var producer = new KafkaProducer<String, Order>(pp)) {
  producer.send(new ProducerRecord<>("orders", order.customerId(), order), (md, ex) -> {
    if (ex != null) log.error("send failed for order {}", order.id(), ex);   // never ignore
  });
}

var cp = new Properties();
cp.put("bootstrap.servers", "kafka-1:9092");
cp.put("group.id", "fulfillment");
cp.put("group.protocol", "consumer");        // KIP-848
cp.put("enable.auto.commit", false);
cp.put("key.deserializer", StringDeserializer.class.getName());
cp.put("value.deserializer", KafkaAvroDeserializer.class.getName());
cp.put("schema.registry.url", "http://schema-registry:8081");
try (var consumer = new KafkaConsumer<String, Order>(cp)) {
  consumer.subscribe(List.of("orders"));
  while (running) {
    var records = consumer.poll(Duration.ofMillis(500));
    for (var r : records) fulfil(r.value());   // idempotent: upsert by order id
    consumer.commitSync();                       // commits next offsets after processing
  }
}'''), wide=True)
  + box('A share consumer (Kafka 4.2+, Java client)', code('''
var p = new Properties();
p.put("bootstrap.servers", "kafka-1:9092");
p.put("group.id", "jobs");
p.put("share.acknowledgement.mode", "explicit");
p.put("key.deserializer", StringDeserializer.class.getName());
p.put("value.deserializer", StringDeserializer.class.getName());
try (var consumer = new KafkaShareConsumer<String, String>(p)) {
  consumer.subscribe(List.of("jobs"));
  while (running) {
    for (var r : consumer.poll(Duration.ofMillis(500))) {
      try { run(r.value()); consumer.acknowledge(r, AcknowledgeType.ACCEPT); }
      catch (TransientException e) { consumer.acknowledge(r, AcknowledgeType.RELEASE); }
      catch (Exception e) { consumer.acknowledge(r, AcknowledgeType.REJECT); }
    }
    consumer.commitSync();
  }
}'''))
  + box('Consumer group or share group?', tbl(['', 'Consumer group', 'Share group'], [
   ['Partition ownership', 'Exclusive: one consumer per partition', 'Shared: many consumers per partition'],
   ['Max parallelism', 'Number of partitions', 'Not limited by partitions'],
   ['Ordering', 'Per partition, guaranteed', 'Not guaranteed'],
   ['Progress tracking', 'One offset per partition', 'State per record: acked, released, delivery count'],
   ['Redelivery of one failed record', 'Seek back, or build retry topics', 'RELEASE; automatic on lock timeout'],
   ['Dead-letter queue', 'Framework-level (e.g. Spring Kafka)', 'Built in from Kafka 4.4 (KIP-1191)'],
   ['Good for', 'Event streams, CDC, ordered processing', 'Job and task queues, uneven work'],
   ['Clients', 'All', 'Java client first; others catching up']]))
  + box('Habits that prevent incidents', ul([
   'Always handle the send callback or Future; log the key and topic on failure.',
   'Choose keys deliberately: the key is your ordering and your load distribution.',
   'Commit after processing, and make processing idempotent.',
   'Keep per-record work fast; move slow I/O out of the poll loop or batch it.',
   'Close consumers on shutdown so the group reassigns partitions at once.',
   'Use <code>group.protocol=consumer</code> on Kafka 4.x; Kafka 4.3 already logs a warning for the classic protocol.'])),
 sources=[('Apache Kafka documentation: producer and consumer configs', 'https://kafka.apache.org/documentation/#producerconfigs'),
  ('KIP-848: The next generation of the consumer rebalance protocol', 'https://cwiki.apache.org/confluence/display/KAFKA/KIP-848%3A+The+Next+Generation+of+the+Consumer+Rebalance+Protocol'),
  ('KIP-932: Queues for Kafka', 'https://cwiki.apache.org/confluence/display/KAFKA/KIP-932%3A+Queues+for+Kafka'),
  ('Apache Kafka 4.2.0 release announcement (share groups production-ready)', 'https://kafka.apache.org/blog/2026/02/17/apache-kafka-4.2.0-release-announcement/'),
  ('Apache Kafka 4.4.0 release announcement (share group DLQ)', 'https://kafka.apache.org/blog/2026/10/22/apache-kafka-4.4.0-release-announcement/'),
  ('Confluent: share consumers', 'https://docs.confluent.io/platform/current/clients/share-consumers.html')]))

SPECS7.append(dict(file='kafka-streaming.html', anchor='kafka', chname='Kafka', tab='Kafka exactly-once, Streams and Connect',
 title='Deep dive: exactly-once, Kafka Streams, Connect and troubleshooting',
 lede='How Kafka transactions make read-process-write atomic, how Kafka Streams keeps local state safe, how Connect and Debezium move data in and out without code, and how to work out why a consumer group is falling behind.',
 diagrams=[
  ('kfktxn', 'Transactions and exactly-once processing', 'Output records and the input offset commit together, and a zombie instance cannot sneak in a late write.',
   'A processor registers a transactional id, reads input, writes output records and the input offset inside a transaction, the coordinator writes commit markers, read_committed consumers see the result, and an old instance with a stale epoch is fenced.'),
  ('kfkstreams', 'Kafka Streams: state and changelogs', 'Stateful stream processing as a library: local RocksDB state, backed up to a compacted topic.',
   'A stream task counts clicks per user in a local state store, logs each update to a changelog topic, writes results to an output topic, repartitions when re-keying, and another instance restores the store from the changelog after a failure.'),
  ('kfkconnect', 'Kafka Connect, CDC and Schema Registry', 'Change data capture from a database into Kafka, and from Kafka into a warehouse, without writing a consumer.',
   'A Connect worker runs a Debezium source that reads the PostgreSQL write-ahead log, registers a schema and writes keyed change events; a sink connector upserts them into a warehouse and sends bad records to a dead-letter topic.'),
  ('kfklag', 'Troubleshooting consumer lag', 'Lag is the most watched Kafka metric. Here is how to read it and the three usual causes.',
   'A lag monitor compares log end offsets with committed offsets and alerts on growth; the cause is a hot partition, a slow handler, or a rebalance loop; scaling consumers only helps up to the partition count.')],
 ref=box('Exactly-once: a transactional read-process-write loop (Java)', code('''
pp.put("transactional.id", "payments-" + instanceId);   // stable per instance
cp.put("isolation.level", "read_committed");
cp.put("enable.auto.commit", false);

producer.initTransactions();                 // fences older instances
while (running) {
  var records = consumer.poll(Duration.ofMillis(200));
  if (records.isEmpty()) continue;
  producer.beginTransaction();
  try {
    for (var r : records)
      producer.send(new ProducerRecord<>("payments", r.key(), charge(r.value())));
    producer.sendOffsetsToTransaction(nextOffsets(records), consumer.groupMetadata());
    producer.commitTransaction();
  } catch (ProducerFencedException e) {
    producer.close(); break;                 // another instance took over
  } catch (KafkaException e) {
    producer.abortTransaction();
    rewindToCommitted(consumer);             // re-read the batch
  }
}'''), wide=True)
  + box('What “exactly-once” covers', ul([
   '<strong>Covered:</strong> Kafka in, Kafka out. Output records, state store changelogs and input offsets commit atomically.',
   '<strong>Not covered:</strong> side effects outside Kafka: a database write, an email, an HTTP call. Those still need idempotent writes or the outbox pattern.',
   'Downstream consumers must use <code>isolation.level=read_committed</code>, or they see aborted records.',
   'Kafka Streams: set <code>processing.guarantee=exactly_once_v2</code> and get all of this without writing the loop yourself.',
   'Transactions add latency (commit markers, per-transaction epochs); commit every few hundred milliseconds, not per record.']))
  + box('A Kafka Streams application', code('''
var b = new StreamsBuilder();
b.stream("clicks", Consumed.with(Serdes.String(), clickSerde))
 .groupByKey()
 .windowedBy(TimeWindows.ofSizeWithNoGrace(Duration.ofMinutes(5)))
 .count(Materialized.as("clicks-per-user-5m"))
 .toStream()
 .map((window, n) -> KeyValue.pair(window.key(), n))
 .to("clicks-per-user", Produced.with(Serdes.String(), Serdes.Long()));

var p = new Properties();
p.put(StreamsConfig.APPLICATION_ID_CONFIG, "click-counter");   // also the group id
p.put(StreamsConfig.BOOTSTRAP_SERVERS_CONFIG, "kafka-1:9092");
p.put(StreamsConfig.PROCESSING_GUARANTEE_CONFIG, StreamsConfig.EXACTLY_ONCE_V2);
p.put(StreamsConfig.NUM_STANDBY_REPLICAS_CONFIG, 1);
new KafkaStreams(b.build(), p).start();'''))
  + box('A Debezium PostgreSQL source connector', code('''
POST /connectors
{
  "name": "orders-cdc",
  "config": {
    "connector.class": "io.debezium.connector.postgresql.PostgresConnector",
    "database.hostname": "db.internal",
    "database.port": "5432",
    "database.user": "debezium",
    "database.password": "${file:/secrets/db.properties:password}",
    "database.dbname": "shop",
    "topic.prefix": "shop",
    "table.include.list": "public.orders",
    "plugin.name": "pgoutput",
    "key.converter": "io.confluent.connect.avro.AvroConverter",
    "key.converter.schema.registry.url": "http://schema-registry:8081",
    "value.converter": "io.confluent.connect.avro.AvroConverter",
    "value.converter.schema.registry.url": "http://schema-registry:8081"
  }
}'''))
  + box('Schema compatibility modes', tbl(['Mode', 'New schema can…', 'Safe changes', 'Upgrade first'], [
   ['BACKWARD (default)', 'read data written with the previous schema', 'Add optional fields; delete fields', 'Consumers'],
   ['FORWARD', 'be read by the previous schema', 'Add fields; delete optional fields', 'Producers'],
   ['FULL', 'both of the above', 'Add or delete optional fields only', 'Either'],
   ['*_TRANSITIVE', 'the same, against every earlier version', 'As above', 'As above'],
   ['NONE', 'anything', 'Anything, at your own risk', 'Everything at once']]))
  + box('Troubleshooting: symptom → cause → fix', tbl(['Symptom', 'Likely cause', 'Fix'], [
   ['Lag on one partition only', 'Hot key', 'Spread the key; or a share group if order is not needed'],
   ['Lag on every partition', 'Slow per-record processing', 'Batch I/O, async calls, parallel-by-key processing'],
   ['Repeated rebalances, "leaving group" in logs', 'Poll batch exceeds <code>max.poll.interval.ms</code>', 'Lower <code>max.poll.records</code>; speed up handler'],
   ['<code>NotEnoughReplicasException</code>', 'ISR smaller than <code>min.insync.replicas</code>', 'Fix the lagging or dead broker; do not lower the setting'],
   ['<code>RecordTooLargeException</code>', 'Message bigger than <code>max.request.size</code> / <code>message.max.bytes</code>', 'Compress; store the payload elsewhere and send a reference'],
   ['<code>ProducerFencedException</code>', 'Two instances share one <code>transactional.id</code>, or a zombie', 'Unique, stable ids per instance; close and restart'],
   ['Consumer starts at the end, misses data', 'No committed offset, <code>auto.offset.reset=latest</code>', 'Use earliest, or reset the group'],
   ['Under-replicated partitions', 'Slow disk, network, or overloaded broker', 'Check broker metrics; rebalance partition leadership']]), wide=True)
  + box('CLI cheat sheet', code('''
# group lag, per partition
bin/kafka-consumer-groups.sh --bootstrap-server kafka-1:9092 --describe --group fulfillment

# reset a stopped group to a point in time (dry run first, then --execute)
bin/kafka-consumer-groups.sh --bootstrap-server kafka-1:9092 --group fulfillment \\
  --topic orders --reset-offsets --to-datetime 2026-12-10T00:00:00.000 --dry-run

# peek at records with keys and headers
bin/kafka-console-consumer.sh --bootstrap-server kafka-1:9092 --topic orders \\
  --from-beginning --max-messages 5 \\
  --property print.key=true --property print.headers=true

# share groups
bin/kafka-share-groups.sh --bootstrap-server kafka-1:9092 --describe --group jobs'''), wide=True),
 sources=[('Apache Kafka documentation: transactions and semantics', 'https://kafka.apache.org/documentation/#semantics'),
  ('KIP-890: Transactions server-side defense', 'https://cwiki.apache.org/confluence/display/KAFKA/KIP-890%3A+Transactions+Server-Side+Defense'),
  ('Kafka Streams documentation', 'https://kafka.apache.org/documentation/streams/'),
  ('Apache Kafka 4.4.0 release announcement (transactional state stores)', 'https://kafka.apache.org/blog/2026/10/22/apache-kafka-4.4.0-release-announcement/'),
  ('Kafka Connect documentation', 'https://kafka.apache.org/documentation/#connect'),
  ('Debezium PostgreSQL connector', 'https://debezium.io/documentation/reference/stable/connectors/postgresql.html'),
  ('Confluent Schema Registry: schema evolution and compatibility', 'https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html')]))
