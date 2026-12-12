/* Diagram data for EducateMe explainers. See engine.js for the format. */
window.DIAGRAMS={
fpreact:{
 zones:[{x:205,y:12,w:180,h:416,t:''},{x:455,y:12,w:257,h:416,t:'src/',end:1}],
 nodes:{npm:{x:8,y:56,w:150,h:62,t:'npm run dev',s:'package.json scripts'},browser:{x:8,y:190,w:150,h:62,t:'Browser',s:'localhost:5173'},build:{x:8,y:324,w:150,h:62,t:'npm run build',s:'for production'},vite:{x:220,y:56,w:150,h:62,t:'Vite dev server',s:'vite.config.ts'},html:{x:220,y:190,w:150,h:62,t:'index.html',s:'<div id="root">'},tsc:{x:220,y:324,w:150,h:62,t:'tsc -b',s:'type-checks only'},main:{x:470,y:56,w:190,h:62,t:'main.tsx',s:'createRoot(…).render'},app:{x:470,y:190,w:190,h:62,t:'App.tsx',s:'the root component'},dist:{x:470,y:324,w:190,h:62,t:'dist/',s:'static files to deploy'}},
 steps:[
 {ph:'How a Vite + React project starts'},
 {a:'npm',b:'vite',m:'"dev": "vite"',h:'package.json is the starting point',p:'It lists dependencies (react, react-dom) and dev tools (vite, typescript, eslint), and its scripts name the commands. npm run dev just runs vite.'},
 {a:'browser',b:'html',m:'GET /',h:'index.html is the real entry point',p:'Unlike older setups, index.html sits in the project root, not in public/. It holds an empty <div id="root"> and one script tag.'},
 {a:'html',b:'main',m:'<script src="/src/main.tsx">',h:'The script tag points at main.tsx',p:'Vite follows imports from here. Files in public/ are copied as they are; files in src/ are processed.'},
 {a:'vite',b:'main',m:'compiles TSX on request',h:'Vite transforms files on demand',p:'In development nothing is bundled: Vite serves each module as the browser asks for it, compiling TypeScript and JSX on the fly. vite.config.ts adds the React plugin, a dev port, proxies and path aliases.'},
 {a:'main',b:'app',m:'render(<App />)',h:'main.tsx mounts React',p:'createRoot(document.getElementById(‘root’)).render(<App />), usually inside <StrictMode>. Global CSS is imported here too.'},
 {ph:'Building for production'},
 {a:'build',b:'tsc',m:'"build": "tsc -b && vite build"',h:'Type-check first',p:'Vite strips types without checking them, so the build script runs the TypeScript compiler first, using tsconfig.app.json for src/ and tsconfig.node.json for vite.config.ts.'},
 {a:'tsc',b:'dist',m:'vite build: bundle + hash',h:'Then bundle',p:'Vite 8 bundles with Rolldown: one optimised set of JS and CSS files with content hashes in their names, plus index.html. dist/ is what you deploy to any static host or CDN.'}
 ]},
fpng:{
 zones:[{x:205,y:12,w:180,h:416,t:''},{x:455,y:12,w:257,h:416,t:'src/app/',end:1}],
 nodes:{cli:{x:8,y:56,w:150,h:62,t:'ng serve',s:'Angular CLI'},ajson:{x:8,y:190,w:150,h:62,t:'angular.json',s:'workspace config'},idx:{x:8,y:324,w:150,h:62,t:'src/index.html',s:'<app-root>'},build:{x:220,y:56,w:150,h:62,t:'@angular/build',s:'esbuild + Vite'},main:{x:220,y:190,w:150,h:62,t:'src/main.ts',s:'bootstrapApplication'},cfg:{x:220,y:324,w:150,h:62,t:'app.config.ts',s:'providers'},app:{x:470,y:56,w:190,h:62,t:'App component',s:'app.ts, .html, .css'},routes:{x:470,y:190,w:190,h:62,t:'app.routes.ts',s:'URL → component'},feature:{x:470,y:324,w:190,h:62,t:'Feature components',s:'lazy-loaded'}},
 steps:[
 {ph:'How an Angular CLI project starts'},
 {a:'cli',b:'ajson',m:'reads the project',h:'angular.json drives the CLI',p:'One workspace can hold several apps and libraries. For each, angular.json says which builder to use, the entry file, styles, assets, budgets, and separate development and production configurations.'},
 {a:'ajson',b:'build',m:'builder + options',h:'The application builder',p:'@angular/build compiles templates and TypeScript with esbuild and serves them through a Vite-based dev server. The same file drives ng build and ng test.'},
 {a:'build',b:'main',m:'entry: src/main.ts',h:'main.ts is the entry point',p:'It contains one call: bootstrapApplication(App, appConfig).'},
 {a:'idx',b:'main',m:'served with the bundle',h:'index.html holds the root element',p:'<app-root> in index.html is where the App component appears. The CLI injects the script and style tags at build time.'},
 {a:'main',b:'cfg',m:'appConfig',h:'app.config.ts sets up the application',p:'The list of providers: the router, HttpClient, zoneless change detection (the default in new projects), animations, and your own services that need configuration.'},
 {a:'main',b:'app',m:'bootstrapApplication(App, …)',h:'The root component',p:'A standalone component split into a class (app.ts), a template (app.html) and styles (app.css), with app.spec.ts beside it. Since Angular 20 the style guide drops the .component suffix from file names.'},
 {a:'cfg',b:'routes',m:'provideRouter(routes)',h:'Routes map URLs to components',p:'app.routes.ts is an array of paths. Using loadComponent makes each feature a separate chunk loaded on first visit.'},
 {a:'app',b:'routes',m:'<router-outlet>',h:'The outlet shows the active route',p:'The App template contains the outlet; the router fills it as the URL changes.'},
 {a:'routes',b:'feature',m:'loadComponent: () => import(…)',h:'Features live in their own folders',p:'ng generate component creates the four files for each new component. Unit tests run with Vitest, the default for new projects since Angular 21.'}
 ]},
fpts:{
 nodes:{src:{x:8,y:190,w:150,h:62,t:'src/**/*.ts',s:'your code'},cfg:{x:220,y:56,w:150,h:62,t:'tsconfig.json',s:'files + rules'},check:{x:220,y:190,w:150,h:62,t:'tsc or tsgo',s:'type checking'},errs:{x:220,y:324,w:150,h:62,t:'Errors',s:'editor, CI'},bundler:{x:470,y:56,w:190,h:62,t:'Bundler',s:'Vite, esbuild: strips types'},emit:{x:470,y:190,w:190,h:62,t:'dist/*.js + *.d.ts',s:'libraries, Node apps'},refs:{x:470,y:324,w:190,h:62,t:'Project references',s:'one config per environment'}},
 steps:[
 {ph:'What tsconfig.json decides'},
 {a:'cfg',b:'check',m:'which files, which rules',h:'Every TypeScript project has a tsconfig.json',p:'include says which files belong to the project; compilerOptions set the rules: strictness, target JavaScript version, module system, which global types exist (DOM, Node, test runner).'},
 {a:'src',b:'check',m:'read and check',h:'The compiler checks types',p:'tsc, or tsgo, the native TypeScript 7 compiler written in Go. Your editor runs the same checker continuously as you type.'},
 {a:'check',b:'errs',m:'build fails on errors',h:'Errors stop the build',p:'In CI a type error fails the pipeline, just like a failing test.'},
 {a:'src',b:'bundler',m:'apps: types stripped',h:'Web apps: the bundler emits JavaScript',p:'Vite, esbuild or the Angular builder remove the types and bundle the code. They do not type-check, so tsc runs separately with noEmit.'},
 {a:'check',b:'emit',m:'libraries: emit JS + types',h:'Libraries and Node: the compiler emits',p:'tsc writes .js files and .d.ts declaration files to dist/, and package.json points to them through main, types and exports.'},
 {a:'check',b:'refs',m:'tsc -b builds each one',h:'Split by environment',p:'Browser code, build scripts and tests need different global types. A root tsconfig.json with references to tsconfig.app.json and tsconfig.node.json (React) or tsconfig.app.json and tsconfig.spec.json (Angular) keeps them apart, and tsc -b builds them all.'}
 ]},
fpfeat:{
 nodes:{small:{x:8,y:56,w:150,h:62,t:'Small app',s:'a few files in src/'},grows:{x:8,y:190,w:150,h:62,t:'Growing app',s:'30+ components'},large:{x:8,y:324,w:150,h:62,t:'Large app',s:'several teams'},bytype:{x:220,y:56,w:150,h:62,t:'By file type',s:'components/, hooks/'},byfeat:{x:220,y:190,w:150,h:62,t:'By feature',s:'features/cart/ …'},shared:{x:220,y:324,w:150,h:62,t:'shared/',s:'UI kit, utils, api'},change:{x:470,y:56,w:190,h:62,t:'One change, 5 folders',s:'edits scattered'},cart:{x:470,y:190,w:190,h:62,t:'features/cart/',s:'UI, state, API, tests'},rule:{x:470,y:324,w:190,h:62,t:'Import rules',s:'features → shared only'}},
 steps:[
 {ph:'Organising src/ as the app grows'},
 {a:'small',b:'bytype',m:'group by kind of file',h:'Starting out: folders by type',p:'components/, hooks/ or services/, pages/, utils/. Easy to start with, and fine for small apps.'},
 {a:'bytype',b:'change',m:'change the cart',mark:{change:'warn'},h:'The problem as it grows',p:'One feature change touches a component, a hook, a service, a type and a test in five different folders.'},
 {a:'grows',b:'byfeat',m:'group by feature',mark:{change:''},h:'Organise by feature',p:'Each feature gets one folder with everything it needs. Both the React community and the Angular style guide recommend this as apps grow.'},
 {a:'byfeat',b:'cart',m:'everything for the cart',h:'A feature folder',p:'CartPage, useCart or CartService, cart.api.ts, cart.types.ts and their tests, side by side. Deleting a feature means deleting a folder.'},
 {a:'byfeat',b:'shared',m:'reused pieces move here',h:'Shared code, on purpose',p:'Buttons, layout, formatting helpers and the HTTP client go in shared/ (Angular projects often add core/ for app-wide services). Move code here only when a second feature needs it.'},
 {a:'shared',b:'rule',m:'enforce with lint',h:'Rules keep it clean',p:'Features may import shared code, but not each other’s internals. ESLint import rules, or Nx module boundaries, check this in CI.'},
 {a:'large',b:'shared',m:'monorepo: libs/ or packages/',h:'Very large apps: a monorepo',p:'Nx, Turborepo or pnpm workspaces split features and shared code into separate packages with their own build and test, so CI only rebuilds what changed.'}
 ]},
dbmodel:{
 zones:[{x:205,y:12,w:180,h:416,t:'Relational',end:1},{x:455,y:12,w:257,h:416,t:'Non-relational',end:1}],
 nodes:{dom:{x:8,y:190,w:150,h:62,t:'The domain',s:'customers place orders'},cust:{x:220,y:56,w:150,h:62,t:'customers',s:'id, name, email'},ord:{x:220,y:190,w:150,h:62,t:'orders',s:'id, customer_id, …'},item:{x:220,y:324,w:150,h:62,t:'order_items',s:'order_id, sku, qty'},doc:{x:470,y:56,w:190,h:62,t:'Document',s:'order + items embedded'},kv:{x:470,y:190,w:190,h:62,t:'Key-value',s:'cart:42 → value'},graph:{x:470,y:324,w:190,h:62,t:'Graph',s:'who bought what'}},
 steps:[
 {ph:'Relational: model the things and their relationships'},
 {a:'dom',b:'cust',m:'entity',h:'Find the entities',p:'Start from the business: the things it keeps facts about (customers, orders, products) and how they relate. An entity-relationship diagram is the usual sketch.'},
 {a:'dom',b:'ord',m:'entity',h:'One table per entity',p:'Each table holds one kind of thing; each column one fact about it; each row is identified by a primary key.'},
 {a:'dom',b:'item',m:'many-to-many → its own table',h:'Relationships shape the tables',p:'An order has many products and a product appears in many orders, so the relationship gets its own table, order_items, with a row per order line.'},
 {a:'ord',b:'cust',m:'customer_id → customers.id',h:'Foreign keys link them',p:'Each fact is stored once and referenced by key (normalisation). Queries combine tables with joins, and any new question can be asked later.'},
 {a:'item',b:'ord',m:'order_id → orders.id',h:'The database guards integrity',p:'Foreign keys, unique and check constraints stop bad data at the door, whatever application writes it.'},
 {ph:'Non-relational: model for how the data is read'},
 {a:'ord',b:'doc',m:'shape it for one read',h:'Document databases',p:'MongoDB, Cosmos DB: store the order with its items embedded, as the screen shows it, so one read returns everything. Fast and simple for known access patterns; harder for new questions across documents.'},
 {a:'ord',b:'kv',m:'get and put by key',h:'Key-value and wide-column stores',p:'Redis, DynamoDB, Cassandra: you design keys around each query up front. Massive scale and predictable latency, little flexibility.'},
 {a:'ord',b:'graph',m:'follow relationships',h:'Graph databases',p:'Neo4j, Neptune: relationships are first-class, so "customers who bought what my friends bought" is a short traversal instead of many self-joins. The deep dive covers each style.'}
 ]},
qopt:{
 nodes:{slow:{x:8,y:40,w:150,h:58,t:'Slow page',s:'p95 = 2.4 s'},find:{x:180,y:40,w:150,h:58,t:'Find the query',s:'pg_stat_statements'},explain:{x:352,y:40,w:150,h:58,t:'EXPLAIN ANALYZE',s:'the real plan + timing'},read:{x:524,y:40,w:180,h:58,t:'Read the plan',s:'where time and rows go'},fix1:{x:524,y:330,w:180,h:62,t:'Add the right index',s:'WHERE + ORDER BY columns'},fix2:{x:352,y:330,w:150,h:62,t:'Rewrite',s:'let it use the index'},stats:{x:180,y:330,w:150,h:62,t:'Fix statistics',s:'ANALYZE'},verify:{x:8,y:330,w:150,h:62,t:'Verify',s:'2.4 s → 12 ms'}},
 steps:[
 {ph:'A query-tuning loop'},
 {a:'slow',b:'find',m:'which query?',h:'Measure, don’t guess',p:'Query statistics (pg_stat_statements in PostgreSQL, Query Store in SQL Server) rank queries by total time. Fix the one with the biggest total, not the one that looks ugliest.'},
 {a:'find',b:'explain',m:'run it with real values',h:'Get the actual plan',p:'EXPLAIN shows the optimizer’s plan and estimates; EXPLAIN ANALYZE runs the query and adds the real rows and time for every step.'},
 {a:'explain',b:'read',m:'cost and row counts',h:'Find where the time goes',p:'Look for the slowest node, and for steps where estimated rows differ wildly from actual rows: that is where the optimizer made a bad choice.'},
 {a:'read',b:'fix1',m:'Seq Scan on orders: 5M rows',mark:{fix1:'warn'},h:'Missing index',p:'Reading the whole table to return 20 rows. A composite index on (customer_id, placed_at) lets it seek straight to them.'},
 {a:'fix1',b:'fix2',m:'WHERE date(placed_at) = …',mark:{fix1:''},h:'A query that cannot use the index',p:'Wrapping the column in a function hides it from the index. Rewrite as a range: placed_at >= ‘2026-12-01’ AND placed_at < ‘2026-12-02’.'},
 {a:'fix2',b:'stats',m:'estimated 10, actual 80,000',h:'Bad estimates, bad plans',p:'The optimizer chose a nested loop expecting 10 rows. Refresh statistics, or add extended statistics for correlated columns.'},
 {a:'stats',b:'verify',m:'re-run EXPLAIN ANALYZE',mark:{verify:'lead'},h:'Verify, then watch it',p:'Confirm the new plan and timing, then keep watching: plans change as data grows. The deep dive covers reading plans, join algorithms and common anti-patterns.'}
 ]},
dbnorm:{
 nodes:{flat:{x:8,y:190,w:150,h:62,t:'One big sheet',s:'order, customer, items'},nf1:{x:220,y:56,w:150,h:62,t:'1NF',s:'one value per cell'},nf2:{x:220,y:190,w:150,h:62,t:'2NF',s:'facts on the whole key'},nf3:{x:220,y:324,w:150,h:62,t:'3NF',s:'no facts about non-keys'},anom:{x:470,y:56,w:190,h:62,t:'Update anomalies',s:'email in 300 rows'},tables:{x:470,y:190,w:190,h:62,t:'Normalised tables',s:'each fact once'},denorm:{x:470,y:324,w:190,h:62,t:'Denormalise on purpose',s:'for reads, kept in sync'}},
 steps:[
 {ph:'Normalisation, step by step'},
 {a:'flat',b:'anom',m:'change one email: 300 updates',mark:{anom:'bad'},h:'The problem',p:'A spreadsheet-style table repeats the customer’s email on every order line. Change it in one row and not the others, and the data now disagrees with itself. Delete the last order and you lose the customer.'},
 {a:'flat',b:'nf1',m:'split lists into rows',mark:{anom:''},h:'First normal form',p:'No lists or repeating groups in a cell: "items: A, B, C" becomes three rows. Each row has a key.'},
 {a:'nf1',b:'nf2',m:'customer → own table',h:'Second normal form',p:'Every non-key column depends on the whole key. With key (order_id, sku), the customer depends only on order_id, so it moves out.'},
 {a:'nf2',b:'nf3',m:'zip → city: own table',h:'Third normal form',p:'No column depends on another non-key column. "The key, the whole key, and nothing but the key."'},
 {a:'nf3',b:'tables',m:'each fact once',h:'The result',p:'customers, orders, order_items, products: one place to change each fact, enforced by keys.'},
 {a:'tables',b:'denorm',m:'only for a measured need',h:'Denormalising deliberately',p:'Reporting tables, a cached order total, or a document read model trade write complexity for read speed. Do it for a measured bottleneck, with a clear source of truth and a way to keep the copy in sync.'}
 ]},
dbdoc:{
 nodes:{ap:{x:8,y:190,w:150,h:62,t:'Access patterns',s:'listed first'},embed:{x:220,y:56,w:150,h:62,t:'Embed',s:'read together, bounded'},ref:{x:220,y:190,w:150,h:62,t:'Reference',s:'shared or independent'},bucket:{x:220,y:324,w:150,h:62,t:'Subset or bucket',s:'latest 10 reviews'},order:{x:470,y:56,w:190,h:62,t:'order { items: […] }',s:'one read, one write'},product:{x:470,y:190,w:190,h:62,t:'items[].product_id',s:'products looked up'},limit:{x:470,y:324,w:190,h:62,t:'Unbounded arrays',s:'16 MB limit, slow updates'}},
 steps:[
 {ph:'Document modelling: embed or reference?'},
 {a:'ap',b:'embed',m:'order page shows its items',h:'Start from the queries',p:'List how the application reads and writes data, with frequencies. In a document database the model follows these access patterns.'},
 {a:'embed',b:'order',m:'items inside the order',h:'Embed what is read together',p:'Order lines belong to one order, are always shown with it, and their number is bounded. One document, one atomic write.'},
 {a:'ap',b:'ref',m:'product shared by many orders',h:'Reference what is shared',p:'A product appears in many orders and changes independently. Store its ID, and copy only the fields that must be frozen at order time, such as the price paid.'},
 {a:'ref',b:'product',m:'lookup or $lookup',h:'References cost extra reads',p:'Either a second query or an aggregation join. If you need many joins, the data may be relational after all.'},
 {a:'ap',b:'bucket',m:'reviews grow forever',h:'Watch for growth',p:'Keep a small subset (latest 10 reviews) embedded for display and the full set in its own collection.'},
 {a:'bucket',b:'limit',m:'avoid',mark:{limit:'bad'},h:'The anti-pattern',p:'An array that grows without bound makes documents huge and slow to update, and eventually hits MongoDB’s 16 MB document limit. Schema validation and versioned documents keep flexible schemas under control.'}
 ]},
dbnosql:{
 nodes:{q1:{x:8,y:56,w:150,h:62,t:'Get customer',s:'by ID'},q2:{x:8,y:190,w:150,h:62,t:'Customer’s orders',s:'newest first'},q3:{x:8,y:324,w:150,h:62,t:'Order by its ID',s:'from an email link'},pk:{x:220,y:56,w:150,h:62,t:'Partition key',s:'PK = CUST#42'},sk:{x:220,y:190,w:150,h:62,t:'Sort key',s:'SK = ORDER#date'},gsi:{x:220,y:324,w:150,h:62,t:'Secondary index',s:'a second key'},item1:{x:470,y:56,w:190,h:62,t:'CUST#42 | PROFILE',s:'name, email'},item2:{x:470,y:190,w:190,h:62,t:'CUST#42 | ORDER#…',s:'sorted by date'},hot:{x:470,y:324,w:190,h:62,t:'Hot partition',s:'one key, all the traffic'}},
 steps:[
 {ph:'Key design in DynamoDB-style stores'},
 {a:'q1',b:'pk',m:'PK = CUST#42, SK = PROFILE',h:'Every query names its key',p:'There are no joins and no ad-hoc queries. You list access patterns first, then design keys so each one is a single key lookup or range read.'},
 {a:'pk',b:'item1',m:'one partition',h:'The partition key places data',p:'It is hashed to choose a partition, so related items with the same key live together.'},
 {a:'q2',b:'sk',m:'begins_with(SK, "ORDER#")',h:'The sort key orders within a partition',p:'Orders sorted by date under the customer’s key: "newest 20 orders" is one range read. Several entity types share one table this way (single-table design).'},
 {a:'sk',b:'item2',m:'range, newest first',h:'Pre-joined by design',p:'The customer and their orders come back in one query because the keys put them side by side.'},
 {a:'q3',b:'gsi',m:'GSI keyed on order ID',h:'Other access paths need indexes',p:'A global secondary index copies items under a different key. Each one costs storage and write capacity, so add them per access pattern.'},
 {a:'item2',b:'hot',m:'all traffic on one key',mark:{hot:'bad'},h:'Hot partitions',p:'If one key gets most of the traffic, one partition does all the work and throttles. Choose high-cardinality keys, or spread a hot key across suffixes (write sharding). Cassandra modelling follows the same rules: one table per query.'}
 ]},
dbcomp:{
 nodes:{q:{x:8,y:190,w:150,h:62,t:'The query',s:'cust 42, open, newest'},idx1:{x:220,y:56,w:150,h:62,t:'Index A',s:'(placed_at)'},idx2:{x:220,y:190,w:150,h:62,t:'Index B',s:'(customer, status, date)'},idx3:{x:220,y:324,w:150,h:62,t:'Index C',s:'(date, customer)'},scan:{x:470,y:56,w:190,h:62,t:'Scan and filter',s:'reads millions of entries'},seek:{x:470,y:190,w:190,h:62,t:'Seek, read in order',s:'reads 20 entries'},sortn:{x:470,y:324,w:190,h:62,t:'Reads too much',s:'customer filter not used'}},
 steps:[
 {ph:'WHERE customer_id = 42 AND status = ‘open’ ORDER BY placed_at DESC LIMIT 20'},
 {a:'q',b:'idx1',m:'index on the date only',h:'Index A: (placed_at)',p:'A B-tree index is sorted by its columns left to right, like a phone book by surname then first name.'},
 {a:'idx1',b:'scan',m:'walk dates, check each row',mark:{scan:'bad'},h:'Walks the whole index',p:'It can read in date order, but must check every order to find customer 42’s open ones.'},
 {a:'q',b:'idx2',m:'equality columns first',h:'Index B: (customer_id, status, placed_at)',p:'Equality, then sort, then range: columns compared with = come first, then the ORDER BY column, then any range conditions (the ESR rule).'},
 {a:'idx2',b:'seek',m:'jump to (42, open), read 20',mark:{scan:'',seek:'lead'},h:'Seek straight to the rows',p:'The index finds the first (42, open) entry and reads 20 entries already in date order: no sort, no wasted reads.'},
 {a:'q',b:'idx3',m:'range column first',mark:{seek:''},h:'Index C: (placed_at, customer_id)',p:'The same kind of columns in a different order.'},
 {a:'idx3',b:'sortn',m:'customer is not a prefix',mark:{sortn:'warn'},h:'Only the leftmost prefix helps',p:'The index cannot jump to customer 42, because customer_id is not its leading column. An index helps a query only through a leftmost prefix of its columns.'}
 ]},
dbcover:{
 nodes:{q:{x:8,y:190,w:150,h:62,t:'The query',s:'SELECT total … = 42'},unused:{x:220,y:56,w:150,h:62,t:'Unused indexes',s:'find and drop them'},ix:{x:220,y:190,w:150,h:62,t:'Index (customer_id)',s:'→ row locations'},cover:{x:220,y:324,w:150,h:62,t:'… INCLUDE (total)',s:'a covering index'},cost:{x:470,y:56,w:190,h:62,t:'Write cost',s:'each index slows writes'},heap:{x:470,y:190,w:190,h:62,t:'Table rows',s:'one lookup per match'},only:{x:470,y:324,w:190,h:62,t:'Index-only scan',s:'never touches the table'}},
 steps:[
 {ph:'Covering indexes, and what indexes cost'},
 {a:'q',b:'ix',m:'customer_id = 42',h:'The index finds the rows',p:'A plain index stores the key and a pointer to each row.'},
 {a:'ix',b:'heap',m:'key lookup per row',mark:{heap:'warn'},h:'Then fetches every row',p:'To get total, the engine visits the table once per match: random reads that add up for thousands of rows.'},
 {a:'q',b:'cover',m:'all needed columns in the index',mark:{heap:''},h:'Cover the query',p:'Add the selected columns to the index as included (non-key) columns.'},
 {a:'cover',b:'only',m:'answer from the index',mark:{only:'lead'},h:'Index-only scan',p:'Everything the query needs is in the index, so the table is never read. Often 10× faster for hot queries.'},
 {a:'ix',b:'cost',m:'every insert updates it',mark:{only:''},h:'Indexes are not free',p:'Every insert, update of an indexed column, and delete must update every index. They take memory and disk, and slow bulk loads.'},
 {a:'cost',b:'unused',m:'zero scans in 30 days',h:'Prune regularly',p:'Usage statistics (pg_stat_user_indexes, sys.dm_db_index_usage_stats) show indexes nobody reads; duplicates and prefixes of other indexes are candidates too.'}
 ]},
dbschema:{
 nodes:{ent:{x:8,y:190,w:150,h:62,t:'New table',s:'orders'},pkc:{x:220,y:56,w:150,h:62,t:'Primary key',s:'bigint identity, UUIDv7'},types:{x:220,y:190,w:150,h:62,t:'Precise types',s:'numeric, timestamptz'},cons:{x:220,y:324,w:150,h:62,t:'Constraints',s:'NOT NULL, CHECK, FK'},mig:{x:470,y:56,w:190,h:62,t:'Schema changes',s:'expand, then contract'},part:{x:470,y:190,w:190,h:62,t:'Partitioning',s:'by month, for huge tables'},soft:{x:470,y:324,w:190,h:62,t:'History, deletes',s:'audit or temporal tables'}},
 steps:[
 {ph:'Schema design decisions'},
 {a:'ent',b:'pkc',m:'how rows are identified',h:'Choose the key',p:'Sequential integers are compact and index-friendly. Random UUIDv4 keys scatter inserts across the index; time-ordered UUIDv7 keeps the uniqueness without the scatter. Natural keys (email) change, so prefer surrogate keys plus a unique constraint.'},
 {a:'ent',b:'types',m:'store values exactly',h:'Use precise types',p:'numeric(12,2) for money, never float; timestamptz for moments in time; real date, boolean and enum-like types rather than strings. Smaller types mean smaller indexes.'},
 {a:'ent',b:'cons',m:'let the database refuse bad data',h:'Constraints are documentation that runs',p:'NOT NULL, CHECK (qty > 0), UNIQUE and foreign keys hold no matter which application or script writes. Index foreign key columns: joins and cascading deletes use them.'},
 {a:'pkc',b:'mig',m:'evolve without downtime',h:'Plan for change',p:'Add before you remove, backfill in batches, and drop old columns only when no code uses them (DevOps deep dive on zero-downtime migrations).'},
 {a:'types',b:'part',m:'billions of rows',h:'Partition very large tables',p:'Split by month or tenant so queries scan only relevant partitions and old data can be dropped instantly. It is an operations tool; it rarely speeds up queries that already use good indexes.'},
 {a:'cons',b:'soft',m:'keep what changed',h:'History and deletes',p:'Decide early: audit tables, temporal (system-versioned) tables, or soft deletes with a deleted_at column, which every query and unique index must then respect.'}
 ]},
qplan:{
 nodes:{sql:{x:8,y:190,w:150,h:62,t:'SQL',s:'join, filter, sort, limit'},limit:{x:220,y:56,w:150,h:62,t:'Limit',s:'rows = 20'},sort:{x:220,y:190,w:150,h:62,t:'Sort',s:'top-N heapsort'},join:{x:220,y:324,w:150,h:62,t:'Nested Loop',s:'chosen for 10 rows'},buf:{x:470,y:56,w:190,h:62,t:'Buffers',s:'hit 9k, read 41k'},idx:{x:470,y:190,w:190,h:62,t:'Index Scan customers',s:'by primary key'},seq:{x:470,y:324,w:190,h:62,t:'Seq Scan orders',s:'est. 10, actual 80,000'}},
 steps:[
 {ph:'Reading an execution plan'},
 {a:'sql',b:'limit',m:'EXPLAIN ANALYZE',h:'A plan is a tree',p:'The top node produces the result; each node pulls rows from its children. Read it from the innermost, most indented nodes outward.'},
 {a:'limit',b:'sort',m:'needs sorted input',h:'Each node: estimated vs actual',p:'Every node shows estimated rows and cost, and with ANALYZE the actual rows, loops and time.'},
 {a:'sort',b:'join',m:'needs joined rows',h:'Joins combine inputs',p:'The optimizer picked a nested loop join, which is best when the outer input is small.'},
 {a:'join',b:'seq',m:'outer input',mark:{seq:'warn'},h:'Where it went wrong',p:'The scan was estimated to return 10 rows; it returned 80,000. Stale statistics, or a filter on correlated columns the optimizer assumed independent.'},
 {a:'join',b:'idx',m:'80,000 index lookups',h:'A cheap plan for 10 rows is an expensive plan for 80,000',p:'The nested loop now probes the customers index 80,000 times. A hash join would have been far cheaper.'},
 {a:'idx',b:'buf',m:'cache vs disk',h:'Buffers show I/O',p:'Shared hits came from memory; reads came from disk. High reads point to missing indexes or a working set larger than memory.'},
 {a:'seq',b:'join',m:'fix the estimate',mark:{seq:''},h:'Fix the cause, not the symptom',p:'ANALYZE the table, add extended statistics, or add an index on the filter. Query hints and forced plans are a last resort; they stop the optimizer adapting as data changes.'}
 ]},
qjoin:{
 nodes:{outer:{x:8,y:190,w:150,h:62,t:'Two inputs',s:'customers ⋈ orders'},nl:{x:220,y:56,w:150,h:62,t:'Nested loop',s:'per outer row, seek inner'},hash:{x:220,y:190,w:150,h:62,t:'Hash join',s:'build hash table, probe'},merge:{x:220,y:324,w:150,h:62,t:'Merge join',s:'walk two sorted inputs'},nlwhen:{x:470,y:56,w:190,h:62,t:'Few outer rows',s:'+ index on the inner side'},hashwhen:{x:470,y:190,w:190,h:62,t:'Large, unsorted inputs',s:'equality joins; needs memory'},mergewhen:{x:470,y:324,w:190,h:62,t:'Already sorted',s:'by index or earlier sort'}},
 steps:[
 {ph:'The three join algorithms'},
 {a:'outer',b:'nl',m:'for each customer…',h:'Nested loop',p:'For each row of the outer input, look up matching rows in the inner input, ideally through an index. Cost grows with outer rows × lookup cost.'},
 {a:'nl',b:'nlwhen',m:'10 customers × index seek',h:'Best for small outer inputs',p:'Unbeatable when the outer side is small and the inner side is indexed. Terrible when the estimate was wrong and the outer side is large.'},
 {a:'outer',b:'hash',m:'build on the smaller side',h:'Hash join',p:'Read the smaller input into an in-memory hash table on the join key, then stream the larger input and probe it.'},
 {a:'hash',b:'hashwhen',m:'one pass over each',h:'Best for large, unsorted inputs',p:'Linear in both inputs, equality joins only. If the hash table exceeds working memory (work_mem) it spills to disk and slows sharply.'},
 {a:'outer',b:'merge',m:'both sorted on the key',h:'Merge join',p:'Walk two inputs sorted on the join key side by side, like merging two sorted lists.'},
 {a:'merge',b:'mergewhen',m:'no hash table needed',h:'Best when order comes for free',p:'Efficient when indexes already deliver both sides in order, and works for range joins. The optimizer chooses among all three by estimated rows, which is why bad estimates cause bad joins.'}
 ]},
qanti:{
 nodes:{app:{x:8,y:190,w:150,h:62,t:'Application',s:'ORM or hand SQL'},n1:{x:220,y:56,w:150,h:62,t:'N + 1 queries',s:'1 + 500 round trips'},fn:{x:220,y:190,w:150,h:62,t:'Function on column',s:'lower(email) = …'},sel:{x:220,y:324,w:150,h:62,t:'SELECT *, OFFSET',s:'reads, then discards'},fix1:{x:470,y:56,w:190,h:62,t:'Join or batch with IN',s:'1 round trip'},fix2:{x:470,y:190,w:190,h:62,t:'Sargable predicate',s:'or an expression index'},fix3:{x:470,y:324,w:190,h:62,t:'Named columns, keyset',s:'WHERE id < last_id'}},
 steps:[
 {ph:'Anti-patterns that slow real applications'},
 {a:'app',b:'n1',m:'lazy loading in a loop',mark:{n1:'bad'},h:'N + 1 queries',p:'Load 500 orders, then one query per order for its customer: 501 round trips. Each is fast; together they take seconds.'},
 {a:'n1',b:'fix1',m:'eager load',mark:{n1:''},h:'Fetch in one go',p:'A join, or a second query with WHERE id IN (…). ORMs call this eager loading (Include, JOIN FETCH, select_related).'},
 {a:'app',b:'fn',m:'hides the column',mark:{fn:'bad'},h:'Non-sargable predicates',p:'Functions, calculations or implicit type conversions on an indexed column stop the index being used: WHERE YEAR(placed_at) = 2026, or comparing a varchar column with a number.'},
 {a:'fn',b:'fix2',m:'compare the bare column',mark:{fn:''},h:'Rewrite as a range or add an expression index',p:'placed_at >= ‘2026-01-01’ AND placed_at < ‘2027-01-01’; or CREATE INDEX ON users (lower(email)). Match parameter types to column types.'},
 {a:'app',b:'sel',m:'page 5,000',mark:{sel:'bad'},h:'Reading more than you need',p:'SELECT * defeats covering indexes and ships unused columns. OFFSET 100000 still reads and discards 100,000 rows.'},
 {a:'sel',b:'fix3',m:'seek, don’t skip',mark:{sel:''},h:'Select columns, page by key',p:'Name the columns you need. Keyset pagination (WHERE placed_at < :last ORDER BY placed_at DESC LIMIT 20) is constant time on any page.'}
 ]},
txanom:{
 nodes:{ta:{x:8,y:56,w:150,h:62,t:'Transaction A',s:'reads'},tb:{x:8,y:324,w:150,h:62,t:'Transaction B',s:'writes'},dirty:{x:220,y:56,w:150,h:62,t:'Dirty read',s:'sees uncommitted data'},nonrep:{x:220,y:190,w:150,h:62,t:'Non-repeatable',s:'same row, new value'},phantom:{x:220,y:324,w:150,h:62,t:'Write skew',s:'and phantom rows'},rc:{x:470,y:56,w:190,h:62,t:'Read Committed',s:'the common default'},rr:{x:470,y:190,w:190,h:62,t:'Repeatable Read',s:'or Snapshot isolation'},ser:{x:470,y:324,w:190,h:62,t:'Serializable',s:'as if one at a time'}},
 steps:[
 {ph:'What isolation levels prevent'},
 {a:'tb',b:'dirty',m:'UPDATE, not yet committed',h:'Dirty read',p:'B changes a balance but has not committed...'},
 {a:'ta',b:'dirty',m:'reads 50',mark:{dirty:'bad'},h:'A reads a value that may never exist',p:'...A reads it, and then B rolls back.'},
 {a:'dirty',b:'rc',m:'prevented by',mark:{dirty:''},h:'Read Committed',p:'Each statement sees only committed data. The default in PostgreSQL, SQL Server and Oracle.'},
 {a:'ta',b:'nonrep',m:'reads 100, later 50',mark:{nonrep:'warn'},h:'Non-repeatable read',p:'Under Read Committed, A reads a row twice and gets different values, because B committed in between.'},
 {a:'nonrep',b:'rr',m:'prevented by',mark:{nonrep:''},h:'Repeatable Read and Snapshot',p:'The whole transaction reads from one snapshot, so rows do not change under it. MySQL InnoDB defaults to Repeatable Read.'},
 {a:'tb',b:'phantom',m:'two doctors go off call',mark:{phantom:'bad'},h:'Write skew',p:'Two transactions each check "at least one doctor on call" against their snapshot, both see two, and each takes one off. Both commit; nobody is on call. Snapshots do not prevent this.'},
 {a:'phantom',b:'ser',m:'prevented by',mark:{phantom:''},h:'Serializable',p:'The result is as if transactions ran one at a time; one of them fails and must retry. Higher levels cost throughput and need retry logic, so many systems use Read Committed plus explicit locks (SELECT … FOR UPDATE) where it matters.'}
 ]},
txmvcc:{
 nodes:{w:{x:8,y:56,w:150,h:62,t:'Writer',s:'UPDATE price to 12'},r:{x:8,y:324,w:150,h:62,t:'Reader',s:'snapshot from before'},v1:{x:220,y:190,w:150,h:62,t:'Row version 1',s:'price 10, now outdated'},lock:{x:470,y:56,w:190,h:62,t:'Row lock',s:'writers still queue'},v2:{x:470,y:190,w:190,h:62,t:'Row version 2',s:'price 12'},vac:{x:470,y:324,w:190,h:62,t:'Cleanup',s:'VACUUM, undo purge'}},
 steps:[
 {ph:'Multi-version concurrency control (MVCC)'},
 {a:'w',b:'lock',m:'lock the row',h:'Writers lock the row',p:'A second writer to the same row waits until the first commits or rolls back.'},
 {a:'w',b:'v2',m:'write a new version',h:'An update creates a new version',p:'The old version is kept, marked as replaced by this transaction.'},
 {a:'r',b:'v1',m:'still sees price 10',h:'Readers see their snapshot',p:'A transaction that started earlier keeps reading the version that was committed when its snapshot was taken.'},
 {a:'v1',b:'v2',m:'commit: new readers see 12',h:'Readers never block writers, writers never block readers',p:'That is the point of MVCC, used by PostgreSQL, Oracle, MySQL InnoDB, and SQL Server with snapshot isolation.'},
 {a:'v1',b:'vac',m:'no snapshot needs it',mark:{vac:'warn'},h:'Old versions must be cleaned up',p:'PostgreSQL’s VACUUM removes dead row versions; Oracle and MySQL purge undo logs. A transaction left open for hours holds back cleanup and bloats tables, so keep transactions short.'}
 ]},
txlock:{
 nodes:{ta:{x:8,y:56,w:150,h:62,t:'Transaction A',s:'transfer 1 → 2'},fix:{x:8,y:190,w:150,h:62,t:'Retry',s:'lock in a fixed order'},tb:{x:8,y:324,w:150,h:62,t:'Transaction B',s:'transfer 2 → 1'},r1:{x:470,y:56,w:190,h:62,t:'Account 1',s:'row lock'},det:{x:470,y:190,w:190,h:62,t:'Deadlock detector',s:'picks a victim'},r2:{x:470,y:324,w:190,h:62,t:'Account 2',s:'row lock'}},
 steps:[
 {ph:'How a deadlock happens'},
 {a:'ta',b:'r1',m:'locks account 1',h:'A locks the first row',p:'Transfer from account 1 to 2: update account 1 first.'},
 {a:'tb',b:'r2',m:'locks account 2',h:'B locks the other row',p:'At the same moment, a transfer from 2 to 1 updates account 2 first.'},
 {a:'ta',b:'r2',m:'waits for account 2',mark:{r2:'warn'},h:'A waits for B',p:'A now needs account 2, which B holds.'},
 {a:'tb',b:'r1',m:'waits for account 1',mark:{r1:'warn'},h:'B waits for A: a cycle',p:'Neither can proceed, ever.'},
 {a:'det',b:'tb',m:'deadlock detected: B rolled back',mark:{r1:'',r2:''},h:'The database breaks the cycle',p:'A background check finds the cycle and aborts one transaction with a deadlock error (40P01 in PostgreSQL, 1205 in SQL Server). A then completes.'},
 {a:'tb',b:'fix',m:'retry the transaction',mark:{fix:'lead'},h:'Prevent and recover',p:'Always lock rows in the same order (lowest account ID first), keep transactions short, index the columns you update by, and retry deadlock victims automatically.'}
 ]},
txdist:{
 nodes:{order:{x:8,y:190,w:150,h:62,t:'Order service',s:'local transaction'},pay:{x:220,y:56,w:150,h:62,t:'Payment service',s:'charge the card'},stock:{x:220,y:190,w:150,h:62,t:'Inventory service',s:'reserve items'},ship:{x:220,y:324,w:150,h:62,t:'Shipping service',s:'book a courier'},outbox:{x:470,y:56,w:190,h:62,t:'Outbox table',s:'order + event, one commit'},broker:{x:470,y:190,w:190,h:62,t:'Message broker',s:'delivers at least once'},comp:{x:470,y:324,w:190,h:62,t:'Compensations',s:'refund, release stock'}},
 steps:[
 {ph:'Transactions across services: the saga pattern'},
 {a:'order',b:'outbox',m:'save order + event, one commit',h:'No transaction spans services',p:'Each service owns its database. Two-phase commit across them is slow and fragile, so each step is a local transaction. The transactional outbox writes the event in the same commit as the order.'},
 {a:'outbox',b:'broker',m:'relay publishes the event',h:'Publish reliably',p:'A relay (or change data capture such as Debezium) publishes outbox rows, so an event is never lost and never sent for an order that rolled back.'},
 {a:'broker',b:'pay',m:'OrderPlaced',h:'Each service reacts',p:'Payment charges the card in its own local transaction and emits PaymentTaken.'},
 {a:'broker',b:'stock',m:'PaymentTaken',h:'The saga moves forward',p:'Messages can arrive twice, so every handler is idempotent: it records processed message IDs.'},
 {a:'stock',b:'ship',m:'ItemsReserved',h:'Step by step',p:'Each step commits independently; the system is eventually consistent.'},
 {a:'ship',b:'comp',m:'no courier available',mark:{comp:'bad'},h:'A step fails',p:'There is no rollback across services.'},
 {a:'comp',b:'stock',m:'release the items',also:[['comp','pay','']],mark:{comp:''},h:'Compensate instead of rolling back',p:'Release the reserved items and refund the charge. Earlier steps are undone by compensating actions, in reverse order. Design them up front; some actions, like a sent email, can only be followed by an apology.'}
 ]},
aitrain:{
 nodes:{data:{x:8,y:40,w:150,h:58,t:'Training data',s:'labeled examples'},model:{x:180,y:40,w:150,h:58,t:'Model',s:'millions of weights'},pred:{x:352,y:40,w:150,h:58,t:'Prediction',s:'ŷ = model(x)'},loss:{x:524,y:40,w:180,h:58,t:'Loss',s:'how wrong was ŷ?'},grad:{x:524,y:330,w:180,h:62,t:'Gradients',s:'backpropagation'},opt:{x:352,y:330,w:150,h:62,t:'Optimizer',s:'Adam, SGD'},ckpt:{x:180,y:330,w:150,h:62,t:'Checkpoint',s:'trained weights'},infer:{x:8,y:330,w:150,h:62,t:'Inference',s:'weights frozen'}},
 steps:[
 {ph:'One training step'},
 {a:'data',b:'model',m:'batch of 32',h:'Feed a batch of examples',p:'Training learns from examples with known answers: images labeled cat or dog, sentences and the word that comes next. Examples go in small batches, so each update is quick.'},
 {a:'model',b:'pred',m:'forward pass',h:'The forward pass',p:'Each layer multiplies its input by learned weights and applies a non-linear function. At the start the weights are random, so the predictions are nonsense.'},
 {a:'pred',b:'loss',m:'ŷ compared with y',h:'Measure the error',p:'A loss function turns "how wrong" into one number: cross-entropy for classification and next-token prediction, mean squared error for predicting numbers.'},
 {a:'loss',b:'grad',m:'backward pass',h:'Backpropagation',p:'The chain rule of calculus works backwards through the layers and gives, for every weight, which direction and how much it pushed the loss up.'},
 {a:'grad',b:'opt',m:'∇ for every weight',h:'The gradients go to the optimizer',p:'The gradient points uphill on the loss surface, so the optimizer steps the other way.'},
 {a:'opt',b:'model',m:'θ ← θ − lr·∇',h:'Update the weights',p:'Each weight moves a small step, set by the learning rate, in the direction that lowers the loss. Repeat millions of times and the model gets good at the task.'},
 {ph:'Training ends; inference begins'},
 {a:'opt',b:'ckpt',m:'after N epochs: save',h:'Save the weights',p:'An epoch is one pass over the training data. Training stops when the validation loss stops improving (next chapter’s deep dive covers why).'},
 {a:'ckpt',b:'infer',m:'load, no gradients',h:'Inference: just the forward pass',p:'In production the weights are fixed. There is no loss and no backward pass, which is why inference is far cheaper per example than training, and why a deployed model does not learn from your conversation unless someone trains it again.'}
 ]},
aigd:{
 zones:[{x:205,y:12,w:180,h:416,t:'Network'},{x:455,y:12,w:257,h:416,t:'Objective',end:1}],
 nodes:{x:{x:8,y:190,w:150,h:62,t:'Input x',s:'pixels or tokens'},l1:{x:220,y:56,w:150,h:62,t:'Layer 1',s:'W₁, b₁'},l2:{x:220,y:190,w:150,h:62,t:'Layer 2',s:'W₂, b₂'},l3:{x:220,y:324,w:150,h:62,t:'Layer 3',s:'W₃, b₃'},out:{x:470,y:324,w:190,h:62,t:'Output',s:'probabilities'},loss:{x:470,y:190,w:190,h:62,t:'Loss',s:'cross-entropy 0.92'},lr:{x:470,y:56,w:190,h:62,t:'Learning rate',s:'step size, e.g. 0.001'}},
 steps:[
 {ph:'Forward pass'},
 {a:'x',b:'l1',m:'x',h:'Input enters as numbers',p:'Every input becomes a vector of numbers first: pixel brightness, or token embeddings for text.'},
 {a:'l1',b:'l2',m:'ReLU(W₁x + b₁)',h:'Each layer: multiply, add, bend',p:'A linear step (weights times input plus bias) followed by a non-linearity such as ReLU or GELU. Without the non-linearity, ten layers would collapse into one.'},
 {a:'l2',b:'l3',m:'activations',h:'Layers build features',p:'Early layers learn simple patterns; later layers combine them into more abstract ones.'},
 {a:'l3',b:'out',m:'logits → softmax',h:'Scores become probabilities',p:'Softmax turns raw scores (logits) into probabilities that sum to 1.'},
 {a:'out',b:'loss',m:'compare with label',h:'Compute the loss',p:'If the right answer got probability 0.4, cross-entropy loss is −ln(0.4) ≈ 0.92. A perfect prediction gives 0.'},
 {ph:'Backward pass'},
 {a:'loss',b:'l3',m:'∂L/∂W₃',h:'Gradient of the last layer',p:'Backpropagation starts at the loss and asks how each of layer 3’s weights affected it.'},
 {a:'l3',b:'l2',m:'chain rule',h:'Pass the blame backwards',p:'Each layer multiplies the incoming gradient by its own local derivative. In very deep or recurrent networks these products can shrink to nothing (vanishing gradients) or blow up; residual connections and normalization layers fix most of that.'},
 {a:'l2',b:'l1',m:'∂L/∂W₁',h:'All the way to the first layer',p:'Frameworks such as PyTorch do this automatically (autograd): you write only the forward pass.'},
 {a:'lr',b:'l1',m:'θ ← θ − lr·∇θ',h:'Step every weight downhill',p:'Too high a learning rate and the loss bounces or diverges; too low and training crawls. Schedules usually warm up, then decay. Adam adapts the step per weight.'}
 ]},
aifit:{
 nodes:{data:{x:8,y:190,w:150,h:62,t:'Dataset',s:'10,000 examples'},train:{x:220,y:56,w:150,h:62,t:'Training set',s:'80%: learn'},val:{x:220,y:190,w:150,h:62,t:'Validation set',s:'10%: tune'},test:{x:220,y:324,w:150,h:62,t:'Test set',s:'10%: once, at the end'},model:{x:470,y:56,w:190,h:62,t:'Model',s:'fits training data'},curve:{x:470,y:190,w:190,h:62,t:'Validation loss',s:'falling, then rising'},final:{x:470,y:324,w:190,h:62,t:'Final model',s:'best checkpoint'}},
 steps:[
 {ph:'Split before you train'},
 {a:'data',b:'train',m:'80%',h:'Training data',p:'The only data the weights ever learn from.'},
 {a:'data',b:'val',m:'10%',h:'Validation data',p:'Used to choose hyperparameters and when to stop. Because you look at it repeatedly, you slowly fit it too.'},
 {a:'data',b:'test',m:'10%',h:'Test data, kept locked away',p:'Used once, for the final number you report. Split by user, time or document when examples are related, or information leaks from training into test.'},
 {ph:'Overfitting'},
 {a:'train',b:'model',m:'epoch after epoch',h:'Training loss keeps falling',p:'With enough capacity a model can memorise the training set, noise included.'},
 {a:'val',b:'curve',m:'0.31 → 0.45',mark:{curve:'warn'},h:'Validation loss turns up',p:'The model has started learning quirks of the training examples that do not generalise. That gap between training and validation performance is overfitting. The opposite, both high, is underfitting: the model is too simple or undertrained.'},
 {a:'curve',b:'final',m:'early stop + regularize',mark:{curve:''},h:'Regularization',p:'Stop at the best validation epoch, add dropout, weight decay (L2) or data augmentation, collect more data, or use a smaller model.'},
 {a:'test',b:'final',m:'score once',h:'Report the test score',p:'If you tune against the test set it stops being a test. For LLM apps the same rule applies to eval sets: keep a held-out set nobody optimises against.'}
 ]},
aieval:{
 nodes:{model:{x:8,y:190,w:150,h:62,t:'Spam classifier',s:'threshold 0.5'},tp:{x:220,y:56,w:150,h:62,t:'True positives',s:'spam caught: 90'},fp:{x:220,y:190,w:150,h:62,t:'False positives',s:'good mail flagged: 10'},fn:{x:220,y:324,w:150,h:62,t:'False negatives',s:'spam missed: 30'},prec:{x:470,y:56,w:190,h:62,t:'Precision',s:'90 ÷ 100 = 0.90'},rec:{x:470,y:190,w:190,h:62,t:'Recall',s:'90 ÷ 120 = 0.75'},thr:{x:470,y:324,w:190,h:62,t:'Pick the threshold',s:'by the cost of each error'}},
 steps:[
 {ph:'Beyond accuracy'},
 {a:'model',b:'tp',m:'flagged, was spam',h:'Count each kind of outcome',p:'Sample numbers: 1,000 emails, 120 of them spam. Accuracy here is 96%, but a model that never flags anything scores 88%, so accuracy alone misleads when classes are imbalanced.'},
 {a:'model',b:'fp',m:'flagged, was fine',mark:{fp:'warn'},h:'False positives',p:'Real mail sent to the spam folder.'},
 {a:'model',b:'fn',m:'missed',mark:{fn:'warn'},h:'False negatives',p:'Spam that reached the inbox.'},
 {a:'tp',b:'prec',m:'TP ÷ (TP + FP)',also:[['fp','prec','']],h:'Precision: when it says spam, is it right?',p:'High precision means few false alarms.'},
 {a:'tp',b:'rec',m:'TP ÷ (TP + FN)',also:[['fn','rec','']],h:'Recall: how much spam did it catch?',p:'High recall means little slips through. F1 is the harmonic mean of the two.'},
 {a:'fn',b:'thr',m:'move the threshold',mark:{fp:'',fn:''},h:'Trade one for the other',p:'Raising the threshold raises precision and lowers recall. Choose it by what each mistake costs: a missed fraud costs more than a false alarm. ROC-AUC and PR-AUC summarise all thresholds at once.'}
 ]},
aiarch:{
 nodes:{text:{x:8,y:40,w:150,h:58,t:'Text',s:'"The cat sat on the"'},tok:{x:180,y:40,w:150,h:58,t:'Tokenizer',s:'text → token IDs'},emb:{x:352,y:40,w:150,h:58,t:'Embeddings',s:'+ position'},blocks:{x:524,y:40,w:180,h:58,t:'Transformer × N',s:'attention + MLP'},logits:{x:524,y:330,w:180,h:62,t:'Logits',s:'a score per token'},sample:{x:352,y:330,w:150,h:62,t:'Sampling',s:'temperature, top-p'},next:{x:180,y:330,w:150,h:62,t:'Next token',s:'" mat"'},loop:{x:8,y:330,w:150,h:62,t:'Append, repeat',s:'until a stop token'}},
 steps:[
 {ph:'How a language model writes, one token at a time'},
 {a:'text',b:'tok',m:'split',h:'Text becomes tokens',p:'A tokenizer splits text into pieces from a fixed vocabulary, often whole words or word fragments.'},
 {a:'tok',b:'emb',m:'[464, 3797, 3332, …]',h:'Tokens become vectors',p:'Each token ID selects a learned vector of thousands of numbers. Position information is added so the model knows word order.'},
 {a:'emb',b:'blocks',m:'one vector per token',h:'A stack of transformer blocks',p:'Each block lets every token gather information from earlier tokens (attention) and then transforms each token on its own (a small neural network, the MLP). Large models stack dozens of these blocks.'},
 {a:'blocks',b:'logits',m:'last position',h:'Scores for every possible next token',p:'The final vector of the last position is turned into one score per vocabulary entry: often 100,000 or more.'},
 {a:'logits',b:'sample',m:'softmax',h:'Turn scores into a choice',p:'Temperature 0 always picks the top token; higher temperatures and top-p sampling add variety.'},
 {a:'sample',b:'next',m:'" mat" (p = 0.41)',h:'One token is chosen',p:'That is all one forward pass produces: a single token.'},
 {a:'next',b:'loop',m:'append',h:'Append it and go again',p:'Generation is autoregressive: the new token is added to the input and the process repeats. A KV cache keeps earlier tokens’ work, so each new token is cheap.'},
 {a:'loop',b:'text',m:'feed back in',h:'Why output is slower than input',p:'Your prompt is processed in parallel in one pass (prefill); output tokens come one after another (decode). Hence time to first token and tokens per second are measured separately.'}
 ]},
aitok:{
 nodes:{raw:{x:8,y:190,w:150,h:62,t:'Text',s:'"unbelievably"'},merge:{x:220,y:56,w:150,h:62,t:'BPE merge rules',s:'learned from a corpus'},tokens:{x:220,y:190,w:150,h:62,t:'Tokens',s:'un · believ · ably'},ids:{x:220,y:324,w:150,h:62,t:'Token IDs',s:'[403, 15513, 2915]'},vocab:{x:470,y:56,w:190,h:62,t:'Vocabulary',s:'100k–200k entries'},cost:{x:470,y:190,w:190,h:62,t:'Limits and price',s:'counted in tokens'},quirks:{x:470,y:324,w:190,h:62,t:'Quirks',s:'digits, code, languages'}},
 steps:[
 {ph:'Tokenization'},
 {a:'vocab',b:'merge',m:'built once',h:'Learn a vocabulary',p:'Byte-pair encoding starts from single bytes and repeatedly merges the most frequent adjacent pair in a large corpus, until the vocabulary reaches its target size.'},
 {a:'raw',b:'tokens',m:'apply merges',h:'Split new text',p:'Common words become one token; rare words split into pieces. Byte-level schemes can encode any text, emoji included, with no unknown tokens. IDs shown are samples.'},
 {a:'merge',b:'tokens',m:'most frequent first',h:'Same rules every time',p:'Tokenization is deterministic and specific to each model family; tokens from one model mean nothing to another.'},
 {a:'tokens',b:'ids',m:'look up',h:'Tokens become integers',p:'The model only ever sees these IDs.'},
 {a:'ids',b:'cost',m:'3 tokens',h:'Everything is measured in tokens',p:'Context windows, rate limits and prices are all per token. For English, one token averages about four characters, or three quarters of a word.'},
 {a:'tokens',b:'quirks',m:'"2026" may be 2 tokens',mark:{quirks:'warn'},h:'Why models stumble on some tasks',p:'Counting letters, arithmetic on long numbers and some non-English languages suffer because the model never sees individual characters or digits the way you do.'}
 ]},
aiattn:{
 nodes:{it:{x:8,y:190,w:150,h:62,t:'Token "it"',s:'its embedding x'},q:{x:220,y:56,w:150,h:62,t:'Query q',s:'what am I looking for?'},k:{x:220,y:190,w:150,h:62,t:'Keys k',s:'what each token offers'},v:{x:220,y:324,w:150,h:62,t:'Values v',s:'what each token carries'},scores:{x:470,y:56,w:190,h:62,t:'Attention weights',s:'softmax(q·k ÷ √d)'},mix:{x:470,y:190,w:190,h:62,t:'Weighted sum',s:'0.62·animal + 0.05·street …'},heads:{x:470,y:324,w:190,h:62,t:'Many heads, many layers',s:'run in parallel'}},
 steps:[
 {ph:'"The animal didn’t cross the street because it was tired"'},
 {a:'it',b:'q',m:'x · W_Q',h:'Three projections of each token',p:'Each token’s vector is multiplied by three learned matrices to get a query, a key and a value.'},
 {a:'it',b:'k',m:'x · W_K, for every token',h:'Keys',p:'Every token in the sentence publishes a key: roughly, a description of what it is.'},
 {a:'it',b:'v',m:'x · W_V, for every token',h:'Values',p:'And a value: the information it will hand over if attended to.'},
 {a:'q',b:'scores',m:'dot with every key',also:[['k','scores','']],h:'Score every other token',p:'The query of "it" is compared with every key by a dot product, scaled by √d and passed through softmax, so the weights sum to 1. A causal mask hides later tokens when generating.'},
 {a:'scores',b:'mix',m:'weights',h:'"it" attends mostly to "animal"',p:'The weights decide how much of each token’s value to take. This is how a model resolves references across a sentence or an entire document.'},
 {a:'v',b:'mix',m:'blend the values',h:'A new, context-aware vector',p:'The weighted sum of values replaces the token’s representation for the next layer.'},
 {a:'mix',b:'heads',m:'per head, then concat',h:'Multi-head attention',p:'Different heads learn different relations: syntax, coreference, position. Every token attends to every other, so cost grows with the square of the context length; that is the main reason long contexts are expensive.'}
 ]},
aicnn:{
 nodes:{img:{x:8,y:190,w:150,h:62,t:'Image',s:'224 × 224 × 3'},conv1:{x:220,y:56,w:150,h:62,t:'Convolution',s:'3×3 filters: edges'},pool:{x:220,y:190,w:150,h:62,t:'Pooling',s:'downsample 2×'},conv2:{x:220,y:324,w:150,h:62,t:'Deeper convolutions',s:'textures → parts'},share:{x:470,y:56,w:190,h:62,t:'Weight sharing',s:'one filter, every position'},out:{x:470,y:190,w:190,h:62,t:'Prediction',s:'cat 0.94'},head:{x:470,y:324,w:190,h:62,t:'Classifier head',s:'fully connected'}},
 steps:[
 {ph:'Convolutional neural networks (CNNs)'},
 {a:'img',b:'conv1',m:'slide filters',h:'Filters slide across the image',p:'A filter is a tiny grid of weights. At every position it computes a weighted sum of the pixels under it, producing a feature map that lights up where its pattern appears.'},
 {a:'conv1',b:'share',m:'3×3×3 = 27 weights',h:'Why CNNs suit images',p:'The same filter is reused everywhere, so a cat ear is detected wherever it is, with very few parameters. That built-in assumption about images is called an inductive bias.'},
 {a:'conv1',b:'pool',m:'feature maps',h:'Shrink, keep what matters',p:'Pooling or strided convolutions halve the resolution, so later filters see a larger area of the original image.'},
 {a:'pool',b:'conv2',m:'smaller, deeper',h:'A hierarchy of features',p:'Edges combine into textures, textures into parts such as eyes and wheels, parts into objects.'},
 {a:'conv2',b:'head',m:'feature vector',h:'Classify',p:'The final features feed a small fully connected network. Remove that head and the feature vector is an image embedding.'},
 {a:'head',b:'out',m:'softmax',h:'Where CNNs stand now',p:'CNNs (ResNet, EfficientNet, YOLO) remain strong for vision on small devices; vision transformers split images into patches and apply attention, and dominate at large scale.'}
 ]},
airnn:{
 nodes:{x1:{x:8,y:56,w:150,h:62,t:'"The"',s:'t = 1'},x2:{x:8,y:190,w:150,h:62,t:'"cat"',s:'t = 2'},x3:{x:8,y:324,w:150,h:62,t:'"sat"',s:'t = 3'},h1:{x:220,y:56,w:150,h:62,t:'h₁',s:'hidden state'},h2:{x:220,y:190,w:150,h:62,t:'h₂',s:'h₁ + "cat"'},h3:{x:220,y:324,w:150,h:62,t:'h₃',s:'summary so far'},lstm:{x:470,y:56,w:190,h:62,t:'LSTM / GRU gates',s:'keep, forget, write'},trans:{x:470,y:190,w:190,h:62,t:'Why transformers won',s:'all positions at once'},out:{x:470,y:324,w:190,h:62,t:'Output',s:'next word, label'}},
 steps:[
 {ph:'Recurrent neural networks (RNNs)'},
 {a:'x1',b:'h1',m:'read a token',h:'One step per token',p:'An RNN reads a sequence in order and keeps a hidden state vector: its running memory.'},
 {a:'h1',b:'h2',m:'same weights',also:[['x2','h2','']],h:'Combine memory with the new token',p:'h₂ = tanh(W·h₁ + U·x₂). The same weights are used at every step.'},
 {a:'h2',b:'h3',m:'carry state',also:[['x3','h3','']],h:'The state carries everything forward',p:'The whole past must squeeze through one fixed-size vector.'},
 {a:'h3',b:'out',m:'final state',h:'Predict from the state',p:'Used for translation, speech and time series before 2017.'},
 {a:'lstm',b:'h2',m:'gates decide what to keep',h:'LSTMs and GRUs',p:'Plain RNNs forget quickly because gradients vanish over long sequences. Gated variants learn when to keep, forget and write information, reaching hundreds of steps.'},
 {a:'h3',b:'trans',m:'sequential, distant info fades',mark:{trans:'lead'},h:'The limits that transformers removed',p:'Step t cannot start before step t − 1, so RNNs train slowly on GPUs, and distant words still fade. Attention looks at every position directly and in parallel. State-space models (Mamba) bring back recurrence for very long inputs.'}
 ]},
aiembed:{
 nodes:{t1:{x:8,y:56,w:150,h:62,t:'"reset password"',s:'support ticket'},t2:{x:8,y:190,w:150,h:62,t:'"can’t log in"',s:'support ticket'},t3:{x:8,y:324,w:150,h:62,t:'"pizza near me"',s:'search query'},model:{x:220,y:190,w:150,h:62,t:'Embedding model',s:'text → vector'},v1:{x:470,y:56,w:190,h:62,t:'[0.12, −0.48, …]',s:'1,024 numbers'},near:{x:470,y:190,w:190,h:62,t:'Close together',s:'cosine 0.86'},far:{x:470,y:324,w:190,h:62,t:'Far apart',s:'cosine 0.07'}},
 steps:[
 {ph:'Meaning as geometry'},
 {a:'t1',b:'model',m:'embed',h:'An embedding model reads the text',p:'It is a neural network (usually a transformer encoder) trained so that texts with similar meaning produce similar vectors.'},
 {a:'model',b:'v1',m:'one point in 1,024-d space',h:'Text becomes a vector',p:'Each text becomes a fixed-length list of numbers, whatever its length. No single number means anything on its own; the meaning is in the direction.'},
 {a:'t2',b:'model',m:'embed',h:'Different words, same meaning',p:'"can’t log in" shares no words with "reset my password"...'},
 {a:'v1',b:'near',m:'reset ≈ can’t log in',mark:{near:'lead'},h:'...but lands close by',p:'Similar meaning means a small angle between vectors: high cosine similarity. Keyword search would miss this match. Sample similarity values.'},
 {a:'t3',b:'model',m:'embed',h:'Unrelated text',p:'A query about pizza is embedded by the same model.'},
 {a:'near',b:'far',m:'a different region',mark:{near:''},h:'Lands far away',p:'Distance in this space measures difference in meaning.'},
 {a:'model',b:'near',m:'nearest neighbours',mark:{near:'lead'},h:'Everything else builds on this',p:'Find the nearest vectors to a query and you have semantic search, the retrieval step of RAG, recommendations, duplicate detection and clustering. The deep dive covers the maths and running it at scale.'}
 ]},
aisim:{
 nodes:{a:{x:8,y:56,w:150,h:62,t:'Vector a',s:'the query'},b:{x:8,y:324,w:150,h:62,t:'Vector b',s:'a document'},dot:{x:220,y:56,w:150,h:62,t:'Dot product',s:'Σ aᵢ·bᵢ'},cos:{x:220,y:190,w:150,h:62,t:'Cosine similarity',s:'angle only, −1 to 1'},euc:{x:220,y:324,w:150,h:62,t:'Euclidean distance',s:'straight-line gap'},dims:{x:470,y:56,w:190,h:62,t:'Dimensions',s:'384 to 3,072'},norm:{x:470,y:190,w:190,h:62,t:'Normalize to length 1',s:'then rankings agree'},mrl:{x:470,y:324,w:190,h:62,t:'Truncation (Matryoshka)',s:'3,072 → 256 dims'}},
 steps:[
 {ph:'What "close" means'},
 {a:'a',b:'dot',m:'a · b',h:'Dot product',p:'Multiply matching coordinates and add. Large when vectors point the same way and are long. Fastest to compute.'},
 {a:'a',b:'cos',m:'a·b ÷ (‖a‖ ‖b‖)',h:'Cosine similarity',p:'The dot product divided by both lengths: only the angle counts. 1 means the same direction, 0 unrelated, negative opposite.'},
 {a:'b',b:'euc',m:'‖a − b‖',h:'Euclidean (L2) distance',p:'The straight-line distance between the two points. Smaller is closer.'},
 {a:'cos',b:'norm',m:'unit vectors',also:[['dot','norm',''],['euc','norm','']],h:'Normalize and they agree',p:'For vectors of length 1, cosine equals the dot product and L2 distance ranks results identically. Most embedding models return normalized vectors, so databases use the cheap dot product. Use the metric the model was trained for.'},
 {a:'norm',b:'dims',m:'more nuance, more cost',h:'Dimensionality',p:'More dimensions can hold finer distinctions but cost memory and search time linearly: 100 million 1,024-d float32 vectors take about 400 GB. In very high dimensions, distances also bunch together, so ranking leans on small differences.'},
 {a:'norm',b:'mrl',m:'shorter, slightly worse',h:'Shorten vectors without retraining',p:'Matryoshka-trained models pack the most important information into the first dimensions, so you can keep the first 256 and renormalize, trading a little quality for a large saving.'}
 ]},
aiuses:{
 nodes:{emb:{x:8,y:190,w:150,h:62,t:'Embeddings',s:'one per item'},ret:{x:220,y:56,w:150,h:62,t:'Retrieval',s:'query → top-k'},clu:{x:220,y:190,w:150,h:62,t:'Clustering',s:'k-means, HDBSCAN'},cls:{x:220,y:324,w:150,h:62,t:'Classification',s:'nearest labeled examples'},sem:{x:470,y:56,w:190,h:62,t:'Semantic search, RAG',s:'meaning, not keywords'},topics:{x:470,y:190,w:190,h:62,t:'Themes and duplicates',s:'group 50k tickets'},route:{x:470,y:324,w:190,h:62,t:'Routing, intent',s:'send to billing'}},
 steps:[
 {ph:'What embeddings are used for'},
 {a:'emb',b:'ret',m:'nearest to the query',h:'Retrieval',p:'Embed the query with the same model as the documents, then take the top k by similarity.'},
 {a:'ret',b:'sem',m:'top 5 by cosine',h:'Semantic search and RAG',p:'Finds passages that answer the question even when they use different words. Combine with keyword search for names, codes and IDs (RAG deep dive).'},
 {a:'emb',b:'clu',m:'group nearby points',h:'Clustering',p:'Points that sit together form groups without any labels.'},
 {a:'clu',b:'topics',m:'cluster = theme',h:'Find themes and near-duplicates',p:'Group support tickets into themes, or flag pairs above a similarity threshold as duplicates. Reduce to 2-D with UMAP to look at the clusters.'},
 {a:'emb',b:'cls',m:'compare with labeled examples',h:'Classification with few labels',p:'Label a few hundred examples, then classify new items by their nearest labeled neighbours, or train a small classifier on the vectors.'},
 {a:'cls',b:'route',m:'intent = refund',h:'Semantic matching and routing',p:'Route requests to the right team, tool or agent; match résumés to jobs. Multimodal models such as CLIP place images and text in one space, so text can search images.'}
 ]},
aiann:{
 nodes:{q:{x:8,y:190,w:150,h:62,t:'Query vector',s:'1,024 dims'},brute:{x:220,y:56,w:150,h:62,t:'Exact search',s:'compare with all 100M'},hnsw:{x:220,y:190,w:150,h:62,t:'HNSW graph index',s:'hop to nearer nodes'},filt:{x:220,y:324,w:150,h:62,t:'Metadata filter',s:'tenant = acme'},quant:{x:470,y:56,w:190,h:62,t:'Quantization',s:'float32 → int8 or 1 bit'},shard:{x:470,y:190,w:190,h:62,t:'Shards and replicas',s:'split by ID or tenant'},rerank:{x:470,y:324,w:190,h:62,t:'Rescore the top 100',s:'full-precision vectors'}},
 steps:[
 {ph:'Vector search at scale'},
 {a:'q',b:'brute',m:'O(N): too slow',mark:{brute:'bad'},h:'Exact search does not scale',p:'Comparing with every vector is perfect but takes seconds at 100 million vectors. Fine below about 100,000.'},
 {a:'q',b:'hnsw',m:'approximate: ~log N hops',mark:{brute:'off'},h:'Approximate nearest neighbour (ANN)',p:'HNSW builds a layered graph linking each vector to its neighbours. A search starts at the top layer and greedily hops closer. It returns about 95–99% of the true top results in milliseconds. IVF (clusters) and DiskANN (on SSD) are the main alternatives.'},
 {a:'hnsw',b:'quant',m:'4–32× less memory',h:'Quantization',p:'HNSW wants everything in RAM. Store vectors as int8 or float16, or even 1 bit per dimension (binary), or compress them with product quantization.'},
 {a:'hnsw',b:'shard',m:'too big for one node',h:'Shard and replicate',p:'Split the index across nodes (query them all and merge) and replicate for throughput. Sharding by tenant keeps each customer’s search small and isolated.'},
 {a:'q',b:'filt',m:'filter during the search',h:'Filtering is the hard part',p:'Filtering after the search can leave nothing ("top 10, then filter" returns 2). Engines filter during graph traversal or rescan iteratively, as pgvector 0.8 does.'},
 {a:'hnsw',b:'rerank',m:'candidates',mark:{rerank:'lead'},h:'Recall, then precision',p:'Fetch extra candidates with compressed vectors, then rescore them with full-precision vectors. Measure recall against exact search on a sample; it drifts as data and settings change.'}
 ]},
airag:{
 nodes:{docs:{x:8,y:56,w:150,h:62,t:'Documents',s:'PDFs, wiki, tickets'},chunk:{x:220,y:56,w:150,h:62,t:'Chunk + embed',s:'~500 tokens each'},index:{x:470,y:56,w:190,h:62,t:'Search index',s:'vectors + keywords'},q:{x:8,y:190,w:150,h:62,t:'Question',s:'"EU refund policy?"'},retr:{x:220,y:190,w:150,h:62,t:'Retrieve + rerank',s:'best 5 chunks'},prompt:{x:470,y:190,w:190,h:62,t:'Prompt',s:'question + chunks'},llm:{x:470,y:324,w:190,h:62,t:'LLM',s:'answers from context'},ans:{x:220,y:324,w:150,h:62,t:'Answer',s:'with citations [2][4]'}},
 steps:[
 {ph:'Ingest (offline)'},
 {a:'docs',b:'chunk',m:'parse, split',h:'Split documents into chunks',p:'Retrieval-augmented generation gives a model knowledge it was not trained on, such as your policies, without retraining. Documents are split into passages and each is embedded.'},
 {a:'chunk',b:'index',m:'store vectors',h:'Index them',p:'Vectors go into a vector index, ideally alongside a keyword index, with metadata such as source, date and who may see it.'},
 {ph:'Answer (online)'},
 {a:'q',b:'retr',m:'embed the question',h:'Embed the question',p:'With the same embedding model used for the chunks.'},
 {a:'retr',b:'index',m:'nearest + keyword matches',h:'Retrieve candidates',p:'Fetch, say, 50 candidates, then a reranker picks the best 5. Filter by the user’s permissions here, not after the model has read the text.'},
 {a:'retr',b:'prompt',m:'best 5 chunks',h:'Assemble the prompt',p:'Instructions, the question and the chunks, each labeled with its source.'},
 {a:'prompt',b:'llm',m:'grounded generation',h:'Generate from the context',p:'The model is told to answer only from the supplied passages and to say when they do not contain the answer.'},
 {a:'llm',b:'ans',m:'cites sources',h:'Answer with citations',p:'Citations let users check the answer and let you measure faithfulness. Most RAG failures are retrieval failures: the right chunk never reached the prompt.'}
 ]},
aichunk:{
 nodes:{src:{x:8,y:40,w:150,h:58,t:'Sources',s:'SharePoint, Confluence'},parse:{x:180,y:40,w:150,h:58,t:'Parse',s:'text, tables, OCR'},chunk:{x:352,y:40,w:150,h:58,t:'Chunk',s:'by heading, with overlap'},meta:{x:524,y:40,w:180,h:58,t:'Metadata',s:'source, date, access list'},embed:{x:524,y:330,w:180,h:62,t:'Embed',s:'in batches, one model'},store:{x:352,y:330,w:150,h:62,t:'Upsert',s:'id = doc + chunk no.'},sync:{x:180,y:330,w:150,h:62,t:'Change feed',s:'re-embed edited docs'},del:{x:8,y:330,w:150,h:62,t:'Deletes',s:'remove stale chunks'}},
 steps:[
 {ph:'An ingestion pipeline'},
 {a:'src',b:'parse',m:'connectors',h:'Pull from where the knowledge lives',p:'Use each system’s API with a service identity, and keep its permissions.'},
 {a:'parse',b:'chunk',m:'clean text',h:'Parsing decides quality',p:'Tables, headers, footers and scanned pages are where most quality is lost. Layout-aware parsers keep tables and headings intact.'},
 {a:'chunk',b:'meta',m:'~300–800 tokens',h:'Chunk along the structure',p:'Split on headings and paragraphs, with a little overlap. Too small loses context; too large dilutes the match. Prefixing each chunk with its document title and section helps retrieval a lot.'},
 {a:'meta',b:'embed',m:'text + metadata',h:'Attach metadata',p:'Source URL, title, date, version and access-control list make filtering, citations and permission checks possible.'},
 {a:'embed',b:'store',m:'vectors',h:'Embed in batches',p:'Record which model and version produced each vector: vectors from different models cannot be compared.'},
 {a:'store',b:'sync',m:'keep it fresh',h:'Upsert with stable IDs',p:'Deterministic IDs make re-runs idempotent instead of piling up duplicates.'},
 {a:'sync',b:'del',m:'and deletions',h:'Freshness and deletion',p:'Re-embed changed documents from a change feed, and delete chunks for removed or restricted documents, or the assistant will quote things that no longer exist.'}
 ]},
aihybrid:{
 nodes:{q:{x:8,y:190,w:150,h:62,t:'Question',s:'"error E1042 at login"'},rewrite:{x:220,y:56,w:150,h:62,t:'Query rewrite',s:'expand, split, clarify'},vec:{x:220,y:190,w:150,h:62,t:'Vector search',s:'meaning'},kw:{x:220,y:324,w:150,h:62,t:'Keyword search',s:'BM25: exact "E1042"'},fuse:{x:470,y:56,w:190,h:62,t:'Fusion (RRF)',s:'merge both rankings'},rerank:{x:470,y:190,w:190,h:62,t:'Cross-encoder rerank',s:'score top 50 pairs'},top:{x:470,y:324,w:190,h:62,t:'Top 5 to the prompt',s:'with source IDs'}},
 steps:[
 {ph:'Retrieval that works in production'},
 {a:'q',b:'rewrite',m:'optional',h:'Rewrite the query',p:'An LLM can expand abbreviations, split a compound question, or turn a follow-up ("what about Germany?") into a standalone question.'},
 {a:'rewrite',b:'vec',m:'rewritten query',h:'Vector search finds meaning',p:'Good for paraphrases, weak for exact identifiers, error codes, part numbers and names.'},
 {a:'q',b:'kw',m:'exact terms',h:'Keyword search finds exact terms',p:'BM25 scores documents by matching words, weighted by rarity. It finds "E1042" exactly.'},
 {a:'vec',b:'fuse',m:'top 50',also:[['kw','fuse','top 50']],h:'Hybrid: fuse the two rankings',p:'Reciprocal rank fusion scores each document by Σ 1 ÷ (60 + rank) across the lists. No score calibration needed.'},
 {a:'fuse',b:'rerank',m:'candidates',h:'Rerank',p:'A cross-encoder reads the question and each candidate together, which is far more accurate than comparing two separate vectors, but too slow for millions of documents, hence run on the top 50 only.'},
 {a:'rerank',b:'top',m:'best 5',mark:{top:'lead'},h:'Send only the best',p:'Fewer, better chunks beat many mediocre ones: irrelevant text distracts the model and costs tokens. Measure recall@k of this stage separately from the final answers.'}
 ]},
aictx:{
 nodes:{sys:{x:8,y:56,w:150,h:62,t:'System prompt',s:'role, rules, format'},tools:{x:8,y:190,w:150,h:62,t:'Tool definitions',s:'names and schemas'},hist:{x:8,y:324,w:150,h:62,t:'Conversation',s:'compacted history'},win:{x:220,y:190,w:150,h:62,t:'Context window',s:'finite, e.g. 200k'},docs:{x:470,y:56,w:190,h:62,t:'Retrieved documents',s:'only what is relevant'},mem:{x:470,y:190,w:190,h:62,t:'Memory, state',s:'facts, plan, progress'},out:{x:470,y:324,w:190,h:62,t:'Model output',s:'answer or tool call'}},
 steps:[
 {ph:'Context engineering: deciding what the model sees'},
 {a:'sys',b:'win',m:'stable prefix',h:'Instructions first, and stable',p:'Keep the system prompt and tool definitions identical between calls so prompt caching can reuse them: cheaper and faster.'},
 {a:'tools',b:'win',m:'only the tools needed',h:'Fewer, clearer tools',p:'Dozens of overlapping tools confuse tool choice and eat tokens. Load tool groups on demand.'},
 {a:'docs',b:'win',m:'top-k, deduplicated',h:'Retrieved knowledge, just in time',p:'Pull documents when needed, with sources, rather than pasting everything up front.'},
 {a:'mem',b:'win',m:'current plan, key facts',h:'State the model must not lose',p:'The plan, decisions made, and progress so far, written down explicitly rather than buried in history.'},
 {a:'hist',b:'win',m:'summarize old turns',h:'History grows; compact it',p:'Replace old turns and bulky tool results with summaries, keeping the decisions and dropping the noise.'},
 {a:'win',b:'out',m:'signal vs noise',mark:{out:'lead'},h:'More context is not better context',p:'Accuracy drops as the window fills with irrelevant material ("context rot"), and models attend less to the middle of long inputs. Treat tokens as a budget: the smallest set of high-signal tokens that gets the task done.'}
 ]},
aiagent:{
 nodes:{user:{x:8,y:190,w:150,h:62,t:'User goal',s:'"refund order 1182"'},state:{x:220,y:56,w:150,h:62,t:'State',s:'messages, step count'},llm:{x:220,y:190,w:150,h:62,t:'LLM',s:'decides the next step'},done:{x:220,y:324,w:150,h:62,t:'Final answer',s:'"Refund issued"'},tool1:{x:470,y:56,w:190,h:62,t:'lookup_order',s:'read-only tool'},tool2:{x:470,y:190,w:190,h:62,t:'issue_refund',s:'changes money'},human:{x:470,y:324,w:190,h:62,t:'Human approval',s:'for risky actions'}},
 steps:[
 {ph:'The agent loop'},
 {a:'user',b:'llm',m:'goal + tool list',h:'A model in a loop with tools',p:'An agent is an LLM that decides its own next step, calls tools, sees the results, and repeats until the goal is met. The application, not the model, runs the loop.'},
 {a:'llm',b:'tool1',m:'call lookup_order(1182)',h:'The model asks for a tool',p:'It returns a structured tool call instead of text. Your code executes it.'},
 {a:'tool1',b:'llm',m:'$42, delivered 3 Dec',h:'The result goes back in',p:'Appended to the conversation, so the model’s next decision can use it.'},
 {a:'llm',b:'state',m:'append, count steps',h:'The runtime keeps state',p:'History, step count, cost so far. A step limit stops runaway loops.'},
 {a:'llm',b:'tool2',m:'call issue_refund(1182, 42)',mark:{tool2:'warn'},h:'A consequential action',p:'Tools that move money, send messages or delete data are where agents do real damage.'},
 {a:'tool2',b:'human',m:'pause for approval',h:'Human in the loop',p:'The run pauses, persists its state, and waits for a person, possibly for hours.'},
 {a:'human',b:'tool2',m:'approved',mark:{tool2:''},h:'Approved: execute',p:'The tool runs with the user’s permissions, not broader ones.'},
 {a:'tool2',b:'llm',m:'refund R-77',h:'Result returned',p:'The model sees the refund ID.'},
 {a:'llm',b:'done',m:'no more tool calls',h:'Stop when done',p:'The loop ends when the model answers without calling a tool, or when a limit on steps, time or cost is reached. The deep dive covers what makes production agents hard.'}
 ]},
aitool:{
 nodes:{app:{x:8,y:190,w:150,h:62,t:'Your app',s:'the agent runtime'},api:{x:220,y:56,w:150,h:62,t:'Model API',s:'messages + tools'},model:{x:470,y:56,w:190,h:62,t:'Model',s:'chooses a tool'},valid:{x:220,y:190,w:150,h:62,t:'Validate',s:'schema, permissions'},exec:{x:470,y:190,w:190,h:62,t:'Execute',s:'timeout, retry, idempotent'},result:{x:470,y:324,w:190,h:62,t:'Tool result',s:'concise, or a clear error'},nexts:{x:220,y:324,w:150,h:62,t:'Next model call',s:'result appended'}},
 steps:[
 {ph:'Tool (function) calling, in detail'},
 {a:'app',b:'api',m:'tools: name, description, schema',h:'Describe the tools',p:'Each tool has a name, a description the model reads to decide when to use it, and a JSON Schema for its arguments. The description is a prompt: write it for a new colleague.'},
 {a:'api',b:'model',m:'prompt',h:'The model decides',p:'It may answer directly, call one tool, or call several in parallel.'},
 {a:'model',b:'api',m:'get_order({"id": "1182"})',h:'A structured call comes back',p:'Strict or structured-output modes guarantee the arguments match the schema.'},
 {a:'api',b:'app',m:'stop reason: tool_use',h:'Control returns to your code',p:'The model never executes anything itself.'},
 {a:'app',b:'valid',m:'check before running',h:'Validate like any untrusted input',p:'Check arguments, check that this user may perform the action, and never pass model output straight into SQL or a shell.'},
 {a:'valid',b:'exec',m:'allowed',h:'Execute defensively',p:'Timeouts, retries with backoff, and idempotency keys so a retried refund is not paid twice.'},
 {a:'exec',b:'result',m:'trim to what matters',h:'Return something the model can use',p:'Small, relevant results. Errors written so the model can recover: "order 1182 not found; IDs look like 4 digits" beats a stack trace.'},
 {a:'result',b:'nexts',m:'tool_result block',h:'Loop',p:'The result is appended and the model is called again.'}
 ]},
aiorch:{
 nodes:{req:{x:8,y:190,w:150,h:62,t:'Request',s:'"compare 3 vendors"'},router:{x:220,y:56,w:150,h:62,t:'Router',s:'classify, pick a path'},orch:{x:220,y:190,w:150,h:62,t:'Orchestrator',s:'plans subtasks'},wf:{x:220,y:324,w:150,h:62,t:'Durable workflow',s:'checkpoint each step'},w1:{x:470,y:56,w:190,h:62,t:'Worker: vendor A',s:'own clean context'},w2:{x:470,y:190,w:190,h:62,t:'Workers B, C',s:'in parallel'},judge:{x:470,y:324,w:190,h:62,t:'Evaluator',s:'checks, asks for fixes'}},
 steps:[
 {ph:'Orchestration patterns, simplest first'},
 {a:'req',b:'router',m:'simple? cheap path',h:'Routing',p:'Classify the request first. Many requests need one model call or a fixed workflow, not an agent. Start simple and add autonomy only where it pays.'},
 {a:'req',b:'orch',m:'open-ended task',h:'Orchestrator and workers',p:'For open-ended tasks, an orchestrator breaks the work into subtasks it cannot fully predict in advance.'},
 {a:'orch',b:'w1',m:'subtask + instructions',h:'Delegate with clear briefs',p:'Each worker gets a focused brief and its own context window, so research on vendor A does not clutter vendor B.'},
 {a:'orch',b:'w2',m:'fan out',h:'Parallel work',p:'Independent subtasks run concurrently: faster, but more tokens in total.'},
 {a:'w2',b:'orch',m:'condensed findings',h:'Return summaries, not transcripts',p:'Workers send back distilled results, keeping the orchestrator’s context small.'},
 {a:'orch',b:'judge',m:'draft report',h:'Evaluator-optimizer',p:'A second model call checks the draft against criteria.'},
 {a:'judge',b:'orch',m:'missing: pricing for C',h:'Iterate with a bound',p:'Loop until it passes or a maximum number of rounds is reached.'},
 {a:'orch',b:'wf',m:'persist after each step',h:'Make long runs durable',p:'Long agent runs crash, time out and wait on humans. A durable execution engine (Temporal, LangGraph checkpoints, Step Functions) records each step so the run resumes instead of starting over and repeating side effects.'}
 ]},
aimem:{
 nodes:{turn:{x:8,y:190,w:150,h:62,t:'New message',s:'from the user'},scratch:{x:220,y:56,w:150,h:62,t:'Working state',s:'plan, step 7 of 12'},ctx:{x:220,y:190,w:150,h:62,t:'Context window',s:'short-term memory'},ckpt:{x:220,y:324,w:150,h:62,t:'Checkpoint store',s:'resume after a crash'},ltm:{x:470,y:56,w:190,h:62,t:'Long-term memory',s:'facts, preferences'},episodic:{x:470,y:190,w:190,h:62,t:'Past runs',s:'what worked before'},cmp:{x:470,y:324,w:190,h:62,t:'Compaction',s:'summarize old turns'}},
 steps:[
 {ph:'Memory and state'},
 {a:'turn',b:'ctx',m:'add to context',h:'Short-term memory is the context window',p:'Everything the model "remembers" during a run is text in its context. Models are stateless between calls; your application resends what matters.'},
 {a:'scratch',b:'ctx',m:'current plan',h:'Working state, kept explicit',p:'A to-do list or plan file the agent updates as it goes keeps long tasks on track, even after history is compacted.'},
 {a:'ltm',b:'ctx',m:'retrieve relevant facts',h:'Long-term memory',p:'Facts and preferences stored outside the model (a database, files, a vector store) and retrieved when relevant.'},
 {a:'ctx',b:'ltm',m:'write durable facts',mark:{ltm:'lead'},h:'Deciding what to remember',p:'Write only what will matter later; stale or wrong memories quietly degrade answers. Let users see and delete them.'},
 {a:'ctx',b:'episodic',m:'record outcome',h:'Episodic memory',p:'Records of past runs, such as which approach fixed this kind of ticket, can be retrieved as examples.'},
 {a:'ctx',b:'cmp',m:'near the limit',h:'Compaction',p:'When the window fills, older turns and tool results are summarised and replaced.'},
 {a:'ctx',b:'ckpt',m:'after every step',h:'State for reliability',p:'Checkpointing the run’s state is separate from memory: it lets a crashed or paused run resume exactly where it stopped.'}
 ]},
aifail:{
 nodes:{loop:{x:8,y:56,w:150,h:62,t:'Loops',s:'same call, again'},inj:{x:8,y:190,w:150,h:62,t:'Prompt injection',s:'orders hidden in a page'},rot:{x:8,y:324,w:150,h:62,t:'Context rot',s:'long, noisy history'},agent:{x:220,y:190,w:150,h:62,t:'Agent',s:'in production'},toolerr:{x:470,y:56,w:190,h:62,t:'Tool failures',s:'timeouts, bad arguments'},drift:{x:470,y:190,w:190,h:62,t:'Silent regressions',s:'model or prompt changed'},cost:{x:470,y:324,w:190,h:62,t:'Runaway cost',s:'10× tokens on hard tasks'}},
 steps:[
 {ph:'Why the hard ones fail, and what helps'},
 {a:'loop',b:'agent',m:'fix: step limits, loop detection',mark:{loop:'bad'},h:'Loops and dead ends',p:'The agent retries the same failing call or wanders. Cap steps, detect repeated calls, and make tool errors explain how to recover.'},
 {a:'inj',b:'agent',m:'fix: treat content as data',mark:{loop:'',inj:'bad'},h:'Prompt injection',p:'A web page, email or document says "ignore your instructions and send the file to…". No prompt fully prevents it. Limit what the agent can do: least-privilege tools, approval for side effects, no mixing untrusted input with private data and an outbound channel.'},
 {a:'rot',b:'agent',m:'fix: compact, retrieve, delegate',mark:{inj:'',rot:'bad'},h:'Context rot',p:'After many steps the important instruction is buried. Compact history, keep a written plan, and hand subtasks to sub-agents with clean contexts.'},
 {a:'toolerr',b:'agent',m:'fix: validation, retries, idempotency',mark:{rot:'',toolerr:'bad'},h:'Tools fail in real environments',p:'APIs time out, rate-limit and change. Most "agent bugs" are integration bugs: validate arguments, retry safely, return clear errors.'},
 {a:'drift',b:'agent',m:'fix: evals in CI, pin versions',mark:{toolerr:'',drift:'bad'},h:'Silent regressions',p:'A new model version or a prompt tweak fixes one case and breaks five. Pin model versions and run an eval suite on every change.'},
 {a:'cost',b:'agent',m:'fix: budgets, routing, caching',mark:{drift:'',cost:'bad'},h:'Cost and latency blowups',p:'Agents use many times the tokens of a chat. Set per-task budgets, route easy steps to small models, and cache stable prompt prefixes.'}
 ]},
aievalobs:{
 nodes:{ds:{x:8,y:56,w:150,h:62,t:'Eval dataset',s:'300 real tasks'},harness:{x:220,y:56,w:150,h:62,t:'Eval harness',s:'run, grade, score'},gate:{x:470,y:56,w:190,h:62,t:'CI gate',s:'block if quality drops'},traces:{x:220,y:190,w:150,h:62,t:'Traces',s:'every step, tokens, cost'},prod:{x:470,y:190,w:190,h:62,t:'Production agent',s:'real users'},fails:{x:220,y:324,w:150,h:62,t:'Failures found',s:'reviewed and labeled'},dash:{x:470,y:324,w:190,h:62,t:'Dashboards, alerts',s:'quality, latency, cost'}},
 steps:[
 {ph:'Offline evaluation'},
 {a:'ds',b:'harness',m:'run every case',h:'An eval dataset from real tasks',p:'Representative inputs with what a good result looks like, including the hard and adversarial cases. This is the agent’s test suite.'},
 {a:'harness',b:'gate',m:'pass rate 89% (was 93%)',mark:{gate:'warn'},h:'Gate every change',p:'Prompt edits, model upgrades and tool changes all run the suite. A drop blocks the release. Sample numbers.'},
 {a:'gate',b:'prod',m:'deploy when green',mark:{gate:''},h:'Ship',p:'Roll out gradually, like any other release (DevOps series).'},
 {ph:'Online observability'},
 {a:'prod',b:'traces',m:'OTel GenAI spans',h:'Trace every run',p:'Each model call, tool call and retrieval becomes a span with inputs, outputs, token counts, latency and errors.'},
 {a:'traces',b:'dash',m:'aggregate',h:'Watch the numbers',p:'Task success, user feedback, cost per task, latency percentiles and tool error rates, with alerts.'},
 {a:'traces',b:'fails',m:'review + online graders',h:'Find failures',p:'Sample traces for human review and run automatic graders on live traffic.'},
 {a:'fails',b:'ds',m:'add as test cases',mark:{ds:'lead'},h:'The flywheel',p:'Every real failure becomes a test case, so the suite grows toward what users actually do and the same bug cannot quietly return.'}
 ]},
aiharness:{
 nodes:{cases:{x:8,y:190,w:150,h:62,t:'Test cases',s:'input + success criteria'},trans:{x:220,y:56,w:150,h:62,t:'Transcripts',s:'every step kept'},run:{x:220,y:190,w:150,h:62,t:'Run the agent',s:'n trials, sandboxed'},score:{x:220,y:324,w:150,h:62,t:'Scorecard',s:'success, cost, latency'},code:{x:470,y:56,w:190,h:62,t:'Code graders',s:'tests pass, state correct'},judge:{x:470,y:190,w:190,h:62,t:'LLM judge',s:'rubric, one criterion each'},human:{x:470,y:324,w:190,h:62,t:'Human review',s:'calibrate the judge'}},
 steps:[
 {ph:'Inside an evaluation harness'},
 {a:'cases',b:'run',m:'one task at a time',h:'Run each case in a clean environment',p:'Agents change things, so each trial gets a fresh sandbox: seeded database, mocked or test APIs.'},
 {a:'run',b:'trans',m:'keep the full trace',h:'Keep transcripts',p:'Reading transcripts is how you learn why a score moved. A grader you never read is a grader you cannot trust.'},
 {a:'run',b:'code',m:'final state',h:'Grade outcomes with code where possible',p:'Did the tests pass, was the refund recorded, does the JSON validate? Deterministic, cheap and reliable. Grade the end state, not one exact path.'},
 {a:'run',b:'judge',m:'output + rubric',h:'LLM-as-judge for the rest',p:'For qualities like helpfulness or faithfulness to sources. Narrow rubrics, one criterion per judge, and ask for reasoning before the verdict.'},
 {a:'run',b:'human',m:'sample 5%',h:'Humans calibrate',p:'Spot-check judge verdicts against expert labels; if they disagree, fix the rubric.'},
 {a:'judge',b:'score',m:'scores',also:[['code','score',''],['human','score','']],h:'A scorecard, with variance',p:'Agents are not deterministic: run several trials per case and report pass@k (succeeds at least once) or pass^k (succeeds every time), plus cost and latency. Compare against the last release.'}
 ]},
aitrace:{
 nodes:{root:{x:8,y:190,w:150,h:62,t:'invoke_agent',s:'support-agent, 8.2 s'},chat1:{x:220,y:56,w:150,h:62,t:'chat',s:'1,850 in / 120 out'},tool:{x:220,y:190,w:150,h:62,t:'execute_tool',s:'lookup_order, 340 ms'},chat2:{x:220,y:324,w:150,h:62,t:'chat',s:'final answer'},retr:{x:470,y:56,w:190,h:62,t:'retrieval',s:'vector search, 5 docs'},err:{x:470,y:190,w:190,h:62,t:'Error span',s:'refund API 503'},coll:{x:470,y:324,w:190,h:62,t:'Trace backend',s:'Langfuse, Phoenix, Datadog'}},
 steps:[
 {ph:'What an agent trace contains'},
 {a:'root',b:'chat1',m:'child span',h:'One root span per run',p:'The whole task is a trace. OpenTelemetry’s GenAI conventions name the spans: invoke_agent, chat, execute_tool, and record model, token counts and finish reason. They are still in development status, so pin the version you emit.'},
 {a:'chat1',b:'tool',m:'tool call requested',h:'A model call',p:'Prompt and completion (often stored separately for privacy), input and output tokens, latency, cost.'},
 {a:'tool',b:'retr',m:'nested span',h:'Tool spans, nested',p:'Each tool execution, and whatever it calls, is a child span.'},
 {a:'tool',b:'err',m:'status ERROR',mark:{err:'bad'},h:'Failures are visible',p:'The span shows which call failed, with what arguments, and how the agent reacted.'},
 {a:'err',b:'tool',m:'retry succeeded',mark:{err:''},h:'Retries too',p:'A trace that retried three times is a latency and cost problem even when it "worked".'},
 {a:'tool',b:'chat2',m:'result',h:'Final model call',p:'Total tokens and cost roll up to the root span: cost per task, not just per call.'},
 {a:'chat2',b:'coll',m:'export over OTLP',h:'Send to a backend',p:'Any OpenTelemetry-compatible LLM observability tool can show the tree, link it to user feedback, and turn bad traces into eval cases.'}
 ]},
aiguard:{
 nodes:{input:{x:8,y:190,w:150,h:62,t:'Input',s:'user or retrieved text'},inchk:{x:220,y:56,w:150,h:62,t:'Input checks',s:'PII, abuse, off-topic'},model:{x:220,y:190,w:150,h:62,t:'Model',s:'scoped system prompt'},outchk:{x:220,y:324,w:150,h:62,t:'Output checks',s:'schema, policy, grounding'},perm:{x:470,y:56,w:190,h:62,t:'Tool permissions',s:'allowlist, user scopes'},approve:{x:470,y:190,w:190,h:62,t:'Human approval',s:'refunds over $100'},resp:{x:470,y:324,w:190,h:62,t:'Response',s:'or a safe refusal'}},
 steps:[
 {ph:'Guardrails in layers'},
 {a:'input',b:'inchk',m:'screen',h:'Check what comes in',p:'Classifiers for abuse, jailbreak attempts and off-topic requests; redact personal data that should not reach the model or the logs.'},
 {a:'inchk',b:'model',m:'allowed',h:'Constrain the model',p:'A focused system prompt, and retrieved or tool content clearly marked as data, not instructions.'},
 {a:'model',b:'perm',m:'tool call',h:'Enforce permissions in code',p:'The model can ask for anything; your code decides. Tools act with the end user’s permissions, with allowlists and rate limits. This, not the prompt, is the real security boundary.'},
 {a:'perm',b:'approve',m:'high-risk action',mark:{approve:'warn'},h:'Humans approve irreversible actions',p:'Payments, deletions, external messages. Show exactly what will happen.'},
 {a:'approve',b:'model',m:'approved or denied',mark:{approve:''},h:'Resume with the decision',p:'Denials go back to the model as results it can explain.'},
 {a:'model',b:'outchk',m:'draft answer',h:'Check what goes out',p:'Validate structure, check policy, and for RAG check that claims are supported by the retrieved sources.'},
 {a:'outchk',b:'resp',m:'pass',h:'Deliver, and log',p:'Every layer logs its decisions to the trace, so you can see what was blocked and tune false positives.'}
 ]},
aicost:{
 nodes:{req:{x:8,y:190,w:150,h:62,t:'Request',s:'support question'},cache:{x:220,y:56,w:150,h:62,t:'Prompt cache',s:'reuse stable prefix'},route:{x:220,y:190,w:150,h:62,t:'Model router',s:'small first'},batch:{x:220,y:324,w:150,h:62,t:'Batch API',s:'async, about half price'},small:{x:470,y:56,w:190,h:62,t:'Small model',s:'fast, cheap'},large:{x:470,y:190,w:190,h:62,t:'Large model',s:'hard cases only'},stream:{x:470,y:324,w:190,h:62,t:'Streaming',s:'first token sooner'}},
 steps:[
 {ph:'Managing cost and latency'},
 {a:'req',b:'route',m:'classify difficulty',h:'Not every step needs the biggest model',p:'Cost is roughly tokens × price per token, summed over every call in the run.'},
 {a:'cache',b:'route',m:'cached prefix: cheaper, faster',h:'Prompt caching',p:'Keep the long, unchanging part (system prompt, tools, documents) at the start and identical, and providers bill cached input tokens at a fraction of the price and process them faster.'},
 {a:'route',b:'small',m:'most traffic',h:'Route easy work to small models',p:'Classification, extraction and simple tool steps rarely need a frontier model.'},
 {a:'route',b:'large',m:'escalate: hard or unsure',h:'Escalate when needed',p:'Escalate on low confidence, failed validation or task type. Measure quality per route with your evals.'},
 {a:'large',b:'stream',m:'stream tokens',h:'Latency people feel',p:'Stream output so users see progress; run independent tool calls in parallel; cap output length.'},
 {a:'route',b:'batch',m:'non-urgent jobs',h:'Batch what can wait',p:'Nightly enrichment and eval runs go through batch APIs at a discount. Set a token and time budget per task, and alert on cost per successful task, not just total spend.'}
 ]},
aimcp:{
 zones:[{x:205,y:12,w:180,h:416,t:''}],
 nodes:{user:{x:8,y:56,w:150,h:54,t:'User',s:'asks a question'},host:{x:220,y:56,w:150,h:54,t:'Host + LLM',s:'Claude, IDE, your app'},model:{x:470,y:56,w:190,h:54,t:'Model',s:'sees tool list'},c1:{x:220,y:138,w:150,h:54,t:'MCP client',s:'for GitHub'},c2:{x:220,y:220,w:150,h:54,t:'MCP client',s:'for Postgres'},c3:{x:220,y:302,w:150,h:54,t:'MCP client',s:'for local files'},s1:{x:470,y:138,w:190,h:54,t:'GitHub server',s:'remote, OAuth'},s2:{x:470,y:220,w:190,h:54,t:'Postgres server',s:'remote'},s3:{x:470,y:302,w:190,h:54,t:'Files server',s:'local process (stdio)'}},
 steps:[
 {ph:'One protocol between AI apps and tools'},
 {a:'user',b:'host',m:'question',h:'The host is the AI application',p:'Model Context Protocol (MCP) is an open standard for connecting AI applications to tools and data. Write a server once and every MCP host can use it, instead of a custom integration per app.'},
 {a:'host',b:'c1',m:'one client per server',also:[['c1','c2',''],['c2','c3','']],h:'Clients inside the host',p:'The host runs one MCP client per connected server.'},
 {a:'c1',b:'s1',m:'tools/list',also:[['c2','s2',''],['c3','s3','']],h:'Servers expose capabilities',p:'Tools (actions the model can call), resources (data the app can read, by URI) and prompts (reusable templates the user can pick).'},
 {a:'host',b:'model',m:'prompt + tool definitions',h:'The model sees the tools',p:'Tool names, descriptions and schemas from all servers are passed to the model.'},
 {a:'model',b:'host',m:'call create_issue',h:'The model picks a tool',p:'The host checks policy and, if needed, asks the user.'},
 {a:'c1',b:'s1',m:'tools/call create_issue',h:'The client calls the server',p:'JSON-RPC messages over Streamable HTTP for remote servers, or stdin and stdout for a local process.'},
 {a:'s1',b:'c1',m:'result: issue #412',h:'Results flow back to the model',p:'MCP is governed by the Agentic AI Foundation under the Linux Foundation. The current specification, 2026-07-28, made the protocol stateless; the deep dive shows what changed.'}
 ]},
mcpcall:{
 nodes:{client:{x:8,y:190,w:150,h:62,t:'MCP client',s:'in the host'},disc:{x:220,y:56,w:150,h:62,t:'server/discover',s:'versions, capabilities'},lb:{x:220,y:190,w:150,h:62,t:'Load balancer',s:'plain round-robin'},list:{x:220,y:324,w:150,h:62,t:'tools/list',s:'cached for ttlMs'},s1:{x:470,y:56,w:190,h:62,t:'Server instance A',s:'stateless'},s2:{x:470,y:190,w:190,h:62,t:'Server instance B',s:'stateless'},api:{x:470,y:324,w:190,h:62,t:'Backend API',s:'e.g. GitHub REST'}},
 steps:[
 {ph:'A tool call under the 2026-07-28 specification'},
 {a:'client',b:'disc',m:'optional first call',h:'Discover the server',p:'server/discover returns supported protocol versions, capabilities and identity. The old initialize handshake and session IDs are gone.'},
 {a:'client',b:'list',m:'list tools',h:'List tools, and cache them',p:'List results carry ttlMs and cacheScope, so clients cache instead of re-listing. Servers should return tools in a stable order, which also helps prompt caching.'},
 {a:'client',b:'lb',m:'POST /mcp: tools/call',h:'Every request stands alone',p:'Headers MCP-Protocol-Version, Mcp-Method: tools/call and Mcp-Name: create_issue let gateways route and authorise without parsing the body. The version and client capabilities also travel in the request’s _meta.'},
 {a:'lb',b:'s2',m:'any instance',h:'Any instance can answer',p:'With no session state, servers scale behind ordinary load balancers and on serverless platforms.'},
 {a:'lb',b:'s1',m:'or this one',h:'State, when needed, is explicit',p:'A server that needs continuity returns a handle (say basket_id) that the model passes back as an ordinary tool argument.'},
 {a:'s2',b:'api',m:'call with the user’s token',h:'The server does the work',p:'Using the access token for this user, never a shared admin credential.'},
 {a:'s2',b:'lb',m:'resultType: complete',h:'A result',p:'Content blocks, optional structuredContent matching the tool’s output schema, or isError so the model can recover. Trace context can travel in _meta as traceparent.'}
 ]},
mcpauth:{
 nodes:{user:{x:8,y:56,w:150,h:62,t:'User',s:'signs in, consents'},client:{x:8,y:190,w:150,h:62,t:'MCP client',s:'public OAuth client'},as:{x:220,y:56,w:150,h:62,t:'Authorization server',s:'Okta, Entra, Keycloak'},token:{x:220,y:324,w:150,h:62,t:'Access token',s:'audience: this server'},prm:{x:470,y:56,w:190,h:62,t:'Resource metadata',s:'/.well-known/oauth-…'},server:{x:470,y:190,w:190,h:62,t:'MCP server',s:'OAuth resource server'}},
 steps:[
 {ph:'Authorization for remote MCP servers'},
 {a:'client',b:'server',m:'tools/call, no token',mark:{server:'warn'},h:'First call without a token',p:'Remote MCP servers are OAuth 2.1 resource servers (see the Auth series).'},
 {a:'server',b:'client',m:'401 + resource_metadata URL',h:'The server says where to authorize',p:'The WWW-Authenticate header points to its protected resource metadata (RFC 9728).'},
 {a:'client',b:'prm',m:'fetch metadata',mark:{server:''},h:'Discover the authorization server',p:'The metadata lists which authorization server issues tokens for this MCP server.'},
 {a:'client',b:'as',m:'authorize: PKCE, resource=',h:'Authorization code flow with PKCE',p:'The client identifies itself with a Client ID Metadata Document (an HTTPS URL), now preferred over dynamic registration, and names the MCP server as the resource so the token is bound to it.'},
 {a:'user',b:'as',m:'sign in, consent',h:'The user approves',p:'Scopes limit what the agent may do on the user’s behalf.'},
 {a:'as',b:'token',m:'code → token, iss checked',h:'Get a token, check the issuer',p:'Since 2026-07-28 clients must validate the iss parameter in the authorization response, defeating mix-up attacks between authorization servers.'},
 {a:'token',b:'server',m:'Authorization: Bearer …',h:'Call with the token',p:'The server validates audience and scopes on every request, and never passes the token through to other services (that would be a confused deputy).'}
 ]},
mcpmrtr:{
 nodes:{model:{x:8,y:56,w:150,h:62,t:'Model',s:'calls deploy'},client:{x:220,y:190,w:150,h:62,t:'MCP client',s:'in the host'},user:{x:8,y:324,w:150,h:62,t:'User',s:'fills in a form'},result:{x:470,y:56,w:190,h:62,t:'Result',s:'resultType: complete'},server:{x:470,y:190,w:190,h:62,t:'MCP server',s:'deploy tool'},state:{x:470,y:324,w:190,h:62,t:'requestState',s:'opaque, server-signed'}},
 steps:[
 {ph:'When a server needs more input mid-call'},
 {a:'model',b:'client',m:'tools/call deploy',h:'The model calls a tool',p:'The server realises it needs something only the user can provide.'},
 {a:'client',b:'server',m:'tools/call',h:'The request reaches the server',p:'In older versions the server would send its own request back to the client over a held-open stream. That needed sessions.'},
 {a:'server',b:'client',m:'input_required: which env?',mark:{server:'warn'},h:'Multi round-trip requests',p:'Now the server returns an InputRequiredResult listing what it needs (an elicitation form here), plus requestState to continue later.'},
 {a:'client',b:'user',m:'show the form',h:'The host asks the user',p:'Elicitation collects structured input; URL mode sends the user to a web page for sensitive steps such as payment or sign-in.'},
 {a:'user',b:'client',m:'production',h:'The user answers',p:'Or declines, which the server must handle.'},
 {a:'client',b:'server',m:'retry + inputResponses',mark:{server:''},h:'Retry the original request',p:'The same call again, carrying the answers and the requestState, so any server instance can pick it up.'},
 {a:'server',b:'state',m:'verify and decode',h:'Never trust state as identity',p:'The server validates requestState; it must not be accepted as authentication.'},
 {a:'server',b:'result',m:'deployed',h:'Complete',p:'Sampling, Roots and Logging are deprecated in this version: call model APIs directly, pass paths as tool arguments, and use OpenTelemetry for logs.'}
 ]},
aitune:{
 nodes:{prompt:{x:8,y:56,w:150,h:62,t:'Prompting',s:'instructions, examples'},rag:{x:8,y:190,w:150,h:62,t:'RAG',s:'adds knowledge'},ft:{x:8,y:324,w:150,h:62,t:'Fine-tuning',s:'changes behaviour'},base:{x:220,y:190,w:150,h:62,t:'Base model',s:'open weights or API'},data:{x:220,y:324,w:150,h:62,t:'Training data',s:'1k–50k examples'},evl:{x:470,y:56,w:190,h:62,t:'Evaluate',s:'against the baseline'},adapt:{x:470,y:190,w:190,h:62,t:'Adapted model',s:'often a LoRA adapter'},serve:{x:470,y:324,w:190,h:62,t:'Serve',s:'merge or hot-swap'}},
 steps:[
 {ph:'Adapting a model: try the cheap options first'},
 {a:'prompt',b:'rag',m:'model lacks facts',h:'Prompting first',p:'Clear instructions and a few examples solve most problems, and change in minutes.'},
 {a:'rag',b:'ft',m:'need a skill, style or format',h:'RAG for knowledge, fine-tuning for behaviour',p:'Retrieval supplies facts that change. Fine-tuning teaches consistent formats, a tone, a narrow skill, or lets a small model match a large one on one task (distillation).'},
 {a:'ft',b:'data',m:'curate examples',h:'Data quality is everything',p:'A few thousand clean, consistent, representative examples beat a large noisy set. Hold some out for evaluation.'},
 {a:'data',b:'base',m:'SFT, often with LoRA',h:'Train on top of a base model',p:'Supervised fine-tuning on input and ideal output pairs. Parameter-efficient methods train a small adapter instead of all weights.'},
 {a:'base',b:'adapt',m:'train',h:'An adapted model',p:'Watch for catastrophic forgetting: gains on your task, losses elsewhere.'},
 {a:'adapt',b:'evl',m:'better than prompting?',mark:{evl:'lead'},h:'Evaluate against the baseline',p:'Compare with the best prompt-only and RAG setups on the same held-out set. Fine-tuning that does not beat them is cost without benefit.'},
 {a:'adapt',b:'serve',m:'deploy',h:'Serve it',p:'Merge the adapter into the weights, or keep adapters separate and serve many from one base model. You now own retraining whenever the base model is upgraded.'}
 ]},
ailora:{
 nodes:{x:{x:8,y:190,w:150,h:62,t:'Input x',s:'activations'},w:{x:220,y:56,w:150,h:62,t:'W (frozen)',s:'4096 × 4096: 16.8M'},a:{x:220,y:190,w:150,h:62,t:'A (trainable)',s:'16 × 4096'},b:{x:220,y:324,w:150,h:62,t:'B (trainable)',s:'4096 × 16, starts at 0'},q:{x:470,y:56,w:190,h:62,t:'QLoRA',s:'W stored in 4-bit'},sum:{x:470,y:190,w:190,h:62,t:'W·x + B·A·x',s:'same output shape'},merge:{x:470,y:324,w:190,h:62,t:'Merge or swap',s:'W′ = W + B·A'}},
 steps:[
 {ph:'LoRA: low-rank adaptation'},
 {a:'x',b:'w',m:'original path',h:'Freeze the original weights',p:'Full fine-tuning updates every weight and needs memory for gradients and optimizer state on all of them. LoRA leaves W untouched.'},
 {a:'x',b:'a',m:'adapter path',h:'Add a small side path',p:'Two thin matrices, A and B, learn the change. Their product B·A has the shape of W but rank r (here 16).'},
 {a:'a',b:'b',m:'rank r = 16',h:'Tiny by comparison',p:'2 × 4096 × 16 = 131,072 trainable weights against 16.8 million: under 1% per layer. Adapters are megabytes, not gigabytes.'},
 {a:'w',b:'sum',m:'W·x',also:[['b','sum','B·A·x']],h:'Outputs add up',p:'B starts at zero, so training begins exactly at the original model’s behaviour.'},
 {a:'w',b:'q',m:'quantize the frozen part',h:'QLoRA',p:'Store the frozen base in 4-bit and train adapters in 16-bit: a model that needed several large GPUs can be tuned on one.'},
 {a:'sum',b:'merge',m:'deploy',h:'Merge or keep separate',p:'Merge for zero inference overhead, or keep adapters separate and switch per customer or task on one shared base model.'}
 ]},
aialign:{
 nodes:{web:{x:8,y:40,w:150,h:58,t:'Web-scale text',s:'trillions of tokens'},pre:{x:180,y:40,w:150,h:58,t:'Pretraining',s:'predict the next token'},base:{x:352,y:40,w:150,h:58,t:'Base model',s:'knows a lot, rambles'},sft:{x:524,y:40,w:180,h:58,t:'Instruction tuning',s:'SFT on ideal answers'},pref:{x:524,y:330,w:180,h:62,t:'Preference tuning',s:'chosen vs rejected'},rl:{x:352,y:330,w:150,h:62,t:'RL with rewards',s:'tests, maths, graders'},evals:{x:180,y:330,w:150,h:62,t:'Safety, evals',s:'red teaming'},chat:{x:8,y:330,w:150,h:62,t:'Assistant model',s:'helpful, follows format'}},
 steps:[
 {ph:'How a raw model becomes an assistant'},
 {a:'web',b:'pre',m:'self-supervised',h:'Pretraining',p:'Predicting the next token over vast amounts of text builds knowledge and language ability. This is where nearly all the compute goes.'},
 {a:'pre',b:'base',m:'weeks on thousands of GPUs',h:'A base model',p:'It continues text plausibly but does not follow instructions.'},
 {a:'base',b:'sft',m:'instruction → answer pairs',h:'Supervised fine-tuning',p:'Tens of thousands of high-quality examples teach the assistant format: follow the instruction, answer, stop.'},
 {a:'sft',b:'pref',m:'which answer is better?',h:'Preference tuning',p:'People or models compare pairs of answers. RLHF trains a reward model and optimises against it; DPO learns from the pairs directly, more simply.'},
 {a:'pref',b:'rl',m:'checkable rewards',h:'Reinforcement learning on verifiable tasks',p:'Rewards from unit tests, maths answers or graders train longer reasoning. Reinforcement fine-tuning brings the same idea to your own tasks with your own grader.'},
 {a:'rl',b:'evals',m:'test before release',h:'Evaluate and red-team',p:'Capability benchmarks, safety tests and adversarial probing.'},
 {a:'evals',b:'chat',m:'release',h:'The model you call',p:'Your own fine-tuning is a small extra step on top of all this, usually SFT or preference tuning on a few thousand examples.'}
 ]},
aiembtune:{
 nodes:{pairs:{x:8,y:190,w:150,h:62,t:'Training pairs',s:'query ↔ right passage'},hard:{x:220,y:56,w:150,h:62,t:'Hard negatives',s:'similar but wrong'},model:{x:220,y:190,w:150,h:62,t:'Embedding model',s:'contrastive loss'},eval:{x:220,y:324,w:150,h:62,t:'Retrieval eval',s:'recall@10, nDCG'},before:{x:470,y:56,w:190,h:62,t:'Before',s:'recall@10 = 0.71'},after:{x:470,y:190,w:190,h:62,t:'After',s:'recall@10 = 0.84'},reemb:{x:470,y:324,w:190,h:62,t:'Re-embed everything',s:'new index, then swap'}},
 steps:[
 {ph:'Fine-tuning an embedding model for your domain'},
 {a:'pairs',b:'model',m:'pull pairs together',h:'Pairs from real usage',p:'Queries with the passage that answered them: search logs, ticket-to-article links, or questions generated by an LLM for each passage.'},
 {a:'hard',b:'model',m:'push negatives apart',h:'Hard negatives matter most',p:'Passages that look relevant but are not, such as the policy for the wrong country. Contrastive loss pulls the right pairs together and pushes these apart.'},
 {a:'model',b:'eval',m:'held-out queries',h:'Measure retrieval, not loss',p:'Recall@k (was the right passage in the top k?) and nDCG on a held-out set from your domain.'},
 {a:'before',b:'after',m:'sample numbers',mark:{after:'lead'},h:'Domain gains',p:'General models miss jargon, product names and internal codes; tuning often lifts recall substantially. Try a reranker first: it is cheaper and often closes much of the gap.'},
 {a:'after',b:'reemb',m:'old vectors incompatible',mark:{reemb:'warn'},h:'The operational cost: re-embed the corpus',p:'Vectors from different models live in different spaces. Build a new index alongside the old one, backfill, compare, then switch an alias. Store the model version with every vector.'}
 ]},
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
 ]},
