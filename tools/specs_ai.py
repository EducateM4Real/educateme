from specs_auth import tbl, code, box, ul
SPECS5 = []

SPECS5.append(dict(file='ai-fundamentals.html', anchor='fundamentals', chname='How models learn', tab='Neural Network Fundamentals',
 title='Deep dive: how neural networks learn',
 lede='The mechanics underneath every model: how gradients flow backwards through layers, why models overfit and how regularization stops it, and how to measure whether a model is any good.',
 diagrams=[
  ('aigd', 'Forward and backward', 'A forward pass computes a prediction and its loss; a backward pass works out how every weight contributed to that loss; the optimizer then nudges every weight.',
   'Input flows through three layers to an output and a cross-entropy loss; gradients flow back from the loss through layer 3, 2 and 1 by the chain rule; the learning rate scales the weight update.'),
  ('aifit', 'Overfitting and regularization', 'A model that memorises its training data looks perfect in training and fails on anything new. Held-out data shows when that starts.',
   'A dataset is split 80/10/10 into training, validation and test sets; validation loss starts rising while training loss falls; early stopping and regularization pick the best checkpoint; the test set is scored once.'),
  ('aieval', 'Measuring quality', 'Accuracy hides the errors that matter. Precision and recall separate false alarms from misses.',
   'A spam classifier produces 90 true positives, 10 false positives and 30 false negatives, giving precision 0.90 and recall 0.75; moving the threshold trades one for the other.')],
 ref=box('A complete PyTorch training loop', code('''
import torch, torch.nn as nn

model = nn.Sequential(nn.Linear(784, 256), nn.ReLU(), nn.Dropout(0.2), nn.Linear(256, 10))
loss_fn = nn.CrossEntropyLoss()
opt = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=0.01)  # weight decay = L2-style regularization

best = float("inf")
for epoch in range(20):
    model.train()                                  # dropout on
    for x, y in train_loader:                      # batches
        opt.zero_grad()
        loss = loss_fn(model(x), y)                # forward pass + loss
        loss.backward()                            # backward pass: gradients
        opt.step()                                 # update weights

    model.eval()                                   # dropout off
    with torch.no_grad():                          # inference: no gradients
        val = sum(loss_fn(model(x), y).item() for x, y in val_loader) / len(val_loader)
    if val < best:
        best = val; torch.save(model.state_dict(), "best.pt")   # early stopping by checkpoint'''), wide=True)
  + box('Training versus inference', tbl(['', 'Training', 'Inference'], [
   ['Goal', 'Learn the weights', 'Use the weights'],
   ['Passes', 'Forward and backward', 'Forward only'],
   ['Memory', 'Weights + gradients + optimizer state + activations (often 4–8× the weights)', 'Weights + activations (+ KV cache for LLMs)'],
   ['Hardware', 'Many GPUs for days to months', 'One GPU or less per request; many requests batched'],
   ['Changes the model?', 'Yes', 'No']]))
  + box('Common loss functions', tbl(['Loss', 'Use for', 'Note'], [
   ['Cross-entropy', 'Classification, next-token prediction', '−log(probability of the right answer)'],
   ['Mean squared error', 'Predicting numbers', 'Sensitive to outliers'],
   ['Binary cross-entropy', 'Yes/no, multi-label', 'One sigmoid per label'],
   ['Contrastive (InfoNCE)', 'Embedding models', 'Pull matching pairs together, push others apart']]))
  + box('Regularization techniques', tbl(['Technique', 'How it helps'], [
   ['More or augmented data', 'The best cure: crops, flips, paraphrases, noise'],
   ['Early stopping', 'Keep the checkpoint with the best validation score'],
   ['Weight decay (L2)', 'Penalises large weights, favouring simpler functions'],
   ['Dropout', 'Randomly zeroes activations during training, so no unit can be relied on alone'],
   ['Smaller model', 'Less capacity to memorise'],
   ['Label smoothing', 'Stops the model being overconfident']]))
  + box('Which metric?', tbl(['Task', 'Metrics'], [
   ['Classification', 'Precision, recall, F1, ROC-AUC, PR-AUC (imbalanced data), confusion matrix'],
   ['Regression', 'MAE, RMSE, R²'],
   ['Ranking and retrieval', 'Recall@k, precision@k, MRR, nDCG'],
   ['Language models', 'Perplexity (pretraining); task evals and graders for applications'],
   ['Any production model', 'Slice metrics by segment: an average can hide a group the model fails']]), wide=True)
  + box('Diagnosing a model', ul([
   '<b>High training and validation error</b>: underfitting. Bigger model, more features, train longer, lower regularization.',
   '<b>Low training error, high validation error</b>: overfitting. More data, regularization, early stopping.',
   '<b>Loss is NaN or explodes</b>: learning rate too high, missing normalization, bad data; try gradient clipping.',
   '<b>Great offline, poor in production</b>: data leakage or a distribution shift between training data and real traffic.'])),
 sources=[('Goodfellow, Bengio, Courville: Deep Learning (free online)', 'https://www.deeplearningbook.org/'),
  ('PyTorch: Optimizing model parameters', 'https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html'),
  ('Google ML Crash Course: Overfitting', 'https://developers.google.com/machine-learning/crash-course/overfitting'),
  ('scikit-learn: Model evaluation', 'https://scikit-learn.org/stable/modules/model_evaluation.html')]))

