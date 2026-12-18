import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // ==================== CHAPTER 1: EMBEDDINGS ====================
  'rag-pipeline-embeddings-intuition': {
    title: 'Why "Canine" Matched "Dog" Without Sharing a Single Letter 🐕',
    emoji: '🐕',
    tagline: 'How dense vector embeddings turn meaning into GPS coordinates in 1536D space.',
    storyScenario: 'A user searches `"How do I reset my password?"` in a doc titled `"Credential Recovery Guide"`. Traditional SQL `LIKE "%reset%"` returns 0 rows, while an embedding model puts both sentences right next to each other on the semantic map!',
    theProblemWithoutIt: {
      codeSnippet: `SELECT * FROM docs WHERE body ILIKE '%reset%'; -- ❌ 0 results!`,
      description: 'Exact keyword matching misses synonyms ("password" vs "credential", "car" vs "automobile").'
    },
    theSolution: {
      codeSnippet: `vec = embed("How do I reset my password?") # [0.021, -0.44, ...]
# Nearest neighbor in Vector DB -> "Credential Recovery Guide" (0.91 similarity)!`,
      description: 'Embeddings map text into dense float vectors where semantically similar concepts cluster together.'
    },
    visualSteps: [
      { label: 'Text -> Embedding Model', sublabel: 'Converts text into 1536-dim float array', accent: 'cyan' },
      { label: 'Vector DB Index', sublabel: 'Stores chunk vectors + text + metadata', accent: 'emerald' },
      { label: 'Retrieve -> Augment -> Generate', sublabel: 'Top-K chunks injected into LLM prompt', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '📚', title: 'Enterprise Knowledge', desc: 'Instant answers across 50,000 internal Confluence & PDF pages.' },
      { icon: '⚠️', title: 'Same Model Rule', desc: 'NEVER embed docs with Model A and query with Model B — their vector spaces are incompatible!' }
    ],
    teachingTakeaway: 'Embeddings encode meaning into vector coordinates; always use the exact same embedding model for indexing and querying.'
  },
  'cosine-dot-l2-distance-metrics': {
    title: 'Cosine vs Dot Product vs L2: Comparing Apples to Angles 📐',
    emoji: '📐',
    tagline: 'Why normalized vectors make Cosine and Dot Product identical — and faster.',
    storyScenario: 'A dev switches a pgvector index from `<=>` (Cosine) to `<->` (L2) and `<#>` (Negative Inner Product) and wonders why the ranking shifts when vectors aren’t unit-normalized!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ Mixing unnormalized vectors with Dot Product:
-- Longer vectors artificially win even if pointing the wrong direction!`,
      description: 'Unnormalized dot product mixes magnitude with angle, skewing similarity.'
    },
    theSolution: {
      codeSnippet: `-- ✅ Normalize embeddings to unit length (||v|| = 1):
-- Cosine Similarity == Dot Product! (Fastest CPU/SIMD ops!)`,
      description: 'When embeddings are L2-normalized (standard for OpenAI/Cohere/BGE), Dot Product equals Cosine Similarity with fewer divisions.'
    },
    visualSteps: [
      { label: 'Cosine Similarity', sublabel: 'Measures angle only (-1 to +1)', accent: 'cyan' },
      { label: 'Dot Product (IP)', sublabel: 'Angle × length (fastest if normalized)', accent: 'emerald' },
      { label: 'Euclidean (L2)', sublabel: 'Straight-line distance between tips', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '🐘', title: 'pgvector Operators', desc: '`<->` = L2, `<=>` = Cosine distance, `<#>` = negative inner product.' },
      { icon: '⚡', title: 'Unit Vectors', desc: 'Check if your embedding model outputs normalized vectors before picking `<#>`.' }
    ],
    teachingTakeaway: 'Normalize embeddings to unit length and match your Vector DB index metric (`cosine` / `ip` / `l2`) to the model’s training metric.'
  },
  'matryoshka-dim-reduction-quantization': {
    title: 'Matryoshka Dolls & Binary Vectors: Cutting Vector RAM by 32x 🪆',
    emoji: '🪆',
    tagline: 'Truncating 3072 dims -> 512 dims and quantizing float32 -> int8 / 1-bit binary.',
    storyScenario: 'Storing 50 million 3072-dimensional `float32` vectors requires ~600GB of expensive RAM! Using Matryoshka truncation (`dimensions=512`) + `int8` scalar quantization shrinks RAM to ~25GB with >97% recall!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ 50M vectors × 3072 dims × 4 bytes (float32) = 614 GB RAM!`,
      description: 'Full-precision 3072d HNSW indexes blow through cloud RAM budgets quickly.'
    },
    theSolution: {
      codeSnippet: `# ✅ Matryoshka dim truncation (512d) + int8 / binary quantization + rescore!`,
      description: 'Matryoshka Representation Learning (MRL) packs the most important signal into the first 256–512 dimensions, and scalar/binary quantization shrinks memory 4x–32x.'
    },
    visualSteps: [
      { label: 'Matryoshka Slice', sublabel: '3072d -> 512d keeps ~98% quality', accent: 'amber' },
      { label: 'Scalar int8 (4x)', sublabel: '4 bytes/dim -> 1 byte/dim', accent: 'cyan' },
      { label: 'Binary 1-bit (32x)', sublabel: 'Oversample top-100, rescore in float32', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💸', title: '12x Lower DB Bill', desc: '512d + int8 fits easily in memory on a modest instance.' },
      { icon: '🔄', title: 'Two-Stage Rescore', desc: 'Search fast quantized vectors for top-100, then rescore top-100 with full float32.' }
    ],
    teachingTakeaway: 'Use Matryoshka dimension reduction (`512d`–`1024d`) and `int8`/binary quantization + rescoring to slash Vector DB RAM.'
  },
  'late-interaction-colbert-multimodal': {
    title: 'One Vector Per Page vs ColBERT Token-Level Late Interaction 🎯',
    emoji: '🎯',
    tagline: 'Why compressing 500 words into 1 vector loses fine details, and how ColBERT / ColPali fix it.',
    storyScenario: 'A 400-word financial table is squished into a single 1536-dim vector. Searching for one specific line item fails because all the numbers averaged out!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Single-vector bottleneck on dense multi-topic pages or complex PDFs`,
      description: 'One vector has to summarize dozens of unrelated numbers and facts in one chunk.'
    },
    theSolution: {
      codeSnippet: `# ✅ Multi-vector Late Interaction (ColBERT / ColPali):
# Every token (or PDF page patch) keeps its own mini-vector, matched via MaxSim!`,
      description: 'ColBERT (text) and ColPali (visual PDF pages) score query tokens against every document token using `MaxSim`, preserving fine-grained accuracy.'
    },
    visualSteps: [
      { label: 'Bi-Encoder (1 Vec)', sublabel: 'Fastest, tiny storage, slight detail loss', accent: 'cyan' },
      { label: 'ColBERT Multi-Vec', sublabel: '1 mini-vector per token -> MaxSim score', accent: 'purple' },
      { label: 'ColPali Vision PDF', sublabel: 'Indexes PDF page images directly (no brittle OCR!)', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📊', title: 'Complex PDFs', desc: 'ColPali retrieves scanned charts and multi-column PDFs without OCR breaking.' },
      { icon: '⚖️', title: 'Storage Tradeoff', desc: 'Use single-vector + hybrid first, ColBERT when fine-grained recall matters.' }
    ],
    teachingTakeaway: 'Single vectors are fast and compact; Late Interaction (ColBERT/ColPali) preserves token- and visual-level precision.'
  },

  // ==================== CHAPTER 2: CHUNKING & METADATA ====================
  'document-parsing-tables-pdfs': {
    title: 'Garbage Extraction In, Hallucinated RAG Out 📄',
    emoji: '📄',
    tagline: 'Why naive `pypdf` destroys multi-column tables, and how layout-aware Markdown parsing saves RAG.',
    storyScenario: 'A two-column PDF pricing sheet is read left-to-right across both columns by a naive parser, turning `"Basic: $10 | Pro: $50"` into `"Basic Pro $10 $50"`!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Naive PDF text dump scrambles 2-column layouts & flattens tables!`,
      description: 'If the parser scrambles table rows before chunking, no embedding model or LLM can recover the truth.'
    },
    theSolution: {
      codeSnippet: `# ✅ Layout-aware parsing (Docling / Unstructured / LlamaParse / MarkItDown):
# Preserves headings, lists, and clean Markdown tables!`,
      description: 'Parse PDFs/DOCX/HTML into clean **Markdown** with preserved table structure (`| Plan | Price |`) BEFORE chunking.'
    },
    visualSteps: [
      { label: 'Layout Detection', sublabel: 'Separates columns, headers, footers, tables', accent: 'amber' },
      { label: 'Markdown Export', sublabel: 'Keeps `# Headings` & `| Table |` rows intact', accent: 'cyan' },
      { label: 'VLM Fallback', sublabel: 'Use Vision LLMs for charts & scanned diagrams', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📑', title: 'Strip Headers/Footers', desc: 'Remove repeated `"Confidential Page 12"` noise from every page.' },
      { icon: '📊', title: 'Tables = Atomic', desc: 'Never split a Markdown table row in half!' }
    ],
    teachingTakeaway: '80% of RAG failures are document-parsing failures: convert PDFs into layout-clean Markdown before chunking.'
  },
  'fixed-recursive-sentence-chunking': {
    title: 'Chopping a Sentence Mid-Word With Fixed 500-Char Chunks ✂️',
    emoji: '✂️',
    tagline: 'Recursive character splitting, overlap windows, and respecting Markdown boundaries.',
    storyScenario: 'Fixed 500-char chunking slices `"Do NOT"` at char 498 and `"reboot prod"` at char 500. Chunk 2 says `"reboot prod"` — completely flipping the meaning!',
    theProblemWithoutIt: {
      codeSnippet: `chunks = [text[i:i+500] for i in range(0, len(text), 500)] # ❌ Cuts mid-word!`,
      description: 'Blind character slicing severs sentences, code blocks, and headings.'
    },
    theSolution: {
      codeSnippet: `# ✅ Recursive / Markdown-aware splitter with 10–15% overlap:
# Split on ["\\n## ", "\\n\\n", "\\n", ". ", " "] with chunk_size=512 tokens`,
      description: 'Split hierarchically along natural structural boundaries (`##` headings -> paragraphs -> sentences) with ~10–15% token overlap.'
    },
    visualSteps: [
      { label: '1. Headings (##)', sublabel: 'Keep sections together first', accent: 'cyan' },
      { label: '2. Paragraphs (\\n\\n)', sublabel: 'Split big sections at paragraph breaks', accent: 'purple' },
      { label: '3. 10–15% Overlap', sublabel: 'Preserves boundary context across chunks', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💻', title: 'AST Code Chunking', desc: 'Split codebases by function/class AST nodes, not arbitrary line counts!' },
      { icon: '📏', title: '256–512 Tokens', desc: 'Sweet spot for dense retrieval precision.' }
    ],
    teachingTakeaway: 'Use structure-aware recursive splitting (Markdown/AST) with 10–15% overlap instead of blind fixed-character slicing.'
  },
  'semantic-parent-child-chunking': {
    title: 'Small Chunks Search Best, Big Chunks Answer Best (Parent-Child) 🪆',
    emoji: '🪆',
    tagline: 'Solving the chunk-size dilemma with Parent-Child (Small-to-Big) retrieval.',
    storyScenario: 'Tiny 128-token chunks match queries accurately, yet lack enough surrounding context for the LLM to answer completely. Giant 2,000-token chunks have great context, yet dilute the embedding vector!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Forced compromise: medium chunks that are mediocre at both search and answering!`,
      description: 'One chunk size cannot simultaneously optimize focused vector search AND rich LLM synthesis.'
    },
    theSolution: {
      codeSnippet: `# ✅ Parent-Child Retrieval:
# 1. Embed & search tiny 150-token child chunks (high precision!)
# 2. Fetch & feed the 1,000-token parent section to the LLM!`,
      description: 'Index small child chunks (or sentences) for razor-sharp matching, then swap in their `parent_id` full section before prompting the LLM.'
    },
    visualSteps: [
      { label: 'Index Child (150 tok)', sublabel: 'Focused vector -> high retrieval precision', accent: 'cyan' },
      { label: 'Lookup parent_id', sublabel: 'Deduplicate multiple child hits -> 1 parent', accent: 'purple' },
      { label: 'Feed Parent (1000 tok)', sublabel: 'LLM gets full surrounding context', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📖', title: 'Legal Clauses', desc: 'Match exact sentence, return entire numbered contract section.' },
      { icon: '🧹', title: 'Dedupe Parents', desc: 'If 3 child chunks from Section 4 match, send Section 4 only once.' }
    ],
    teachingTakeaway: 'Index small chunks for search precision, and return their larger Parent section to the LLM for complete context.'
  },
  'contextual-retrieval-anth-headers': {
    title: 'The Orphan Chunk That Forgot Which Company It Belonged To 🏷️',
    emoji: '🏷️',
    tagline: 'Prepending Breadcrumb Headers & Anthropic’s Contextual Retrieval to chunks.',
    storyScenario: 'A chunk says `"Revenue grew 18% in Q3."` Great — **which company, which year, and which filing?!** Because that info was on page 1, the chunk is orphaned!',
    theProblemWithoutIt: {
      codeSnippet: `chunk = "Revenue grew 18% in Q3." # ❌ Zero entity or year context!`,
      description: 'Isolated chunks lose document title, section heading, and entity context.'
    },
    theSolution: {
      codeSnippet: `contextual_chunk = "[Doc: Acme Corp 2025 10-K | Section: Q3 Results] Revenue grew 18% in Q3."`,
      description: 'Prepend structural breadcrumbs (`[Doc > Section]`) — or use an LLM at ingest time (**Contextual Retrieval**) to add a 1-sentence situational prefix before embedding & BM25!'
    },
    visualSteps: [
      { label: 'Orphan Chunk', sublabel: '"It increased by 18%" (ambiguous)', accent: 'rose' },
      { label: 'Context Prefix', sublabel: 'LLM / breadcrumb adds doc + entity + year', accent: 'amber' },
      { label: 'Embed + BM25', sublabel: 'Cuts retrieval failures up to ~49%', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💸', title: 'Prefix Cache Ingest', desc: 'Use Prompt Caching on the full doc while generating contextual prefixes for all its chunks cheaply!' },
      { icon: '📑', title: 'Markdown Breadcrumbs', desc: 'Free heuristic: prepend `# H1 > ## H2` to every chunk.' }
    ],
    teachingTakeaway: 'Never embed orphan chunks — prepend document/section breadcrumbs or Contextual Retrieval summaries before indexing.'
  },
  'metadata-filtering-acl-tenants': {
    title: 'Tenant Data Leaks in Shared Vector DBs (Pre-Filtering & ACLs) 🔐',
    emoji: '🔐',
    tagline: 'Why post-filtering top-K leaks or returns 0 results, and how Pre-Filtering + RBAC save you.',
    storyScenario: 'You query `top_k=5` across a shared Vector DB and then filter `where tenant_id == "acme"` in Python. All 5 global results belonged to another tenant — so Acme gets 0 results (or worse, sees another tenant’s secret if a bug slips)!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ POST-FILTERING:
results = vectordb.search(query_vec, top_k=5)
filtered = [r for r in results if r.tenant_id == "acme"] # Returns 0 rows!`,
      description: 'Post-filtering starves recall on selective filters and risks multi-tenant data leaks.'
    },
    theSolution: {
      codeSnippet: `# ✅ PRE-FILTERING (Single-Stage Filtered Vector Search):
results = vectordb.search(query_vec, filter={"tenant_id": "acme", "role": {"$in": user_roles}}, top_k=5)`,
      description: 'Push `tenant_id`, `doc_date`, and document ACLs *inside* the Vector DB query (`WHERE` / Qdrant payload index / pgvector iterative scan) so unauthorized vectors are never returned.'
    },
    visualSteps: [
      { label: 'Auth Middleware', sublabel: 'Derive tenant_id & user ACLs on server', accent: 'amber' },
      { label: 'Pre-Filter Index', sublabel: 'Vector search restricts candidates by ACL', accent: 'cyan' },
      { label: 'Zero Cross-Tenant Leak', sublabel: 'Guaranteed K authorized results', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🐘', title: 'pgvector 0.8+', desc: 'Enable `hnsw.iterative_scan = relaxed_order` so filtered HNSW never starves!' },
      { icon: '📅', title: 'Date Filters', desc: 'Filter `year >= 2025` for time-sensitive policy queries.' }
    ],
    teachingTakeaway: 'Always enforce `tenant_id` and user ACLs via Vector DB Pre-Filtering (never Python post-filtering).'
  },

  // ==================== CHAPTER 3: VECTOR INDEXING ====================
  'ann-vs-exact-knn-recall': {
    title: 'Exact kNN vs Approximate Nearest Neighbors (ANN) ⚡',
    emoji: '⚡',
    tagline: 'Trading 1% recall for 100x faster search across 10 million vectors.',
    storyScenario: 'A pgvector table hits 2 million rows with no index. Exact brute-force kNN scans every single vector per query, spiking CPU to 100% and latency to 1.8 seconds!',
    theProblemWithoutIt: {
      codeSnippet: `-- ❌ Sequential brute-force scan over 2,000,000 rows per user search!`,
      description: 'Exact kNN is $O(N \\cdot d)$ per query — great under 10k rows, unusable at millions.'
    },
    theSolution: {
      codeSnippet: `-- ✅ ANN Index (HNSW / DiskANN):
-- 98% recall in 8ms instead of 100% recall in 1,800ms!`,
      description: 'ANN indexes build smart graphs or cluster buckets so queries inspect <1% of vectors in milliseconds, measured by **Recall@K**.'
    },
    visualSteps: [
      { label: 'Exact kNN', sublabel: '100% recall, O(N) scan (OK < 10k rows)', accent: 'amber' },
      { label: 'ANN Index', sublabel: '97–99% recall in <10ms at 10M+ rows', accent: 'emerald' },
      { label: 'Recall@K Metric', sublabel: 'Benchmark ANN vs Exact kNN ground truth', accent: 'cyan' }
    ],
    realLifeExamples: [
      { icon: '📏', title: 'Recall@10', desc: 'Measure how many of Exact kNN’s true top-10 appear in ANN’s top-10.' },
      { icon: '🚀', title: 'Small Tables', desc: 'Under 5,000 chunks? Exact scan in RAM takes <2ms — no index needed.' }
    ],
    teachingTakeaway: 'Use Exact kNN for tiny datasets (<10k) and ANN indexes (HNSW) for scale, validating speed vs Recall@K.'
  },
  'hnsw-graph-ef-m-tuning': {
    title: 'Inside HNSW: Expressways, Local Streets (`M`, `ef_construction`, `ef_search`) 🛣️',
    emoji: '🛣️',
    tagline: 'How Hierarchical Navigable Small World graphs find needles in 5ms.',
    storyScenario: 'You build a default HNSW index and get 82% recall on filtered queries. Turning `ef_search` up from 40 to 120 at query time immediately jumps recall to 97% with zero re-indexing!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Blindly using default M=16, ef_search=40 without tuning recall vs RAM`,
      description: 'Too-low `ef_search` misses true neighbors; too-high `M` wastes gigabytes of RAM.'
    },
    theSolution: {
      codeSnippet: `CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 128);
SET hnsw.ef_search = 100; -- Query-time recall knob!`,
      description: 'HNSW uses sparse top layers ("highways") to jump near the target, and dense bottom layer ("local streets") to zoom in. Tune `M`/`ef_construction` at build time and `ef_search` per query.'
    },
    visualSteps: [
      { label: 'Top Sparse Layer', sublabel: 'Long-range highway jumps across graph', accent: 'purple' },
      { label: 'Bottom Dense Layer', sublabel: 'Local street greedy search (`ef_search`)', accent: 'cyan' },
      { label: 'M & ef_construction', sublabel: 'Build-time connectivity & index quality', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎛️', title: 'Query-Time Knob', desc: 'Increase `ef_search` dynamically for high-stakes queries without rebuilding!' },
      { icon: '🧠', title: 'RAM Hungry', desc: 'HNSW keeps graph links + vectors in RAM for sub-10ms speed.' }
    ],
    teachingTakeaway: 'HNSW trades RAM for ultra-fast high-recall search; tune `M` at build time and `ef_search` at query time.'
  },
  'ivfflat-pq-sq-memory-budget': {
    title: 'IVF-Flat, Product Quantization (PQ) & DiskANN When RAM Runs Out 💾',
    emoji: '💾',
    tagline: 'Scaling to 100M+ vectors without renting a 1TB RAM server.',
    storyScenario: 'Your HNSW index outgrows 64GB RAM and spills to swap, tanking p99 latency from 12ms to 900ms!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Forcing HNSW in float32 when dataset exceeds available RAM`,
      description: 'When HNSW pages thrash on disk/swap, latency collapses.'
    },
    theSolution: {
      codeSnippet: `# ✅ Options when RAM is tight:
# 1. HNSW + Scalar/Binary Quantization (4x–32x less RAM)
# 2. DiskANN / NVMe-backed Vamana graph
# 3. IVF-Flat / IVF-PQ (centroid buckets, slower but tiny RAM)`,
      description: 'Use Scalar Quantization (`int8`), IVF-PQ (clustered + compressed sub-vectors), or DiskANN (SSD-native graph) when datasets outgrow RAM.'
    },
    visualSteps: [
      { label: 'IVF Centroids', sublabel: 'Voronoi buckets; search nearest `nprobe`', accent: 'amber' },
      { label: 'PQ Compression', sublabel: 'Splits vector into codebook IDs (huge savings)', accent: 'purple' },
      { label: 'DiskANN / SQ', sublabel: 'Keeps quantized graph in RAM, full vecs on NVMe', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚠️', title: 'IVF Trap', desc: 'Never build an IVF-Flat index on an empty table — train centroids AFTER loading data!' },
      { icon: '💽', title: 'NVMe DiskANN', desc: 'Powers 100M+ vector search on modest RAM instances.' }
    ],
    teachingTakeaway: 'Keep HNSW in RAM (with `int8` quantization); when datasets exceed RAM, move to DiskANN or IVF-PQ.'
  },
  'pgvector-qdrant-pinecone-ops': {
    title: 'Choosing Your Vector Store: pgvector vs Qdrant vs Serverless DBs 🗄️',
    emoji: '🗄️',
    tagline: 'Why adding `pgvector` to your existing Postgres often beats running a second database.',
    storyScenario: 'A startup already runs PostgreSQL for users, permissions, and docs, yet spins up a separate Vector DB — and now spends weeks syncing deletes and ACLs across two databases!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Dual-write sync bugs between Postgres (source of truth) & separate Vector DB`,
      description: 'Splitting metadata/ACLs and vectors across two systems creates eventual-consistency bugs and double ops.'
    },
    theSolution: {
      codeSnippet: `-- ✅ pgvector in your existing Postgres (up to ~10M+ vectors):
-- ACID joins with users/ACLs, HNSW, tsvector BM25 hybrid in 1 SQL query!
-- ✅ Dedicated (Qdrant / Pinecone / Milvus) at 50M+ scale or heavy multi-vector!`,
      description: 'Start with `pgvector` (or `pgvectorscale`) when you already use Postgres for ACID joins & hybrid SQL; move to Qdrant/Pinecone/Milvus at massive scale or specialized ColBERT needs.'
    },
    visualSteps: [
      { label: 'pgvector (Postgres)', sublabel: 'ACID ACL joins + HNSW + FTS in 1 DB', accent: 'emerald' },
      { label: 'Qdrant / Weaviate / Milvus', sublabel: 'Purpose-built Rust/Go, fast filtering & multi-vec', accent: 'cyan' },
      { label: 'Managed Serverless', sublabel: 'Zero-ops autoscaling (Pinecone / Turbopuffer)', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '🔗', title: 'Zero Sync Drift', desc: 'Deleting a user or doc in Postgres deletes its vectors in the same transaction.' },
      { icon: '🚀', title: 'pgvectorscale', desc: 'StreamingDiskANN + SBQ extends Postgres smoothly to tens of millions of vectors.' }
    ],
    teachingTakeaway: 'Use `pgvector` first if you already run Postgres; adopt dedicated vector engines (Qdrant/Pinecone/Milvus) at massive scale or specialized workloads.'
  },

  // ==================== CHAPTER 4: HYBRID SEARCH & RRF ====================
  'why-dense-vectors-miss-skus': {
    title: 'Why Dense Vectors Failed on `"ERR_0x84F"` & Product SKUs 🔎',
    emoji: '🔎',
    tagline: 'Dense embeddings capture vibes, NOT exact part numbers, acronyms, or error codes.',
    storyScenario: 'An engineer searches the support KB for exact error code `"ERR_CONN_RESET_0x42"`. Dense vector search returns generic articles about `"network troubleshooting"` instead of the exact page mentioning `ERR_CONN_RESET_0x42`!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Pure dense vector search on exact IDs, SKUs, or rare acronyms`,
      description: 'Tokenizers & pooling smooth away exact rare strings into generic semantic neighborhoods.'
    },
    theSolution: {
      codeSnippet: `# ✅ Hybrid Search = Dense Vectors (meaning) + Sparse BM25 (exact keywords)!`,
      description: 'Combine **Dense** semantic search with **Sparse** lexical search (BM25 / SPLADE) so both `"dog/canine"` AND `"SKU-9948-B"` hit #1!'
    },
    visualSteps: [
      { label: 'Dense Vector', sublabel: 'Wins on synonyms & phrasing ("reset" ~ "recover")', accent: 'cyan' },
      { label: 'Sparse BM25', sublabel: 'Wins on exact SKUs, names, error codes', accent: 'amber' },
      { label: 'Hybrid Fusion', sublabel: 'Best of both worlds in every query', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏷️', title: 'E-Commerce SKUs', desc: 'Matches both `"running shoes"` and `"Nike-AJ1-42"`. ' },
      { icon: '🐛', title: 'Code & Log Search', desc: 'Exact symbol/error matching + conceptual intent.' }
    ],
    teachingTakeaway: 'Dense search alone misses exact codes, names, and SKUs — production RAG should almost always be Hybrid Search.'
  },
  'bm25-splade-sparse-vectors': {
    title: 'BM25 Inverted Indexes & Learned Sparse Vectors (SPLADE) 📖',
    emoji: '📖',
    tagline: 'How TF-IDF saturation, length normalization, and SPLADE term expansion work.',
    storyScenario: 'A 10-page doc repeats `"Kubernetes"` 80 times and hijacks naive keyword search. **BM25** applies term-frequency saturation (diminishing returns) and document-length normalization!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Naive word count or SQL ILIKE: keyword-stuffed long docs always win!`,
      description: 'Raw word counts reward spammy repetition and ignore rare-term importance (IDF).'
    },
    theSolution: {
      codeSnippet: `-- ✅ Postgres FTS (tsvector + GIN) / BM25 / SPLADE:
-- Rare exact terms get high IDF weight; repeated terms saturate cleanly!`,
      description: 'BM25 weights rare terms high (`IDF`) and caps repetition (`k1`, `b`), while **SPLADE** uses a transformer to emit sparse vectors expanded with synonyms!'
    },
    visualSteps: [
      { label: 'IDF Rarity', sublabel: '"ERR_0x42" weighs far more than "the"', accent: 'amber' },
      { label: 'TF Saturation', sublabel: '80 repeats barely beats 5 repeats', accent: 'cyan' },
      { label: 'SPLADE Expansion', sublabel: 'Sparse vector + learned synonym weights', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🐘', title: 'Postgres FTS', desc: '`tsvector` + `GIN` index gives fast keyword search right alongside `pgvector`.' },
      { icon: '⚡', title: 'ParadeDB / Qdrant', desc: 'Native BM25 + HNSW in one engine.' }
    ],
    teachingTakeaway: 'BM25 solves exact keyword relevance with IDF + length normalization; SPLADE adds learned term expansion.'
  },
  'reciprocal-rank-fusion-rrf': {
    title: 'Merging Apples & Oranges with Reciprocal Rank Fusion (RRF) 🥣',
    emoji: '🥣',
    tagline: 'Why you can’t add raw BM25 (14.7) + Cosine (0.82), and how `1 / (k + rank)` fixes it.',
    storyScenario: 'BM25 scores range from `0` to `45.0`, while Cosine Similarity ranges from `0.0` to `1.0`. Adding them directly lets BM25 completely drown out semantic results!',
    theProblemWithoutIt: {
      codeSnippet: `score = bm25_score + cosine_score # ❌ 28.4 + 0.89 -> Cosine is ignored!`,
      description: 'Unnormalized scores from different retrieval engines have incompatible scales.'
    },
    theSolution: {
      codeSnippet: `def rrf_score(rank, k=60):
    return 1.0 / (k + rank) # ✅ Rank-based fusion ignores raw score scales!`,
      description: 'Reciprocal Rank Fusion (RRF) merges lists using **rank position** (`1 / (60 + rank)`): docs appearing near the top of *both* Dense and BM25 lists float straight to #1!'
    },
    visualSteps: [
      { label: 'Dense Top-20', sublabel: 'Ranked 1, 2, 3... by Cosine', accent: 'cyan' },
      { label: 'BM25 Top-20', sublabel: 'Ranked 1, 2, 3... by Keyword', accent: 'amber' },
      { label: 'RRF Sum (k=60)', sublabel: 'Docs high in BOTH jump to top!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎛️', title: 'Zero Hyperparam Pain', desc: '`k=60` works robustly out of the box across almost every domain.' },
      { icon: '⚖️', title: 'Weighted RRF', desc: 'Multiply Dense or Sparse rank terms by `alpha` if your domain favors one.' }
    ],
    teachingTakeaway: 'Use Reciprocal Rank Fusion (`1 / (60 + rank)`) to cleanly combine Dense and Sparse rankings without score calibration bugs.'
  },
  'query-rewriting-hyde-decomposition': {
    title: 'Query Rewriting, Multi-Query Expansion & HyDE 🔄',
    emoji: '🔄',
    tagline: 'Fixing vague follow-up questions like "What about its pricing?" before searching.',
    storyScenario: 'Turn 1: `"Compare Redis and Postgres."` Turn 2: `"What about its max memory limit?"` Searching the Vector DB for `"What about its max memory limit?"` fails because `"its"` has no meaning out of context!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Embedding raw pronoun-heavy follow-up: "What about its pricing?"`,
      description: 'Vague conversational queries and multi-part questions produce poor embeddings.'
    },
    theSolution: {
      codeSnippet: `# ✅ Contextual Query Rewrite -> "What is the pricing for Enterprise Redis?"
# ✅ Or Multi-Query / Sub-Question Decomposition for complex comparisons!`,
      description: 'Rewrite conversational follow-ups into standalone search queries, decompose multi-hop questions, or use **HyDE** (embed a hypothetical answer) when query-doc phrasing differs.'
    },
    visualSteps: [
      { label: 'Pronoun Rewrite', sublabel: '"its pricing" -> "Redis Enterprise pricing"', accent: 'cyan' },
      { label: 'Sub-Query Split', sublabel: '"Compare A & B" -> search A + search B', accent: 'purple' },
      { label: 'HyDE (Optional)', sublabel: 'Embed hypothetical answer for jargon gap', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💬', title: 'Multi-Turn Chat', desc: 'Standalone query rewriting is mandatory for conversational RAG.' },
      { icon: '⏱️', title: 'Fast Small Model', desc: 'Use a fast mini model (<200ms) for query rewriting.' }
    ],
    teachingTakeaway: 'Always rewrite pronoun-dependent chat follow-ups into standalone queries before querying your Vector DB.'
  },
  'incremental-sync-dedup-deletes': {
    title: 'The Zombie Chunk Problem: Incremental Sync, Hashing & Deletes 🧟',
    emoji: '🧟',
    tagline: 'Keeping your Vector DB in sync when source docs are edited or deleted.',
    storyScenario: 'HR updates `vacation_policy.pdf` and deletes `2023_bonus.pdf`. Because the ingestion script only *appended* new vectors, the Vector DB still serves 2023’s deleted PDF and duplicate chunks from the old policy!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Append-only ingestion: old chunks stay forever as "zombie" answers!`,
      description: 'Appending without deleting old `doc_id` chunks causes stale contradictions and duplicate top-K slots.'
    },
    theSolution: {
      codeSnippet: `# ✅ Content-Hash Incremental Sync:
# 1. Compute sha256(doc_bytes). Skip if unchanged!
# 2. If changed: DELETE WHERE doc_id = X -> INSERT new chunks (inside transaction)!
# 3. Tombstone/sync deletions from source repo!`,
      description: 'Track `doc_id` + `content_hash` in a sync ledger so unchanged docs are skipped, updated docs atomically replace old chunks, and deleted docs are purged.'
    },
    visualSteps: [
      { label: 'SHA-256 Check', sublabel: 'Skip unchanged docs (saves 90% embed cost)', accent: 'cyan' },
      { label: 'Atomic Replace', sublabel: 'Delete old doc_id chunks -> insert new', accent: 'amber' },
      { label: 'Delete Sync', sublabel: 'Purge vectors when source file is deleted', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🐘', title: 'FK Cascade', desc: 'In `pgvector`, `ON DELETE CASCADE` from `documents` to `chunks` kills zombies automatically!' },
      { icon: '🔄', title: 'Idempotent Re-runs', desc: 'Deterministic chunk IDs (`doc_id:chunk_idx`) prevent duplicates.' }
    ],
    teachingTakeaway: 'Never run append-only RAG ingestion; use content hashes, deterministic IDs, and atomic delete-then-insert per `doc_id`.'
  },

  // ==================== CHAPTER 5: RERANKING & RAGAS EVALS ====================
  'bi-encoder-vs-cross-encoder': {
    title: 'Two-Stage Retrieval: Fast Bi-Encoder + Smart Cross-Encoder Reranker 🎯',
    emoji: '🎯',
    tagline: 'Retrieving Top-50 in 10ms, then reranking to Top-5 with full query-chunk cross-attention.',
    storyScenario: 'Hybrid search returns 50 candidates, and the best answer is sitting at rank #14 — outside the top-5 you pass to the LLM! Adding a **Cross-Encoder Reranker** scores all 50 `(query, chunk)` pairs jointly and promotes #14 straight to #1!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Passing raw Top-5 bi-encoder hits straight to the LLM`,
      description: 'Bi-encoders embed query and doc separately, missing subtle negation or word-interaction nuances.'
    },
    theSolution: {
      codeSnippet: `# ✅ Stage 1: Hybrid Retrieve Top-50 (10ms)
# ✅ Stage 2: Cross-Encoder Rerank (Cohere Rerank / BGE-Reranker) -> Top-5 (80ms)!`,
      description: 'Cross-encoders run full transformer attention across `[query, chunk]` together — too slow for 1M docs, but blazingly accurate on 50 candidates!'
    },
    visualSteps: [
      { label: 'Stage 1: Hybrid Top-50', sublabel: 'High recall net (Dense + BM25 + RRF)', accent: 'cyan' },
      { label: 'Stage 2: Cross-Encoder', sublabel: 'Joint attention scores all 50 pairs (~80ms)', accent: 'purple' },
      { label: 'Top-5 to LLM', sublabel: 'Higher precision, fewer wasted LLM tokens!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📉', title: 'Fewer Hallucinations', desc: 'Filtering out noisy rank 6–50 chunks stops distracting the LLM.' },
      { icon: '💸', title: 'Token Savings', desc: 'Sending 5 laser-focused chunks beats sending 20 noisy ones.' }
    ],
    teachingTakeaway: 'Retrieve wide (Top 30–50 via Hybrid + RRF), then precision-rerank down to Top 5 with a Cross-Encoder.'
  },
  'ragas-triad-faithfulness-recall': {
    title: 'Debugging RAG With the RAG Triad (RAGAS): Retrieval vs Generation 📊',
    emoji: '📊',
    tagline: 'Knowing whether to fix your chunking/index OR your LLM prompt.',
    storyScenario: 'Your RAG bot gives a wrong answer. Engineers spend 3 days tweaking the LLM prompt — when the real bug was that the right chunk was **never retrieved** in the first place!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Only measuring end-to-end "Answer Correctness":
# You have no idea if Retrieval failed or Generation failed!`,
      description: 'Without separating retrieval metrics from generation metrics, teams tune the wrong component.'
    },
    theSolution: {
      codeSnippet: `# ✅ The RAG Triad (RAGAS):
# 1. Context Recall & Precision (Did Retriever fetch the right chunks?)
# 2. Faithfulness (Did LLM stick strictly to retrieved chunks?)
# 3. Answer Relevance (Did LLM actually answer the user's question?)`,
      description: 'Measure **Context Recall/Precision** (Retriever health) separately from **Faithfulness** & **Answer Relevance** (Generator health).'
    },
    visualSteps: [
      { label: 'Context Recall', sublabel: 'Is ground-truth evidence in Top-K?', accent: 'cyan' },
      { label: 'Context Precision', sublabel: 'Are relevant chunks ranked at the top?', accent: 'amber' },
      { label: 'Faithfulness', sublabel: 'Are all LLM claims supported by context?', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔧', title: 'Low Recall Fix', desc: 'Fix chunking, metadata filters, hybrid search, or reranking.' },
      { icon: '🧠', title: 'Low Faithfulness Fix', desc: 'Tighten system prompt, lower temperature, require inline citations.' }
    ],
    teachingTakeaway: 'Evaluate Retrieval (Context Recall/Precision) separately from Generation (Faithfulness) so you fix the right layer.'
  },
  'citations-grounding-abstention': {
    title: 'Inline Citations, Grounding & "I Don’t Know" Abstention 📌',
    emoji: '📌',
    tagline: 'Forcing `[chunk_id]` citations and clean abstention when retrieved context has no answer.',
    storyScenario: 'A user asks `"Does Plan X include dental?"`. The retrieved chunks talk about Plan X’s vision coverage, not dental — so the LLM smoothly invents `"Yes, dental is covered!"` from pretrained priors!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Letting the LLM blend outside parametric memory with retrieved chunks`,
      description: 'Without strict grounding and abstention rules, models fill missing retrieved facts with plausible hallucinations.'
    },
    theSolution: {
      codeSnippet: `# ✅ Grounded Structured Citation Schema:
# {"claims": [{"text": "...", "chunk_id": "doc4#c2"}], "answered": bool}
# + Reranker score threshold (if max_score < 0.25 -> abstain immediately!)`,
      description: 'Require per-claim `[chunk_id]` citations, verify cited IDs exist, and short-circuit with `"I don’t have enough information"` when reranker scores fall below threshold.'
    },
    visualSteps: [
      { label: 'Reranker Threshold', sublabel: 'Short-circuit if top chunk score < 0.25', accent: 'amber' },
      { label: 'Claim -> [chunk_id]', sublabel: 'Every sentence cites retrieved evidence', accent: 'cyan' },
      { label: 'Verify Citations', sublabel: 'Server checks cited IDs exist & match', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚖️', title: 'Legal / Medical RAG', desc: 'Clickable `[1]` footnotes let users verify every claim in 1 click.' },
      { icon: '🛑', title: 'Zero-Cost Abstain', desc: 'Skip calling the LLM entirely if retrieval finds zero relevant chunks!' }
    ],
    teachingTakeaway: 'Require `[chunk_id]` citations, verify them programmatically, and abstain cleanly when retrieval scores are low.'
  },
  'semantic-cache-agentic-rag': {
    title: 'Semantic Caching & Agentic RAG (Self-Corrective Retrieval) 🧠',
    emoji: '🧠',
    tagline: 'Serving repeat semantic questions in 15ms and letting agents loop when first retrieval misses.',
    storyScenario: '1,000 employees ask `"How do I setup VPN?"`, `"VPN setup guide?"`, `"Connect to company VPN"`. A **Semantic Cache** matches the query vector at cosine `>= 0.96` and returns the verified answer in 15ms for $0! Meanwhile, for complex queries, **Agentic RAG** critiques its own retrieval and searches again.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Running full Hybrid + Rerank + Frontier LLM on identical FAQ variants`,
      description: 'Naive RAG repeats expensive retrieval & generation for paraphrased FAQs, yet gives up after 1 bad search on complex multi-hop questions.'
    },
    theSolution: {
      codeSnippet: `# ✅ Fast Path: Semantic Cache (cosine >= 0.96, scoped by tenant/ACL!)
# ✅ Complex Path: Agentic RAG (Retrieve -> Grade Relevance -> Rewrite & Retry!)`,
      description: 'Use **Semantic Caching** (scoped strictly by tenant/ACL!) for high-frequency FAQs, and **Agentic RAG** (CRAG / Self-RAG loops) when initial chunks aren’t sufficient.'
    },
    visualSteps: [
      { label: 'Semantic Cache (0.96)', sublabel: '15ms, $0 LLM cost (scoped by ACL!)', accent: 'cyan' },
      { label: 'Grade Retrieved Docs', sublabel: 'Are chunks actually relevant to query?', accent: 'amber' },
      { label: 'Agentic Rewrite Loop', sublabel: 'If insufficient -> rewrite query & re-search', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔒', title: 'ACL Cache Rule', desc: 'NEVER share a Semantic Cache across tenants or different RBAC roles!' },
      { icon: '🔄', title: 'Bounded Retries', desc: 'Cap Agentic RAG retries at `max_retrievals = 3`.' }
    ],
    teachingTakeaway: 'Scope Semantic Caches strictly by tenant/ACL for instant FAQ speed, and use bounded Agentic RAG loops for hard multi-hop queries.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${title} — Visual Breakdown`,
    emoji: '🔍',
    tagline: 'Mastering production RAG & Vector Search with clear mental models.',
    storyScenario: analogy,
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Blind fixed chunking, dense-only search, zero evals`,
      description: 'Without hybrid search, reranking, and RAGAS evals, retrieval misses key facts and triggers hallucinations.'
    },
    theSolution: {
      codeSnippet: `# ✅ Layout-aware chunks + Hybrid RRF + Cross-Encoder Rerank`,
      description: 'Clean parsing, pre-filtered hybrid search, and grounded citations make RAG accurate and trustworthy.'
    },
    visualSteps: [
      { label: 'Parse & Chunk', sublabel: 'Layout-clean Markdown + Parent-Child', accent: 'cyan' },
      { label: 'Hybrid + RRF', sublabel: 'Dense + BM25 + ACL Pre-Filter', accent: 'purple' },
      { label: 'Rerank & Ground', sublabel: 'Cross-Encoder Top-5 + [chunk_id] citations', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔍', title: 'Production RAG', desc: 'High-precision retrieval prevents downstream LLM hallucinations.' }
    ],
    teachingTakeaway: analogy
  };
}