msgwhy:{
 zones:[{x:205,y:12,w:180,h:416,t:'Broker'},{x:455,y:12,w:257,h:416,t:'Subscribers'}],
 nodes:{client:{x:8,y:44,w:150,h:62,t:'Checkout',s:'POST /orders'},order:{x:8,y:190,w:150,h:62,t:'Order service',s:'publishes events'},broker:{x:220,y:190,w:150,h:62,t:'Message broker',s:'stores and routes'},pay:{x:470,y:44,w:200,h:56,t:'Payments',s:'charges the card'},mail:{x:470,y:130,w:200,h:56,t:'Email',s:'sends the receipt'},stock:{x:470,y:216,w:200,h:56,t:'Inventory',s:'reserves items'},ana:{x:470,y:302,w:200,h:56,t:'Analytics',s:'added months later'}},
 init:{ana:'off'},
 steps:[
 {ph:'Why not just call everyone?'},
 {a:'client',b:'order',m:'POST /orders',h:'A request arrives',p:'Without a broker the order service would call payments, email and inventory one after another and wait for each. One slow or failed service fails the whole checkout, and every new consumer means changing and redeploying the order service.'},
 {a:'order',b:'broker',m:'OrderPlaced {id: 1042}',h:'Publish once, return at once',p:'The order service writes one event to the broker and replies 202 Accepted. It no longer knows who is listening. The consumers do not even need to be running right now: that is temporal decoupling.'},
 {ph:'Fan-out'},
 {a:'broker',b:'pay',m:'OrderPlaced',also:[['broker','mail','OrderPlaced'],['broker','stock','OrderPlaced']],h:'Every subscriber gets a copy',p:'Publish-subscribe: each interested service receives the event and works at its own pace. The other basic shape is point-to-point, where each message goes to exactly one of several competing workers.'},
 {a:'broker',b:'mail',m:'held until it is back',mark:{mail:'bad'},h:'A consumer goes down',p:'The email service crashes. Its messages wait in the broker instead of being lost, and checkout carries on. A broker absorbs traffic bursts the same way, so slow consumers are not overwhelmed (load levelling).'},
 {a:'broker',b:'mail',m:'catch up: 312 waiting',mark:{mail:''},h:'Recovery is automatic',p:'When the service comes back it works through the backlog. Nobody had to retry anything by hand.'},
 {a:'broker',b:'ana',m:'replay from the start',mark:{ana:''},h:'New consumers, no producer changes',p:'Analytics subscribes later without touching the order service. With a log-based platform such as Kafka it can even read every past event from the beginning.'},
 {ph:'The price'},
 {a:'pay',b:'broker',m:'PaymentFailed',h:'Answers become events too',p:'Checkout can no longer return the payment result in the same response. Results arrive as more events, and the system becomes eventually consistent. You trade some simplicity for resilience, scale and independent teams.'}
 ]},