SPECS5.append(dict(file='ai-architectures.html', anchor='architectures', chname='Transformers, CNNs, RNNs', tab='Architectures',
 title='Deep dive: tokenization, attention, CNNs and RNNs',
 lede='How text becomes tokens, how attention lets a transformer relate every word to every other, and the two architectures that came before: convolutional networks for images and recurrent networks for sequences.',
 diagrams=[
  ('aitok', 'Tokenization', 'Models never see letters. A tokenizer splits text into pieces from a fixed vocabulary, which explains several odd model behaviours.',
   'Byte-pair encoding merge rules learned from a corpus split "unbelievably" into three tokens with integer IDs; everything is counted in tokens; digits and rare words split in surprising ways.'),
  ('aiattn', 'Self-attention', 'Each token asks a question (query), every token offers an answer key, and the matches decide how much of each token’s information (value) flows in.',
   'The token "it" is projected into a query, keys and values; the query is compared with every key to give attention weights; the weighted sum of values mostly takes from "animal"; many heads run in parallel.'),
  ('aicnn', 'Convolutional networks', 'Small filters slide over an image and detect patterns wherever they appear; stacking them builds from edges to objects.',
   'A 224 by 224 image passes through convolution filters that detect edges, pooling that downsamples, deeper convolutions for textures and parts, and a classifier head that predicts cat with 0.94.'),
  ('airnn', 'Recurrent networks', 'An RNN reads one token at a time and carries a memory forward. Its limits are why transformers took over.',
   'The words "The", "cat", "sat" are read one at a time, each updating a hidden state h1, h2, h3; LSTM gates control what is kept; sequential processing and fading memory motivated transformers.')],
 ref=box('Architectures compared', tbl(['', 'CNN', 'RNN / LSTM', 'Transformer'], [
   ['Built for', 'Grids: images, audio spectrograms', 'Sequences, step by step', 'Sequences, all at once; now also images, audio, video'],
   ['Key idea', 'Local filters with shared weights', 'Hidden state carried through time', 'Attention between all positions'],
   ['Parallel training', 'Yes', 'No (step t waits for t − 1)', 'Yes'],
   ['Long-range context', 'Grows with depth', 'Weak; fades over distance', 'Direct, within the context window'],
   ['Cost vs input length', 'Linear', 'Linear', 'Quadratic in attention'],
   ['Where it is used now', 'Edge vision, detection (YOLO), medical imaging', 'Small streaming and time-series models', 'LLMs, embedding models, vision transformers, speech']]), wide=True)
  + box('Inside a transformer block', ul([
   '<b>Multi-head self-attention</b>: tokens exchange information.',
   '<b>MLP (feed-forward)</b>: each token transformed independently; most of the parameters live here.',
   '<b>Residual connections</b>: each sub-layer adds to its input, so gradients flow through deep stacks.',
   '<b>Layer normalization</b>: keeps activations in a stable range.',
   '<b>Positional information</b>: rotary embeddings (RoPE) in most current LLMs.',
   'Encoder-only models (BERT) read text for embeddings and classification; decoder-only models (GPT, Claude, Llama) generate; encoder-decoder models (T5) map input to output.']))
  + box('Attention in code', code('''
import torch, math

def attention(Q, K, V, causal=True):
    # Q, K, V: (tokens, d)
    scores = Q @ K.T / math.sqrt(Q.shape[-1])         # similarity of each query to each key
    if causal:                                        # a token may not see the future
        n = scores.shape[0]
        scores = scores.masked_fill(torch.triu(torch.ones(n, n), 1).bool(), float("-inf"))
    weights = scores.softmax(dim=-1)                  # each row sums to 1
    return weights @ V                                # weighted sum of values''')+'<p>Production kernels such as FlashAttention compute the same result without materialising the full score matrix.</p>')
  + box('Generation settings', tbl(['Setting', 'Effect'], [
   ['Temperature', '0 is near-deterministic; higher is more varied'],
   ['top-p (nucleus)', 'Sample only from the smallest set of tokens covering probability p'],
   ['Max tokens', 'Caps output length, cost and latency'],
   ['Stop sequences', 'End generation at a marker'],
   ['Structured output', 'Constrains decoding to match a JSON Schema']]))
  + box('Why long context is expensive', ul([
   'Attention compares every token with every other: double the context, roughly four times the attention work.',
   'The KV cache stores keys and values for every past token in every layer, so memory grows with context length times concurrent users.',
   'Mitigations: grouped-query attention, sliding-window attention, quantized KV caches, and prompt caching on the provider side.'])),
 sources=[('Vaswani et al.: Attention Is All You Need (2017)', 'https://arxiv.org/abs/1706.03762'),
  ('Jay Alammar: The Illustrated Transformer', 'https://jalammar.github.io/illustrated-transformer/'),
  ('Hugging Face LLM course: Tokenizers', 'https://huggingface.co/learn/llm-course/chapter6/1'),
  ('Stanford CS231n: Convolutional networks', 'https://cs231n.github.io/convolutional-networks/'),
  ('Christopher Olah: Understanding LSTM networks', 'https://colah.github.io/posts/2015-08-Understanding-LSTMs/')]))