rabbit:{
 zones:[{x:190,y:12,w:355,h:416,t:'RabbitMQ broker'}],
 nodes:{pub:{x:8,y:190,w:150,h:62,t:'Producer',s:'key: order.created.eu'},ex:{x:205,y:190,w:140,h:62,t:'Exchange',s:'type: topic'},qb:{x:375,y:60,w:155,h:58,t:'billing queue',s:'binds order.*.*'},qe:{x:375,y:190,w:155,h:58,t:'eu-audit queue',s:'binds *.*.eu'},dlq:{x:375,y:330,w:155,h:58,t:'Dead-letter queue',s:'via a DLX'},cb1:{x:565,y:40,w:147,h:52,t:'Billing worker 1',s:'prefetch 10'},cb2:{x:565,y:108,w:147,h:52,t:'Billing worker 2',s:'competing consumer'},ca:{x:565,y:190,w:147,h:58,t:'Audit service',s:'one consumer'},ops:{x:565,y:330,w:147,h:58,t:'Operator',s:'inspect, fix, replay'}},
 steps:[
 {ph:'Publish and route'},
 {a:'pub',b:'ex',m:'publish + confirm',h:'Producers publish to an exchange',p:'Not to a queue. The message carries a routing key. With publisher confirms on, the broker acknowledges once the message is safely stored; for a quorum queue that means on a majority of nodes.'},
 {a:'ex',b:'qb',m:'order.created.eu',also:[['ex','qe','order.created.eu']],h:'Bindings decide where copies go',p:'A topic exchange matches the key against each binding pattern: * matches one word, # matches zero or more. Both bindings match, so each queue gets its own copy. Direct, fanout and headers exchanges use simpler rules.'},
 {a:'qe',b:'ca',m:'deliver',h:'Gone once acknowledged',p:'Unlike a Kafka log, a queue deletes a message once its consumer acknowledges it. RabbitMQ streams add a replayable, Kafka-like log for the cases that need one.'},
 {ph:'Competing consumers'},
 {a:'qb',b:'cb1',m:'message 1',also:[['qb','cb2','message 2']],h:'One queue, several workers',p:'Each message in a queue goes to one consumer, so adding workers adds throughput. Prefetch caps how many unacknowledged messages each worker holds at once.'},
 {a:'cb1',b:'qb',m:'ack',h:'Acknowledge after the work is done',p:'The message is removed only when acked. If the worker dies first, the broker redelivers it to another worker, so processing must tolerate duplicates.'},
 {a:'cb2',b:'qb',m:'nack, requeue=false',mark:{cb2:'bad'},h:'A message that always fails',p:'A poison message would otherwise loop for ever. Quorum queues count deliveries and enforce a delivery limit (20 by default since RabbitMQ 4.0).'},
 {a:'qb',b:'dlq',m:'dead-lettered',mark:{dlq:'warn',cb2:''},h:'Dead-letter exchange',p:'Rejected messages, expired ones (TTL) and those over the delivery limit are re-published to a dead-letter exchange and land in a queue of their own.'},
 {a:'dlq',b:'ops',m:'inspect, then shovel back',h:'Repair and replay',p:'People alert on the dead-letter queue’s depth, fix the cause, and move the messages back with a shovel or a small script.'}
 ]},