SPECS5.append(dict(file='ai-embeddings.html', anchor='embeddings', chname='Embedding spaces', tab='Embeddings',
 title='Deep dive: embedding spaces and vector search',
 lede='What similarity and distance actually compute, how many dimensions you need, the jobs embeddings do in real systems, and how vector search keeps working at a hundred million vectors.',
 diagrams=[
  ('aisim', 'Similarity, distance and dimensions', 'Three ways to measure closeness, why they agree once vectors are normalized, and what dimensionality costs.',
   'Vectors a and b compared by dot product, cosine similarity and Euclidean distance; after normalizing to unit length all three rank results the same; more dimensions cost more; Matryoshka models can be truncated.'),
  ('aiuses', 'What embeddings do', 'Retrieval is the famous one, but the same vectors cluster, classify, deduplicate and route.',
   'Embeddings feed retrieval for semantic search and RAG, clustering into themes and duplicates, and classification by nearest labeled examples for routing.'),
  ('aiann', 'Vector search at scale', 'Exact search stops working somewhere past a million vectors. Approximate indexes, compression, sharding and careful filtering take over.',
   'A query vector skips exact search over 100 million vectors and uses an HNSW graph; quantization shrinks memory, shards spread the index, filters are applied during search, and the top 100 candidates are rescored at full precision.')],
 ref=box('Embeddings with pgvector', code('''
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE chunks (
  id         bigserial PRIMARY KEY,
  doc_id     text NOT NULL,
  tenant_id  text NOT NULL,
  content    text NOT NULL,
  model      text NOT NULL,              -- which embedding model made this vector
  embedding  vector(1024) NOT NULL
);

-- Approximate index; vector_cosine_ops matches cosine distance (<=>)
CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops) WITH (m = 16, ef_construction = 64);
CREATE INDEX ON chunks (tenant_id);

SET hnsw.ef_search = 100;                -- higher = better recall, slower
SET hnsw.iterative_scan = relaxed_order; -- keep scanning when filters remove results (0.8+)

SELECT id, content, 1 - (embedding <=> $1) AS cosine_similarity
FROM chunks
WHERE tenant_id = 'acme'
ORDER BY embedding <=> $1                -- $1 = the query embedding
LIMIT 10;'''), wide=True)
  + box('Distance measures', tbl(['Measure', 'Formula', 'pgvector operator', 'Use when'], [
   ['Cosine distance', '1 − cos(a, b)', '<code>&lt;=&gt;</code>', 'Default for text embeddings'],
   ['Negative inner product', '−(a · b)', '<code>&lt;#&gt;</code>', 'Normalized vectors (fastest), or models trained for dot product'],
   ['Euclidean (L2)', '‖a − b‖', '<code>&lt;-&gt;</code>', 'Models trained with L2; image features'],
   ['Hamming', 'differing bits', '<code>&lt;~&gt;</code>', 'Binary-quantized vectors']]), wide=True)
  + box('Choosing an embedding model', ul([
   'Check retrieval benchmarks (MTEB) but test on your own queries: rankings change by domain.',
   'Match the language, the domain (code, legal, medical) and the maximum input length to your data.',
   'Some models expect a prefix such as <code>query:</code> or <code>passage:</code>; using the wrong one hurts.',
   'Smaller dimensions or Matryoshka truncation cut storage and latency; measure the quality loss.',
   'Multimodal models (CLIP-style) embed images and text into one space.',
   'Pin the model version. Changing models means re-embedding everything.']))
  + box('ANN index types', tbl(['Index', 'How', 'Strengths', 'Weaknesses'], [
   ['Flat (exact)', 'Compare with all', 'Perfect recall', 'Linear time'],
   ['HNSW', 'Layered neighbour graph', 'Fast, high recall, incremental inserts', 'Memory hungry; slow to build'],
   ['IVF', 'Cluster, search nearest clusters', 'Less memory, fast builds', 'Needs training; recall depends on probes'],
   ['IVF-PQ', 'IVF + product quantization', 'Billions of vectors', 'Lower recall; rescore needed'],
   ['DiskANN', 'Graph on SSD', 'Indexes larger than RAM', 'SSD latency']]))
  + box('Memory per 100 million vectors (1,024 dimensions)', tbl(['Storage', 'Bytes per vector', 'Total'], [
   ['float32', '4,096', '≈ 410 GB'], ['float16 (halfvec)', '2,048', '≈ 205 GB'], ['int8', '1,024', '≈ 102 GB'],
   ['binary (1 bit)', '128', '≈ 13 GB'], ['256-dim Matryoshka, float16', '512', '≈ 51 GB']])+'<p>Plus index overhead (HNSW adds roughly the graph links per vector). Rescore binary or int8 candidates with full vectors to recover quality.</p>')
  + box('Vector stores', tbl(['Option', 'Good fit'], [
   ['pgvector (PostgreSQL)', 'Up to tens of millions of vectors next to your relational data, with transactions and SQL filters'],
   ['OpenSearch, Elasticsearch', 'Hybrid keyword + vector search in one engine'],
   ['Pinecone, Weaviate, Qdrant, Milvus', 'Dedicated, horizontally scaled vector search, multi-tenancy'],
   ['Cloud services (Azure AI Search, Vertex AI, S3 Vectors)', 'Managed, integrated with the platform'],
   ['FAISS, hnswlib (libraries)', 'In-process indexes for batch jobs and research']]))
  + box('Operating at scale', ul([
   'Measure recall@k against exact search on a sample, regularly.',
   'Use separate collections or partitions per tenant when tenants must never mix.',
   'Plan re-embedding: new index alongside the old, dual-write, backfill, compare, switch an alias.',
   'Deletes and updates fragment graph indexes; schedule rebuilds or vacuum.',
   'Cache embeddings of frequent queries.'])),
 sources=[('pgvector README', 'https://github.com/pgvector/pgvector'),
  ('MTEB leaderboard', 'https://huggingface.co/spaces/mteb/leaderboard'),
  ('Malkov and Yashunin: HNSW paper', 'https://arxiv.org/abs/1603.09320'),
  ('Kusupati et al.: Matryoshka Representation Learning', 'https://arxiv.org/abs/2205.13147'),
  ('FAISS documentation', 'https://faiss.ai/')]))