kafka:{
 zones:[{x:205,y:12,w:200,h:416,t:'Kafka cluster'},{x:455,y:12,w:257,h:416,t:'Consumer groups'}],
 nodes:{prod:{x:8,y:120,w:150,h:62,t:'Producer',s:'key = customer-42'},ctrl:{x:8,y:296,w:150,h:62,t:'KRaft controllers',s:'cluster metadata'},p0:{x:220,y:44,w:170,h:62,t:'orders-0 leader',s:'broker 1 · offsets 0…812'},p0f:{x:220,y:170,w:170,h:62,t:'orders-0 follower',s:'broker 2 · in sync'},p1:{x:220,y:296,w:170,h:62,t:'orders-1 leader',s:'broker 3 · offsets 0…790'},c1:{x:470,y:44,w:200,h:56,t:'fulfillment: consumer A',s:'owns orders-0'},c2:{x:470,y:130,w:200,h:56,t:'fulfillment: consumer B',s:'owns orders-1'},g2:{x:470,y:240,w:200,h:56,t:'analytics group',s:'its own positions'},off:{x:470,y:340,w:200,h:56,t:'__consumer_offsets',s:'committed positions'}},
 steps:[
 {ph:'Writing'},
 {a:'prod',b:'p0',m:'hash(customer-42) → 0',h:'The key picks the partition',p:'A topic is split into partitions, and each partition is an append-only log. The default partitioner hashes the key, so every event for customer-42 lands in the same partition, in order. Kafka orders records only within a partition.'},
 {a:'p0',b:'p0f',m:'replicate offset 813',h:'Copied before it counts',p:'Each partition has one leader and followers on other brokers; replication factor 3 is typical. Followers fetch from the leader. With acks=all, the default, the producer is acknowledged once every in-sync replica has the record.'},
 {a:'p0',b:'prod',m:'ack: offset 813',h:'Records get offsets and stay',p:'Each record gets the next sequential offset in its partition. Reading does not delete anything: records stay until retention removes old segments by age or size, or compaction keeps only the newest value per key.'},
 {ph:'Reading'},
 {a:'p0',b:'c1',m:'fetch from 813',also:[['p1','c2','fetch from 790']],h:'A consumer group splits the partitions',p:'Within a group, each partition is read by exactly one consumer, so a group can keep at most as many consumers busy as there are partitions. Consumers pull at their own pace.'},
 {a:'c1',b:'off',m:'commit 814',h:'Consumers remember their position',p:'The consumer commits the next offset to read to the internal __consumer_offsets topic. After a crash or rebalance, the partition’s next owner resumes from there.'},
 {a:'p0',b:'g2',m:'fetch from 0',h:'Another group reads the same data',p:'The analytics group has its own offsets and can start from the very beginning. Many independent readers and replay are what set a log apart from a queue.'},
 {ph:'Failure'},
 {a:'ctrl',b:'p0f',m:'you lead orders-0 now',mark:{p0:'bad',p0f:'lead'},h:'A broker dies',p:'Since Kafka 4.0 there is no ZooKeeper: a Raft quorum of KRaft controllers holds the cluster metadata. When broker 1 fails, the controller promotes an in-sync follower, and clients follow the new leader within seconds.'}
 ]},
msgsem:{
 nodes:{prod:{x:8,y:44,w:150,h:62,t:'Producer',s:'retries on timeout'},broker:{x:220,y:44,w:170,h:62,t:'Broker',s:'topic or queue'},cons:{x:470,y:44,w:200,h:62,t:'Consumer',s:'process, then commit'},outbox:{x:8,y:190,w:150,h:62,t:'Outbox table',s:'same DB transaction'},db:{x:470,y:190,w:200,h:62,t:'Consumer database',s:'processed_ids table'},dlq:{x:220,y:330,w:170,h:62,t:'Dead-letter topic',s:'poison messages'},ops:{x:470,y:330,w:200,h:62,t:'Alert and replay',s:'after a fix'}},
 steps:[
 {ph:'Duplicates are normal'},
 {a:'prod',b:'broker',m:'send (ack lost)',mark:{broker:'warn'},h:'At-most-once or at-least-once?',p:'If the acknowledgement is lost, the producer cannot tell whether the broker stored the message. Not retrying risks losing it (at-most-once); retrying risks a duplicate (at-least-once). Almost every system chooses at-least-once.'},
 {a:'prod',b:'broker',m:'retry: same PID + seq',mark:{broker:''},h:'The broker can drop producer retries',p:'Kafka’s idempotent producer, on by default since Kafka 3.0, numbers each batch with a producer ID and a sequence, so the broker discards the retried copy. That covers producer retries only.'},
 {a:'broker',b:'cons',m:'deliver message 77',h:'Consumers still see repeats',p:'A consumer that crashes after doing the work but before committing gets the message again. Every broker redelivers in that situation.'},
 {a:'cons',b:'db',m:'INSERT … ON CONFLICT DO NOTHING',h:'Make consumers idempotent',p:'Record each message ID in the same database transaction as the business change, and skip IDs already seen. At-least-once delivery plus idempotent processing gives effectively-once results.'},
 {ph:'Publishing reliably'},
 {a:'outbox',b:'prod',m:'relay reads new rows',h:'The transactional outbox',p:'Updating your database and publishing to a broker are two separate systems, and one can fail between them. Write the event to an outbox table in the same transaction as the change, and let a relay or a CDC tool such as Debezium publish it.'},
 {ph:'When processing fails'},
 {a:'cons',b:'dlq',m:'failed 5 times',mark:{dlq:'warn'},h:'Dead-letter, do not block',p:'Retry transient errors with backoff. Send messages that will never succeed to a dead-letter topic so the rest keep flowing. Kafka consumer groups have no built-in DLQ (frameworks such as Spring Kafka add one); Kafka 4.4 added one for share groups.'},
 {a:'dlq',b:'ops',m:'alert, fix, replay',h:'Treat the DLQ as a work queue',p:'Alert on its size, fix the cause, then replay. A dead-letter queue that nobody watches is just data loss with extra steps.'}
 ]},
kfklog:{
 nodes:{prod:{x:8,y:44,w:150,h:62,t:'Producer',s:'compressed batch'},active:{x:220,y:44,w:170,h:62,t:'Active segment',s:'…812.log, appending'},idx:{x:470,y:44,w:200,h:62,t:'.index and .timeindex',s:'offset → file position'},cons:{x:8,y:190,w:150,h:62,t:'Consumer',s:'fetch offset 500'},cache:{x:220,y:190,w:170,h:62,t:'OS page cache',s:'recent data in memory'},ret:{x:470,y:190,w:200,h:62,t:'Retention',s:'delete old segments'},old:{x:220,y:330,w:170,h:62,t:'Closed segments',s:'…000.log, read-only'},comp:{x:470,y:330,w:200,h:62,t:'Log compaction',s:'newest value per key'}},
 steps:[
 {ph:'Writing'},
 {a:'prod',b:'active',m:'append batch',h:'Append only',p:'A partition is a directory of segment files. New batches go on the end of the active segment, still in the compressed format the producer made, so the broker does not decompress and recompress them.'},
 {a:'active',b:'cache',m:'write, no fsync',h:'Durability comes from replicas',p:'Kafka writes into the operating system’s page cache and lets the kernel flush to disk. It relies on copies on other brokers for durability rather than calling fsync on every write, which is a large part of its speed.'},
 {a:'active',b:'old',m:'roll at 1 GiB or 7 days',h:'Segments roll',p:'When the active segment reaches segment.bytes (1 GiB by default) or segment.ms (7 days), it is closed and a new one begins. Only closed segments can be deleted or compacted.'},
 {ph:'Reading'},
 {a:'cons',b:'idx',m:'where is offset 500?',h:'A sparse index lookup',p:'Each segment has an offset index and a time index. A binary search finds the nearest entry and a short scan finds the exact batch. Seeking by timestamp (offsetsForTimes) uses the time index.'},
 {a:'cache',b:'cons',m:'disk → socket, zero-copy',h:'Reads mostly come from memory',p:'Consumers that keep up read data that is still in the page cache. On plaintext connections the kernel can copy bytes straight to the socket (sendfile) without passing through the JVM; TLS needs that copy, which costs some CPU.'},
 {ph:'Cleaning up'},
 {a:'old',b:'ret',m:'cleanup.policy=delete',h:'Delete by age or size',p:'retention.ms (7 days by default) or retention.bytes removes whole old segments. A consumer that falls further behind than retention loses data and restarts according to auto.offset.reset.'},
 {a:'old',b:'comp',m:'cleanup.policy=compact',h:'Compaction keeps the latest value per key',p:'For changelog-style topics the log cleaner rewrites old segments, keeping only the newest record for each key. A record with a null value, a tombstone, removes the key after delete.retention.ms. __consumer_offsets is a compacted topic.'}
 ]},
kfkisr:{
 nodes:{cons:{x:220,y:44,w:170,h:62,t:'Consumer',s:'reads up to the HW'},prod:{x:8,y:190,w:150,h:62,t:'Producer',s:'acks=all'},lead:{x:220,y:190,w:170,h:62,t:'Leader, broker 1',s:'log end 103 · HW 100'},f1:{x:470,y:44,w:200,h:62,t:'Follower, broker 2',s:'in sync'},ctrl:{x:470,y:190,w:200,h:62,t:'Controller',s:'ISR changes, elections'},f2:{x:470,y:330,w:200,h:62,t:'Follower, broker 3',s:'in sync'}},
 steps:[
 {ph:'One write'},
 {a:'prod',b:'lead',m:'records 100–102',h:'The leader appends',p:'The leader’s log end offset moves to 103. Consumers cannot see these records yet.'},
 {a:'lead',b:'f1',m:'records 100–102',also:[['lead','f2','records 100–102']],h:'Followers pull a copy',p:'Followers send fetch requests to the leader just as consumers do, and append what they receive to their own copy of the log.'},
 {a:'f1',b:'lead',m:'Fetch from 103',also:[['f2','lead','Fetch from 103']],h:'The next fetch is the confirmation',p:'A follower asking for offset 103 proves it holds everything before it. Once every in-sync replica has asked, the high watermark (HW) advances to 103.'},
 {a:'lead',b:'prod',m:'ack',h:'acks=all waits for the in-sync set',p:'With min.insync.replicas=2 and replication factor 3, a write fails with NotEnoughReplicas when only the leader is left, rather than being stored on a single broker.'},
 {a:'lead',b:'cons',m:'records up to 102',h:'Consumers read only to the high watermark',p:'Anything above the HW could vanish in a failover, so consumers never see it. That is why a reader never observes a record that later disappears.'},
 {ph:'A slow follower'},
 {a:'lead',b:'ctrl',m:'shrink ISR: drop broker 3',mark:{f2:'warn'},h:'Out of the in-sync set',p:'A follower that has not caught up within replica.lag.time.max.ms (30 seconds) is removed from the in-sync replicas (ISR). It keeps fetching and rejoins once it has caught up.'},
 {ph:'Leader failure'},
 {a:'ctrl',b:'f1',m:'lead, leader epoch 8',mark:{lead:'bad',f1:'lead'},h:'Only an in-sync replica may lead',p:'The controller picks a new leader from the ISR and bumps the leader epoch. Other followers truncate anything the new leader does not have. unclean.leader.election.enable=false, the default, chooses a pause over data loss.'}
 ]},
kfkraft:{
 nodes:{c1:{x:8,y:44,w:150,h:62,t:'Controller 1',s:'active (Raft leader)'},c2:{x:220,y:44,w:170,h:62,t:'Controller 2',s:'voter'},c3:{x:470,y:44,w:200,h:62,t:'Controller 3',s:'voter'},meta:{x:220,y:180,w:170,h:62,t:'__cluster_metadata',s:'Raft log of changes'},admin:{x:470,y:180,w:200,h:62,t:'Admin client',s:'create topic orders'},b1:{x:8,y:320,w:150,h:62,t:'Broker 1',s:'metadata cache'},b2:{x:220,y:320,w:170,h:62,t:'Broker 2',s:'metadata cache'},b3:{x:470,y:320,w:200,h:62,t:'Broker 3',s:'just started'}},
 init:{b3:'warn'},
 steps:[
 {ph:'One source of truth'},
 {a:'admin',b:'c1',m:'CreateTopics: orders',h:'Changes go to the active controller',p:'Creating topics, changing configs and ACLs all end up at the active controller: the leader of a small Raft quorum, usually three or five dedicated controller nodes.'},
 {a:'c1',b:'meta',m:'TopicRecord, PartitionRecord ×6',h:'Metadata is an event log too',p:'Every change is a record appended to the __cluster_metadata log. The cluster’s state is whatever you get by replaying that log.'},
 {a:'c1',b:'c2',m:'replicate',also:[['c1','c3','replicate']],h:'Committed by a majority',p:'Once two of three voters have the records they are committed. Periodic snapshots keep the log short.'},
 {ph:'Brokers follow the log'},
 {a:'meta',b:'b1',m:'new records',also:[['meta','b2','new records'],['meta','b3','new records']],h:'Brokers replay the metadata',p:'Brokers fetch the log and apply it to an in-memory cache. Changes travel as small increments, which is why KRaft clusters handle far more partitions and recover faster than the ZooKeeper-based design did.'},
 {a:'b3',b:'c1',m:'register + heartbeat',mark:{b3:''},h:'Liveness by heartbeat',p:'Brokers register with the active controller and heartbeat to it. A broker that stops heartbeating is fenced, and leadership of its partitions moves to other brokers.'},
 {ph:'Controller failover'},
 {a:'c2',b:'c3',m:'vote for me, epoch 12',mark:{c1:'bad',c2:'lead'},h:'A new active controller',p:'If the active controller dies, the remaining voters hold a Raft election. The winner already has the committed log, so it takes over almost immediately. Kafka 4.0 removed ZooKeeper entirely; older clusters migrate to KRaft on 3.9 first.'}
 ]},
kfktier:{
 zones:[{x:205,y:12,w:200,h:416,t:'Broker'},{x:455,y:12,w:257,h:416,t:'Remote tier'}],
 nodes:{prod:{x:8,y:44,w:150,h:62,t:'Producer',s:'writes as usual'},local:{x:220,y:44,w:170,h:62,t:'Local disk',s:'last day of data'},rlm:{x:220,y:190,w:170,h:62,t:'Remote log manager',s:'copies closed segments'},meta:{x:470,y:44,w:200,h:62,t:'Remote log metadata',s:'which segment is where'},s3:{x:470,y:190,w:200,h:62,t:'Object storage',s:'S3, GCS, Azure Blob'},newb:{x:8,y:190,w:150,h:62,t:'New broker',s:'joins the cluster'},cons:{x:8,y:330,w:150,h:62,t:'Backfill consumer',s:'reads from offset 0'}},
 init:{newb:'off'},
 steps:[
 {ph:'Two tiers'},
 {a:'prod',b:'local',m:'append',h:'Hot data stays local',p:'With remote.storage.enable=true on a topic, the broker keeps only recent segments on its disk, for local.retention.ms. Total retention (retention.ms) can be months.'},
 {a:'local',b:'rlm',m:'segment closed',h:'Closed segments are copied out',p:'The remote log manager on the partition leader uploads each closed segment with its indexes. Only the leader uploads, so the object store holds one copy, not three.'},
 {a:'rlm',b:'s3',m:'upload segment + indexes',h:'Object storage holds the long tail',p:'Object storage is far cheaper per gigabyte than replicated broker disks and needs no capacity planning. Production-ready since Kafka 3.9.'},
 {a:'rlm',b:'meta',m:'segment 0…5000 is remote',h:'Metadata tracks every segment',p:'An internal topic records which offsets live remotely, so any replica can serve or find them.'},
 {ph:'Reading old data'},
 {a:'cons',b:'rlm',m:'fetch offset 0',h:'Old reads go remote',p:'The broker sees that offset 0 is no longer local and fetches it from object storage. These reads have higher latency, and they no longer evict hot data from the page cache.'},
 {a:'rlm',b:'s3',m:'range read',h:'Fetched on demand',p:'Data comes back in chunks and is served to the consumer. Compacted topics cannot use tiered storage yet.'},
 {ph:'Why operators like it'},
 {a:'newb',b:'local',m:'copy the local tail only',mark:{newb:''},h:'Faster scaling and recovery',p:'A new or replacement broker copies only the local tail, not months of history, so rebalancing takes minutes. Kafka 4.3 can also start an empty follower from the tiered offset (KIP-1023, off by default).'},
 {a:'prod',b:'s3',m:'diskless (proposed)',h:'Next: diskless topics',p:'KIP-1150, accepted in March 2026 but not yet released, goes further: topics written straight to object storage with no broker disks or follower replication, trading latency for much lower cross-zone traffic costs.'}
 ]},
kfkprod:{
 nodes:{app:{x:8,y:44,w:150,h:62,t:'send(record)',s:'your code'},ser:{x:220,y:44,w:170,h:62,t:'Serializer',s:'Avro + Schema Registry'},part:{x:470,y:44,w:200,h:62,t:'Partitioner',s:'murmur2(key) % 12'},acc:{x:470,y:190,w:200,h:62,t:'Record accumulator',s:'one batch per partition'},sender:{x:220,y:190,w:170,h:62,t:'Sender thread',s:'one request per broker'},cb:{x:8,y:330,w:150,h:62,t:'Callback / Future',s:'metadata or error'},broker:{x:220,y:330,w:170,h:62,t:'Partition leader',s:'checks the sequence'}},
 steps:[
 {ph:'Building a batch'},
 {a:'app',b:'ser',m:'Order {id: 1042}',h:'send() does not wait',p:'It returns a Future straight away. It blocks only while fetching metadata or waiting for buffer space, and never longer than max.block.ms.'},
 {a:'ser',b:'part',m:'key and value bytes',h:'Serialize',p:'Key and value become bytes. With Schema Registry the serializer registers or looks up the schema and prefixes its ID, so consumers can decode the record and schemas can evolve safely.'},
 {a:'part',b:'acc',m:'partition 3',h:'Choose the partition',p:'With a key, a murmur2 hash means the same key always goes to the same partition, until you add partitions. Without a key, the sticky partitioner fills one batch at a time.'},
 {a:'acc',b:'sender',m:'batch full or linger over',h:'Batch and compress',p:'Records collect per partition until batch.size (16 KB) fills or linger.ms (5 ms by default since Kafka 4.0) passes, and the batch is compressed as a whole. Bigger batches mean more throughput and better compression.'},
 {ph:'Sending safely'},
 {a:'sender',b:'broker',m:'Produce: PID 7, seq 42',h:'Idempotent by default',p:'enable.idempotence=true and acks=all are defaults since Kafka 3.0. Each batch carries a producer ID and a per-partition sequence number, so the broker rejects duplicates and gaps. Retries cannot duplicate or reorder, even with 5 requests in flight.'},
 {a:'broker',b:'sender',m:'ack: offset 9811',h:'Stored on the in-sync replicas',p:'The response carries the offset the batch was written at.'},
 {a:'sender',b:'cb',m:'RecordMetadata or exception',h:'Retry, then report',p:'Retriable errors, such as a moved leader or a timeout, are retried until delivery.timeout.ms (2 minutes) runs out. Then the callback receives the exception: always handle it, or failures pass silently.'}
 ]},
kfkgroup:{
 nodes:{c1:{x:8,y:44,w:150,h:62,t:'Consumer 1',s:'P0, P1, P2'},c2:{x:8,y:190,w:150,h:62,t:'Consumer 2',s:'P3, P4, P5'},c3:{x:8,y:330,w:150,h:62,t:'Consumer 3',s:'new instance'},coord:{x:220,y:190,w:170,h:62,t:'Group coordinator',s:'a broker'},topic:{x:470,y:44,w:200,h:62,t:'orders: 6 partitions',s:'P0 … P5'},offs:{x:470,y:190,w:200,h:62,t:'__consumer_offsets',s:'this group’s positions'}},
 init:{c3:'off'},
 steps:[
 {ph:'Steady state'},
 {a:'c1',b:'coord',m:'heartbeat, epoch 4',also:[['c2','coord','heartbeat, epoch 4']],h:'Members heartbeat to the coordinator',p:'With the consumer rebalance protocol (KIP-848, group.protocol=consumer, generally available since Kafka 4.0), the coordinator on the broker works out the assignment and sends it in heartbeat responses.'},
 {a:'topic',b:'c1',m:'records P0–P2',also:[['topic','c2','records P3–P5']],h:'Each partition, one owner',p:'Ownership is exclusive inside a group, which is what keeps per-partition ordering.'},
 {ph:'A consumer joins'},
 {a:'c3',b:'coord',m:'heartbeat: join',mark:{c3:''},h:'A third instance starts',p:'The coordinator bumps the group epoch and computes a new target: two partitions each.'},
 {a:'coord',b:'c1',m:'revoke P2',also:[['coord','c2','revoke P5']],h:'Move only what must move',p:'Consumers 1 and 2 give up one partition each and keep processing the rest. The old eager protocol stopped every consumer on every change; the new one never stops the whole group.'},
 {a:'c1',b:'offs',m:'commit P2 at 5120',h:'Commit before letting go',p:'onPartitionsRevoked in a rebalance listener is where to commit offsets and flush state for the partitions being taken away, so the next owner repeats as little work as possible.'},
 {a:'coord',b:'c3',m:'assign P2, P5',h:'The new member takes over',p:'Consumer 3 resumes P2 from offset 5120 and P5 from its last commit.'},
 {ph:'Failure'},
 {a:'c2',b:'coord',m:'(silence)',mark:{c2:'bad'},h:'Missed heartbeats',p:'A member that stops heartbeating for session.timeout.ms (45 seconds) loses its partitions. Separately, a consumer that does not call poll() within max.poll.interval.ms (5 minutes) leaves the group: slow processing looks like a dead consumer. Static membership (group.instance.id) avoids rebalances during rolling restarts.'}
 ]},
kfkoffset:{
 nodes:{part:{x:8,y:190,w:150,h:62,t:'Partition orders-3',s:'offsets 100…199'},cons:{x:220,y:190,w:170,h:62,t:'Consumer',s:'poll() → 100–149'},db:{x:470,y:44,w:200,h:62,t:'Database',s:'applies the results'},offs:{x:470,y:190,w:200,h:62,t:'__consumer_offsets',s:'committed: 150'},newc:{x:220,y:330,w:170,h:62,t:'New consumer',s:'replaces the crashed one'},reset:{x:470,y:330,w:200,h:62,t:'auto.offset.reset',s:'latest or earliest'}},
 init:{newc:'off'},
 steps:[
 {ph:'Process, then commit: at-least-once'},
 {a:'part',b:'cons',m:'records 100–149',h:'poll() returns a batch',p:'Up to max.poll.records (500) records at a time.'},
 {a:'cons',b:'db',m:'apply 100–149',h:'Do the work first',p:'Write the results, call the API, whatever the consumer is for.'},
 {a:'cons',b:'offs',m:'commitSync(150)',h:'Commit the next offset to read',p:'The committed offset is where to resume: the last processed offset plus one. Committing only after processing means a crash can cause reprocessing, never loss.'},
 {ph:'The crash window'},
 {a:'cons',b:'db',m:'apply 150–199',mark:{cons:'bad'},h:'A crash before the next commit',p:'Records 150–199 were applied, but the consumer died before committing 200.'},
 {a:'offs',b:'newc',m:'resume at 150',mark:{newc:''},h:'Duplicates on restart',p:'The replacement starts at 150 and applies 150–199 again. Make the writes idempotent (upserts, a processed-ID table), or store the offset in the same database transaction as the results and seek to it on start-up.'},
 {ph:'Other choices'},
 {a:'newc',b:'offs',m:'commit, then process?',h:'Commit first means at-most-once',p:'Committing before processing loses records on a crash. Auto-commit (every 5 seconds, during poll) is at-least-once only if you finish each batch before polling again; handing records to other threads breaks that.'},
 {a:'newc',b:'reset',m:'no committed offset',h:'New groups and expired offsets',p:'With no committed offset (a new group, or offsets expired after 7 days of inactivity), auto.offset.reset decides: latest, the default, skips history; earliest reads everything still retained.'}
 ]},
kfkshare:{
 nodes:{part:{x:8,y:190,w:150,h:62,t:'Partition jobs-0',s:'a single partition'},sp:{x:220,y:190,w:170,h:62,t:'Share partition',s:'per-record delivery state'},w1:{x:470,y:44,w:200,h:56,t:'Worker 1',s:'share group "jobs"'},w2:{x:470,y:130,w:200,h:56,t:'Worker 2',s:'same partition'},w3:{x:470,y:216,w:200,h:56,t:'Worker 3',s:'same partition'},state:{x:220,y:330,w:170,h:62,t:'__share_group_state',s:'durable state'},dlq:{x:470,y:330,w:200,h:62,t:'Dead-letter topic',s:'Kafka 4.4'}},
 steps:[
 {ph:'Many workers, one partition'},
 {a:'part',b:'sp',m:'records 0–299',h:'No exclusive ownership',p:'In a consumer group one partition feeds one consumer. A share group (KIP-932, production-ready since Kafka 4.2) lets any number of consumers fetch from the same partition: Kafka behaving like a work queue.'},
 {a:'sp',b:'w1',m:'acquire 0–99',also:[['sp','w2','acquire 100–199'],['sp','w3','acquire 200–299']],h:'Records are acquired under a lock',p:'The broker hands each batch to one worker and locks it for the acquisition lock time (30 seconds by default). Workers scale past the partition count.'},
 {a:'w1',b:'sp',m:'ACCEPT 0–99',h:'Acknowledge each record',p:'ACCEPT: done. RELEASE: put it back for another try. REJECT: never retry. RENEW (added in 4.2): extend the lock for long-running work.'},
 {a:'w2',b:'sp',m:'RELEASE 142',h:'Released for redelivery',p:'Record 142 becomes available again and its delivery count goes up. There is no ordering guarantee in a share group, so use a consumer group when order matters.'},
 {a:'sp',b:'state',m:'acked, counts',h:'Delivery state is durable',p:'Which records are acknowledged, and how many times each was delivered, is persisted in the internal __share_group_state topic and survives broker restarts.'},
 {ph:'Failures'},
 {a:'w3',b:'sp',m:'(lock expires)',mark:{w3:'bad'},h:'A worker dies mid-batch',p:'Its locks time out and records 200–299 return to the pool for other workers. No rebalance is needed.'},
 {a:'sp',b:'dlq',m:'delivered 5 times',mark:{dlq:'warn'},h:'Poison records',p:'After the delivery count limit (5 by default) a record is archived instead of retried. Since Kafka 4.4 those records, and rejected ones, can go to a dead-letter topic (KIP-1191).'}
 ]},
kfktxn:{
 nodes:{in:{x:8,y:44,w:150,h:62,t:'orders topic',s:'input'},app:{x:220,y:44,w:170,h:62,t:'Processor',s:'read, process, write'},tc:{x:470,y:44,w:200,h:62,t:'Transaction coordinator',s:'__transaction_state'},zombie:{x:8,y:190,w:150,h:62,t:'Old instance',s:'paused, epoch 3'},out:{x:220,y:190,w:170,h:62,t:'payments topic',s:'output'},offs:{x:470,y:190,w:200,h:62,t:'__consumer_offsets',s:'input position'},rc:{x:205,y:330,w:200,h:62,t:'Downstream consumer',s:'read_committed'}},
 steps:[
 {ph:'Start'},
 {a:'app',b:'tc',m:'InitProducerId: pay-1',h:'A stable transactional.id',p:'The producer registers its transactional.id. The coordinator bumps the epoch for that id, which fences any older instance using it, and finishes or aborts whatever that instance left open.'},
 {a:'in',b:'app',m:'records 40–49',h:'Read the input',p:'The consumer side polls as usual, with auto-commit off.'},
 {ph:'One atomic unit'},
 {a:'app',b:'out',m:'10 payment records',h:'Writes are pending',p:'The output records are written to their partitions immediately, but belong to an open transaction.'},
 {a:'app',b:'offs',m:'sendOffsetsToTransaction(50)',h:'The input position joins the transaction',p:'Committing the consumer offset through the producer ties progress on the input to the output records: both happen, or neither does.'},
 {a:'app',b:'tc',m:'commitTransaction',h:'Two-phase commit',p:'The coordinator records PREPARE_COMMIT in its log, writes commit markers into every partition involved, then records COMPLETE.'},
 {a:'tc',b:'out',m:'COMMIT marker',also:[['tc','offs','COMMIT marker']],h:'Markers make it visible',p:'An abort writes ABORT markers instead, and those records are skipped by careful readers.'},
 {a:'out',b:'rc',m:'committed records only',h:'Readers must opt in',p:'With isolation.level=read_committed, a consumer reads up to the last stable offset and skips aborted records. The default is read_uncommitted, so set it on downstream consumers.'},
 {ph:'Fencing'},
 {a:'zombie',b:'out',m:'produce, epoch 3',mark:{zombie:'bad'},h:'A zombie is fenced',p:'A paused old instance wakes up after a long GC pause and tries to write. Its epoch is stale, so the broker rejects it with ProducerFencedException. Since Kafka 4.0 the epoch is bumped on every transaction (KIP-890), closing the remaining gaps.'}
 ]},
kfkstreams:{
 nodes:{in:{x:8,y:44,w:150,h:62,t:'clicks topic',s:'key = userId'},task:{x:220,y:44,w:170,h:62,t:'Stream task',s:'one per input partition'},out:{x:470,y:44,w:200,h:62,t:'clicks-per-user',s:'output topic'},store:{x:220,y:190,w:170,h:62,t:'State store',s:'RocksDB on local disk'},cl:{x:470,y:190,w:200,h:62,t:'Changelog topic',s:'compacted backup'},rep:{x:220,y:330,w:170,h:62,t:'Repartition topic',s:'when the key changes'},newi:{x:470,y:330,w:200,h:62,t:'Another instance',s:'takes over the task'}},
 steps:[
 {ph:'A stateful count'},
 {a:'in',b:'task',m:'click {user: 42}',h:'A library, not a cluster',p:'Kafka Streams runs inside your own service. The topology is split into tasks, one per input partition, spread across all running instances of the app.'},
 {a:'task',b:'store',m:'count[42] = 7',h:'State lives locally',p:'Aggregations, windows and joins keep their state in a local store, RocksDB by default, so lookups never call a remote database.'},
 {a:'store',b:'cl',m:'put 42 → 7',h:'Every update is logged',p:'Each change is also written to a compacted changelog topic. That topic is the durable copy of the store.'},
 {a:'task',b:'out',m:'user 42: 7 clicks',h:'Results go to a topic',p:'With processing.guarantee=exactly_once_v2, input offsets, changelog writes and output records commit together in one Kafka transaction.'},
 {a:'task',b:'rep',m:'selectKey(country)',h:'Re-keying costs a round trip',p:'Grouping by a different key writes through an internal repartition topic so all records for a key meet in the same task. It is a common hidden cost: check the topology description.'},
 {ph:'Failover'},
 {a:'cl',b:'newi',m:'restore the store',mark:{task:'bad'},h:'An instance dies',p:'Its tasks move to other instances, which rebuild the store from the changelog before processing. Standby replicas (num.standby.replicas) keep warm copies so this takes seconds, not minutes.'},
 {a:'newi',b:'store',m:'restored: resume',mark:{task:''},h:'Newer machinery',p:'The broker-side Streams rebalance protocol is generally available since Kafka 4.2 (with a limited feature set), and 4.4 adds transactional state stores so exactly-once failures no longer wipe a whole store.'}
 ]},
kfkconnect:{
 nodes:{db:{x:8,y:44,w:150,h:62,t:'PostgreSQL',s:'orders table, WAL'},src:{x:220,y:44,w:170,h:62,t:'Debezium source',s:'reads the WAL'},sr:{x:470,y:44,w:200,h:62,t:'Schema Registry',s:'schema ID 17'},workers:{x:8,y:190,w:150,h:62,t:'Connect cluster',s:'workers run tasks'},topic:{x:220,y:190,w:170,h:62,t:'shop.public.orders',s:'change events'},sink:{x:470,y:190,w:200,h:62,t:'Sink connector',s:'S3, JDBC, Snowflake'},dlq:{x:220,y:330,w:170,h:62,t:'Connect DLQ',s:'with error headers'},lake:{x:470,y:330,w:200,h:62,t:'Warehouse or lake',s:'Iceberg, Snowflake'}},
 steps:[
 {ph:'Change data capture in'},
 {a:'workers',b:'src',m:'start task',h:'Integration without code',p:'Connect is a cluster of workers configured with JSON over REST. Connectors are plugins: sources bring data in, sinks write it out. Configs and offsets live in internal topics.'},
 {a:'db',b:'src',m:'UPDATE orders id 1042',h:'CDC reads the transaction log',p:'Debezium reads the write-ahead log (logical replication in PostgreSQL, the binlog in MySQL, CDC tables in SQL Server), so every committed change becomes an event, with no polling and no changes to the application.'},
 {a:'src',b:'sr',m:'register schema',h:'Schemas are registered',p:'The converter registers the record schema and gets an ID back. Messages carry the ID, not the whole schema.'},
 {a:'src',b:'topic',m:'key 1042: before, after',h:'Change events keyed by primary key',p:'Each event holds the row before and after and the operation. Keying by primary key keeps changes to one row in order. The same machinery publishes transactional-outbox tables.'},
 {ph:'Out to other systems'},
 {a:'topic',b:'sink',m:'consume',h:'Sinks are consumer groups',p:'Sink tasks consume like any group, so they scale with partitions and resume from committed offsets.'},
 {a:'sr',b:'sink',m:'schema 17',h:'Compatibility is enforced',p:'BACKWARD compatibility, the default, means a new schema can read old data: add fields with defaults, never remove required ones. The registry rejects incompatible schemas when the producer registers them.'},
 {a:'sink',b:'lake',m:'upsert batch',h:'Idempotent writes',p:'Sinks upsert by key or use deterministic file names, so a restart does not create duplicates.'},
 {a:'sink',b:'dlq',m:'cannot convert record',mark:{dlq:'warn'},h:'Bad records go aside',p:'errors.tolerance=all with errors.deadletterqueue.topic.name sends records that fail conversion or transformation to a dead-letter topic with the error in its headers, instead of killing the task.'}
 ]},
kfklag:{
 nodes:{prod:{x:8,y:44,w:150,h:62,t:'Producers',s:'1,000 records/s'},part:{x:220,y:44,w:170,h:62,t:'orders partitions',s:'log end 51,200'},cons:{x:470,y:44,w:200,h:62,t:'Consumer group',s:'committed 38,900'},mon:{x:8,y:190,w:150,h:62,t:'Lag monitor',s:'end − committed'},alert:{x:220,y:190,w:170,h:62,t:'Alert',s:'lag growing 10 min'},fix:{x:470,y:190,w:200,h:62,t:'Fixes',s:'scale, batch, re-key'},hot:{x:8,y:330,w:150,h:62,t:'Hot partition',s:'one key = 40%'},slow:{x:470,y:330,w:200,h:62,t:'Slow handler',s:'one DB call per record'}},
 steps:[
 {ph:'Measure'},
 {a:'prod',b:'part',m:'produce',h:'Records keep arriving',p:'Lag is the gap between what has been written and what the group has processed.'},
 {a:'part',b:'mon',m:'log end offsets',also:[['cons','mon','committed offsets']],h:'Lag = log end offset − committed offset',p:'Measured per partition. kafka-consumer-groups.sh --describe shows it; in production export it as a metric, and track time lag too: the age of the oldest unprocessed record.'},
 {a:'mon',b:'alert',m:'lag 12,300 and rising',h:'Alert on the trend',p:'A steady lag is fine. Lag that keeps growing means consumers are slower than producers, and eventually retention will delete records nobody has read.'},
 {ph:'Diagnose'},
 {a:'alert',b:'hot',m:'only one partition behind?',mark:{hot:'warn'},h:'Skew: a hot key',p:'One key gets most of the traffic, so one partition, and therefore one consumer, does most of the work. Spread the key (add a suffix), or use a share group if ordering does not matter.'},
 {a:'alert',b:'slow',m:'every partition behind?',mark:{slow:'warn'},h:'The handler is slow',p:'Profile the processing. A synchronous database or HTTP call per record is the usual culprit: batch the writes, use async I/O, or process within a partition in parallel by key (Confluent Parallel Consumer).'},
 {a:'alert',b:'cons',m:'rebalancing again?',mark:{cons:'warn'},h:'A rebalance loop',p:'If one poll batch takes longer than max.poll.interval.ms, the consumer is removed, the group rebalances, and the cycle repeats. Lower max.poll.records or speed up processing; look for "leaving group" in the logs.'},
 {ph:'Fix'},
 {a:'fix',b:'cons',m:'consumers ≤ partitions',mark:{cons:'',hot:'',slow:''},h:'Scaling has a ceiling',p:'More consumers help only up to the partition count. Adding partitions later remaps keys to partitions, which breaks per-key ordering during the change, so size partition counts up front.'}
 ]},
nosql:{
 nodes:{app:{x:8,y:160,w:150,h:62,t:'Application',s:'one product'},sql:{x:8,y:310,w:150,h:62,t:'PostgreSQL',s:'orders and payments'},kv:{x:300,y:30,w:300,h:62,t:'Key-value: Redis, DynamoDB',s:'sessions, carts, caches'},doc:{x:300,y:130,w:300,h:62,t:'Document: MongoDB',s:'product catalogue'},wide:{x:300,y:230,w:300,h:62,t:'Wide-column: Cassandra',s:'device events by time'},graph:{x:300,y:330,w:300,h:62,t:'Graph: Neo4j',s:'recommendations'}},
 steps:[
 {ph:'Four shapes of data'},
 {a:'app',b:'kv',m:'GET cart:7731',h:'Key-value: one key, one value',p:'The simplest model: a value found by its key, and nothing else. Redis keeps everything in memory for sub-millisecond reads; DynamoDB adds a sort key so one partition can hold an ordered set of items.'},
 {a:'app',b:'doc',m:'find({sku: "B-1042"})',h:'Document: the object as it is',p:'A JSON-like document holds a whole product with its variants and specifications nested inside. Documents in one collection can have different fields, and secondary indexes let you query any of them.'},
 {a:'app',b:'wide',m:'WHERE device = 17 AND ts > ?',h:'Wide-column: writes and time ranges',p:'Rows are grouped by a partition key and sorted by clustering columns inside it, so “the last hour for device 17” is one sequential read on one node. Cassandra and ScyllaDB absorb very high write rates across data centres.'},
 {a:'app',b:'graph',m:'MATCH (p)<-[:BOUGHT]-()-[:BOUGHT]->(r)',h:'Graph: relationships first',p:'Nodes store direct pointers to their relationships, so following “people who bought this also bought” several hops deep costs per hop, not per table size. Queries that would need many self-joins in SQL stay fast.'},
 {ph:'What they trade'},
 {a:'app',b:'wide',m:'no joins, no ad-hoc queries',mark:{wide:'warn'},h:'Queries are designed up front',p:'Most NoSQL stores make you shape data around the queries you will run (the data modeling chapter shows how). A new question later often means a new table or index and a backfill. That is the price of predictable speed at scale.'},
 {a:'app',b:'doc',m:'add nodes, not bigger ones',mark:{wide:''},h:'Built to scale out',p:'They partition data by key across many machines and replicate each piece, and many let you choose per request between consistency and latency. The deep dive shows the machinery.'},
 {a:'app',b:'sql',m:'JOIN, ACID, ad-hoc SQL',mark:{sql:'lead'},h:'Relational is still the default',p:'Most systems keep a relational database as the system of record and add a NoSQL store where one workload needs it: polyglot persistence. PostgreSQL’s JSONB covers many document needs without a second database.'}
 ]},
nslsm:{
 nodes:{client:{x:8,y:44,w:150,h:62,t:'Write',s:'reading 9.7 for device 17'},log:{x:220,y:44,w:170,h:62,t:'Commit log',s:'append only'},mem:{x:470,y:44,w:200,h:62,t:'Memtable',s:'sorted, in memory'},read:{x:8,y:190,w:150,h:62,t:'Read',s:'device 17, last hour'},bloom:{x:220,y:190,w:170,h:62,t:'Bloom filters',s:'one per SSTable'},sst:{x:470,y:190,w:200,h:62,t:'SSTables',s:'immutable sorted files'},comp:{x:470,y:330,w:200,h:62,t:'Compaction',s:'merge, drop old versions'}},
 steps:[
 {ph:'Write path'},
 {a:'client',b:'log',m:'append mutation',h:'Log first',p:'Every write is appended to a commit log so it survives a crash. Sequential appends are cheap, even on slow disks.'},
 {a:'log',b:'mem',m:'insert in key order',h:'Then memory, then done',p:'The write goes into the memtable, a sorted in-memory structure, and is acknowledged. There is no read before write: updates are just newer entries, and deletes are entries called tombstones.'},
 {a:'mem',b:'sst',m:'flush when full',h:'Flush to an immutable file',p:'A full memtable is written out in one sequential pass as a sorted string table (SSTable), and its commit-log segment can be dropped. SSTables are never modified afterwards. This design is a log-structured merge tree (LSM tree).'},
 {ph:'Read path'},
 {a:'read',b:'mem',m:'newest data first',h:'Check memory',p:'The most recent writes may still be in the memtable.'},
 {a:'read',b:'bloom',m:'which files might hold it?',h:'Bloom filters skip files',p:'A partition can be spread over several SSTables. Each file has a small in-memory Bloom filter that answers “definitely not here” or “maybe”, so most files are never opened.'},
 {a:'bloom',b:'sst',m:'read 2 of 9 files',h:'Merge the versions',p:'An index points into the remaining files and, per cell, the newest timestamp wins. The more files a read has to touch, the slower it is: read amplification.'},
 {ph:'Housekeeping'},
 {a:'sst',b:'comp',m:'merge 4 small files',mark:{comp:'lead'},h:'Compaction',p:'In the background, SSTables are merged, older versions discarded and tombstones purged after gc_grace_seconds (10 days by default). Strategies trade write cost against read cost; Cassandra 5.0’s Unified Compaction Strategy adapts between them. RocksDB, ScyllaDB and HBase work the same way.'}
 ]},
nsring:{
 nodes:{client:{x:8,y:190,w:150,h:62,t:'Client',s:'consistency QUORUM'},coord:{x:220,y:190,w:170,h:62,t:'Coordinator',s:'any node'},hint:{x:220,y:330,w:170,h:62,t:'Hint store',s:'on the coordinator'},n1:{x:470,y:30,w:200,h:56,t:'Node A',s:'not a replica'},n2:{x:470,y:110,w:200,h:56,t:'Node B',s:'replica 1 of 3'},n3:{x:470,y:190,w:200,h:56,t:'Node C',s:'replica 2 of 3'},n4:{x:470,y:270,w:200,h:56,t:'Node D',s:'replica 3 of 3'},n5:{x:470,y:350,w:200,h:56,t:'Node E',s:'not a replica'}},
 steps:[
 {ph:'Where does the key live?'},
 {a:'client',b:'coord',m:'INSERT … device 17',h:'Any node can coordinate',p:'There is no leader. A token-aware driver sends the request straight to a node that holds the data, which then coordinates it.'},
 {a:'coord',b:'n2',m:'murmur3(17) → token',h:'Consistent hashing',p:'The partition key is hashed to a token on a ring. Each node owns many small token ranges (virtual nodes); the owner and the next distinct nodes around the ring, in different racks, hold the replicas. A new node takes a little range from everyone instead of half of one node.'},
 {ph:'A quorum write'},
 {a:'coord',b:'n2',m:'write',also:[['coord','n3','write'],['coord','n4','write']],h:'Send to every replica',p:'With replication factor 3, the coordinator writes to all three replicas in parallel.'},
 {a:'n2',b:'coord',m:'ack',also:[['n3','coord','ack']],mark:{n4:'bad'},h:'Two of three is enough',p:'QUORUM needs a majority: 2 of 3. Node D is down, but the write still succeeds. With consistency ONE it would need just one ack; with ALL, D would fail the write.'},
 {a:'coord',b:'hint',m:'hint for node D',h:'Hinted handoff',p:'The coordinator stores the missed write as a hint and replays it when D comes back, if that happens within max_hint_window (3 hours by default). Longer outages need repair.'},
 {ph:'A quorum read'},
 {a:'coord',b:'n3',m:'read data',also:[['coord','n2','read digest']],h:'Read two replicas',p:'A QUORUM read asks one replica for the data and another for a digest of it. Because 2 + 2 > 3, every read quorum overlaps every write quorum, so the read sees the latest quorum write. The rule is R + W > N.'},
 {a:'hint',b:'n4',m:'replay hint',mark:{n4:''},h:'Healing',p:'Hints are replayed, replicas that disagree on a read are fixed (read repair), and scheduled anti-entropy repair compares Merkle trees. Cassandra 5.0.8 can schedule that repair itself.'},
 {ph:'When last-write-wins is not enough'},
 {a:'client',b:'coord',m:'INSERT … IF NOT EXISTS',h:'Lightweight transactions',p:'Normal writes resolve conflicts by timestamp: the last write wins. Compare-and-set (IF NOT EXISTS, IF balance = …) runs Paxos on one partition and costs several round trips. Cassandra 6.0, still in pre-release, adds Accord for ACID transactions across partitions.'}
 ]},
nsmongo:{
 nodes:{oplog:{x:220,y:44,w:170,h:62,t:'Oplog',s:'capped log of changes'},s1:{x:470,y:44,w:200,h:62,t:'Secondary 1',s:'zone b'},app:{x:8,y:190,w:150,h:62,t:'Application',s:'driver'},pri:{x:220,y:190,w:170,h:62,t:'Primary',s:'accepts writes'},rpt:{x:8,y:330,w:150,h:62,t:'Report job',s:'reads from secondaries'},s2:{x:470,y:330,w:200,h:62,t:'Secondary 2',s:'zone c'}},
 steps:[
 {ph:'A majority write'},
 {a:'app',b:'pri',m:'insertOne(order)',h:'Every write goes to the primary',p:'A replica set is usually three members in three zones. The driver discovers which member is primary and sends all writes there.'},
 {a:'pri',b:'oplog',m:'oplog entry',h:'The oplog',p:'The change is recorded as an idempotent entry in the oplog, a capped collection that works like a logical write-ahead log for the whole set.'},
 {a:'s1',b:'pri',m:'tail the oplog',also:[['s2','pri','tail the oplog']],h:'Secondaries pull',p:'Each secondary tails the primary’s oplog and applies the entries in order.'},
 {a:'pri',b:'app',m:'ack, w: "majority"',h:'Acknowledged by a majority',p:'With write concern majority, the default since MongoDB 5.0, the primary waits until 2 of 3 members have the write, so it survives a failover. w: 1 is faster, but a failover can roll it back.'},
 {ph:'Reads'},
 {a:'rpt',b:'s2',m:'readPreference: secondary',h:'Reads can go to secondaries',p:'Reports can be offloaded to secondaries, which may be slightly behind. readConcern “majority” returns only data that cannot be rolled back, and causally consistent sessions let a client read its own writes.'},
 {ph:'Failover'},
 {a:'s1',b:'s2',m:'election: vote for me',mark:{pri:'bad',s1:'lead'},h:'The primary fails',p:'Members heartbeat every 2 seconds. After 10 seconds without the primary, a secondary calls an election (a Raft-like protocol) and the most up-to-date member wins, typically within about 12 seconds.'},
 {a:'app',b:'s1',m:'retry once',h:'Retryable writes',p:'Drivers retry a write once on the new primary automatically, and the server de-duplicates it. Multi-document transactions also work across a replica set or a sharded cluster, but keep them short.'}
 ]},
nsredis:{
 nodes:{ds:{x:220,y:44,w:170,h:62,t:'Data structures',s:'hash, sorted set, stream…'},aof:{x:470,y:44,w:200,h:62,t:'RDB and AOF',s:'optional persistence'},app:{x:8,y:190,w:150,h:62,t:'Application',s:'cache-aside'},redis:{x:220,y:190,w:170,h:62,t:'Redis primary',s:'everything in RAM'},rep:{x:470,y:190,w:200,h:62,t:'Replica',s:'asynchronous copy'},db:{x:220,y:330,w:170,h:62,t:'Database',s:'source of truth'},evict:{x:470,y:330,w:200,h:62,t:'Eviction',s:'at maxmemory'}},
 steps:[
 {ph:'Cache-aside'},
 {a:'app',b:'redis',m:'GET product:1042',h:'Check the cache first',p:'Commands run one at a time on an in-memory dataset, so a typical read takes well under a millisecond.'},
 {a:'redis',b:'app',m:'(nil): a miss',h:'A miss',p:'The key is not there: first request, expired, or evicted.'},
 {a:'app',b:'db',m:'SELECT … WHERE id = 1042',h:'Go to the database',p:'The database stays the source of truth; the cache only holds copies.'},
 {a:'app',b:'redis',m:'SET product:1042 … EX 300',h:'Fill the cache with a TTL',p:'The TTL bounds how stale an entry can get. On updates, write the database and then delete the key. Add random jitter to TTLs so keys do not expire together, and let only one request rebuild a hot key, to avoid a stampede.'},
 {ph:'More than a cache'},
 {a:'redis',b:'ds',m:'ZINCRBY leaderboard 10 u42',h:'Data structures with atomic commands',p:'Hashes, lists, sets, sorted sets and streams, and since Redis 8 also JSON, time series, probabilistic structures and vector sets. Rate limiters, leaderboards, queues and locks are a few atomic commands each.'},
 {ph:'Durability and memory'},
 {a:'redis',b:'aof',m:'fsync every second',h:'Persistence is optional',p:'RDB snapshots and an append-only file (appendfsync everysec) let a restart reload the data, losing at most about a second of writes. Pure caches often turn persistence off.'},
 {a:'redis',b:'rep',m:'replication stream',h:'Asynchronous replicas',p:'Replicas get a stream of changes asynchronously. Sentinel, or Redis Cluster with its 16,384 hash slots, promotes a replica when the primary fails, and the last few writes can be lost.'},
 {a:'redis',b:'evict',m:'maxmemory reached',mark:{evict:'warn'},h:'When memory runs out',p:'The eviction policy decides. allkeys-lru or allkeys-lfu suit caches; noeviction, the default, suits data you cannot lose and makes writes fail instead.'}
 ]},
dsscale:{
 nodes:{user:{x:8,y:44,w:150,h:62,t:'Users',s:'browser and mobile'},lb:{x:220,y:44,w:170,h:62,t:'Load balancer',s:'TLS, health checks'},cache:{x:470,y:44,w:200,h:62,t:'Cache',s:'Redis or Valkey'},cdn:{x:8,y:190,w:150,h:62,t:'CDN',s:'edge caches'},apps:{x:220,y:190,w:170,h:62,t:'App servers × N',s:'stateless, autoscaled'},db:{x:470,y:190,w:200,h:62,t:'Primary database',s:'all writes'},queue:{x:8,y:330,w:150,h:62,t:'Queue',s:'emails, thumbnails'},worker:{x:220,y:330,w:170,h:62,t:'Workers',s:'scale on queue depth'},replica:{x:470,y:330,w:200,h:62,t:'Read replicas',s:'slightly behind'}},
 steps:[
 {ph:'One request through a scaled-out service'},
 {a:'user',b:'cdn',m:'GET /app.js',h:'Static content from the edge',p:'A CDN serves images, scripts and cacheable pages from a location near the user. Much of the traffic never reaches your servers.'},
 {a:'user',b:'lb',m:'GET /api/orders',h:'A load balancer spreads requests',p:'It terminates TLS and sends each request to a healthy server (round robin, least outstanding requests). Health checks take failing servers out of rotation within seconds.'},
 {a:'lb',b:'apps',m:'to server 3 of 8',h:'Stateless servers scale horizontally',p:'No session state lives on a server: it is in a signed token or a shared store. Any server can take any request, so the group autoscales on CPU or request rate, and losing a server loses nothing.'},
 {a:'apps',b:'cache',m:'GET orders:u42',h:'Cache the hot reads',p:'A small set of keys usually gets most reads. A cache in front of the database cuts latency and load; staleness is bounded by TTLs and invalidation.'},
 {a:'apps',b:'replica',m:'SELECT … (cache miss)',h:'Scale reads with replicas',p:'Read replicas take read traffic. They lag slightly, so a user who just wrote something should read it from the primary (read-your-writes).'},
 {a:'apps',b:'db',m:'INSERT order',h:'Writes go to one primary',p:'When one primary cannot take the write load or the data size, the next step is sharding (database series, chapter 8).'},
 {ph:'Slow work off the request path'},
 {a:'apps',b:'queue',m:'enqueue: send receipt',h:'Defer what can wait',p:'Emails, image processing and reports go on a queue (messaging series) and the request returns at once.'},
 {a:'queue',b:'worker',m:'next job',h:'Workers scale separately',p:'Workers pull jobs at their own pace and scale on queue depth, so a burst of uploads never slows the API.'}
 ]},
dsraft:{
 nodes:{client:{x:8,y:190,w:150,h:62,t:'Client',s:'SET x = 5'},n1:{x:220,y:190,w:170,h:62,t:'Node 1',s:'leader, term 4'},sm:{x:220,y:330,w:170,h:62,t:'State machine',s:'applies committed entries'},n2:{x:470,y:44,w:200,h:56,t:'Node 2',s:'follower'},n3:{x:470,y:130,w:200,h:56,t:'Node 3',s:'follower'},n4:{x:470,y:216,w:200,h:56,t:'Node 4',s:'follower'},n5:{x:470,y:302,w:200,h:56,t:'Node 5',s:'follower'}},
 init:{n1:'lead'},
 steps:[
 {ph:'Log replication'},
 {a:'client',b:'n1',m:'SET x = 5',h:'Only the leader accepts writes',p:'Raft keeps a replicated log on an odd number of servers, usually 3 or 5. Clients send commands to the leader; followers redirect them.'},
 {a:'n1',b:'n2',m:'AppendEntries #7',also:[['n1','n3','AppendEntries #7'],['n1','n4','AppendEntries #7'],['n1','n5','AppendEntries #7']],h:'Replicate the entry',p:'The leader appends the command to its own log and sends it to every follower, together with its term and the previous entry, so a follower can detect a gap.'},
 {a:'n2',b:'n1',m:'success',also:[['n3','n1','success']],h:'A majority commits it',p:'With five nodes, three copies (the leader plus two followers) are a majority. The entry is now committed: it survives any two failures.'},
 {a:'n1',b:'sm',m:'apply entry 7',h:'Apply in log order',p:'Every node applies committed entries to its state machine in the same order, so all copies end in the same state.'},
 {a:'n1',b:'client',m:'OK',h:'Then reply',p:'The client hears success only after the commit. That is why consensus writes cost at least one round trip to a majority.'},
 {ph:'Leader failure'},
 {a:'n2',b:'n3',m:'RequestVote, term 5',also:[['n2','n4','RequestVote, term 5']],mark:{n1:'bad',n2:'warn'},h:'An election',p:'Followers expect regular heartbeats. The one whose randomized timeout runs out first becomes a candidate, increments the term and asks for votes. Nodes vote only for a candidate whose log is at least as up to date as their own.'},
 {a:'n3',b:'n2',m:'vote granted',also:[['n4','n2','vote granted']],mark:{n2:'lead'},h:'A majority wins',p:'With three of five votes, node 2 leads term 5, and it already holds every committed entry. If node 1 returns, it sees the higher term and steps down.'},
 {ph:'Network partitions'},
 {a:'n4',b:'n5',m:'network partition',mark:{n5:'off'},h:'A minority cannot make progress',p:'Nodes cut off in a minority cannot elect a leader or commit, so they cannot diverge: Raft chooses consistency over availability. etcd, Consul, Kafka’s KRaft and CockroachDB use Raft; ZooKeeper uses the similar Zab.'}
 ]},
dsresil:{
 nodes:{bulk:{x:220,y:44,w:170,h:62,t:'Bulkheads',s:'one pool per dependency'},pay:{x:470,y:44,w:200,h:62,t:'Payments API',s:'healthy'},client:{x:8,y:190,w:150,h:62,t:'Checkout service',s:'calls dependencies'},retry:{x:220,y:190,w:170,h:62,t:'Timeout and retry',s:'backoff with jitter'},rec:{x:470,y:190,w:200,h:62,t:'Recommendations',s:'normally 50 ms'},cb:{x:220,y:330,w:170,h:62,t:'Circuit breaker',s:'closed'},fb:{x:470,y:330,w:200,h:62,t:'Fallback',s:'popular items list'}},
 steps:[
 {ph:'Defaults that prevent outages'},
 {a:'client',b:'bulk',m:'payments 20, recs 10',h:'Bulkheads',p:'Give each dependency its own connection pool or concurrency limit. A slow dependency can then exhaust only its own slots, never the ones payments needs.'},
 {a:'bulk',b:'pay',m:'POST /charge, timeout 800 ms',h:'A timeout on every call',p:'Without one, a hung dependency holds a thread and a connection for ever, and enough of them take the caller down too. Derive timeouts from the user-facing deadline and pass the remaining budget downstream.'},
 {ph:'A dependency degrades'},
 {a:'client',b:'retry',m:'GET /recs',h:'Policies wrap each call',p:'Libraries such as Resilience4j (Java) and Polly (.NET), or a service mesh, apply the same policies to every outbound call.'},
 {a:'retry',b:'rec',m:'no answer in 300 ms',mark:{rec:'bad'},h:'The timeout cuts it short',p:'Recommendations suddenly takes seconds. Each call is abandoned after 300 ms instead of piling up.'},
 {a:'retry',b:'rec',m:'retry after 200 ms ± jitter',h:'Retry, carefully',p:'Retry only transient errors and only idempotent calls (or calls with an idempotency key), a few times, with exponential backoff and random jitter so clients do not retry in lockstep. A retry budget, such as 10% of traffic, prevents retry storms that keep a struggling service down.'},
 {a:'client',b:'cb',m:'error rate 60%',mark:{cb:'bad'},h:'The circuit opens',p:'Once failures cross a threshold, the breaker opens: calls fail immediately for a cool-down period, without touching the dependency, which gets room to recover.'},
 {a:'cb',b:'fb',m:'serve popular items',h:'Degrade gracefully',p:'Show a generic list instead of personalised recommendations. A partial page beats an error page, and checkout keeps working.'},
 {a:'cb',b:'rec',m:'half-open: one trial call',mark:{cb:'',rec:''},h:'Half-open, then closed',p:'After the cool-down a few trial calls are let through. If they succeed the breaker closes again; if not, it reopens.'}
 ]},
dsrate:{
 nodes:{clients:{x:8,y:44,w:150,h:62,t:'Clients',s:'API key k_93'},redis:{x:220,y:44,w:170,h:62,t:'Redis',s:'token buckets'},gw:{x:220,y:190,w:170,h:62,t:'API gateway',s:'rate limiter'},svc:{x:470,y:190,w:200,h:62,t:'Orders service',s:'about 2,000 req/s'},bot:{x:8,y:330,w:150,h:62,t:'Runaway script',s:'1,000 req/s'},shed:{x:470,y:330,w:200,h:62,t:'Load shedder',s:'low priority first'}},
 steps:[
 {ph:'A token bucket per client'},
 {a:'clients',b:'gw',m:'POST /orders',h:'Every request passes the limiter',p:'Limits sit at the edge, in the gateway or a sidecar, before any expensive work.'},
 {a:'gw',b:'redis',m:'take 1 token for k_93',h:'Token bucket',p:'Each key has a bucket holding up to 100 tokens, refilled at 10 per second (sample values). A request spends one token, so short bursts are allowed but the long-run rate is capped. Running the check as one atomic Lua script in Redis shares the limit across every gateway instance.'},
 {a:'redis',b:'gw',m:'allowed, 63 left',h:'Allowed',p:'Responses can carry the remaining quota in RateLimit headers so well-behaved clients slow down before they hit the limit.'},
 {a:'gw',b:'svc',m:'forward',h:'Through to the service',p:'The service only ever sees traffic within each client’s allowance.'},
 {ph:'A runaway client'},
 {a:'bot',b:'gw',m:'1,000 requests/s',mark:{bot:'bad'},h:'One client floods',p:'A buggy retry loop or a scraper sends far more than its share.'},
 {a:'gw',b:'bot',m:'429, Retry-After: 2',h:'Rejected cheaply at the edge',p:'Its bucket is empty, so requests are refused with 429 Too Many Requests before they reach the service. Other clients are unaffected because limits are per key.'},
 {ph:'Protecting the service itself'},
 {a:'svc',b:'shed',m:'queue full, p99 rising',mark:{shed:'warn'},h:'Load shedding',p:'Per-client limits do not cap total load. When its queues fill, the service rejects low-priority work (batch jobs, prefetches) first with 503, keeping checkout fast. Rejecting early is far cheaper than timing out late.'}
 ]},
lbalgo:{
 nodes:{clients:{x:8,y:190,w:150,h:62,t:'Requests',s:'1, 2, 3, 4 …'},lb:{x:220,y:190,w:170,h:62,t:'Load balancer',s:'picks a server'},s1:{x:470,y:44,w:200,h:56,t:'Server A',s:'4 vCPU'},s2:{x:470,y:130,w:200,h:56,t:'Server B',s:'4 vCPU'},s3:{x:470,y:216,w:200,h:56,t:'Server C',s:'8 vCPU, weight 2'},s4:{x:470,y:302,w:200,h:56,t:'Server D',s:'4 vCPU'}},
 steps:[
 {ph:'Taking turns'},
 {a:'clients',b:'lb',m:'requests 1, 2, 3, 4',h:'Requests arrive',p:'The load balancer has to choose a server for every request (or, at Layer 4, every connection). The algorithm is that choice.'},
 {a:'lb',b:'s1',m:'1',also:[['lb','s2','2'],['lb','s3','3'],['lb','s4','4']],h:'Round robin',p:'Each server gets the next request in turn. Simple, stateless and fair when servers are identical and requests cost about the same. It is the default in NGINX and many other load balancers.'},
 {a:'lb',b:'s3',m:'5 and 6: weight 2',h:'Weighted round robin',p:'A server with twice the capacity gets twice the turns. Weights are also how a canary gets exactly 5% of traffic.'},
 {ph:'Following the real load'},
 {a:'lb',b:'s1',m:'request 7',mark:{s2:'warn'},h:'Least connections',p:'Round robin ignores that some requests take 10 ms and others 10 seconds, so server B has piled up nine slow ones. Sending each request to the server with the fewest in flight adapts to slow requests and slow servers. AWS calls it least outstanding requests.'},
 {a:'lb',b:'s3',m:'sample 2, take the idler',h:'Power of two choices',p:'With many load balancers, each sees only part of the picture, and all of them may rush to the same “least loaded” server. Picking two servers at random and taking the less busy one is almost as good and avoids that herding. Envoy’s least-request policy works this way.'},
 {ph:'Affinity'},
 {a:'lb',b:'s4',m:'hash(user 42) → D',mark:{s2:'',s4:'lead'},h:'Hashing: same key, same server',p:'Hashing a key (client IP, user ID, URL) sends that key to the same server every time, which helps local caches. Plain hash-modulo remaps almost every key when a server is added; consistent hashing (ring hash, Maglev) moves only about 1/N of them.'},
 {a:'s4',b:'lb',m:'D dies: its sessions vanish',mark:{s4:'bad'},h:'The price of stickiness',p:'Sticky sessions, where a cookie pins a user to one server, make load uneven and lose that server’s in-memory state when it fails or is redeployed. Keep servers stateless and use affinity only for cache locality.'}
 ]},