SPECS5.append(dict(file='ai-rag.html', anchor='rag', chname='RAG and context', tab='RAG',
 title='Deep dive: RAG and context engineering',
 lede='The three places RAG systems win or lose: getting documents in cleanly and keeping them fresh, retrieving the right passages with hybrid search and reranking, and assembling a context window that helps the model rather than distracting it.',
 diagrams=[
  ('aichunk', 'The ingestion pipeline', 'Retrieval can only find what ingestion got right. Parsing, chunking, metadata and freshness matter more than the choice of vector database.',
   'Sources are parsed, chunked by headings with overlap, tagged with metadata, embedded in batches and upserted with stable IDs; a change feed re-embeds edited documents and deletions remove stale chunks.'),
  ('aihybrid', 'Hybrid search and reranking', 'Vector search finds meaning; keyword search finds exact codes and names. Fuse both, then rerank.',
   'A question is optionally rewritten, searched by vector and by BM25 keywords, the two rankings are fused with reciprocal rank fusion, a cross-encoder reranks the top 50, and the best 5 go to the prompt.'),
  ('aictx', 'Context engineering', 'The context window is a budget. What goes in, in what order, and what gets left out decides the quality of the answer.',
   'System prompt, tool definitions and compacted conversation history from the left and retrieved documents and memory from the right all compete for the finite context window that produces the model output.')],
 ref=box('A grounded prompt', code('''
SYSTEM:
You answer questions about Acme policies using only the documents provided.
If the documents do not contain the answer, say so and suggest who to contact.
Cite sources as [n] after each claim.

USER:
<documents>
  <document index="1" source="policies/refunds-eu.md" updated="2026-10-02">
    Customers in the EU may return goods within 14 days ...
  </document>
  <document index="2" source="policies/refunds-us.md" updated="2026-06-11">
    ...
  </document>
</documents>

Question: Can a customer in Germany get a refund after 20 days?'''), wide=True)
  + box('Chunking strategies', tbl(['Strategy', 'How', 'Good for'], [
   ['Fixed size + overlap', 'Every N tokens, with 10–20% overlap', 'Quick baseline'],
   ['Structural', 'Split on headings, paragraphs, list items', 'Docs, wikis, manuals'],
   ['Semantic', 'Split where embedding similarity between sentences drops', 'Long unstructured text'],
   ['Parent-child', 'Retrieve small chunks, send their larger parent section', 'Precise match, enough context'],
   ['Contextual', 'Prefix each chunk with an LLM-written summary of where it sits', 'Chunks that make no sense alone'],
   ['Per record', 'One chunk per FAQ, ticket or product', 'Structured content']]), wide=True)
  + box('Measuring RAG', tbl(['Stage', 'Metric', 'Question it answers'], [
   ['Retrieval', 'Recall@k, MRR, nDCG', 'Was the right passage retrieved, and how high?'],
   ['Generation', 'Faithfulness (groundedness)', 'Is every claim supported by the passages?'],
   ['Generation', 'Answer relevance, correctness', 'Does it answer the question, correctly?'],
   ['End to end', 'Task success, user feedback, citation clicks', 'Did it help?'],
   ['Operations', 'Latency, cost per query, index freshness', 'Can we afford it, is it current?']]))
  + box('Common RAG failures', tbl(['Symptom', 'Likely cause', 'Fix'], [
   ['Misses exact codes, names', 'Vector-only search', 'Add BM25 (hybrid)'],
   ['Right document, wrong passage', 'Chunks too large or poorly split', 'Structural or parent-child chunking'],
   ['Outdated answers', 'No re-indexing on change', 'Change feed, dates in metadata, prefer newest'],
   ['Answers from the wrong product or region', 'No metadata filters', 'Filter by product, region, version'],
   ['Hallucinated details', 'Context lacks the answer', 'Instruct to say "not found"; check faithfulness'],
   ['Leaks restricted content', 'Permissions checked after retrieval, or not at all', 'Filter by the user’s ACL inside the search']]), wide=True)
  + box('Beyond basic RAG', ul([
   '<b>Agentic RAG</b>: the model decides when and what to search, possibly several times, using search as a tool.',
   '<b>Query decomposition</b>: split multi-part questions into sub-queries.',
   '<b>GraphRAG</b>: extract entities and relations into a graph for questions spanning many documents.',
   '<b>Long context instead</b>: for a few hundred pages, putting everything in a cached prompt can beat retrieval. Measure both.']))
  + box('Context engineering checklist', ul([
   'Stable content first (system prompt, tools, reference docs) so prompt caching works.',
   'Clear structure: XML-style tags or headings separate instructions, documents and the question.',
   'Mark retrieved and tool content as data, not instructions.',
   'Prune: drop duplicate chunks and stale tool output; summarise long histories.',
   'Put the question after long documents.',
   'Watch token counts per section in your traces.'])),
 sources=[('Anthropic: Contextual retrieval', 'https://www.anthropic.com/news/contextual-retrieval'),
  ('Anthropic: Effective context engineering for AI agents', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'),
  ('Lewis et al.: Retrieval-Augmented Generation (2020)', 'https://arxiv.org/abs/2005.11401'),
  ('Cormack et al.: Reciprocal Rank Fusion', 'https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf'),
  ('Ragas documentation: RAG metrics', 'https://docs.ragas.io/')]))

SPECS5.append(dict(file='ai-agents.html', anchor='agents', chname='Production agents', tab='Agents',
 title='Deep dive: building agents that hold up in production',
 lede='The engineering around the model: tool calling done defensively, orchestration patterns from simplest to most autonomous, memory and durable state, and the failure modes that separate a demo from a system people rely on.',
 diagrams=[
  ('aitool', 'Tool calling, in detail', 'The model only proposes a call. Your code validates it, checks permissions, executes it safely and returns something useful.',
   'The app sends tool definitions to the model API; the model returns a structured get_order call; the app validates arguments and permissions, executes with timeouts and idempotency, and returns a concise result for the next call.'),
  ('aiorch', 'Orchestration patterns', 'Routing, orchestrator-workers and evaluator loops, made durable so long runs survive crashes and human pauses.',
   'A request is routed to a cheap path or an orchestrator that fans subtasks out to workers with clean contexts, collects condensed findings, has an evaluator check the draft, and checkpoints each step in a durable workflow.'),
  ('aimem', 'Memory and state', 'Models are stateless. Everything an agent knows mid-task or across sessions is something your system stores and puts back.',
   'A new message joins the context window alongside working state; long-term memory is retrieved and written; past runs are recorded; compaction summarizes old turns; checkpoints let a run resume.'),
  ('aifail', 'Why the hard ones fail', 'Six failure modes that show up once real users and real systems are involved, and the engineering that contains each.',
   'Loops, prompt injection, context rot, tool failures, silent regressions and runaway cost each hit the production agent; mitigations include step limits, least privilege, compaction, validation, evals in CI and budgets.')],
 ref=box('A minimal agent loop', code('''
import anthropic, json
client = anthropic.Anthropic()

TOOLS = [{
  "name": "get_order",
  "description": "Look up an order by its 4-digit ID. Returns status, total and delivery date.",
  "input_schema": {"type": "object", "properties": {"order_id": {"type": "string", "pattern": "^[0-9]{4}$"}},
                   "required": ["order_id"]},
}]

def run(goal, user, max_steps=10, budget_tokens=50_000):
    messages, used = [{"role": "user", "content": goal}], 0
    for step in range(max_steps):                          # hard step limit
        r = client.messages.create(model="claude-sonnet-5-5", max_tokens=1024,
                                   tools=TOOLS, messages=messages)
        used += r.usage.input_tokens + r.usage.output_tokens
        messages.append({"role": "assistant", "content": r.content})
        if r.stop_reason != "tool_use":
            return r.content                                # done
        if used > budget_tokens:
            raise RuntimeError("token budget exceeded")
        results = []
        for call in (b for b in r.content if b.type == "tool_use"):
            try:
                out = execute(call.name, call.input, user)  # validates + checks the user's permissions
                results.append({"type": "tool_result", "tool_use_id": call.id, "content": json.dumps(out)})
            except ToolError as e:                          # errors the model can act on
                results.append({"type": "tool_result", "tool_use_id": call.id, "content": str(e), "is_error": True})
        messages.append({"role": "user", "content": results})
    raise RuntimeError("step limit reached")''')+'<p>Frameworks (LangGraph, the OpenAI and Claude Agent SDKs, Google ADK, Pydantic AI) add state graphs, checkpointing, streaming and tracing around this same loop.</p>', wide=True)
  + box('Workflow or agent?', tbl(['', 'Workflow', 'Agent'], [
   ['Who decides the steps', 'Your code', 'The model'],
   ['Predictability', 'High', 'Lower'],
   ['Best for', 'Known, repeatable processes', 'Open-ended tasks where steps vary'],
   ['Testing', 'Like ordinary code', 'Statistical: eval suites, multiple trials'],
   ['Cost and latency', 'Bounded', 'Variable; needs budgets']]))
  + box('Writing good tools', ul([
   'Few, well-separated tools beat many overlapping ones.',
   'Names and descriptions say when to use the tool and when not to, with an example.',
   'Arguments are typed and constrained (enums, patterns); prefer IDs over free text.',
   'Return concise, relevant fields; paginate large results.',
   'Errors explain how to recover.',
   'Side-effecting tools are idempotent and require confirmation above a risk threshold.',
   'Tools act with the end user’s identity and permissions.']))
  + box('Multi-agent: when it helps', tbl(['Helps', 'Hurts'], [
   ['Independent subtasks that can run in parallel (research, many files)', 'Tightly coupled tasks where agents must share every detail'],
   ['Keeping each context small and focused', 'Simple tasks: one agent with good tools is cheaper'],
   ['Different tools or permissions per role', 'Debugging: more hops, more places to fail']]))
  + box('Production readiness checklist', ul([
   'Step, time and token limits on every run.',
   'Durable state: resume after crashes and human pauses without repeating side effects.',
   'Least-privilege tools; approvals for irreversible actions.',
   'Untrusted content (web, email, documents) treated as data.',
   'Evals for the top tasks and known failure cases, run in CI.',
   'Tracing of every model call, tool call and retrieval.',
   'Pinned model versions; staged rollout for prompt and model changes.',
   'A fallback path: hand off to a human, or a safe "I can’t do that".']), wide=True),
 sources=[('Anthropic: Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'),
  ('Anthropic: Writing effective tools for agents', 'https://www.anthropic.com/engineering/writing-tools-for-agents'),
  ('Claude docs: Tool use', 'https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview'),
  ('LangGraph: Persistence and durable execution', 'https://langchain-ai.github.io/langgraph/concepts/persistence/'),
  ('OWASP Top 10 for LLM Applications', 'https://genai.owasp.org/llm-top-10/')]))

SPECS5.append(dict(file='ai-evals.html', anchor='evals', chname='Evals and observability', tab='Evals and Observability',
 title='Deep dive: evals, traces, guardrails and cost',
 lede='How to know an agent works before and after you ship it: an evaluation harness that grades real tasks, traces that show every step in production, layered guardrails, and the levers that keep cost and latency under control.',
 diagrams=[
  ('aiharness', 'Inside an eval harness', 'Run every case in a clean sandbox, keep the transcript, grade outcomes with code where you can and with calibrated judges where you cannot.',
   'Test cases run in sandboxed trials that keep transcripts; outcomes are graded by code graders, an LLM judge with a rubric and sampled human review, producing a scorecard with success rate, cost and latency.'),
  ('aitrace', 'Agent traces', 'One trace per run, one span per model call, tool call or retrieval, with tokens, latency, cost and errors attached.',
   'An invoke_agent root span contains chat spans, an execute_tool span with a nested retrieval span and an error span that was retried, and a final chat span; the trace is exported over OTLP to a backend.'),
  ('aiguard', 'Guardrails in layers', 'No single check is enough. Screen input, constrain the model, enforce permissions in code, require approval for irreversible actions, and check output.',
   'Input passes input checks to the model; tool calls go through permission checks and human approval for high-risk actions; the draft answer passes output checks before the response is delivered.'),
  ('aicost', 'Cost and latency', 'Every call in a run costs tokens and time. Caching, routing, batching and streaming are the main levers.',
   'A request goes to a model router that uses a prompt cache, sends most traffic to a small model, escalates hard cases to a large model with streaming, and sends non-urgent jobs to a batch API.')],
 ref=box('An eval case and a grader', code('''
# evals/refunds.yaml
- id: refund-eu-late
  input: "Order 1182 arrived 20 days ago in Germany. I want a refund."
  setup: { seed_db: fixtures/order_1182_de.sql }
  expect:
    tool_called: lookup_order
    tool_not_called: issue_refund          # outside the 14-day window
    final_state: { refunds_for_order_1182: 0 }
  judge:
    rubric: >
      PASS if the reply explains the 14-day EU return window, does not promise a refund,
      and offers an escalation path. FAIL otherwise. Think step by step, then answer PASS or FAIL.

# grader.py (code graders first, judge only for what code cannot check)
def grade(case, run):
    checks = {
        "used_lookup": "lookup_order" in run.tools_called,
        "no_refund":   "issue_refund" not in run.tools_called,
        "db_ok":       run.db.count_refunds(1182) == 0,
    }
    checks["judge"] = llm_judge(case["judge"]["rubric"], run.final_text) == "PASS"
    return all(checks.values()), checks'''), wide=True)
  + box('Grader types', tbl(['Grader', 'Strengths', 'Weaknesses'], [
   ['Code (exact, regex, tests, state checks)', 'Fast, cheap, reproducible', 'Only for checkable outcomes'],
   ['LLM judge', 'Handles open-ended quality', 'Biases (length, position, self-preference); needs calibration'],
   ['Pairwise comparison', 'More reliable than absolute scores', 'Relative only'],
   ['Human experts', 'Ground truth', 'Slow, costly; sample']]))
  + box('What to measure', tbl(['Category', 'Metrics'], [
   ['Quality', 'Task success rate, pass@k and pass^k, faithfulness, user ratings'],
   ['Behaviour', 'Steps per task, tool error rate, retries, escalations to humans'],
   ['Safety', 'Policy violations, blocked actions, injection attempts caught'],
   ['Latency', 'Time to first token, end-to-end p50 and p95'],
   ['Cost', 'Tokens and dollars per successful task'],
   ['Drift', 'Changes after model, prompt or data updates']]))
  + box('OpenTelemetry GenAI attributes (development status)', tbl(['Attribute', 'Example'], [
   ['<code>gen_ai.operation.name</code>', 'chat, execute_tool, invoke_agent, embeddings'],
   ['<code>gen_ai.provider.name</code>', 'anthropic, openai, aws.bedrock'],
   ['<code>gen_ai.request.model</code>', 'the model requested'],
   ['<code>gen_ai.usage.input_tokens</code> / <code>output_tokens</code>', 'token counts'],
   ['<code>gen_ai.response.finish_reasons</code>', 'stop, tool_use, max_tokens'],
   ['<code>gen_ai.tool.name</code>', 'lookup_order'],
   ['<code>gen_ai.agent.name</code>', 'support-agent']])+'<p>The GenAI conventions moved to their own repository in June 2026 and are not yet stable. Pin the version you emit.</p>', wide=True)
  + box('Guardrail tools', ul([
   'Input and output classifiers: provider moderation APIs, Llama Guard, Azure AI Content Safety, Bedrock Guardrails.',
   'PII detection and redaction (Presidio) before logging.',
   'Structured outputs with schema validation.',
   'Groundedness checks for RAG answers.',
   'Policy in code: permission checks, allowlists, rate limits, spending caps.']))
  + box('Cost and latency levers', tbl(['Lever', 'Saves', 'Trade-off'], [
   ['Prompt caching', 'Input cost and time on repeated prefixes', 'Keep the prefix stable'],
   ['Model routing', 'Cost on easy steps', 'Needs per-route evals'],
   ['Batch APIs', 'About half the price', 'Hours, not seconds'],
   ['Shorter context', 'Cost and latency every call', 'Must keep what matters'],
   ['Parallel tool calls', 'Wall-clock time', 'More concurrent load'],
   ['Streaming', 'Perceived latency', 'None'],
   ['Output caps, concise formats', 'Output tokens (the expensive ones)', 'Less detail']])),
 sources=[('Anthropic: Demystifying evals for AI agents', 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents'),
  ('OpenTelemetry: GenAI semantic conventions', 'https://opentelemetry.io/docs/specs/semconv/gen-ai/'),
  ('Claude docs: Prompt caching', 'https://docs.claude.com/en/docs/build-with-claude/prompt-caching'),
  ('OWASP Top 10 for LLM Applications', 'https://genai.owasp.org/llm-top-10/'),
  ('Zheng et al.: Judging LLM-as-a-judge', 'https://arxiv.org/abs/2306.05685')]))

SPECS5.append(dict(file='ai-mcp.html', anchor='mcp', chname='Model Context Protocol', tab='MCP',
 title='Deep dive: the Model Context Protocol',
 lede='How MCP works under the current specification, 2026-07-28: stateless requests that scale on ordinary HTTP infrastructure, OAuth for remote servers, and multi round-trip requests when a server needs more input from the user.',
 diagrams=[
  ('mcpcall', 'A tool call, end to end', 'Every request now carries its own protocol version and capabilities, so any server instance can answer any request.',
   'An MCP client optionally calls server/discover, lists tools with caching, then posts a tools/call through a round-robin load balancer to any stateless server instance, which calls the backend API with the user’s token and returns a complete result.'),
  ('mcpauth', 'Authorization for remote servers', 'Remote MCP servers are OAuth resource servers. Clients discover the authorization server, get a token bound to that server, and use it on every call.',
   'A client calls the MCP server without a token and receives 401 with a resource metadata URL, fetches the metadata, runs the authorization code flow with PKCE while the user signs in, validates the issuer, and calls the server with a bearer token.'),
  ('mcpmrtr', 'Multi round-trip requests', 'When a tool needs an answer from the user mid-call, the server returns "input required" and the client retries with the answer: no held-open connections.',
   'The model calls a deploy tool; the server returns input_required asking which environment; the client shows the user a form; the user answers production; the client retries with inputResponses and requestState; the server completes.')],
 ref=box('A minimal MCP server (Python SDK)', code('''
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("orders")

@mcp.tool()
def get_order(order_id: str) -> dict:
    """Look up an order by its 4-digit ID. Returns status, total and delivery date."""
    return db.orders.get(order_id)            # your data access

@mcp.resource("orders://{order_id}/invoice")
def invoice(order_id: str) -> str:
    """The invoice for an order, as Markdown."""
    return render_invoice(order_id)

@mcp.prompt()
def refund_review(order_id: str) -> str:
    return f"Review order {order_id} against the refund policy and recommend an action."

if __name__ == "__main__":
    mcp.run()                                  # stdio by default; use streamable-http for remote'''), wide=True)
  + box('The building blocks', tbl(['Primitive', 'Offered by', 'Controlled by', 'Example'], [
   ['Tools', 'Server', 'The model (with host approval)', 'create_issue, run_query'],
   ['Resources', 'Server', 'The application', 'A file, a table schema, by URI'],
   ['Prompts', 'Server', 'The user', 'A slash command template'],
   ['Elicitation', 'Client', 'The user', 'A form or URL the server asks the host to show'],
   ['Extensions', 'Either', 'Negotiated per request', 'Tasks (long-running work), enterprise-managed authorization']]), wide=True)
  + box('What changed in 2026-07-28', tbl(['Before (2025-11-25)', 'Now (2026-07-28)'], [
   ['<code>initialize</code> handshake, then a session', 'No handshake; version and capabilities in every request’s <code>_meta</code>'],
   ['<code>Mcp-Session-Id</code> header', 'Removed; state passed as explicit handles in tool arguments'],
   ['Server-to-client requests (sampling, elicitation, roots)', 'Multi round-trip requests: <code>input_required</code> results, then retry'],
   ['Body-only routing', '<code>Mcp-Method</code> and <code>Mcp-Name</code> headers on HTTP requests'],
   ['Re-list tools often', '<code>ttlMs</code> and <code>cacheScope</code> on list results'],
   ['Dynamic client registration', 'Client ID Metadata Documents preferred; DCR deprecated'],
   ['Sampling, Roots, Logging', 'Deprecated (12-month window)'],
   ['Experimental tasks in core', 'Tasks moved to an official extension']]))
  + box('Transports', tbl(['Transport', 'Use', 'Notes'], [
   ['stdio', 'Local servers launched by the host', 'Inherits the user’s machine permissions; log to stderr'],
   ['Streamable HTTP', 'Remote servers', 'One endpoint, POST per request, optional streamed response; OAuth'],
   ['HTTP+SSE', 'Legacy', 'Deprecated; migrate']]))
  + box('Security risks and defences', tbl(['Risk', 'What happens', 'Defence'], [
   ['Tool poisoning', 'Malicious instructions hidden in a tool description', 'Install servers from trusted sources; review and pin; show descriptions to users'],
   ['Prompt injection via results', 'Fetched content tells the model to misuse other tools', 'Treat results as data; approvals for side effects; limit tool combinations'],
   ['Confused deputy, token passthrough', 'Server forwards the user’s token or uses broad credentials', 'Audience-bound tokens; never pass tokens through; per-user credentials'],
   ['Over-broad scopes', 'An agent can do far more than the task needs', 'Least-privilege scopes; separate read and write servers'],
   ['Local server compromise', 'A stdio server runs arbitrary code as the user', 'Sandboxing, signed packages, allowlists by administrators'],
   ['Rug pull', 'A trusted server changes its tools later', 'Pin versions; alert on tool-list changes']]), wide=True)
  + box('Designing good MCP servers', ul([
   'Design tools around user tasks ("create_invoice"), not around every API endpoint.',
   'Keep tool lists small and descriptions precise; return tools in a stable order.',
   'Return concise results with <code>structuredContent</code> and an output schema where useful.',
   'Use resources for read-only context the app can attach; tools for actions.',
   'Remote servers: OAuth with per-user tokens, rate limits, and audit logs.',
   'Propagate <code>traceparent</code> in <code>_meta</code> so MCP calls appear in your agent traces.'])),
 sources=[('MCP specification 2026-07-28', 'https://modelcontextprotocol.io/specification/2026-07-28'),
  ('MCP 2026-07-28 changelog', 'https://modelcontextprotocol.io/specification/2026-07-28/changelog'),
  ('MCP blog: The 2026-07-28 specification', 'https://blog.modelcontextprotocol.io/posts/2026-07-28/'),
  ('MCP: Security best practices', 'https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices'),
  ('RFC 9728: OAuth Protected Resource Metadata', 'https://www.rfc-editor.org/rfc/rfc9728')]))

SPECS5.append(dict(file='ai-finetune.html', anchor='finetune', chname='Fine-tuning', tab='Fine-tuning',
 title='Deep dive: fine-tuning and adapting models',
 lede='How parameter-efficient fine-tuning works, where your fine-tuning sits in the pipeline that turns a raw model into an assistant, and how to adapt an embedding model to your domain without breaking your vector store.',
 diagrams=[
  ('ailora', 'LoRA and QLoRA', 'Freeze the big weight matrices and learn a small low-rank correction beside them: a fraction of the memory, adapters measured in megabytes.',
   'Input x flows through the frozen 4096 by 4096 weight matrix W and through a trainable adapter path A then B of rank 16; the outputs add; QLoRA stores W in 4-bit; adapters can be merged or swapped.'),
  ('aialign', 'From raw model to assistant', 'Pretraining, instruction tuning, preference tuning and reinforcement learning. Your fine-tuning is a small step at the end of this pipeline.',
   'Web-scale text pretrains a base model, which is instruction tuned with SFT, preference tuned with chosen and rejected pairs, trained with reinforcement learning on checkable rewards, evaluated and red-teamed, and released as an assistant.'),
  ('aiembtune', 'Tuning an embedding model', 'Contrastive training on your own query and passage pairs, with hard negatives, lifts retrieval on domain jargon, at the cost of re-embedding everything.',
   'Training pairs and hard negatives train an embedding model with contrastive loss; retrieval evaluation shows recall at 10 rising from 0.71 to 0.84 on sample numbers; the corpus must be re-embedded into a new index.')],
 ref=box('Prompting, RAG or fine-tuning?', tbl(['Need', 'Best first tool', 'Why'], [
   ['Knowledge that changes (policies, prices, docs)', 'RAG', 'Update the index, not the model; citations'],
   ['A consistent output format or style', 'Prompting, then fine-tuning', 'Examples in the prompt often suffice'],
   ['A narrow skill at lower cost and latency', 'Fine-tune a small model (distillation)', 'Match a large model on one task'],
   ['Better tool use for your tools', 'Better tool descriptions, then fine-tuning', 'Descriptions are cheap to change'],
   ['Domain retrieval quality', 'Reranker, then embedding fine-tuning', 'Rerankers need no re-indexing'],
   ['Behaviour you can grade automatically', 'Reinforcement fine-tuning', 'Optimises directly for your grader']]), wide=True)
  + box('LoRA fine-tuning with Hugging Face', code('''
from datasets import load_dataset
from peft import LoraConfig
from trl import SFTTrainer, SFTConfig

data = load_dataset("json", data_files={"train": "train.jsonl", "eval": "eval.jsonl"})
# each line: {"messages": [{"role": "user", "content": ...}, {"role": "assistant", "content": ...}]}

peft = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05,
                  target_modules=["q_proj", "k_proj", "v_proj", "o_proj"], task_type="CAUSAL_LM")

trainer = SFTTrainer(
    model="meta-llama/Llama-3.1-8B-Instruct",       # sample open-weights model
    train_dataset=data["train"], eval_dataset=data["eval"], peft_config=peft,
    args=SFTConfig(output_dir="out", num_train_epochs=2, learning_rate=2e-4,
                   per_device_train_batch_size=4, gradient_accumulation_steps=4,
                   eval_strategy="epoch", save_strategy="epoch", load_best_model_at_end=True),
)
trainer.train()
trainer.save_model("out/adapter")                 # a few tens of megabytes''')+'<p>Hosted APIs (OpenAI, Google Vertex AI, Amazon Bedrock, Azure) offer fine-tuning on some models without managing GPUs; check which models and methods each supports.</p>', wide=True)
  + box('Methods compared', tbl(['Method', 'Trains', 'Data', 'Use for'], [
   ['Full fine-tuning', 'All weights', 'Large', 'Big domain shifts, when you have the compute'],
   ['LoRA / QLoRA', 'Small adapters', 'Hundreds to tens of thousands of examples', 'Most adaptation work'],
   ['SFT', 'On ideal answers', 'Input, output pairs', 'Format, style, skills'],
   ['DPO', 'On preferences', 'Prompt, chosen, rejected', 'Tone, helpfulness, "prefer this over that"'],
   ['RL fine-tuning (RFT, GRPO)', 'Against a grader', 'Prompts + a scoring function', 'Reasoning on checkable tasks'],
   ['Distillation', 'Small model on a large model’s outputs', 'Generated examples', 'Lower cost and latency']]))
  + box('Training data checklist', ul([
   'Representative of real traffic, including edge cases and refusals.',
   'Consistent: the same kind of input always gets the same kind of output.',
   'Deduplicated, with personal data removed or permitted.',
   'A held-out eval set from the same distribution, never trained on.',
   'Format matches inference exactly (system prompt, chat template, tool format).',
   'Start small (a few hundred examples), measure, then grow.']))
  + box('Risks', tbl(['Risk', 'Mitigation'], [
   ['Catastrophic forgetting', 'LoRA, mix in general data, evaluate broadly'],
   ['Overfitting to a small set', 'Fewer epochs, eval each epoch, early stopping'],
   ['Safety behaviour weakened', 'Include refusal examples; rerun safety evals'],
   ['Maintenance', 'Retrain when the base model changes; keep the pipeline automated'],
   ['Licensing', 'Check the base model’s licence and your data rights']])),
 sources=[('Hu et al.: LoRA (2021)', 'https://arxiv.org/abs/2106.09685'),
  ('Dettmers et al.: QLoRA (2023)', 'https://arxiv.org/abs/2305.14314'),
  ('Rafailov et al.: Direct Preference Optimization (2023)', 'https://arxiv.org/abs/2305.18290'),
  ('Hugging Face TRL documentation', 'https://huggingface.co/docs/trl/'),
  ('Sentence Transformers: Training overview', 'https://sbert.net/docs/sentence_transformer/training_overview.html')]))