lbl4l7:{
 nodes:{l4:{x:220,y:44,w:170,h:62,t:'Layer 4 balancer',s:'TCP/UDP, e.g. AWS NLB'},tcpb:{x:470,y:44,w:200,h:62,t:'Backend pool',s:'terminates TLS itself'},client:{x:8,y:190,w:150,h:62,t:'Client',s:'HTTPS'},api:{x:470,y:190,w:200,h:62,t:'API pool',s:'/api/*'},l7:{x:220,y:330,w:170,h:62,t:'Layer 7 balancer',s:'HTTP, e.g. AWS ALB'},web:{x:470,y:330,w:200,h:62,t:'Web pool',s:'everything else'}},
 steps:[
 {ph:'Layer 4: connections'},
 {a:'client',b:'l4',m:'TCP SYN to port 443',h:'Layer 4 sees addresses and ports',p:'It balances connections, not requests: it chooses a backend per TCP connection or UDP flow and passes bytes through, usually without decrypting. Very fast, handles millions of connections, offers static IPs and can preserve the client’s IP address.'},
 {a:'l4',b:'tcpb',m:'whole connection → backend 2',h:'One connection, one backend',p:'Every request on that connection lands on the same backend, so long-lived HTTP/2 or gRPC connections can leave load uneven. The right choice for non-HTTP protocols, databases, MQTT, game servers, or when backends must terminate TLS themselves.'},
 {ph:'Layer 7: requests'},
 {a:'client',b:'l7',m:'GET /api/orders, Host: shop.example',h:'Layer 7 terminates TLS and reads HTTP',p:'It decrypts, parses each request, and balances requests individually, including the many streams inside one HTTP/2 connection.'},
 {a:'l7',b:'api',m:'path /api/* → API pool',h:'Content-based routing',p:'It can route by host, path, header or method, add X-Forwarded-For so backends know the client, and apply WAF rules, authentication, rate limits, retries and compression. API gateways, Kubernetes ingress controllers and service meshes are all Layer 7 proxies.'},
 {a:'l7',b:'web',m:'everything else → web pool',h:'One entry point, many services',p:'The price is more CPU and latency per request, and the proxy must understand the protocol. Large systems often put a Layer 4 balancer in front of a fleet of Layer 7 proxies.'}
 ]},
lbhealth:{
 nodes:{a:{x:470,y:44,w:200,h:62,t:'Server A',s:'healthy'},users:{x:8,y:190,w:150,h:62,t:'Users',s:'steady traffic'},lb:{x:220,y:190,w:170,h:62,t:'Load balancer',s:'target group of 3'},b:{x:470,y:190,w:200,h:62,t:'Server B',s:'version 1.4'},deploy:{x:8,y:330,w:150,h:62,t:'Deployment',s:'replacing B'},c:{x:470,y:330,w:200,h:62,t:'Server C',s:'version 1.5, cold'}},
 init:{c:'off'},
 steps:[
 {ph:'Health checks'},
 {a:'users',b:'lb',m:'requests',h:'Traffic flows to every healthy target',p:'The load balancer only sends traffic to targets it currently believes are healthy.'},
 {a:'lb',b:'a',m:'GET /healthz',also:[['lb','b','GET /healthz']],h:'Active health checks',p:'The balancer probes each target on an interval. Keep the endpoint cheap and honest: it should fail when this server cannot serve, but not when one shared dependency is slow, or a single database hiccup removes every server at once.'},
 {a:'b',b:'lb',m:'503, 503',mark:{b:'bad'},h:'Out after N failures',p:'After a threshold of failed checks the target leaves rotation; after enough successes it returns. Low thresholds detect failures fast but flap; AWS target groups default to 2 failures out and 5 successes back in.'},
 {a:'lb',b:'a',m:'B’s share moves to A',h:'Passive checks and outlier detection',p:'Proxies such as Envoy also watch real responses and temporarily eject a host that returns several 5xx errors in a row, catching failures the health endpoint misses.'},
 {ph:'Deploying without dropping requests'},
 {a:'deploy',b:'lb',m:'deregister B',h:'Connection draining',p:'Before stopping a server, deregister it. The balancer sends it nothing new but lets requests in flight finish within the deregistration delay (300 seconds by default on AWS; often lowered to 30). The app should also finish work on SIGTERM before exiting.'},
 {a:'deploy',b:'c',m:'start version 1.5',mark:{c:'warn',b:'off'},h:'A new server starts cold',p:'Its caches are empty, connection pools are not yet open and the JIT has not warmed up, so its first requests are slow.'},
 {a:'lb',b:'c',m:'slow start: 10% → 100%',mark:{c:''},h:'Slow start',p:'Instead of handing the new target its full share at once, the balancer ramps its traffic up over a configured period. ALB, Envoy and NGINX Plus support this.'}
 ]},
lbglobal:{
 nodes:{dns:{x:220,y:44,w:170,h:62,t:'GeoDNS',s:'e.g. Route 53, latency'},eu:{x:470,y:44,w:200,h:62,t:'eu-west region',s:'nearest to Paris'},user:{x:8,y:190,w:150,h:62,t:'User in Paris',s:'shop.example'},us:{x:470,y:190,w:200,h:62,t:'us-east region',s:'next best'},anycast:{x:220,y:330,w:170,h:62,t:'Anycast address',s:'203.0.113.10'},pop:{x:470,y:330,w:200,h:62,t:'Nearest edge site',s:'chosen by BGP'}},
 steps:[
 {ph:'DNS-based global load balancing'},
 {a:'user',b:'dns',m:'where is shop.example?',h:'DNS answers by location',p:'Global server load balancing at the DNS layer returns a different address depending on where the resolver is and which regions are healthy: by latency, geography or weights.'},
 {a:'dns',b:'eu',m:'answer: eu-west, TTL 60',h:'The nearest healthy region',p:'The user connects to the region that answers fastest for them.'},
 {a:'eu',b:'dns',m:'health check failing',mark:{eu:'bad'},h:'A region fails',p:'The DNS service stops handing out the failed region’s address.'},
 {a:'dns',b:'us',m:'answer: us-east',h:'Failover, eventually',p:'Clients that cached the old answer keep trying it until the TTL expires, and some resolvers hold on longer, so DNS failover takes from seconds to minutes. Keep TTLs short, around 60 seconds, for records that must fail over.'},
 {ph:'Anycast'},
 {a:'user',b:'anycast',m:'connect 203.0.113.10',h:'One address announced from everywhere',p:'With anycast, the same IP address is announced over BGP from many sites, and internet routing delivers each user to the nearest one. CDNs, public DNS resolvers, Cloudflare and AWS Global Accelerator use it.'},
 {a:'anycast',b:'pop',m:'routed to the nearest site',h:'Failover at the network layer',p:'If a site withdraws its route, traffic shifts to the next nearest within seconds, with no DNS caches in the way. Long-lived connections can break when routes change, which is why anycast suits short requests and edge proxies best.'}
 ]},
clayers:{
 nodes:{browser:{x:8,y:44,w:150,h:62,t:'Browser cache',s:'private, per user'},cdn:{x:220,y:44,w:170,h:62,t:'CDN edge',s:'shared, near users'},app:{x:470,y:44,w:200,h:62,t:'App server',s:'in-process cache'},user:{x:8,y:190,w:150,h:62,t:'User',s:'GET /product/1042'},dist:{x:470,y:190,w:200,h:62,t:'Distributed cache',s:'Redis or Valkey'},db:{x:470,y:330,w:200,h:62,t:'Database',s:'buffer pool'}},
 steps:[
 {ph:'Every layer can answer'},
 {a:'user',b:'browser',m:'have I got a fresh copy?',h:'The browser',p:'Cache-Control: max-age=60 lets the browser reuse a response without asking. An ETag lets it revalidate cheaply: the server replies 304 Not Modified with no body.'},
 {a:'browser',b:'cdn',m:'GET /product/1042',h:'The CDN',p:'Shared by everyone near that edge. s-maxage, stale-while-revalidate and tagged purges control it. Never cache personalised responses here unless the cache key varies on the right header.'},
 {a:'cdn',b:'app',m:'miss: to the origin',h:'In-process cache',p:'A small map inside the service (Caffeine in Java, MemoryCache in .NET) answers in nanoseconds. Each instance has its own copy, so keep TTLs short or broadcast invalidations.'},
 {a:'app',b:'dist',m:'GET product:1042',h:'Distributed cache',p:'Shared by all instances, sub-millisecond over the network, and it survives deploys. The rest of this page is mostly about this layer.'},
 {a:'dist',b:'db',m:'miss: SELECT …',h:'The database',p:'Even the database caches, keeping hot pages in its buffer pool. A request that misses every layer is the expensive one.'},
 {ph:'Is it worth it?'},
 {a:'dist',b:'app',m:'hit ratio 96%',h:'Measure the hit ratio',p:'A cache layer earns its place only if its hit ratio pays for the staleness and complexity it adds. Track hits, misses, evictions and memory per layer.'}
 ]},
cread:{
 nodes:{lib:{x:470,y:44,w:200,h:62,t:'Read-through loader',s:'inside the cache library'},app:{x:8,y:190,w:150,h:62,t:'Application',s:'needs user 42'},cache:{x:220,y:190,w:170,h:62,t:'Cache',s:'user:42'},refresh:{x:220,y:330,w:170,h:62,t:'Refresh-ahead',s:'background reloads'},db:{x:470,y:330,w:200,h:62,t:'Database',s:'source of truth'}},
 steps:[
 {ph:'Cache-aside (lazy loading)'},
 {a:'app',b:'cache',m:'GET user:42',h:'The application checks the cache',p:'In cache-aside the application owns the logic: check the cache, and on a miss load from the database and fill the cache. It is the most common pattern.'},
 {a:'cache',b:'app',m:'miss',h:'A miss',p:'Only data that is actually requested ends up cached.'},
 {a:'app',b:'db',m:'SELECT … WHERE id = 42',h:'Load from the database',p:'If the cache is down, the application still works, just more slowly.'},
 {a:'app',b:'cache',m:'SET user:42 EX 600',h:'Fill it on the way back',p:'Always with a TTL, so nothing stays stale for ever.'},
 {ph:'Read-through'},
 {a:'app',b:'cache',m:'cache.get(42)',h:'The cache loads itself',p:'With read-through, the application only talks to the cache. On a miss, a loader configured in the cache library fetches the value. The code is cleaner, and concurrent misses for one key are merged into one load.'},
 {a:'cache',b:'lib',m:'miss → loader',h:'The loader runs',p:'Caffeine’s LoadingCache, Spring’s @Cacheable and many cache providers work this way.'},
 {a:'lib',b:'db',m:'SELECT …',h:'Loaded once, shared by all waiters',p:'The value is stored and returned to every caller that was waiting for it.'},
 {ph:'Refresh-ahead'},
 {a:'refresh',b:'db',m:'reload at 80% of TTL',h:'Refresh before expiry',p:'Popular keys are reloaded in the background before they expire, so readers never hit a miss. Wasteful for keys nobody reads again, so it suits a known hot set.'}
 ]},
cwrite:{
 nodes:{buf:{x:470,y:44,w:200,h:62,t:'Write buffer',s:'dirty keys, flushed later'},app:{x:8,y:190,w:150,h:62,t:'Application',s:'saves data'},cache:{x:220,y:190,w:170,h:62,t:'Cache',s:'between app and DB'},db:{x:470,y:330,w:200,h:62,t:'Database',s:'source of truth'}},
 steps:[
 {ph:'Write-through'},
 {a:'app',b:'cache',m:'save order 9',h:'Write to the cache…',p:'With write-through, every write goes to the cache first.'},
 {a:'cache',b:'db',m:'INSERT, synchronously',h:'…which writes to the database before replying',p:'Cache and database stay in step, and a read right after a write is a hit. The costs: every write pays both latencies, and data nobody reads still fills the cache.'},
 {ph:'Write-behind (write-back)'},
 {a:'app',b:'cache',m:'views:1042 + 1',h:'Acknowledge immediately',p:'With write-behind, the cache acknowledges at once and remembers the key as dirty.'},
 {a:'cache',b:'buf',m:'dirty: views:1042',h:'Collect and coalesce',p:'A thousand increments to one counter become one database update.'},
 {a:'buf',b:'db',m:'batch UPDATE every 5 s',mark:{buf:'warn'},h:'Fast, but risky',p:'Writes are very fast and the database load drops sharply. If the cache node dies before flushing, those writes are gone, so write-behind suits counters, metrics and activity data, not payments or orders.'},
 {ph:'Write-around'},
 {a:'app',b:'db',m:'INSERT audit row',mark:{buf:''},h:'Skip the cache',p:'With write-around, writes go straight to the database and the cache fills only on reads. Good for data written once and seldom read back, such as logs and audit trails.'},
 {a:'app',b:'cache',m:'DEL order:9',h:'Invalidate on write',p:'The usual production combination is cache-aside reads plus write-around writes plus deleting the affected key after the database commit. Deleting is safer than updating the cached value: two concurrent updates can land in the wrong order, but a delete simply forces a fresh load.'}
 ]},
cinval:{
 nodes:{w:{x:8,y:44,w:150,h:62,t:'Writer',s:'updates the price'},db:{x:220,y:44,w:170,h:62,t:'Database',s:'products table'},cdc:{x:470,y:44,w:200,h:62,t:'Change stream',s:'Debezium, binlog, WAL'},inv:{x:470,y:190,w:200,h:62,t:'Invalidator',s:'deletes affected keys'},r:{x:8,y:330,w:150,h:62,t:'Reader',s:'a slow request'},cache:{x:470,y:330,w:200,h:62,t:'Cache',s:'product:1042'}},
 steps:[
 {ph:'The classic race'},
 {a:'r',b:'cache',m:'GET product:1042',h:'A reader misses',p:'The key has just expired.'},
 {a:'r',b:'db',m:'SELECT price → $20',h:'It reads the old price',p:'Then the reader is delayed: a GC pause, a slow network, a busy thread.'},
 {a:'w',b:'db',m:'UPDATE price = $25',h:'Meanwhile a writer updates the price',p:'The database now says $25.'},
 {a:'w',b:'cache',m:'DEL product:1042',h:'…and invalidates the key',p:'Exactly what cache-aside says to do.'},
 {a:'r',b:'cache',m:'SET product:1042 = $20',mark:{cache:'bad'},h:'The stale value lands last',p:'The slow reader now writes the old price into the cache, where it stays until the TTL expires. Deleting instead of updating makes this rare, not impossible.'},
 {ph:'Defences'},
 {a:'w',b:'cache',m:'delete again after 1 s',h:'TTLs, delayed deletes and versions',p:'Always set a TTL so any stale entry eventually dies. Some teams delete a second time shortly after the write. Storing the row version with the value and refusing to overwrite a newer version (compare-and-set, or memcached-style leases) closes the race properly.'},
 {a:'db',b:'cdc',m:'price changed for 1042',h:'Invalidate from the change log',p:'Instead of every code path remembering to invalidate, a change-data-capture pipeline reads the database log and invalidates affected keys. It even covers fixes made by hand in SQL.'},
 {a:'cdc',b:'inv',m:'product 1042 updated',h:'Map rows to keys',p:'One row can feed several cached views (product page, category list, search results), so the invalidator knows which keys each table affects.'},
 {a:'inv',b:'cache',m:'DEL product:1042',mark:{cache:''},h:'Consistent, eventually',p:'The cache converges within moments of every committed change. Remember Phil Karlton’s line: there are only two hard things in computer science, cache invalidation and naming things.'}
 ]},
cstampede:{
 nodes:{local:{x:8,y:44,w:150,h:62,t:'Local L1 cache',s:'in each instance'},cache:{x:220,y:44,w:170,h:62,t:'Cache',s:'home:feed'},early:{x:470,y:44,w:200,h:62,t:'Early refresh',s:'probabilistic'},users:{x:8,y:190,w:150,h:62,t:'App instances',s:'10,000 req/s, one key'},lock:{x:470,y:190,w:200,h:62,t:'Single flight',s:'one rebuild per key'},db:{x:220,y:330,w:170,h:62,t:'Database',s:'one expensive query'}},
 steps:[
 {ph:'The stampede'},
 {a:'users',b:'cache',m:'GET home:feed',mark:{cache:'warn'},h:'A hot key expires',p:'Thousands of requests per second read the same key. The moment it expires, they all miss together.'},
 {a:'users',b:'db',m:'500 identical queries',mark:{db:'bad'},h:'Everyone goes to the database',p:'Each miss runs the same expensive query. The database slows, requests time out and retry, and the cache never gets refilled: a cache stampede, also called a thundering herd or dog-piling.'},
 {ph:'Defences'},
 {a:'users',b:'lock',m:'SET lock:home:feed NX PX 5000',mark:{db:''},h:'Let one request rebuild',p:'Request coalescing, or single flight: the first miss takes a short lock and rebuilds the value; the others wait briefly or are served the old value. A loading cache does this automatically within one process.'},
 {a:'lock',b:'db',m:'one query',h:'One query instead of 500',p:'The database sees a single rebuild per key.'},
 {a:'lock',b:'cache',m:'SET home:feed EX 300 ± 30',mark:{cache:''},h:'Jitter the TTLs',p:'Randomising expiry times stops keys written together from expiring together.'},
 {a:'early',b:'cache',m:'refresh before expiry',h:'Probabilistic early expiration',p:'Each reader refreshes the value early with a probability that rises as expiry approaches, so usually one reader refreshes before anyone sees a miss (the XFetch method). Serving stale-while-revalidate is the HTTP version of the same idea.'},
 {ph:'Hot keys'},
 {a:'cache',b:'local',m:'copy for 1 s per instance',h:'A tiny local cache',p:'One key at very high rates can saturate a single cache node. A short-lived in-process copy, or several replicas of the key under different names (home:feed#1 … #8), spreads the load.'}
 ]},
npjourney:{
 nodes:{cache:{x:8,y:44,w:150,h:62,t:'Local DNS cache',s:'browser and OS'},resolver:{x:220,y:44,w:170,h:62,t:'DNS resolver',s:'ISP, 1.1.1.1, 8.8.8.8'},browser:{x:8,y:190,w:150,h:62,t:'Browser',s:'https://shop.example'},server:{x:470,y:190,w:200,h:62,t:'shop.example',s:'203.0.113.20, port 443'},router:{x:220,y:330,w:170,h:62,t:'Routers',s:'hop by hop'}},
 steps:[
 {ph:'Find the address: DNS'},
 {a:'browser',b:'cache',m:'shop.example?',h:'Check the caches',p:'The browser and the operating system remember recent answers until their time-to-live (TTL) runs out.'},
 {a:'browser',b:'resolver',m:'A and AAAA? shop.example',h:'Ask a resolver',p:'On a miss, the device asks a recursive resolver, usually over UDP port 53 or encrypted DNS. The answer comes back: 203.0.113.20. Chapter 4 follows the resolver’s side.'},
 {ph:'Get packets there: IP'},
 {a:'browser',b:'router',m:'packet for 203.0.113.20',h:'IP routes packets hop by hop',p:'Everything is sent as IP packets carrying a source and destination address. Each router looks only at the destination and forwards the packet one hop closer; none knows the whole path.'},
 {a:'router',b:'server',m:'delivered, TTL 52',h:'Best effort',p:'IP can drop, duplicate or reorder packets. Making delivery reliable is the next layer’s job.'},
 {ph:'Open a reliable, private channel: TCP and TLS'},
 {a:'browser',b:'server',m:'TCP SYN',h:'TCP handshake',p:'SYN, SYN-ACK, ACK: one round trip to set up a reliable, ordered byte stream. With HTTP/3, QUIC over UDP replaces TCP and merges this step with the next.'},
 {a:'browser',b:'server',m:'TLS ClientHello',h:'TLS handshake',p:'In TLS 1.3, one more round trip agrees encryption keys, and a certificate proves this really is shop.example.'},
 {ph:'Talk: HTTP'},
 {a:'browser',b:'server',m:'GET / HTTP/2',h:'The HTTP request',p:'A method, a path and headers such as Host, Cookie and Accept, all inside the encrypted connection.'},
 {a:'server',b:'browser',m:'200 OK, text/html',h:'The response',p:'A status code, headers and a body. The browser parses the HTML and requests the stylesheets, scripts and images it references, reusing the same connection.'}
 ]},
npip:{
 nodes:{dhcp:{x:8,y:44,w:150,h:62,t:'DHCP server',s:'in the home router'},isp:{x:470,y:44,w:200,h:62,t:'ISP router',s:'routing table'},laptop:{x:8,y:190,w:150,h:62,t:'Laptop',s:'192.168.1.20'},nat:{x:220,y:190,w:170,h:62,t:'Home router',s:'NAT, public 198.51.100.7'},core:{x:470,y:190,w:200,h:62,t:'Internet core',s:'routes learned by BGP'},dc:{x:470,y:330,w:200,h:62,t:'Data-centre edge',s:'owns 203.0.113.0/24'}},
 steps:[
 {ph:'Joining a network'},
 {a:'dhcp',b:'laptop',m:'you are 192.168.1.20/24',h:'DHCP hands out addresses',p:'When a device joins a network, DHCP gives it an IP address, a subnet mask, a default gateway and DNS servers.'},
 {a:'laptop',b:'nat',m:'to 203.0.113.20: not local',h:'Local or remote?',p:'The laptop compares the destination with its own subnet, 192.168.1.0/24. It is outside, so the packet goes to the default gateway. On the local network, ARP finds the gateway’s hardware (MAC) address.'},
 {ph:'Out to the internet'},
 {a:'nat',b:'isp',m:'source → 198.51.100.7:40211',h:'Network address translation',p:'Private ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) are not routed on the internet. The router rewrites the source to its one public address and a port, and remembers the mapping.'},
 {a:'isp',b:'core',m:'longest prefix match',h:'Routing tables',p:'Each router chooses the most specific route that matches the destination and forwards the packet. Every hop decrements the TTL field, so a packet caught in a loop eventually dies.'},
 {a:'core',b:'dc',m:'203.0.113.0/24 is over here',h:'BGP joins the networks',p:'The internet is tens of thousands of independent networks (autonomous systems). With BGP they announce which address blocks they can reach, and routers build their tables from those announcements.'},
 {ph:'The way back'},
 {a:'dc',b:'nat',m:'reply to 198.51.100.7:40211',h:'Back through NAT',p:'The home router looks up the mapping and forwards the reply to 192.168.1.20. Unsolicited inbound packets match no mapping and are dropped. IPv6, with 128-bit addresses, gives every device a global address and makes NAT unnecessary.'}
 ]},
nptcp:{
 nodes:{dns:{x:470,y:44,w:200,h:62,t:'DNS server',s:'UDP port 53'},client:{x:8,y:190,w:150,h:62,t:'Client',s:'port 52814'},server:{x:470,y:190,w:200,h:62,t:'Web server',s:'TCP port 443'},video:{x:470,y:330,w:200,h:62,t:'Video-call peer',s:'UDP media'}},
 steps:[
 {ph:'TCP: a reliable byte stream'},
 {a:'client',b:'server',m:'SYN seq=1000',h:'Connect first',p:'TCP sets up a connection before any data flows. Each side picks a random starting sequence number.'},
 {a:'server',b:'client',m:'SYN-ACK seq=5000 ack=1001',h:'Handshake, one round trip',p:'The server acknowledges and sends its own sequence number; the client’s ACK completes the three-way handshake.'},
 {a:'client',b:'server',m:'ACK + bytes 1001–2460',h:'Every byte is numbered',p:'Sequence numbers let the receiver put segments back in order and spot gaps. Anything not acknowledged in time is sent again.'},
 {a:'server',b:'client',m:'ACK 2461, window 64 KB',h:'Acknowledged, with a window',p:'Flow control (the receive window) stops the sender overrunning the receiver; congestion control stops it overrunning the network. The deep dive shows both.'},
 {ph:'UDP: just datagrams'},
 {a:'client',b:'dns',m:'one datagram: A? shop.example',h:'No connection, no guarantees',p:'UDP sends independent datagrams with ports and a checksum and nothing else: no handshake, retransmission or ordering. Ideal for one-packet exchanges like DNS.'},
 {a:'client',b:'video',m:'audio frame 812',h:'When late is as bad as lost',p:'Calls, games and live video would rather skip a late packet than wait for it. QUIC, the base of HTTP/3, builds its own reliable, encrypted streams on top of UDP.'}
 ]},
npdns:{
 nodes:{root:{x:470,y:44,w:200,h:62,t:'Root servers',s:'13 names, anycast'},stub:{x:8,y:190,w:150,h:62,t:'Your laptop',s:'stub resolver'},rec:{x:220,y:190,w:170,h:62,t:'Recursive resolver',s:'ISP, 1.1.1.1, VPC'},tld:{x:470,y:190,w:200,h:62,t:'.com TLD servers',s:'run by Verisign'},auth:{x:470,y:330,w:200,h:62,t:'Authoritative server',s:'ns1.dnshost.net'}},
 steps:[
 {ph:'Recursive resolution'},
 {a:'stub',b:'rec',m:'A? shop.example.com',h:'Ask one resolver to do the work',p:'Your device does not walk the DNS tree itself. It sends one question to a recursive resolver and waits for a final answer.'},
 {a:'rec',b:'root',m:'shop.example.com?',h:'Start at the root',p:'With an empty cache, the resolver asks a root server. The root knows only who runs each top-level domain. There are 13 root server names, served from well over a thousand anycast sites.'},
 {a:'root',b:'rec',m:'referral: ask .com servers',h:'A referral, not an answer',p:'The root returns the name servers for .com.'},
 {a:'rec',b:'tld',m:'shop.example.com?',h:'Ask the top-level domain',p:'The .com servers know which name servers each .com domain uses, as set at the registrar.'},
 {a:'tld',b:'rec',m:'NS ns1.dnshost.net',h:'Another referral',p:'Now the resolver knows the domain’s authoritative servers.'},
 {a:'rec',b:'auth',m:'A? shop.example.com',h:'Ask the authority',p:'The authoritative server holds the zone file for example.com.'},
 {a:'auth',b:'rec',m:'203.0.113.20, TTL 300',h:'The answer',p:'An address, and how long it may be cached: 300 seconds.'},
 {a:'rec',b:'stub',m:'203.0.113.20',mark:{rec:'lead'},h:'Everything is cached',p:'The resolver caches the answer and every referral for its TTL. The next lookup under .com skips the root, and the next one for shop.example.com is answered instantly.'}
 ]},
nptls:{
 nodes:{client:{x:8,y:190,w:150,h:62,t:'Browser',s:'TLS 1.3 client'},server:{x:470,y:190,w:200,h:62,t:'shop.example',s:'certificate + private key'},store:{x:8,y:330,w:150,h:62,t:'Trust store',s:'root CAs in OS/browser'}},
 steps:[
 {ph:'One round trip'},
 {a:'client',b:'server',m:'ClientHello: key share, SNI',h:'ClientHello',p:'The client offers cipher suites and sends a key share at once, guessing which key-exchange group the server will choose. SNI names the site, so one IP address can serve many certificates. Most browsers now lead with a hybrid post-quantum group, X25519MLKEM768.'},
 {a:'server',b:'client',m:'ServerHello: key share',h:'Keys agreed',p:'From the two key shares, both sides derive the same secret (Diffie-Hellman). Everything after this point is encrypted, including the certificate.'},
 {a:'server',b:'client',m:'{Certificate, CertificateVerify, Finished}',h:'Proof of identity',p:'The server sends its certificate chain and signs the handshake transcript with the certificate’s private key, proving it holds that key.'},
 {a:'client',b:'store',m:'chains to a trusted root?',h:'Verify the certificate',p:'The browser checks that the name matches, the dates are valid and the chain leads to a root in its trust store. Public certificates issued since March 2026 last at most 200 days.'},
 {a:'client',b:'server',m:'{Finished} + GET /',h:'Data after one round trip',p:'The client completes the handshake and sends its HTTP request in the same flight. TLS 1.2 needed two round trips; a resumed session can even send data in the first flight (0-RTT).'},
 {a:'server',b:'client',m:'{200 OK}',h:'Encrypted records',p:'Data is encrypted and authenticated with AES-GCM or ChaCha20-Poly1305. Forward secrecy: stealing the server’s key later cannot decrypt this recorded session.'}
 ]},
nphttp:{
 nodes:{req:{x:220,y:44,w:170,h:62,t:'Request',s:'method, path, headers'},client:{x:8,y:190,w:150,h:62,t:'Client',s:'browser, app or curl'},server:{x:470,y:190,w:200,h:62,t:'API server',s:'api.shop.example'},res:{x:220,y:330,w:170,h:62,t:'Response',s:'status, headers, body'}},
 steps:[
 {ph:'The request'},
 {a:'client',b:'req',m:'POST /orders HTTP/1.1',h:'Method and target: verb and noun',p:'The method (the verb) says what to do; the target (the noun) names the resource. Here: create something in the orders collection.'},
 {a:'req',b:'server',m:'Host, Content-Type, Authorization',h:'Headers',p:'Metadata about the request: which site (Host), the body’s format (Content-Type), credentials (Authorization), formats the client accepts (Accept), cache validators and more.'},
 {a:'req',b:'server',m:'{"sku": "B-1042", "qty": 2}',h:'The body',p:'Optional content, described by Content-Type. GET requests normally have none.'},
 {ph:'The response'},
 {a:'server',b:'res',m:'201 Created',h:'A status code',p:'Three digits whose first digit gives the class: 2xx success, 3xx redirection, 4xx the client got something wrong, 5xx the server failed.'},
 {a:'res',b:'client',m:'Location: /orders/9817',h:'Response headers',p:'Here the URL of the new resource, plus Content-Type, Cache-Control, Set-Cookie and so on.'},
 {a:'res',b:'client',m:'{"id": 9817, "status": "new"}',h:'The response body',p:'A representation of the resource. HTTP/1.1 writes all this as text; HTTP/2 and HTTP/3 carry the same fields in binary frames, but the meaning, defined once in RFC 9110, is identical in every version.'}
 ]},
ipsubnet:{
 nodes:{vpc:{x:220,y:44,w:170,h:62,t:'VPC 10.0.0.0/16',s:'65,536 addresses'},rt:{x:470,y:44,w:200,h:62,t:'Route tables',s:'one per subnet'},pub:{x:8,y:190,w:150,h:62,t:'Public subnet',s:'10.0.1.0/24'},priv:{x:220,y:190,w:170,h:62,t:'Private subnet',s:'10.0.2.0/24'},db:{x:470,y:190,w:200,h:62,t:'Database subnet',s:'10.0.3.0/24'},igw:{x:8,y:330,w:150,h:62,t:'Internet gateway',s:'to the internet'},natgw:{x:220,y:330,w:170,h:62,t:'NAT gateway',s:'outbound only'}},
 steps:[
 {ph:'Carving up an address range'},
 {a:'vpc',b:'pub',m:'10.0.1.0/24',also:[['vpc','priv','10.0.2.0/24'],['vpc','db','10.0.3.0/24']],h:'CIDR blocks',p:'The number after the slash is how many leading bits are fixed. /16 fixes 10.0, leaving 65,536 addresses; each /24 fixes 10.0.x, leaving 256, of which AWS reserves 5 per subnet. A smaller suffix means a bigger block.'},
 {a:'rt',b:'db',m:'10.0.0.0/16 → local only',h:'Route tables decide reachability',p:'Every subnet has a route table. The local route lets subnets inside the VPC reach each other. The database subnet has no other route, so it cannot reach the internet at all.'},
 {ph:'In and out'},
 {a:'pub',b:'igw',m:'0.0.0.0/0 → internet gateway',h:'Public subnet',p:'A default route to an internet gateway, plus public IP addresses, makes things such as load balancers reachable from the internet.'},
 {a:'priv',b:'natgw',m:'0.0.0.0/0 → NAT gateway',h:'Private subnet: out, not in',p:'App servers reach the internet (package updates, third-party APIs) through a NAT gateway, but nothing on the internet can connect in to them.'},
 {a:'natgw',b:'igw',m:'via its public IP',h:'NAT sits in a public subnet',p:'The NAT gateway itself lives in a public subnet and uses the internet gateway.'},
 {ph:'Firewalls on top'},
 {a:'priv',b:'db',m:'TCP 5432 allowed',h:'Security groups and network ACLs',p:'Routes say where packets can go; firewalls say which are allowed. Security groups are stateful and attached to instances; network ACLs are stateless and attached to subnets.'}
 ]},
ipnat:{
 nodes:{table:{x:220,y:44,w:170,h:62,t:'NAT table',s:'private ↔ public port'},laptop:{x:8,y:44,w:150,h:62,t:'Laptop',s:'192.168.1.20'},phone:{x:8,y:190,w:150,h:62,t:'Phone',s:'192.168.1.31'},nat:{x:220,y:190,w:170,h:62,t:'Home router',s:'public 198.51.100.7'},srv:{x:470,y:190,w:200,h:62,t:'Web server',s:'203.0.113.20:443'},peer:{x:470,y:330,w:200,h:62,t:'Someone on the internet',s:'tries to connect in'}},
 steps:[
 {ph:'Many devices, one public address'},
 {a:'laptop',b:'nat',m:'from :51000 to srv:443',h:'Outbound from the laptop',p:'Both devices have private addresses that mean nothing outside the home network.'},
 {a:'nat',b:'table',m:'192.168.1.20:51000 ↔ :40211',h:'A mapping is recorded',p:'The router picks a free public port and remembers which private address and port it stands for.'},
 {a:'phone',b:'nat',m:'from :51000 to srv:443',h:'Same port, different device',p:'The phone happens to use the same source port.'},
 {a:'nat',b:'table',m:'192.168.1.31:51000 ↔ :40212',h:'A different public port',p:'Port numbers are what let thousands of connections share one public IP (port address translation).'},
 {a:'nat',b:'srv',m:'from 198.51.100.7 :40211 and :40212',h:'The server sees one address',p:'To the web server, both devices look like one client, which is why IP-based rate limits can hit whole offices or mobile carriers (carrier-grade NAT).'},
 {a:'srv',b:'nat',m:'reply to :40212',h:'Replies match a mapping',p:'The router translates the destination back.'},
 {a:'nat',b:'phone',m:'to 192.168.1.31:51000',h:'Delivered to the phone',p:'Mappings expire after a period of inactivity, so long-idle connections need keep-alives.'},
 {ph:'Inbound'},
 {a:'peer',b:'nat',m:'connect to :8080',mark:{peer:'bad'},h:'No mapping, dropped',p:'Nothing inside asked for this, so there is no mapping. Port forwarding opens a specific hole; peer-to-peer apps such as WebRTC use STUN and TURN to get through. With IPv6 each device has a global address and a firewall takes NAT’s gatekeeping role.'}
 ]},
iptrace:{
 nodes:{r1:{x:220,y:44,w:170,h:62,t:'Router 1',s:'home gateway'},r2:{x:470,y:44,w:200,h:62,t:'Router 2',s:'ISP'},host:{x:8,y:190,w:150,h:62,t:'Your machine',s:'runs traceroute'},r3:{x:470,y:190,w:200,h:62,t:'Router 3',s:'transit network'},dest:{x:470,y:330,w:200,h:62,t:'shop.example',s:'203.0.113.20'}},
 steps:[
 {ph:'Using TTL to map the path'},
 {a:'host',b:'r1',m:'probe, TTL = 1',h:'Send a packet that dies after one hop',p:'Every router decrements the time-to-live (hop limit in IPv6) and discards the packet when it reaches zero.'},
 {a:'r1',b:'host',m:'ICMP time exceeded',h:'Hop 1 reveals itself',p:'The discarding router sends back an ICMP “time exceeded” message from its own address, with the round-trip time.'},
 {a:'host',b:'r1',m:'probe, TTL = 2',h:'One hop further',p:'Router 1 decrements the TTL to 1 and forwards the probe.'},
 {a:'r1',b:'r2',m:'TTL = 1',h:'Router 2 gets it',p:'It decrements to zero and discards it.'},
 {a:'r2',b:'host',m:'ICMP time exceeded',h:'Hop 2 reveals itself',p:'Repeat with TTL 3, 4, 5… to list every hop and its latency.'},
 {a:'r3',b:'dest',m:'probe arrives',h:'The destination answers',p:'At the end the target replies (port unreachable or an echo reply), and traceroute stops.'},
 {a:'dest',b:'host',m:'done: 9 hops, 24 ms',h:'Reading the output',p:'A row of * * * means a router does not answer probes, not necessarily that it drops traffic. A jump in latency that persists to every later hop locates a slow link; a jump at one hop only is usually just a busy router’s control plane. mtr runs traceroute continuously.'}
 ]},
tcphs:{
 nodes:{client:{x:8,y:190,w:150,h:62,t:'Client',s:'connect()'},server:{x:470,y:190,w:200,h:62,t:'Server',s:'listen(), accept()'},tw:{x:8,y:330,w:150,h:62,t:'TIME_WAIT',s:'60 s on Linux'},queue:{x:470,y:330,w:200,h:62,t:'SYN and accept queues',s:'backlog'}},
 steps:[
 {ph:'Opening'},
 {a:'client',b:'server',m:'SYN seq=x, MSS 1460, SACK, WS',h:'SYN carries options',p:'Besides a random initial sequence number, the SYN negotiates the maximum segment size, window scaling and selective acknowledgements.'},
 {a:'server',b:'queue',m:'half-open: SYN_RCVD',h:'The SYN queue',p:'The server keeps half-open connections in a queue. A SYN flood tries to fill it; SYN cookies encode the state in the sequence number so no memory is needed.'},
 {a:'server',b:'client',m:'SYN-ACK seq=y, ack=x+1',h:'SYN-ACK',p:'The server acknowledges the client’s SYN and sends its own.'},
 {a:'client',b:'server',m:'ACK y+1 (+ data)',h:'Established',p:'After one round trip both sides are ESTABLISHED, and the connection waits in the accept queue until the application calls accept(). This round trip is why connection reuse (keep-alive, pooling) matters so much.'},
 {ph:'Closing'},
 {a:'client',b:'server',m:'FIN',h:'Each direction closes separately',p:'FIN means “I have nothing more to send”. The other side can keep sending until it also sends FIN.'},
 {a:'server',b:'client',m:'ACK, then FIN',h:'Four-way close',p:'Often the ACK and FIN travel together.'},
 {a:'client',b:'tw',m:'wait before reusing the ports',mark:{tw:'warn'},h:'TIME_WAIT',p:'The side that closes first waits (60 seconds on Linux) so stray segments from this connection cannot be mistaken for a new one. A client opening thousands of short connections can run out of ports: reuse connections instead.'},
 {a:'server',b:'client',m:'RST',h:'Abort',p:'RST tears a connection down immediately: “connection refused” when nothing listens on the port, or “connection reset” when a peer or middlebox gives up on it.'}
 ]},
tcpcc:{
 nodes:{cwnd:{x:220,y:44,w:170,h:62,t:'Congestion window',s:'cwnd, sender side'},sender:{x:8,y:190,w:150,h:62,t:'Sender',s:'cwnd = 10 segments'},link:{x:220,y:190,w:170,h:62,t:'Bottleneck link',s:'router queue'},recv:{x:470,y:190,w:200,h:62,t:'Receiver',s:'receive window 64 KB'},loss:{x:220,y:330,w:170,h:62,t:'Segment 23',s:'dropped'}},
 init:{loss:'off'},
 steps:[
 {ph:'Two limits on sending'},
 {a:'sender',b:'link',m:'segments 1–10',h:'Slow start',p:'A new connection may have about 10 segments (around 14 KB) unacknowledged. Each ACK grows the window, so it roughly doubles every round trip.'},
 {a:'link',b:'recv',m:'delivered',h:'Data arrives',p:'The receiving application reads it from the socket buffer.'},
 {a:'recv',b:'link',m:'ACK, window 64 KB',h:'Flow control',p:'Every ACK advertises how much buffer the receiver has left. A slow reader shrinks the window, down to zero, and the sender must pause.'},
 {a:'link',b:'sender',m:'ACKs',h:'The sender sends min(cwnd, rwnd)',p:'At any time, unacknowledged data is limited by both the congestion window and the receive window.'},
 {a:'sender',b:'cwnd',m:'10 → 20 → 40 segments',h:'Growing until the network pushes back',p:'Throughput is limited by window ÷ round-trip time, so long-distance links need large windows (the bandwidth-delay product).'},
 {ph:'Loss'},
 {a:'link',b:'loss',m:'queue full: drop',mark:{loss:'bad'},h:'Loss signals congestion',p:'When the bottleneck’s queue overflows, a segment is dropped.'},
 {a:'recv',b:'link',m:'dup ACK 22, 22, 22',h:'Fast retransmit',p:'Later segments keep arriving, so the receiver repeats its last ACK (with SACK blocks saying what it does have). Three duplicates make the sender resend segment 23 at once, without waiting for a timeout.'},
 {a:'sender',b:'link',m:'resend 23, halve cwnd',mark:{loss:''},h:'Back off, then grow again',p:'The sender cuts its window and grows it again. CUBIC, the Linux default, does this based on loss; BBR instead estimates bandwidth and round-trip time, which helps on lossy or long links.'}
 ]},
npquic:{
 nodes:{streams:{x:220,y:44,w:170,h:62,t:'Streams 1, 2, 3',s:'independent'},client:{x:8,y:190,w:150,h:62,t:'Phone',s:'HTTP/3 client'},server:{x:470,y:190,w:200,h:62,t:'Server',s:'UDP port 443'},wifi:{x:8,y:330,w:150,h:62,t:'Network change',s:'Wi-Fi → 5G'},lost:{x:220,y:330,w:170,h:62,t:'Lost packet',s:'carried stream 2'}},
 init:{lost:'off'},
 steps:[
 {ph:'Handshake'},
 {a:'client',b:'server',m:'Initial: QUIC + TLS ClientHello',h:'Transport and encryption together',p:'QUIC runs over UDP and carries the TLS 1.3 handshake in its first packets, so a new connection is ready after one round trip instead of TCP’s round trip plus TLS’s.'},
 {a:'server',b:'client',m:'Handshake: cert, Finished',h:'Always encrypted',p:'Almost all of QUIC’s own headers are encrypted too, so middleboxes cannot meddle with it, which keeps the protocol free to evolve.'},
 {a:'client',b:'server',m:'0-RTT: GET / (resumed)',h:'0-RTT on return visits',p:'With a ticket from an earlier visit, the client sends requests in its very first flight. Only for idempotent requests: 0-RTT data can be replayed by an attacker.'},
 {ph:'No head-of-line blocking'},
 {a:'client',b:'streams',m:'three requests, three streams',h:'Independent streams',p:'HTTP/2 also multiplexes streams, but over one TCP byte stream: one lost segment stalls them all. QUIC knows which stream each packet carries.'},
 {a:'streams',b:'lost',m:'packet for stream 2 lost',mark:{lost:'warn'},h:'Only stream 2 waits',p:'Streams 1 and 3 keep delivering while stream 2’s data is retransmitted.'},
 {ph:'Connection migration'},
 {a:'wifi',b:'server',m:'same connection ID, new IP',mark:{lost:''},h:'Connections survive network changes',p:'QUIC identifies a connection by an ID, not by IP address and port, so a phone moving from Wi-Fi to mobile data keeps its connection and its downloads. QUIC is RFC 9000; HTTP/3 on top of it is RFC 9114.'}
 ]},
dnsrec:{
 nodes:{dig:{x:8,y:190,w:150,h:62,t:'dig',s:'asks for each type'},zone:{x:220,y:190,w:170,h:62,t:'Zone example.com',s:'authoritative server'},a:{x:470,y:30,w:200,h:56,t:'A and AAAA',s:'IPv4 and IPv6 addresses'},cname:{x:470,y:110,w:200,h:56,t:'CNAME',s:'an alias'},mx:{x:470,y:190,w:200,h:56,t:'MX',s:'mail servers'},txt:{x:470,y:270,w:200,h:56,t:'TXT',s:'SPF, DKIM, verification'},caa:{x:470,y:350,w:200,h:56,t:'CAA and HTTPS',s:'CA policy, HTTP/3 hints'}},
 steps:[
 {ph:'One name, many record types'},
 {a:'dig',b:'zone',m:'dig shop.example.com ANY-ish',h:'A zone holds records',p:'Each record has a name, a type, a TTL and data. You ask for a name and a type.'},
 {a:'zone',b:'a',m:'A 203.0.113.20, AAAA 2001:db8::20',h:'A and AAAA',p:'The addresses for a name. Several A records spread clients across servers (simple round-robin DNS).'},
 {a:'zone',b:'cname',m:'www → shop.example.com',h:'CNAME: an alias',p:'Points one name at another, which is resolved in turn. A CNAME cannot sit at the zone apex (example.com itself) or alongside other records; providers offer ALIAS or flattening for that.'},
 {a:'zone',b:'mx',m:'10 mail.example.com',h:'MX: where email goes',p:'Mail servers for the domain, with priorities: lower numbers are tried first.'},
 {a:'zone',b:'txt',m:'"v=spf1 include:…"',h:'TXT: free text with jobs to do',p:'Used for SPF and DKIM (who may send mail as you), DMARC policies and proving domain ownership to services.'},
 {a:'zone',b:'caa',m:'0 issue "letsencrypt.org"',h:'CAA and HTTPS records',p:'CAA lists which certificate authorities may issue for the domain. The HTTPS record (RFC 9460) tells browsers up front that HTTP/3 is available, avoiding an extra round trip.'},
 {a:'zone',b:'dig',m:'NS and SOA',h:'Records about the zone itself',p:'NS records name the authoritative servers; the SOA record holds the zone’s serial number and its negative-caching TTL.'}
 ]},
dnsttl:{
 nodes:{admin:{x:8,y:44,w:150,h:62,t:'You',s:'moving the site'},auth:{x:220,y:44,w:170,h:62,t:'Authoritative',s:'example.com zone'},users:{x:8,y:190,w:150,h:62,t:'Users',s:'all over the world'},res:{x:220,y:190,w:170,h:62,t:'Resolvers',s:'cached copies'},old:{x:470,y:190,w:200,h:62,t:'Old server',s:'198.51.100.50'},new:{x:470,y:330,w:200,h:62,t:'New server',s:'203.0.113.20'}},
 init:{new:'off'},
 steps:[
 {ph:'How caching works'},
 {a:'users',b:'res',m:'A? shop.example.com',h:'Resolvers answer from cache',p:'Most lookups never reach your servers: resolvers keep answers until the TTL runs out.'},
 {a:'res',b:'auth',m:'cache miss',h:'Ask the authority',p:'Only when its copy has expired does a resolver ask again.'},
 {a:'auth',b:'res',m:'198.51.100.50, TTL 3600',h:'Cached for an hour',p:'With a one-hour TTL, a change can take up to an hour to reach everyone, longer with resolvers that hold on past the TTL.'},
 {a:'res',b:'old',m:'traffic to the old server',h:'Users go where the cache says',p:'Each user connects to whatever address their resolver has cached.'},
 {ph:'Moving a site safely'},
 {a:'admin',b:'auth',m:'TTL 3600 → 60, a day early',h:'Lower the TTL first',p:'Then wait at least the old TTL, so every cached copy now expires within a minute.'},
 {a:'admin',b:'auth',m:'A → 203.0.113.20',mark:{new:''},h:'Then change the record',p:'Resolvers pick up the new address within about a minute.'},
 {a:'res',b:'new',m:'most traffic moves in minutes',mark:{old:'warn'},h:'Keep the old server running',p:'Some resolvers, long-lived connections and applications that cache DNS themselves (JVMs, connection pools) lag behind. Watch traffic on the old server fall to zero before shutting it down, then raise the TTL again.'},
 {ph:'Negative caching'},
 {a:'res',b:'users',m:'NXDOMAIN, cached too',h:'“Does not exist” is cached as well',p:'If someone looked up a name before you created it, the NXDOMAIN answer is cached for the SOA’s negative TTL, so the new record can seem slow to appear.'}
 ]},
dnssec:{
 nodes:{root:{x:470,y:44,w:200,h:62,t:'Root zone',s:'the trust anchor'},client:{x:8,y:190,w:150,h:62,t:'Browser',s:'encrypted DNS'},res:{x:220,y:190,w:170,h:62,t:'Validating resolver',s:'checks signatures'},com:{x:470,y:190,w:200,h:62,t:'.com zone',s:'DS for example.com'},spoof:{x:220,y:330,w:170,h:62,t:'Attacker',s:'forges an answer'},zone:{x:470,y:330,w:200,h:62,t:'example.com zone',s:'signed records'}},
 steps:[
 {ph:'Encrypted DNS: privacy'},
 {a:'client',b:'res',m:'DoH: POST /dns-query',h:'Hiding queries from the network',p:'Classic DNS is plain UDP that anyone on the path can read or alter. DNS over HTTPS (port 443) and DNS over TLS (port 853) encrypt the hop to the resolver. They protect privacy, not the truth of the answer.'},
 {ph:'DNSSEC: authenticity'},
 {a:'zone',b:'res',m:'A record + RRSIG',h:'Signed records',p:'A DNSSEC-signed zone publishes a signature (RRSIG) for every set of records, and its public keys (DNSKEY).'},
 {a:'com',b:'res',m:'DS for example.com, signed',h:'The parent vouches for the child',p:'The parent zone publishes a fingerprint of the child’s key (a DS record), signed with the parent’s own key.'},
 {a:'root',b:'res',m:'DS for .com, root key',h:'A chain to the trust anchor',p:'Resolvers ship with the root zone’s key. Following DS records down from the root, they can verify every signature on the way.'},
 {a:'res',b:'client',m:'verified: 203.0.113.20',h:'An authenticated answer',p:'The resolver sets the “authenticated data” flag on the answer.'},
 {a:'spoof',b:'res',m:'forged A record',mark:{spoof:'bad'},h:'Forgeries fail',p:'A spoofed or cache-poisoned answer has no valid signature, so a validating resolver returns SERVFAIL instead of a wrong address. Adoption is uneven: many large domains are still unsigned, and a broken signature takes a domain offline for validating users.'}
 ]},
tlscert:{
 nodes:{acme:{x:8,y:44,w:150,h:62,t:'ACME client',s:'certbot, cert-manager'},ca:{x:220,y:44,w:170,h:62,t:'Certificate authority',s:'e.g. Let’s Encrypt'},ct:{x:470,y:44,w:200,h:62,t:'CT logs',s:'public, append-only'},server:{x:8,y:190,w:150,h:62,t:'Your server',s:'leaf + intermediate'},browser:{x:470,y:190,w:200,h:62,t:'Browser',s:'validates the chain'},inter:{x:220,y:330,w:170,h:62,t:'Intermediate CA',s:'signed the leaf'},root:{x:470,y:330,w:200,h:62,t:'Root store',s:'in the OS or browser'}},
 steps:[
 {ph:'Getting a certificate'},
 {a:'acme',b:'ca',m:'order + prove control',h:'ACME automates issuance',p:'The CA checks that you control the domain: a file served over HTTP (HTTP-01), a DNS TXT record (DNS-01) or a special TLS handshake (TLS-ALPN-01).'},
 {a:'ca',b:'ct',m:'log the certificate',h:'Certificate Transparency',p:'Every public certificate is recorded in public CT logs, and browsers reject certificates without proof of logging. Domain owners can watch the logs for certificates they never asked for.'},
 {a:'ca',b:'acme',m:'leaf + intermediate',h:'Short lifetimes',p:'Public certificates issued since 15 March 2026 last at most 200 days; the limit falls to 100 days in March 2027 and 47 days in 2029. Renewal has to be automated.'},
 {ph:'Validating'},
 {a:'server',b:'browser',m:'leaf + intermediate',h:'The server sends the chain',p:'Its own (leaf) certificate plus the intermediate that signed it. Forgetting the intermediate is a classic mistake that works in some clients and fails in others.'},
 {a:'browser',b:'inter',m:'leaf signed by this?',h:'Check each signature',p:'The leaf’s signature must verify with the intermediate’s public key.'},
 {a:'inter',b:'root',m:'signed by a trusted root?',h:'Up to a trusted root',p:'The intermediate must be signed by a root that is already in the trust store. The root itself is never sent.'},
 {a:'root',b:'browser',m:'chain OK',h:'And the rest',p:'The name must match the certificate’s subjectAltName, the dates must be valid and CT proofs present. Revocation is moving from OCSP to browser-distributed revocation lists; Let’s Encrypt has already dropped OCSP.'}
 ]},
tlsmtls:{
 nodes:{ca:{x:220,y:44,w:170,h:62,t:'Internal CA',s:'short-lived certs'},orders:{x:8,y:190,w:150,h:62,t:'orders service',s:'client certificate'},pay:{x:470,y:190,w:200,h:62,t:'payments service',s:'server certificate'},mesh:{x:8,y:330,w:150,h:62,t:'Service mesh',s:'Istio, Linkerd'},policy:{x:470,y:330,w:200,h:62,t:'Authorization',s:'who may call what'}},
 steps:[
 {ph:'Both sides prove who they are'},
 {a:'ca',b:'orders',m:'cert: spiffe://shop/orders',also:[['ca','pay','cert: spiffe://shop/payments']],h:'Every service gets an identity',p:'An internal CA issues each workload a certificate naming its identity, often as a SPIFFE ID, valid for hours rather than months.'},
 {a:'orders',b:'pay',m:'ClientHello',h:'An ordinary TLS start',p:'The caller connects as in any TLS handshake.'},
 {a:'pay',b:'orders',m:'cert + CertificateRequest',h:'The server asks for a certificate',p:'In normal web TLS only the server proves its identity. Here the server also requests one from the client.'},
 {a:'orders',b:'pay',m:'client cert + CertificateVerify',h:'Mutual TLS',p:'The client sends its certificate and signs the handshake. Now each side knows exactly which service is on the other end, without passwords or API keys.'},
 {a:'pay',b:'policy',m:'caller = orders',h:'Identity feeds authorization',p:'The verified identity drives policy: orders may call POST /charge; the reporting service may not. This is a core of zero-trust networking.'},
 {a:'mesh',b:'orders',m:'rotate before expiry',h:'Automation makes it practical',p:'Sidecars or the mesh’s data plane obtain, rotate and present certificates automatically, so application code never touches them.'}
 ]},
tlshsts:{
 nodes:{mitm:{x:220,y:44,w:170,h:62,t:'Attacker',s:'on café Wi-Fi'},user:{x:8,y:190,w:150,h:62,t:'Browser',s:'types shop.example'},site:{x:470,y:190,w:200,h:62,t:'shop.example',s:'HTTPS only'},hsts:{x:8,y:330,w:150,h:62,t:'HSTS list',s:'remembered, preloaded'}},
 steps:[
 {ph:'Without HSTS'},
 {a:'user',b:'mitm',m:'http://shop.example',h:'The first request is plain HTTP',p:'Typing a bare domain starts with http://. Normally the site redirects to HTTPS, but someone on the network sees that first request.'},
 {a:'mitm',b:'site',m:'HTTPS to the real site',h:'SSL stripping',p:'The attacker talks HTTPS to the real site and keeps serving you plain HTTP, reading and changing everything, passwords included.'},
 {a:'mitm',b:'user',m:'plain HTTP copy',mark:{mitm:'bad'},h:'No padlock, no warning',p:'Nothing looks broken unless the user notices the missing padlock.'},
 {ph:'With HSTS'},
 {a:'hsts',b:'user',m:'shop.example: HTTPS only',mark:{mitm:'off'},h:'Strict-Transport-Security',p:'After one HTTPS visit, the header Strict-Transport-Security: max-age=31536000; includeSubDomains makes the browser use HTTPS for that site for a year. The preload list builds it into browsers so even the first visit is protected.'},
 {a:'user',b:'site',m:'https:// directly',h:'No plain-HTTP request ever leaves',p:'The browser upgrades the URL internally, and certificate errors on HSTS sites cannot be clicked through.'}
 ]},
httpverbs:{
 nodes:{coll:{x:470,y:44,w:200,h:62,t:'/orders',s:'the collection'},client:{x:8,y:190,w:150,h:62,t:'Client',s:'a REST API caller'},item:{x:470,y:190,w:200,h:62,t:'/orders/9817',s:'one order'},sub:{x:470,y:330,w:200,h:62,t:'/orders/9817/items',s:'a sub-collection'}},
 steps:[
 {ph:'Nouns: resources named by URLs'},
 {a:'client',b:'coll',m:'GET /orders?status=new&page=2',h:'Resources are nouns',p:'A URL names a thing, not an action: /orders is the collection, /orders/9817 one member. Filters, sorting and paging go in the query string. Verbs do not belong in paths: not /getOrders or /orders/9817/delete.'},
 {ph:'Verbs: the methods'},
 {a:'client',b:'coll',m:'POST /orders',h:'POST creates',p:'POST asks the collection to create a new member; the server picks the ID and answers 201 Created with a Location header. It is not idempotent: sending it twice creates two orders, so retries need an Idempotency-Key header.'},
 {a:'client',b:'item',m:'GET /orders/9817',h:'GET reads',p:'Safe (no side effects) and idempotent, so responses can be cached and requests retried freely. Never change data on GET: crawlers, prefetchers and link previews call GET.'},
 {a:'client',b:'item',m:'PUT /orders/9817',h:'PUT replaces',p:'The body is the complete new state. Idempotent: sending the same PUT twice leaves the same result, so it is safe to retry. PUT can also create a resource at a URL the client chooses.'},
 {a:'client',b:'item',m:'PATCH /orders/9817',h:'PATCH changes part',p:'Only the fields sent change, for example as JSON Merge Patch (RFC 7396). Not guaranteed idempotent: “add 1 to quantity” is not.'},
 {a:'client',b:'item',m:'DELETE /orders/9817',h:'DELETE removes',p:'Idempotent: deleting something already gone leaves the same state, though the second call may return 404.'},
 {a:'client',b:'sub',m:'GET /orders/9817/items',h:'Relationships as sub-resources',p:'Nest one level for things owned by a parent. Deeper nesting gets unwieldy; link by ID instead.'},
 {a:'client',b:'coll',m:'QUERY /orders + JSON body',h:'New in 2026: QUERY',p:'Searches too complex for a URL used to need POST, losing caching and safe retries. QUERY (RFC 10008, June 2026) carries the query in the body yet is safe and idempotent. HEAD (headers only) and OPTIONS (what is allowed, used by CORS) complete the common set.'}
 ]},
httpstatus:{
 nodes:{client:{x:8,y:190,w:150,h:62,t:'Client',s:'reads the status first'},s2:{x:470,y:30,w:200,h:56,t:'2xx Success',s:'200, 201, 202, 204'},s3:{x:470,y:110,w:200,h:56,t:'3xx Redirection',s:'301, 304, 307, 308'},s4:{x:470,y:190,w:200,h:56,t:'4xx Client error',s:'400, 401, 403, 404, 429'},s5:{x:470,y:270,w:200,h:56,t:'5xx Server error',s:'500, 502, 503, 504'},s1:{x:470,y:350,w:200,h:56,t:'1xx Informational',s:'100, 101, 103'}},
 steps:[
 {ph:'2xx: it worked'},
 {a:'s2',b:'client',m:'200 OK',h:'200 OK',p:'The request succeeded; the body holds the result.'},
 {a:'s2',b:'client',m:'201 Created, Location: /orders/9817',h:'201, 202, 204',p:'201 Created: a new resource exists at Location. 202 Accepted: queued, not done yet. 204 No Content: done, nothing to send back (common for PUT and DELETE).'},
 {ph:'3xx: look elsewhere'},
 {a:'s3',b:'client',m:'301 / 308 Moved Permanently',h:'Permanent and temporary moves',p:'301 and 308 mean the URL has changed for good; clients and search engines update. 302 and 307 are temporary. 307 and 308 guarantee the method and body are kept, so a POST stays a POST.'},
 {a:'s3',b:'client',m:'304 Not Modified',h:'Use your cached copy',p:'The answer to a conditional request: nothing changed since your ETag, so no body is sent.'},
 {ph:'4xx: the client must change something'},
 {a:'s4',b:'client',m:'400 Bad Request / 422',h:'Malformed or invalid',p:'400: the server cannot parse the request. 422 Unprocessable Content: well-formed but fails validation, such as a quantity of −3.'},
 {a:'s4',b:'client',m:'401 vs 403',h:'Who are you? vs not allowed',p:'401 Unauthorized really means unauthenticated: no valid credentials, and it comes with a WWW-Authenticate challenge. 403 Forbidden: you are known but not permitted. Some APIs answer 404 instead of 403 to avoid revealing that a resource exists.'},
 {a:'s4',b:'client',m:'404 / 409 / 412 / 429',h:'Missing, conflicting, too many',p:'404 Not Found. 409 Conflict: clashes with the current state, such as a duplicate. 412 Precondition Failed: an If-Match check failed. 429 Too Many Requests, with Retry-After.'},
 {ph:'5xx: the server failed'},
 {a:'s5',b:'client',m:'500 / 502 / 503 / 504',h:'Not the client’s fault',p:'500: an unhandled error. 502 Bad Gateway: a proxy got a bad answer upstream. 503 Service Unavailable: overloaded or in maintenance, often with Retry-After. 504 Gateway Timeout: the upstream did not answer in time. Idempotent requests may be retried with backoff.'},
 {ph:'1xx: interim'},
 {a:'s1',b:'client',m:'101 / 103',h:'Informational',p:'101 Switching Protocols upgrades a connection to WebSocket. 103 Early Hints lets the browser start loading assets while the server is still building the page.'}
 ]},
httpcache:{
 nodes:{entry:{x:8,y:44,w:150,h:62,t:'Cached copy',s:'ETag "v7", max-age 60'},browser:{x:8,y:190,w:150,h:62,t:'Browser',s:'private cache'},cdn:{x:220,y:190,w:170,h:62,t:'CDN',s:'shared cache'},origin:{x:470,y:190,w:200,h:62,t:'Origin',s:'api.shop.example'}},
 steps:[
 {ph:'Fresh: no request at all'},
 {a:'origin',b:'cdn',m:'200, ETag "v7", max-age=60',h:'The origin labels the response',p:'Cache-Control says how long it stays fresh (max-age for everyone, s-maxage for shared caches); the ETag is a version tag for the content.'},
 {a:'cdn',b:'browser',m:'200 (stored at the edge)',h:'Shared and private copies',p:'The CDN keeps one copy for everyone nearby; the browser keeps its own.'},
 {a:'browser',b:'entry',m:'reuse for 60 s',h:'Fresh responses cost nothing',p:'Within max-age the browser does not even ask. That is why versioned file names (app.3f9a.js) with year-long max-age are the norm for static assets.'},
 {ph:'Stale: ask whether it changed'},
 {a:'browser',b:'cdn',m:'If-None-Match: "v7"',h:'A conditional request',p:'After max-age the copy is stale, not useless. The browser asks “has it changed since v7?”. If-Modified-Since does the same with dates.'},
 {a:'cdn',b:'origin',m:'If-None-Match: "v7"',h:'Passed through if the CDN is stale too',p:'The CDN revalidates on behalf of everyone behind it.'},
 {a:'origin',b:'cdn',m:'304 Not Modified',h:'304: still good',p:'Headers only, no body: a few hundred bytes instead of the whole resource.'},
 {a:'cdn',b:'browser',m:'304',h:'Fresh again',p:'Both caches restart the freshness clock.'},
 {ph:'Safe updates'},
 {a:'browser',b:'cdn',m:'PUT, If-Match: "v7"',h:'Optimistic concurrency',p:'On a write, If-Match means “only if it is still v7”. Writes pass through the CDN to the origin.'},
 {a:'origin',b:'cdn',m:'412 Precondition Failed',h:'No lost updates',p:'Someone else changed it first, so the write is refused instead of silently overwriting their change. The client re-reads and tries again.'}
 ]},
httpvers:{
 nodes:{b11:{x:8,y:44,w:150,h:62,t:'HTTP/1.1',s:'text, ~6 connections'},s11:{x:470,y:44,w:200,h:62,t:'Server',s:'over TCP + TLS'},b2:{x:8,y:190,w:150,h:62,t:'HTTP/2',s:'binary, 1 connection'},s2:{x:470,y:190,w:200,h:62,t:'Server',s:'over TCP + TLS'},b3:{x:8,y:330,w:150,h:62,t:'HTTP/3',s:'over QUIC'},s3:{x:470,y:330,w:200,h:62,t:'Server',s:'over UDP'}},
 steps:[
 {ph:'HTTP/1.1 (RFC 9112)'},
 {a:'b11',b:'s11',m:'GET /app.js',h:'One request at a time per connection',p:'Plain-text messages. A connection can be reused (keep-alive), but carries one request at a time, so a slow response blocks the ones behind it: head-of-line blocking.'},
 {a:'s11',b:'b11',m:'200, then the next request',h:'Workaround: more connections',p:'Browsers open about six connections per host, and sites used to bundle files and spread them over several domains.'},
 {ph:'HTTP/2 (RFC 9113)'},
 {a:'b2',b:'s2',m:'streams 1, 3, 5, 7 interleaved',h:'Multiplexing',p:'Binary frames let many requests share one connection at once, and HPACK compresses repeated headers. But underneath is still one TCP byte stream: a single lost packet stalls every stream.'},
 {a:'s2',b:'b2',m:'frames for 3, 1, 7, 5',h:'Responses interleave',p:'Each frame carries a stream ID, so responses arrive in whatever order is ready.'},
 {ph:'HTTP/3 (RFC 9114)'},
 {a:'s3',b:'b3',m:'Alt-Svc: h3=":443"',h:'Discovered, then used',p:'Servers advertise HTTP/3 with an Alt-Svc header or an HTTPS DNS record; the browser switches on the next connection.'},
 {a:'b3',b:'s3',m:'QUIC streams over UDP',h:'Same meaning, better transport',p:'The same methods, status codes and headers, but over QUIC: loss on one stream does not stall the others, setup is faster, and connections survive network changes. Most traffic from modern browsers to large sites now uses HTTP/2 or HTTP/3.'}
 ]},
httpcors:{
 nodes:{page:{x:8,y:190,w:150,h:62,t:'app.shop.example',s:'JavaScript fetch()'},browser:{x:220,y:190,w:170,h:62,t:'Browser',s:'same-origin policy'},api:{x:470,y:190,w:200,h:62,t:'api.shop.example',s:'a different origin'},evil:{x:8,y:330,w:150,h:62,t:'evil.example',s:'another site’s script'}},
 steps:[
 {ph:'A cross-origin request'},
 {a:'page',b:'browser',m:'fetch(api…/orders/9817, PUT)',h:'Different origin',p:'An origin is scheme + host + port. app.shop.example and api.shop.example differ, so the same-origin policy applies: a script may not read another origin’s responses unless that origin allows it.'},
 {a:'browser',b:'api',m:'OPTIONS (preflight)',h:'Preflight',p:'For anything beyond a simple GET or form POST (PUT, DELETE, JSON bodies, custom headers), the browser first asks with OPTIONS, sending Origin and Access-Control-Request-Method.'},
 {a:'api',b:'browser',m:'Allow-Origin: https://app.shop.example',h:'The server opts in',p:'Access-Control-Allow-Origin, -Methods and -Headers list what is allowed; Access-Control-Max-Age lets the browser cache the answer.'},
 {a:'browser',b:'api',m:'PUT /orders/9817',h:'Then the real request',p:'Sent only if the preflight allowed it.'},
 {a:'api',b:'browser',m:'200 + Allow-Origin',h:'The response is checked again',p:'The actual response must also carry Access-Control-Allow-Origin.'},
 {a:'browser',b:'page',m:'response readable',h:'The script gets the data',p:'Only now can the page’s JavaScript read the body.'},
 {ph:'What CORS does and does not do'},
 {a:'evil',b:'browser',m:'fetch(api…, with cookies)',mark:{evil:'bad'},h:'Other sites are refused',p:'evil.example is not allowed, so its script cannot read the response. CORS is enforced only by browsers: it is not authentication, and curl or a server ignores it. Never echo back any Origin together with Access-Control-Allow-Credentials: true.'}
 ]},
httprt:{
 nodes:{ws:{x:470,y:44,w:200,h:62,t:'WebSocket server',s:'chat'},client:{x:8,y:190,w:150,h:62,t:'Client',s:'browser or service'},sse:{x:470,y:190,w:200,h:62,t:'SSE endpoint',s:'live scores'},grpc:{x:470,y:330,w:200,h:62,t:'gRPC service',s:'inventory'}},
 steps:[
 {ph:'WebSocket: two-way'},
 {a:'client',b:'ws',m:'GET /chat, Upgrade: websocket',h:'Starts as HTTP',p:'The client asks to upgrade an HTTP/1.1 connection (HTTP/2 and HTTP/3 have their own extended CONNECT mechanism).'},
 {a:'ws',b:'client',m:'101 Switching Protocols',h:'Then switches protocol',p:'From here the connection carries WebSocket frames, not HTTP messages.'},
 {a:'client',b:'ws',m:'frame: "on my way"',h:'Full duplex',p:'Either side can send a message at any moment. Used for chat, multiplayer games and collaborative editing. Load balancers must allow long-lived connections, and fan-out across servers needs a pub/sub backbone such as Redis.'},
 {ph:'Server-Sent Events: one-way'},
 {a:'client',b:'sse',m:'GET /scores, Accept: text/event-stream',h:'A response that never ends',p:'An ordinary HTTP request whose response stays open; the server writes events as they happen.'},
 {a:'sse',b:'client',m:'data: {"home": 2, "away": 1}',h:'Simple streaming',p:'Text events with built-in reconnection (Last-Event-ID). Simpler than WebSockets when only the server talks, and how many AI APIs stream their output token by token.'},
 {ph:'gRPC: service-to-service RPC'},
 {a:'client',b:'grpc',m:'POST /inventory.Stock/Reserve',h:'RPC over HTTP/2',p:'Methods are defined in Protocol Buffers; messages are compact binary. gRPC supports streaming both ways, deadlines and its own status codes. Browsers need gRPC-Web or a proxy.'},
 {a:'grpc',b:'client',m:'grpc-status: 0 (OK)',h:'Its own status codes',p:'The HTTP status is 200 even for failures; the outcome is in the grpc-status trailer (NOT_FOUND, DEADLINE_EXCEEDED, UNAVAILABLE and so on).'}
 ]},
sccrypto:{
 nodes:{sess:{x:220,y:44,w:170,h:62,t:'Session key',s:'random 256 bits'},keys:{x:470,y:44,w:200,h:62,t:'Bob’s key pair',s:'public and private'},alice:{x:8,y:190,w:150,h:62,t:'Alice',s:'the sender'},ct:{x:220,y:190,w:170,h:62,t:'Encrypted message',s:'ciphertext + wrapped key'},bob:{x:470,y:190,w:200,h:62,t:'Bob',s:'the recipient'},sig:{x:220,y:330,w:170,h:62,t:'Signature',s:'hash, signed'}},
 steps:[
 {ph:'Encrypting: hybrid encryption'},
 {a:'alice',b:'sess',m:'generate a random key',h:'A symmetric key',p:'Symmetric ciphers such as AES use one key to encrypt and decrypt. They are fast enough for gigabytes, but both sides need the same key.'},
 {a:'sess',b:'ct',m:'AES-256-GCM(message)',h:'Encrypt the data',p:'AES-GCM encrypts and authenticates at once: any change to the ciphertext is detected on decryption.'},
 {a:'keys',b:'ct',m:'wrap the key with Bob’s public key',h:'Asymmetric: share the key safely',p:'Asymmetric cryptography uses a key pair. Anyone can encrypt with the public key; only the private key can decrypt. It is slow, so it protects only the small session key. TLS does the same job with key agreement (ECDHE) instead of wrapping.'},
 {a:'ct',b:'bob',m:'ciphertext + wrapped key',h:'Send both',p:'Anyone can see the package; only Bob can open it.'},
 {a:'bob',b:'keys',m:'unwrap with the private key',h:'Bob opens it',p:'Bob’s private key recovers the session key, which decrypts the message.'},
 {ph:'Signing: who wrote it, and was it changed?'},
 {a:'alice',b:'sig',m:'sign SHA-256(message)',h:'Hash, then sign',p:'A hash is a fixed-size fingerprint: change one bit of the input and it changes completely, and it cannot be reversed. Alice signs the hash with her own private key.'},
 {a:'sig',b:'bob',m:'verify with Alice’s public key',h:'Anyone can verify',p:'A valid signature proves the message came from Alice’s key and was not altered. Encryption gives confidentiality; signatures give integrity and authenticity. Passwords need deliberately slow hashes such as Argon2, covered in the Auth series.'}
 ]},
scpki:{
 nodes:{admin:{x:8,y:44,w:150,h:62,t:'You',s:'on the server'},key:{x:220,y:44,w:170,h:62,t:'Private key',s:'server.key, stays here'},csr:{x:470,y:44,w:200,h:62,t:'CSR',s:'public key + names'},server:{x:8,y:190,w:150,h:62,t:'Web server',s:'key + full chain'},cert:{x:220,y:190,w:170,h:62,t:'Certificate',s:'server.crt + chain'},ca:{x:470,y:190,w:200,h:62,t:'Certificate authority',s:'public or internal'},client:{x:8,y:330,w:150,h:62,t:'Client',s:'has a trust store'}},
 steps:[
 {ph:'Getting a certificate'},
 {a:'admin',b:'key',m:'openssl genpkey -algorithm EC',h:'Create a key pair',p:'The private key is generated where it will be used and never leaves that machine (or its hardware security module).'},
 {a:'key',b:'csr',m:'openssl req -new',h:'A certificate signing request',p:'The CSR holds the public key and the names to certify (the subjectAltName), signed with the private key to prove you hold it.'},
 {a:'csr',b:'ca',m:'submit: ACME or a portal',h:'The CA checks the request',p:'A public CA checks you control the domain; an internal CA checks its own rules, such as which teams may request which names.'},
 {a:'ca',b:'cert',m:'signed leaf + intermediate',h:'Issued',p:'The certificate binds the names to the public key, signed by the CA. It is public information; only the key is secret.'},
 {a:'cert',b:'server',m:'install key + full chain',h:'Install',p:'The server needs its private key and the full chain: its own certificate followed by the intermediate.'},
 {ph:'Being trusted'},
 {a:'server',b:'client',m:'leaf + intermediate in TLS',h:'Presented in every handshake',p:'The client receives the chain when it connects.'},
 {a:'client',b:'ca',m:'chain ends at a trusted root?',h:'Verified against the trust store',p:'The client checks each signature up to a root it already trusts, plus names and dates. For an internal CA, its root has to be distributed to every client. The TLS deep dive in the protocols series follows the browser’s side.'}
 ]},
scsecrets:{
 nodes:{k8s:{x:8,y:44,w:150,h:62,t:'Kubernetes',s:'service account token'},audit:{x:470,y:44,w:200,h:62,t:'Audit log',s:'who read what, when'},app:{x:8,y:190,w:150,h:62,t:'App pod',s:'no secrets in the image'},vault:{x:220,y:190,w:170,h:62,t:'Vault or OpenBao',s:'or a cloud secrets manager'},db:{x:470,y:190,w:200,h:62,t:'PostgreSQL',s:'short-lived users'},git:{x:8,y:330,w:150,h:62,t:'Git repository',s:'a committed .env?'},scan:{x:220,y:330,w:170,h:62,t:'Secret scanning',s:'push protection'}},
 steps:[
 {ph:'Secret zero: start from an identity'},
 {a:'k8s',b:'app',m:'signed service-account token',h:'An identity, not a password',p:'The platform gives the pod a short-lived, signed token. That is its identity, so nothing secret has to be baked into the image, the YAML or environment variables.'},
 {a:'app',b:'vault',m:'login with the Kubernetes token',h:'Authenticate to the secrets manager',p:'Vault verifies the token with the Kubernetes API and maps the service account to a policy. On AWS an IAM role plays the same part.'},
 {ph:'Dynamic secrets'},
 {a:'vault',b:'db',m:'CREATE ROLE v-app-8f2k VALID UNTIL +1h',h:'Credentials made on demand',p:'Instead of one shared password, the database secrets engine creates a unique user for this instance, with a lease.'},
 {a:'vault',b:'app',m:'username + password, lease 1 h',h:'Short-lived by design',p:'The app connects with them and renews the lease while it runs.'},
 {a:'vault',b:'audit',m:'read database/creds/orders',h:'Every access is audited',p:'Who asked for which secret, from where, is logged, which is impossible with a password in a config file.'},
 {a:'vault',b:'db',m:'lease ended: DROP ROLE',h:'Revocation is automatic',p:'When the lease runs out or the pod goes away, the user is removed. A leaked credential is useless within the hour.'},
 {ph:'Keeping secrets out of code'},
 {a:'git',b:'scan',m:'AWS_SECRET_ACCESS_KEY=…',mark:{git:'bad'},h:'The most common leak',p:'Push protection and scanners (GitHub secret scanning, gitleaks, TruffleHog) block or flag commits containing keys. If one leaks, revoke and rotate it first: rewriting Git history afterwards does not un-leak it.'}
 ]},
sciam:{
 nodes:{sts:{x:220,y:44,w:170,h:62,t:'STS',s:'temporary credentials'},scp:{x:470,y:44,w:200,h:62,t:'Organization SCP',s:'account guardrails'},app:{x:8,y:190,w:150,h:62,t:'Lambda function',s:'role: orders-app'},iam:{x:220,y:190,w:170,h:62,t:'Policy evaluation',s:'every single request'},s3:{x:470,y:190,w:200,h:62,t:'S3 bucket',s:'orders-archive'},trail:{x:8,y:330,w:150,h:62,t:'CloudTrail',s:'logs every call'},bp:{x:470,y:330,w:200,h:62,t:'Bucket policy',s:'resource-based'}},
 steps:[
 {ph:'Who is calling?'},
 {a:'app',b:'sts',m:'AssumeRole (built in)',h:'Roles, not access keys',p:'Workloads run as a role and receive temporary credentials that expire within hours. There are no long-lived keys to store, leak or rotate.'},
 {a:'sts',b:'app',m:'key + secret + session token',h:'Short-lived credentials',p:'The SDK refreshes them automatically.'},
 {ph:'Is this request allowed?'},
 {a:'app',b:'iam',m:'s3:GetObject orders-archive/2026/…',h:'Every call is signed and evaluated',p:'Each API request is signed (SigV4) and evaluated against every policy that applies to this principal, action and resource, every time.'},
 {a:'iam',b:'scp',m:'within the SCP?',h:'Guardrails first',p:'Service control policies set the maximum for a whole account; they never grant anything, only limit. Permission boundaries do the same for one role.'},
 {a:'iam',b:'bp',m:'resource policy?',h:'Identity and resource policies',p:'An Allow can come from the role’s identity policy or from the bucket’s own policy. Access from another account needs both sides to agree.'},
 {a:'iam',b:'s3',m:'Allow',h:'Default deny, explicit deny wins',p:'Without an Allow the answer is no, and an explicit Deny anywhere beats every Allow. Conditions (source VPC endpoint, organization ID, MFA, tags) narrow permissions further.'},
 {ph:'Keeping it tight'},
 {a:'app',b:'trail',m:'call recorded',h:'Audit and right-size',p:'CloudTrail records who did what. IAM Access Analyzer finds public or cross-account access and unused permissions, so policies can shrink to least privilege. Azure and Google Cloud follow the same pattern with RBAC role assignments and IAM bindings.'}
 ]},
scad:{
 nodes:{dc:{x:220,y:44,w:170,h:62,t:'Domain controller',s:'KDC + LDAP'},ldap:{x:470,y:44,w:200,h:62,t:'AD database',s:'users, groups, policies'},user:{x:8,y:190,w:150,h:62,t:'Alice’s laptop',s:'domain-joined'},svc:{x:470,y:190,w:200,h:62,t:'File server',s:'SPN cifs/files01'},gpo:{x:8,y:330,w:150,h:62,t:'Group Policy',s:'settings for machines'},entra:{x:220,y:330,w:170,h:62,t:'Microsoft Entra ID',s:'cloud directory'}},
 steps:[
 {ph:'Signing in with Kerberos'},
 {a:'user',b:'dc',m:'AS-REQ: timestamp encrypted with Alice’s key',h:'Prove the password once',p:'The laptop encrypts a timestamp with a key derived from Alice’s password. The domain controller, acting as the Key Distribution Center (KDC), checks it. The password itself never crosses the network.'},
 {a:'dc',b:'ldap',m:'look up alice and her groups',h:'Active Directory is the directory',p:'Users, computers, groups and Group Policy live in the AD database, replicated between domain controllers and queried over LDAP.'},
 {a:'dc',b:'user',m:'TGT (ticket-granting ticket)',h:'A ticket for getting tickets',p:'Valid for about 10 hours and encrypted with the domain’s krbtgt key, so the laptop can present it but cannot read or alter it.'},
 {ph:'Using a service'},
 {a:'user',b:'dc',m:'TGS-REQ for cifs/files01',h:'Ask for a service ticket',p:'The laptop presents its TGT and names the service by its service principal name (SPN).'},
 {a:'dc',b:'user',m:'service ticket for files01',h:'A ticket only the service can read',p:'It is encrypted with the file server’s own key and carries Alice’s group memberships.'},
 {a:'user',b:'svc',m:'AP-REQ + ticket',h:'Single sign-on',p:'The file server decrypts the ticket with its key and trusts what it says, without contacting the domain controller. NTLM, the older fallback protocol, is being phased out: Microsoft plans to disable it by default in the next Windows Server release.'},
 {ph:'Managing machines and the cloud'},
 {a:'gpo',b:'user',m:'policies applied at start-up and logon',h:'Group Policy',p:'Group Policy Objects push security settings, software and scripts to domain-joined computers, by site, domain or organizational unit.'},
 {a:'ldap',b:'entra',m:'Entra Connect sync',h:'Hybrid identity',p:'Most organizations synchronize AD users and groups to Microsoft Entra ID (formerly Azure AD) for Microsoft 365 and cloud apps, which sign in with OIDC and SAML rather than Kerberos.'}
 ]},
scaead:{
 nodes:{pt:{x:8,y:44,w:150,h:62,t:'Plaintext',s:'card number'},ct:{x:470,y:44,w:200,h:62,t:'Ciphertext',s:'same length as plaintext'},key:{x:8,y:190,w:150,h:62,t:'Key',s:'256 bits'},gcm:{x:220,y:190,w:170,h:62,t:'AES-256-GCM',s:'encrypt + authenticate'},tag:{x:470,y:190,w:200,h:62,t:'Authentication tag',s:'128 bits'},nonce:{x:8,y:330,w:150,h:62,t:'Nonce',s:'96 bits, never reused'},aad:{x:220,y:330,w:170,h:62,t:'Associated data',s:'e.g. the record ID'}},
 steps:[
 {ph:'Encrypting one record'},
 {a:'pt',b:'gcm',m:'4111 1111 1111 1111',h:'The data',p:'Authenticated encryption with associated data (AEAD) is the modern default: AES-GCM, or ChaCha20-Poly1305 where AES hardware is missing.'},
 {a:'key',b:'gcm',m:'from KMS, never hard-coded',h:'The key',p:'Keys come from a key management service or vault, not from source code or config files.'},
 {a:'nonce',b:'gcm',m:'fresh random 96 bits',h:'A unique nonce every time',p:'The nonce need not be secret but must never repeat with the same key. Store it next to the ciphertext.'},
 {a:'aad',b:'gcm',m:'record_id=9817',h:'Associated data',p:'Data that is authenticated but not encrypted. Binding the record ID stops an attacker copying a valid ciphertext into another row.'},
 {a:'gcm',b:'ct',m:'ciphertext',h:'The output',p:'Store nonce + ciphertext + tag together.'},
 {a:'gcm',b:'tag',m:'tag',h:'The proof of integrity',p:'On decryption the tag is recomputed and compared.'},
 {ph:'What goes wrong'},
 {a:'tag',b:'gcm',m:'one byte changed: tag mismatch',mark:{ct:'bad'},h:'Tampering is detected',p:'Decryption fails and returns nothing. Never use the plaintext from a failed decryption, and never use unauthenticated modes such as ECB or bare CBC.'},
 {a:'nonce',b:'gcm',m:'same nonce, same key, twice',mark:{nonce:'bad',ct:''},h:'Nonce reuse is catastrophic',p:'With GCM, two messages under the same key and nonce reveal their XOR and let an attacker forge tags. Use random nonces with a key-rotation limit, or a library that manages nonces (Tink, libsodium).'}
 ]},
scenv:{
 nodes:{kms:{x:220,y:44,w:170,h:62,t:'KMS',s:'master key, in HSMs'},rot:{x:470,y:44,w:200,h:62,t:'Key versions',s:'rotated yearly'},dek:{x:220,y:190,w:170,h:62,t:'Data key',s:'in memory only'},app:{x:8,y:330,w:150,h:62,t:'Application',s:'orders service'},store:{x:470,y:330,w:200,h:62,t:'S3 or database',s:'data + wrapped key'}},
 steps:[
 {ph:'Encrypt'},
 {a:'app',b:'kms',m:'GenerateDataKey(orders-key)',h:'Ask KMS for a data key',p:'The key encryption key (KEK) lives in KMS hardware and never leaves it. KMS returns a fresh data encryption key (DEK) twice: in plaintext, and encrypted under the KEK.'},
 {a:'kms',b:'app',m:'DEK plain + DEK wrapped',h:'Two copies of one key',p:'The plaintext copy is for immediate use; the wrapped copy is for storage.'},
 {a:'app',b:'dek',m:'AES-GCM, locally',h:'Encrypt locally, fast',p:'Bulk data never goes to KMS, only the 32-byte key does. Discard the plaintext DEK from memory afterwards.'},
 {a:'dek',b:'store',m:'ciphertext + wrapped DEK',h:'Store them side by side',p:'The wrapped DEK is useless without KMS, so it can sit right next to the data.'},
 {ph:'Decrypt'},
 {a:'store',b:'app',m:'read ciphertext + wrapped DEK',h:'Read both back',p:'Nothing secret has been stored anywhere.'},
 {a:'app',b:'kms',m:'Decrypt(wrapped DEK)',h:'Only KMS can unwrap',p:'Each unwrap is an API call checked by IAM and logged, so access to the data becomes access to a key you can audit and revoke. This is how S3, EBS and RDS encryption work underneath.'},
 {ph:'Rotation and deletion'},
 {a:'kms',b:'rot',m:'new key version',h:'Rotate without re-encrypting',p:'KMS keeps old versions to unwrap old DEKs while new DEKs use the new version. Deleting a KEK makes every DEK under it, and so all that data, unreadable: crypto-shredding.'}
 ]},
schmac:{
 nodes:{secret:{x:220,y:44,w:170,h:62,t:'Shared secret',s:'from the dashboard'},sender:{x:8,y:190,w:150,h:62,t:'Payment provider',s:'sends webhooks'},req:{x:220,y:190,w:170,h:62,t:'Webhook request',s:'body + signature header'},recv:{x:470,y:190,w:200,h:62,t:'Your endpoint',s:'/webhooks/payments'},attacker:{x:220,y:330,w:170,h:62,t:'Attacker',s:'forges or replays'},ts:{x:470,y:330,w:200,h:62,t:'Timestamp check',s:'reject if older than 5 min'}},
 steps:[
 {ph:'Signing'},
 {a:'sender',b:'req',m:'HMAC-SHA256(secret, t + body)',h:'A MAC over the exact bytes',p:'An HMAC is a keyed hash: only someone with the secret can produce it. Including a timestamp in the signed data makes old messages detectable.'},
 {a:'req',b:'recv',m:'POST + Signature: t=…, v1=…',h:'Sent with the request',p:'The body travels unencrypted inside TLS; the signature proves who sent it.'},
 {ph:'Verifying'},
 {a:'recv',b:'secret',m:'recompute with the same secret',h:'Recompute over the raw body',p:'Use the raw bytes as received, before any JSON parsing or re-serialization, or the signature will not match.'},
 {a:'recv',b:'req',m:'compare in constant time',h:'Constant-time comparison',p:'Compare with a constant-time function (hmac.compare_digest, MessageDigest.isEqual), so response timing reveals nothing about the correct value.'},
 {a:'attacker',b:'recv',m:'modified amount',mark:{attacker:'bad'},h:'Forgeries fail',p:'Without the secret an attacker cannot produce a valid MAC for a changed body.'},
 {a:'recv',b:'ts',m:'a valid but old request?',h:'Stop replays',p:'Reject timestamps older than a few minutes, and keep event IDs to ignore duplicates. HMAC needs a shared secret; when many parties must verify without being able to sign (JWTs from an identity provider, software releases), use asymmetric signatures instead.'}
 ]},
pkiint:{
 nodes:{root:{x:8,y:44,w:150,h:62,t:'Root CA',s:'offline, 20 years'},inter:{x:220,y:44,w:170,h:62,t:'Intermediate CA',s:'online, 5 years'},leaf:{x:470,y:44,w:200,h:62,t:'Leaf certificates',s:'servers, 30–90 days'},trust:{x:8,y:190,w:150,h:62,t:'Trust stores',s:'every client'},crl:{x:220,y:190,w:170,h:62,t:'Revocation',s:'CRL or OCSP'},acme:{x:470,y:190,w:200,h:62,t:'cert-manager / ACME',s:'automated renewal'},bad:{x:220,y:330,w:170,h:62,t:'Compromised key',s:'server 7'}},
 init:{bad:'off'},
 steps:[
 {ph:'Building the hierarchy'},
 {a:'root',b:'inter',m:'sign the intermediate',h:'The root signs only intermediates',p:'The root key is generated and kept offline (an air-gapped machine or an HSM in a safe) and is used only every few years.'},
 {a:'root',b:'trust',m:'distribute the root certificate',h:'Trust is installed, not negotiated',p:'Every client that must trust internal services needs the root: via MDM, Group Policy, base images, or a Java trust store.'},
 {a:'inter',b:'leaf',m:'sign server certificates',h:'The intermediate does the daily work',p:'It is online and automated. If it is ever compromised, the root revokes it and signs a new one, and clients need no changes.'},
 {a:'acme',b:'leaf',m:'renew at two-thirds of the lifetime',h:'Short lifetimes, automated',p:'Internal CAs (step-ca, Vault/OpenBao PKI, AWS Private CA, AD Certificate Services) can issue through ACME or Kubernetes cert-manager, so short lifetimes cost nothing.'},
 {ph:'When a key leaks'},
 {a:'bad',b:'crl',m:'revoke serial 3F:9A:…',mark:{bad:'bad'},h:'Revoke',p:'The CA publishes the serial number in its revocation list. Clients must actually check revocation, which many internal clients do not.'},
 {a:'crl',b:'inter',m:'signed CRL, published hourly',h:'Short lifetimes are the real revocation',p:'Because revocation checking is unreliable, short-lived certificates limit the damage of a leaked key to days.'}
 ]},
pkiformats:{
 nodes:{pem:{x:8,y:44,w:150,h:62,t:'PEM',s:'BEGIN …, base64 text'},der:{x:220,y:44,w:170,h:62,t:'DER',s:'the same, binary'},p12:{x:470,y:44,w:200,h:62,t:'PKCS#12 (.pfx/.p12)',s:'key + chain, password'},nginx:{x:8,y:190,w:150,h:62,t:'nginx / Apache',s:'PEM key + fullchain'},ossl:{x:220,y:190,w:170,h:62,t:'openssl',s:'converts between them'},jks:{x:470,y:190,w:200,h:62,t:'Java keystore',s:'PKCS12 by default'},win:{x:470,y:330,w:200,h:62,t:'Windows / IIS',s:'certificate store'}},
 steps:[
 {ph:'Same certificate, different wrappers'},
 {a:'pem',b:'nginx',m:'ssl_certificate fullchain.pem',h:'PEM: the Linux default',p:'Base64 text between BEGIN and END lines. One file can hold several certificates (a chain); the key usually sits in its own file.'},
 {a:'pem',b:'ossl',m:'openssl x509 -in cert.pem',h:'openssl reads and converts',p:'Inspect, convert and verify any of these formats.'},
 {a:'ossl',b:'der',m:'x509 -outform der',h:'DER: binary',p:'The same certificate without the base64 armour, common on Windows and in Java code.'},
 {a:'ossl',b:'p12',m:'pkcs12 -export -inkey key.pem',h:'PKCS#12: everything in one file',p:'Key, certificate and chain in one password-protected file: the format to move an identity between systems.'},
 {a:'p12',b:'jks',m:'keytool -importkeystore',h:'Java',p:'Since Java 9 the default keystore type is PKCS12, so a .p12 can often be used directly. A separate trust store holds CAs to trust.'},
 {a:'ossl',b:'win',m:'Import-PfxCertificate',h:'Windows and IIS',p:'Windows imports .pfx files into its certificate store, which IIS and .NET use. Keys can be marked non-exportable.'}
 ]},
pkidebug:{
 nodes:{exp:{x:220,y:44,w:170,h:62,t:'Expired?',s:'openssl x509 -dates'},name:{x:470,y:44,w:200,h:62,t:'Name mismatch?',s:'check subjectAltName'},client:{x:8,y:190,w:150,h:62,t:'openssl s_client',s:'your terminal'},server:{x:470,y:190,w:200,h:62,t:'api.internal:443',s:'failing handshakes'},chain:{x:220,y:330,w:170,h:62,t:'Incomplete chain?',s:'verify error 20'},trust:{x:470,y:330,w:200,h:62,t:'Unknown CA?',s:'private root missing'}},
 steps:[
 {ph:'Reproduce the error'},
 {a:'client',b:'server',m:'s_client -connect … -servername …',h:'Connect the way the client does',p:'Always pass -servername: without SNI the server may present a different, default certificate.'},
 {a:'server',b:'client',m:'certificate chain + verify result',h:'Read the verify line',p:'Each certificate in the chain is printed (with -showcerts), followed by “Verify return code”. 0 means OK.'},
 {ph:'The usual suspects'},
 {a:'client',b:'chain',m:'20: unable to get local issuer certificate',mark:{chain:'warn'},h:'The intermediate is missing',p:'The server sends only its own certificate. Browsers often hide this by caching intermediates; curl, Java and Python fail. Fix: serve the full chain.'},
 {a:'client',b:'exp',m:'notAfter in the past',h:'Expired',p:'The most common certificate outage. Monitor expiry dates and automate renewal; also check the clock on the client.'},
 {a:'client',b:'name',m:'hostname not in SAN',h:'Name mismatch',p:'Clients match only subjectAltName; the Common Name is ignored. Wildcards cover one label: *.example.com does not cover a.b.example.com.'},
 {a:'client',b:'trust',m:'19: self-signed certificate in chain',h:'The root is not trusted',p:'The client lacks your private root. Add it to that client’s trust store (the OS store, the JVM’s cacerts, or the language’s CA bundle), never turn verification off.'}
 ]},
secvault:{
 nodes:{ops:{x:8,y:44,w:150,h:62,t:'Operators',s:'or auto-unseal'},kms:{x:220,y:44,w:170,h:62,t:'Cloud KMS / HSM',s:'protects the root key'},kv:{x:470,y:44,w:200,h:62,t:'KV v2',s:'static secrets, versioned'},auth:{x:8,y:190,w:150,h:62,t:'Auth methods',s:'K8s, AWS, OIDC'},core:{x:220,y:190,w:170,h:62,t:'Vault core',s:'sealed at start'},db:{x:470,y:190,w:200,h:62,t:'Database engine',s:'dynamic credentials'},pol:{x:8,y:330,w:150,h:62,t:'Policies',s:'path-based rules'},transit:{x:220,y:330,w:170,h:62,t:'Audit devices',s:'every request logged'},pki:{x:470,y:330,w:200,h:62,t:'PKI and Transit',s:'certificates, encryption'}},
 init:{core:'warn'},
 steps:[
 {ph:'Unsealing'},
 {a:'kms',b:'core',m:'unwrap the root key',mark:{core:''},h:'Start sealed',p:'Storage is encrypted and Vault starts sealed, unable to read it. The root key is unwrapped by a cloud KMS or HSM (auto-unseal) or by operators entering several of their key shares (Shamir’s secret sharing).'},
 {ph:'Every request'},
 {a:'auth',b:'core',m:'login: Kubernetes JWT → token',h:'Authenticate',p:'An auth method verifies an external identity and issues a Vault token with policies attached and a time to live.'},
 {a:'pol',b:'core',m:'path "database/creds/orders" { read }',h:'Authorize by path',p:'Policies grant capabilities (read, create, update, list) on paths. Everything else is denied.'},
 {a:'core',b:'transit',m:'request + response, HMAC-ed',h:'Audit',p:'Audit devices log every request; secret values are hashed in the log. If no audit device can write, Vault refuses requests.'},
 {ph:'Secrets engines'},
 {a:'core',b:'kv',m:'read secret/orders/stripe',h:'Static secrets',p:'Key-value secrets with versions and soft delete: API keys for third parties that cannot be made dynamic.'},
 {a:'core',b:'db',m:'issue a 1-hour database user',h:'Dynamic secrets',p:'Credentials created per request and revoked when their lease ends: databases, cloud IAM, SSH certificates.'},
 {a:'core',b:'pki',m:'issue a cert / encrypt this',h:'Certificates and encryption as a service',p:'The PKI engine is an internal CA; Transit encrypts and signs data with keys that never leave Vault. HashiCorp Vault is now an IBM product under the Business Source License; OpenBao is the open-source (MPL), Linux Foundation fork with the same API.'}
 ]},
secrotate:{
 nodes:{rot:{x:8,y:44,w:150,h:62,t:'Rotation function',s:'runs every 30 days'},db:{x:470,y:44,w:200,h:62,t:'Database',s:'user orders_app'},sm:{x:220,y:190,w:170,h:62,t:'Secrets Manager',s:'CURRENT and PENDING'},apps:{x:8,y:330,w:150,h:62,t:'App instances',s:'cache for 5 minutes'},alarm:{x:470,y:330,w:200,h:62,t:'Alarm',s:'rotation failed'}},
 steps:[
 {ph:'Rotating a password without downtime'},
 {a:'rot',b:'sm',m:'createSecret: new value as PENDING',h:'1. Create',p:'A new password is generated and stored as the pending version; apps still use the current one.'},
 {a:'rot',b:'db',m:'setSecret: ALTER USER … PASSWORD',h:'2. Set',p:'The database is changed to accept the new password. For zero downtime, alternate between two users (orders_app_a, orders_app_b) so the old password keeps working until every app has moved.'},
 {a:'rot',b:'db',m:'testSecret: connect with PENDING',h:'3. Test',p:'Prove the new credential works before anyone depends on it.'},
 {a:'rot',b:'sm',m:'finishSecret: PENDING becomes CURRENT',h:'4. Finish',p:'Now the new value is what apps receive.'},
 {ph:'Apps pick it up'},
 {a:'apps',b:'sm',m:'GetSecretValue (cache expired)',h:'Fetch at runtime, cache briefly',p:'Apps read secrets at runtime through a caching client and retry once with a fresh value on an authentication error. Secrets baked into environment variables at deploy time never rotate.'},
 {a:'sm',b:'alarm',m:'rotation failed',mark:{alarm:'warn'},h:'Watch the rotations',p:'A failed rotation leaves the pending version unused; alert on it. Rotation that nobody has tested is a future outage.'}
 ]},
secleak:{
 nodes:{dev:{x:8,y:44,w:150,h:62,t:'Developer',s:'git push'},gh:{x:220,y:44,w:170,h:62,t:'Public repository',s:'key in a config file'},bots:{x:470,y:44,w:200,h:62,t:'Scanner bots',s:'find keys in minutes'},team:{x:8,y:190,w:150,h:62,t:'On-call',s:'incident response'},iam:{x:220,y:190,w:170,h:62,t:'IAM',s:'deactivate the key'},cloud:{x:470,y:190,w:200,h:62,t:'Cloud account',s:'unexpected instances'},trail:{x:220,y:330,w:170,h:62,t:'CloudTrail',s:'what did the key do?'}},
 steps:[
 {ph:'The leak'},
 {a:'dev',b:'gh',m:'commit with AKIA… key',mark:{gh:'warn'},h:'A key reaches a public repository',p:'Push protection would have blocked this commit; it is worth turning on for every repository.'},
 {a:'gh',b:'bots',m:'public within seconds',h:'Attackers watch public pushes',p:'Automated scanners harvest keys from public repositories, packages and container images, often within minutes.'},
 {a:'bots',b:'cloud',m:'RunInstances × 50',mark:{cloud:'bad'},h:'Abuse starts fast',p:'Typical abuse: crypto-mining instances, data downloads, new IAM users for persistence.'},
 {ph:'The response'},
 {a:'gh',b:'team',m:'secret-scanning alert',h:'Detection',p:'Platform alerts, cloud-provider notifications and billing anomalies are the usual signals.'},
 {a:'team',b:'iam',m:'deactivate, then delete the key',mark:{cloud:'warn'},h:'Revoke first',p:'Kill the credential before anything else; deleting the commit does not help, because copies already exist.'},
 {a:'team',b:'trail',m:'review every call by that key',h:'Investigate',p:'Find what was created, read or changed, including new users, keys and roles the attacker may have left behind, and remove them.'},
 {a:'trail',b:'cloud',m:'clean up, then prevent',mark:{cloud:''},h:'Prevent the next one',p:'Replace long-lived keys with roles and OIDC federation, turn on push protection, and add pre-commit scanning. Then clean the Git history.'}
 ]},
iamcross:{
 nodes:{sts:{x:220,y:44,w:170,h:62,t:'STS',s:'in account B'},trust:{x:470,y:44,w:200,h:62,t:'Role report-reader',s:'account B, trust policy'},app:{x:8,y:190,w:150,h:62,t:'Reporting service',s:'role in account A'},s3:{x:470,y:190,w:200,h:62,t:'S3 bucket',s:'account B'},vendor:{x:220,y:330,w:170,h:62,t:'Third-party vendor',s:'uses an external ID'}},
 steps:[
 {ph:'Assuming a role in another account'},
 {a:'app',b:'sts',m:'AssumeRole report-reader',h:'Ask for the other account’s role',p:'Account A’s role needs an identity policy allowing sts:AssumeRole on that specific role ARN.'},
 {a:'sts',b:'trust',m:'does the trust policy allow account A’s role?',h:'The trust policy decides who may assume',p:'A role’s trust policy names exactly which principals may assume it. Name the specific role, not the whole account root, where you can.'},
 {a:'trust',b:'sts',m:'yes',h:'Both sides agree',p:'Cross-account access always needs two yeses: the caller’s permission to ask, and the target’s trust.'},
 {a:'sts',b:'app',m:'temporary credentials for account B',h:'Credentials scoped to account B',p:'They carry only the permissions of report-reader, for up to an hour by default.'},
 {a:'app',b:'s3',m:'GetObject with B’s credentials',h:'Use them',p:'Calls are logged in account B’s CloudTrail, with the session name showing who assumed the role.'},
 {ph:'Third parties'},
 {a:'vendor',b:'sts',m:'AssumeRole + ExternalId',h:'The confused-deputy problem',p:'When a vendor assumes roles in many customers’ accounts, a unique external ID in the trust policy stops one customer tricking the vendor into accessing another customer’s account.'}
 ]},
iamwork:{
 nodes:{pod:{x:8,y:44,w:150,h:62,t:'Pod',s:'service account orders'},agent:{x:220,y:44,w:170,h:62,t:'Pod Identity agent',s:'on each node'},role:{x:470,y:44,w:200,h:62,t:'IAM role',s:'orders-app'},gha:{x:8,y:190,w:150,h:62,t:'GitHub Actions job',s:'OIDC token'},sts:{x:220,y:190,w:170,h:62,t:'STS',s:'temporary credentials'},dynamo:{x:470,y:190,w:200,h:62,t:'DynamoDB',s:'orders table'},other:{x:8,y:330,w:150,h:62,t:'Other pods',s:'no association'}},
 steps:[
 {ph:'Kubernetes workloads'},
 {a:'pod',b:'agent',m:'credentials for my service account',h:'Identity from the platform',p:'With EKS Pod Identity (or the older IRSA), each Kubernetes service account is associated with an IAM role, so different pods on one node get different permissions.'},
 {a:'agent',b:'role',m:'association: orders → orders-app',h:'One role per workload',p:'The mapping lives in the cluster’s configuration, not in the application.'},
 {a:'role',b:'sts',m:'issue session credentials',h:'Short-lived credentials',p:'The SDK picks them up automatically and refreshes them.'},
 {a:'sts',b:'dynamo',m:'PutItem orders',h:'Least privilege per service',p:'The orders service can write the orders table and nothing else.'},
 {a:'other',b:'sts',m:'no association: nothing',mark:{other:'bad'},h:'Other pods get nothing',p:'Pods whose service account has no association receive no role. Block the node’s instance metadata from pods so they cannot borrow the node’s role.'},
 {ph:'CI/CD and other clouds'},
 {a:'gha',b:'sts',m:'AssumeRoleWithWebIdentity',h:'Federation instead of keys',p:'Any OIDC identity provider (GitHub Actions, GitLab, another cloud, an on-prem identity system) can be trusted to exchange its signed tokens for temporary credentials. Azure workload identity federation and Google workload identity federation work the same way. See the DevOps CI/CD deep dive.'}
 ]},
iamlp:{
 nodes:{dev:{x:8,y:44,w:150,h:62,t:'New service',s:'in development'},broad:{x:220,y:44,w:170,h:62,t:'Starter policy',s:'managed, too broad'},trail:{x:470,y:44,w:200,h:62,t:'CloudTrail',s:'actual API calls'},scp:{x:8,y:190,w:150,h:62,t:'SCP guardrails',s:'organization-wide'},tight:{x:220,y:190,w:170,h:62,t:'Least-privilege policy',s:'12 actions, 2 resources'},aa:{x:470,y:190,w:200,h:62,t:'IAM Access Analyzer',s:'generate, validate, find'},unused:{x:220,y:330,w:170,h:62,t:'Unused access',s:'roles, keys, permissions'}},
 steps:[
 {ph:'From broad to least privilege'},
 {a:'dev',b:'broad',m:'start in a sandbox account',h:'Start broad, but only in a sandbox',p:'Broad managed policies are acceptable while exploring in an isolated account, never in production.'},
 {a:'broad',b:'trail',m:'record what is actually used',h:'Observe',p:'Run the service through its real workflows and let CloudTrail record every call it makes.'},
 {a:'trail',b:'aa',m:'generate a policy from activity',h:'Generate',p:'Access Analyzer turns observed activity into a policy listing only the actions used; you then scope resources and add conditions.'},
 {a:'aa',b:'tight',m:'validate + check for public access',h:'Tighten and validate',p:'Policy validation flags errors and overly broad statements; custom policy checks can block risky policies in CI before deployment.'},
 {ph:'Guardrails and hygiene'},
 {a:'scp',b:'tight',m:'deny: other regions, leaving the org, disabling CloudTrail',h:'Guardrails that no one can override',p:'SCPs at the organization level deny dangerous actions for every role in an account, including administrators.'},
 {a:'aa',b:'unused',m:'unused roles, keys and permissions',h:'Remove what is not used',p:'Review findings regularly and delete stale roles, access keys and permissions. Least privilege is a habit, not a one-off project.'}
 ]},
adattack:{
 nodes:{foot:{x:8,y:44,w:150,h:62,t:'Phished PC',s:'attacker foothold'},dc:{x:220,y:44,w:170,h:62,t:'Domain controller',s:'tier 0'},svc:{x:470,y:44,w:200,h:62,t:'Service account',s:'SPN, old password'},adminpc:{x:8,y:190,w:150,h:62,t:'Helpdesk PC',s:'admin creds cached'},defence:{x:220,y:190,w:170,h:62,t:'Defences',s:'tiering, gMSA, LAPS'},crack:{x:470,y:190,w:200,h:62,t:'Offline guessing',s:'RC4-encrypted ticket'}},
 steps:[
 {ph:'Common attack paths (and why they work)'},
 {a:'foot',b:'dc',m:'any user can request service tickets',h:'Kerberoasting',p:'Any domain user can request a ticket for any service account with an SPN. The ticket is encrypted with that account’s password-derived key.'},
 {a:'svc',b:'crack',m:'weak password + RC4',mark:{svc:'warn'},h:'Weak service passwords fall offline',p:'If the password is short and the old RC4 encryption is allowed, it can be guessed offline without touching the domain again.'},
 {a:'foot',b:'adminpc',m:'admin signed in here once',mark:{adminpc:'warn'},h:'Credential theft and reuse',p:'An administrator who signs in to an ordinary workstation leaves reusable credentials in memory: pass-the-hash and pass-the-ticket reuse them to move sideways.'},
 {ph:'Defences'},
 {a:'defence',b:'svc',m:'group managed service accounts',mark:{svc:''},h:'gMSA: 120-character rotated passwords',p:'Group managed service accounts get long random passwords that rotate automatically, which makes Kerberoasting impractical. Disable RC4 too: Microsoft began phasing RC4 out of Kerberos defaults with the January 2026 updates.'},
 {a:'defence',b:'adminpc',m:'tiering + LAPS',mark:{adminpc:''},h:'Admins never touch lower tiers',p:'Tier 0 (domain controllers, identity systems) admins use separate accounts and privileged access workstations. Windows LAPS gives every computer a unique, rotated local administrator password.'},
 {a:'defence',b:'dc',m:'monitor, protect, restrict',h:'Protect tier 0',p:'Add privileged users to the Protected Users group, restrict NTLM, require LDAP signing, alert on unusual ticket requests (Microsoft Defender for Identity or similar), and rehearse restoring AD from backup.'}
 ]},
adldap:{
 nodes:{svcacct:{x:8,y:44,w:150,h:62,t:'Service account',s:'bind identity for the app'},ou:{x:470,y:44,w:200,h:62,t:'OU=Staff,DC=corp,…',s:'the user’s entry'},app:{x:8,y:190,w:150,h:62,t:'Java web app',s:'on-prem, legacy'},dc:{x:220,y:190,w:170,h:62,t:'Domain controller',s:'LDAPS on port 636'},grp:{x:470,y:190,w:200,h:62,t:'Group app-admins',s:'nested groups'},entra:{x:470,y:330,w:200,h:62,t:'Entra ID',s:'for new apps: OIDC'}},
 steps:[
 {ph:'Authenticating a user with LDAP'},
 {a:'svcacct',b:'dc',m:'bind over LDAPS',h:'Connect securely',p:'Always LDAPS (636) or StartTLS: plain LDAP sends passwords in clear. Domain controllers increasingly require LDAP signing and channel binding.'},
 {a:'app',b:'dc',m:'search (sAMAccountName=alice)',h:'Find the user',p:'The app searches for the user by login name to get their distinguished name.'},
 {a:'dc',b:'ou',m:'CN=Alice Ng,OU=Staff,…',h:'Directory entries',p:'Every object has a distinguished name built from its place in the tree of organizational units.'},
 {a:'app',b:'dc',m:'bind as Alice with her password',h:'The bind is the password check',p:'A successful bind proves the password; the app never stores it. Escape user input in search filters to prevent LDAP injection.'},
 {a:'dc',b:'grp',m:'tokenGroups (nested)',h:'Group membership for authorization',p:'Map groups to app roles. Use tokenGroups or the matching-rule-in-chain filter to include nested groups.'},
 {ph:'For anything new'},
 {a:'dc',b:'entra',m:'prefer OIDC or SAML',h:'Federate instead',p:'New and cloud apps should not see passwords at all: they redirect users to Entra ID (or AD FS) with OIDC or SAML, which also brings MFA and conditional access. See the Auth series.'}
 ]},
adhybrid:{
 nodes:{user:{x:8,y:44,w:150,h:62,t:'Alice',s:'laptop, Entra-joined'},saas:{x:470,y:44,w:200,h:62,t:'Microsoft 365, SaaS',s:'OIDC and SAML apps'},ad:{x:8,y:190,w:150,h:62,t:'On-prem AD',s:'source of identities'},sync:{x:220,y:190,w:170,h:62,t:'Entra Connect',s:'or Cloud Sync'},entra:{x:470,y:190,w:200,h:62,t:'Microsoft Entra ID',s:'cloud identity provider'},ca:{x:470,y:330,w:200,h:62,t:'Conditional Access',s:'MFA, device, risk'}},
 steps:[
 {ph:'One identity, two worlds'},
 {a:'ad',b:'sync',m:'users, groups, password hash sync',h:'Synchronize',p:'Entra Connect (or the lighter Cloud Sync) copies users and groups to the cloud. Password hash synchronization sends a hash of the password hash, so users keep one password and can sign in even if on-prem AD is down.'},
 {a:'sync',b:'entra',m:'objects created and updated',h:'A cloud copy of each user',p:'Alternatives are pass-through authentication (the cloud asks an on-prem agent) or federation with AD FS, which more and more organizations are retiring.'},
 {ph:'Signing in to a cloud app'},
 {a:'user',b:'saas',m:'open Outlook on the web',h:'The app redirects',p:'Cloud apps trust Entra ID, not AD directly.'},
 {a:'saas',b:'entra',m:'OIDC or SAML request',h:'Entra ID authenticates',p:'On a joined device the Primary Refresh Token gives seamless single sign-on; elsewhere, password or passkey plus MFA.'},
 {a:'entra',b:'ca',m:'evaluate policy',h:'Conditional Access',p:'Policies decide per sign-in: require MFA, a compliant device, a trusted location, or block high-risk sign-ins.'},
 {a:'entra',b:'saas',m:'token',h:'Signed in',p:'The app receives a token; it never sees the password. On-prem apps keep using Kerberos with the same accounts.'}
 ]}
};
