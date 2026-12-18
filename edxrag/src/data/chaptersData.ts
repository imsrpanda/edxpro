import { Chapter, Topic } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch-embeddings',
    number: 1,
    title: 'Embedding Models & Dimensionality Mechanics',
    subtitle: 'Semantic coordinates, distance metrics, Matryoshka dims & late interaction',
    description:
      'Master how embedding models map text into dense vectors, choose Cosine vs Dot Product vs L2, shrink Vector DB RAM 4x–32x with Matryoshka & quantization, and understand ColBERT / ColPali late interaction.',
    level: 'Beginner',
    iconName: 'Compass',
    color: '#10b981',
    gradient: 'from-emerald-500 to-teal-600',
    topics: [
      {
        id: 'rag-pipeline-embeddings-intuition',
        title: 'RAG Pipeline & Dense Vector Embeddings Intuition',
        subtitle: 'Why "password" matches "credential" when SQL LIKE returns 0 rows',
        chapterId: 'ch-embeddings',
        level: 'Beginner',
        estimatedMinutes: 12,
        summary:
          'Retrieval-Augmented Generation (RAG) grounds an LLM in your private, up-to-date data at query time. At its core, an **embedding model** converts text into a dense float vector so semantically similar passages sit close together in vector space.',
        realWorldScenarioTitle: 'Zero Results for "Reset Password" in a "Credential Recovery" Doc',
        realWorldScenarioDescription:
          'Users search `"reset password"` while your official handbook says `"credential recovery"`. Keyword `ILIKE` returns 0 rows; semantic vector search finds it immediately.',
        mentalModelAnalogy:
          'Think of embeddings as GPS coordinates in a massive meaning library: "dog", "puppy", and "canine" live on the same shelf even though they share zero letters.',
        underTheHoodNotes: [
          'Two pipelines: **Ingestion** (parse -> chunk -> embed -> store in Vector DB) and **Query** (embed query -> retrieve Top-K -> augment prompt -> generate).',
          '**Silent Truncation & Asymmetric Prefixes**: Embedding models have strict token limits (e.g., 512 to 8,192 tokens) — passing a 4,000-token chunk into a 512-token model silently truncates 85% of the text! Also check if your model requires asymmetric prefixes like `search_query:` vs `search_document:` (Nomic/E5/BGE).',
          '**Re-Indexing & Model Versioning Trap**: Upgrading or swapping embedding models invalidates the entire vector space! Never mix vectors from two models in one collection — run a **blue/green index migration** to re-embed and swap cleanly.'
        ],
        keyTakeaways: [
          'RAG injects fresh, private, citable context without retraining LLM weights.',
          'Chunk well under your embedding model’s max token limit and apply required `search_query:` / `search_document:` prefixes.',
          'Never mix two embedding models in one collection; use blue/green re-indexing on model upgrades.'
        ],
        codeSample: {
          title: 'Minimal Ingestion & Query Embedding Flow',
          description: 'Embed chunks with the same model used at query time.',
          language: 'python',
          code: `MODEL = "text-embedding-3-small"

# Ingestion
doc_vec = embed(MODEL, "Credential Recovery Guide: visit /account/recover")

# Query (MUST use the exact same MODEL!)
query_vec = embed(MODEL, "How do I reset my password?")`
        },
        quiz: [
          {
            id: 'q-emb-1',
            question: 'What happens if you index documents with `embedding-model-A` and search using `embedding-model-B`?',
            options: [
              'Search becomes 2x more accurate',
              'Similarity scores become meaningless garbage because the two models use incompatible vector coordinate spaces',
              'The Vector DB auto-converts them',
              'Only Cosine fails'
            ],
            correctIndex: 1,
            explanation: 'Every embedding model defines its own learned latent geometry; indexing and querying must share the exact same model.'
          },
          {
            id: 'q-emb-2',
            question: 'What are the two main phases of a RAG architecture?',
            options: [
              'Prefill and Decode',
              'Offline Ingestion (chunk, embed, index) and Online Retrieval + Generation',
              'LoRA and DPO',
              'Terraform init and apply'
            ],
            correctIndex: 1,
            explanation: 'Ingestion prepares and indexes chunks; online retrieval fetches Top-K context to ground LLM generation.'
          }
        ],
        badgeReward: 'Vector Explorer',
        playgroundType: 'embeddings'
      },
      {
        id: 'cosine-dot-l2-distance-metrics',
        title: 'Distance Metrics: Cosine vs Dot Product vs Euclidean (L2)',
        subtitle: 'Why unit-normalized embeddings make Cosine and Dot Product identical',
        chapterId: 'ch-embeddings',
        level: 'Beginner',
        estimatedMinutes: 12,
        summary:
          'Vector databases compare embeddings using **Cosine Similarity** (angle), **Dot Product / Inner Product** (angle × magnitude), or **L2 Euclidean** (straight-line distance). When vectors are L2-normalized (`||v|| = 1`), Cosine and Dot Product yield the exact same ranking.',
        realWorldScenarioTitle: 'Mismatched Index Operator in pgvector',
        realWorldScenarioDescription:
          'Creating a pgvector HNSW index with `vector_l2_ops` while querying with `<=>` (Cosine) forces Postgres to ignore the index and fall back to a slow full-table scan!',
        mentalModelAnalogy:
          'Cosine cares only which compass direction two arrows point (`angle`). L2 measures the ruler distance between arrow tips. If all arrows are length 1 (`normalized`), both agree!',
        underTheHoodNotes: [
          'In `pgvector`: `<->` = L2 (`vector_l2_ops`), `<=>` = Cosine distance (`vector_cosine_ops`), `<#>` = negative inner product (`vector_ip_ops`).',
          'Note that `pgvector` `<=>` returns Cosine **Distance** (`1 - similarity`), so smaller = closer (`ORDER BY embedding <=> $1 ASC`).',
          'Normalized embeddings let you use Dot Product (`vector_ip_ops`), avoiding square-root normalization math at query time.'
        ],
        keyTakeaways: [
          'Always match your Vector DB index ops class to your query distance operator.',
          'With unit-normalized embeddings (`||v|| = 1`), Cosine == Dot Product.',
          'Watch distance vs similarity sorting (`ASC` for distance, `DESC` for similarity).'
        ],
        codeSample: {
          title: 'pgvector Operator & Index Alignment',
          description: 'Match the HNSW index opclass to the query operator.',
          language: 'sql',
          code: `-- Index and query MUST use matching cosine ops!
CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops);

SELECT id, content, 1 - (embedding <=> $1) AS cosine_similarity
FROM chunks
ORDER BY embedding <=> $1 ASC
LIMIT 10;`
        },
        quiz: [
          {
            id: 'q-dist-1',
            question: 'When all embeddings are L2-normalized to unit length (`||v|| = 1`), how do Cosine Similarity and Dot Product compare?',
            options: [
              'They give opposite rankings',
              'They are mathematically identical and produce the exact same ranking',
              'L2 becomes 0',
              'Dot product becomes negative'
            ],
            correctIndex: 1,
            explanation: 'Cosine similarity is dot(a, b) / (||a|| * ||b||); when norms are 1, it simplifies to dot(a, b).'
          },
          {
            id: 'q-dist-2',
            question: 'In `pgvector`, what happens if you index with `vector_l2_ops` (`<->`) but query with `<=>` (Cosine)?',
            options: [
              'Postgres converts the index on the fly',
              'Postgres cannot use the HNSW index and falls back to a slow sequential scan',
              'It doubles recall',
              'It returns empty results'
            ],
            correctIndex: 1,
            explanation: 'PostgreSQL indexes are bound to their operator class; mismatched operators bypass the index.'
          }
        ],
        badgeReward: 'Metric Navigator',
        playgroundType: 'embeddings'
      },
      {
        id: 'matryoshka-dim-reduction-quantization',
        title: 'Matryoshka Embeddings & Quantization (int8 / 1-bit Binary)',
        subtitle: 'Cutting Vector DB RAM by 4x–32x while keeping 97%+ recall',
        chapterId: 'ch-embeddings',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          '50M vectors at 3072 dims in `float32` eat ~600GB RAM! **Matryoshka Representation Learning (MRL)** lets you truncate embeddings to `512`–`1024` dims cleanly, and **Scalar (`int8`) / Binary (`1-bit`) Quantization** + float32 rescoring slashes RAM 4x–32x.',
        realWorldScenarioTitle: 'The $4,000/Month Vector DB RAM Bill',
        realWorldScenarioDescription:
          'Storing full `float32` 3072-dim vectors in RAM blew up cloud costs. Truncating to 512 Matryoshka dims + `int8` quantization cut RAM by 24x with <1.5% recall change.',
        mentalModelAnalogy:
          'Matryoshka embeddings pack the big-picture outline in the first 256 numbers and fine details in the rest — like a nested Russian doll where the outer layers still hold the core shape.',
        underTheHoodNotes: [
          'Only truncate dimensions on models trained with **Matryoshka (MRL)** (e.g., OpenAI `text-embedding-3-*`, Nomic, Cohere v3/v4, BGE-M3) — AND re-normalize after slicing!',
          '**Two-Stage Rescoring**: Search fast `int8` or `1-bit` binary vectors for Top-100 candidates, then rescore just those 100 using full `float32` vectors stored on SSD!',
          'Memory math: `N_vectors × dims × bytes_per_dim` (`float32`=4B, `int8`=1B, `binary`=0.125B) × ~1.5x HNSW graph overhead.'
        ],
        keyTakeaways: [
          'Use Matryoshka `dimensions=512` or `1024` to slash storage & bandwidth.',
          'Always L2-renormalize after slicing Matryoshka prefixes.',
          'Pair `int8` / binary quantization with Top-100 float32 rescoring for massive RAM savings.'
        ],
        codeSample: {
          title: 'Matryoshka Slice + Two-Stage Rescore',
          description: 'Request compact MRL dimensions and understand memory savings.',
          language: 'python',
          code: `# 1. Request 512d Matryoshka embedding (6x smaller than 3072d!)
vec_512 = embed("text-embedding-3-large", text, dimensions=512)

# 2. Vector DB searches fast int8/binary index (top_k=100)
#    then rescores those 100 candidates with full precision -> returns top_k=10!`
        },
        quiz: [
          {
            id: 'q-mrl-1',
            question: 'How much memory does `int8` Scalar Quantization save compared to `float32`?',
            options: ['2x', '4x (4 bytes -> 1 byte per dimension)', '32x', '0x'],
            correctIndex: 1,
            explanation: 'float32 uses 4 bytes per dimension while int8 uses 1 byte, cutting vector storage 4x.'
          },
          {
            id: 'q-mrl-2',
            question: 'Why do binary (`1-bit`) vector indexes typically oversample Top-100 and rescore in `float32`?',
            options: [
              'Binary vectors cannot be sorted',
              'Oversampling recovers candidates lost to 1-bit compression, and rescoring Top-100 in float32 restores high precision cheaply',
              'Float32 only works on 100 items',
              'To double RAM usage'
            ],
            correctIndex: 1,
            explanation: 'Two-stage oversample + float32 rescoring combines 32x RAM compression with near-float32 recall.'
          }
        ],
        badgeReward: 'Vector Compressor',
        playgroundType: 'embeddings'
      },
      {
        id: 'late-interaction-colbert-multimodal',
        title: 'Late Interaction (ColBERT) & Vision PDF Retrieval (ColPali)',
        subtitle: 'Token-level MaxSim matching and indexing PDF pages without brittle OCR',
        chapterId: 'ch-embeddings',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'Single-vector embeddings compress an entire 400-word chunk into one vector, blurring fine details. **ColBERT** stores one tiny vector per token and scores via `MaxSim`, while **ColPali** applies the same idea directly to PDF page images — bypassing brittle OCR!',
        realWorldScenarioTitle: 'Complex Multi-Column Charts & Tables Lost in Single Vectors',
        realWorldScenarioDescription:
          'A single vector fails to match specific cells inside dense engineering spec PDFs. ColPali indexes the rendered PDF page patches directly and retrieves the exact page visually.',
        mentalModelAnalogy:
          'Single-vector embedding blends an entire fruit salad into one smoothie. ColBERT keeps each berry separate (`MaxSim`) so you can still match a single blueberry.',
        underTheHoodNotes: [
          'ColBERT’s `MaxSim`: for each query token, find its maximum cosine similarity against all document tokens, then sum across query tokens.',
          'Tradeoff: ColBERT/ColPali uses more storage than single vectors (often mitigated with 2-bit/binary quantization), so many teams use single-vector Hybrid first and ColBERT for high-precision domains.',
          'ColPali pairs a Vision-Language Model (VLM) retriever with a multimodal LLM generator — zero OCR pipeline needed for scanned PDFs!'
        ],
        keyTakeaways: [
          'Single vectors are compact and fast; ColBERT preserves token-level granularity.',
          'ColPali retrieves visually rich PDFs (charts, diagrams, scans) without OCR.',
          'Use `MaxSim` late interaction when dense tables/code details get averaged out.'
        ],
        codeSample: {
          title: 'ColBERT MaxSim Intuition (Python)',
          description: 'Score every query token against its best matching document token.',
          language: 'python',
          code: `import numpy as np

def maxsim(query_vecs: np.ndarray, doc_vecs: np.ndarray) -> float:
    # query_vecs: (Q_tokens, d), doc_vecs: (D_tokens, d)
    sim_matrix = query_vecs @ doc_vecs.T
    return float(sim_matrix.max(axis=1).sum())`
        },
        quiz: [
          {
            id: 'q-col-1',
            question: 'How does **ColBERT** differ from standard single-vector bi-encoder embeddings?',
            options: [
              'ColBERT uses SQL LIKE',
              'ColBERT stores a mini-vector per token and scores via `MaxSim` late interaction instead of pooling the whole chunk into 1 vector',
              'ColBERT disables cosine similarity',
              'ColBERT only works on audio'
            ],
            correctIndex: 1,
            explanation: 'Token-level multi-vector representations preserve fine-grained keyword and phrase matching.'
          },
          {
            id: 'q-col-2',
            question: 'What problem does **ColPali** solve for PDF-heavy RAG pipelines?',
            options: [
              'It eliminates the need for brittle OCR/table extraction by embedding rendered PDF page images directly',
              'It compresses PDFs to ZIP',
              'It replaces HTTP',
              'It removes metadata'
            ],
            correctIndex: 0,
            explanation: 'ColPali uses Vision-Language patch embeddings to retrieve PDF pages visually.'
          }
        ],
        badgeReward: 'Late-Interaction Pro',
        playgroundType: 'embeddings'
      }
    ]
  },
  {
    id: 'ch-chunking',
    number: 2,
    title: 'Document Chunking Strategies & Metadata Tagging',
    subtitle: 'Layout-aware parsing, recursive splitting, Parent-Child, Contextual Retrieval & ACLs',
    description:
      'Parse PDFs and tables cleanly into Markdown, choose structure-aware chunking with overlap, implement Parent-Child (Small-to-Big) retrieval, prepend Contextual Retrieval prefixes, and enforce multi-tenant ACL pre-filtering.',
    level: 'Intermediate',
    iconName: 'Scissors',
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-sky-600',
    topics: [
      {
        id: 'document-parsing-tables-pdfs',
        title: 'Layout-Aware Document Parsing (PDFs, Tables & Markdown)',
        subtitle: 'Why 80% of RAG failures start with broken PDF text extraction',
        chapterId: 'ch-chunking',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Naive PDF text extractors scramble two-column layouts, flatten tables into unreadable numbers, and inject repeating `"Page 4 Confidential"` headers into every chunk. Use layout-aware parsers (**Docling**, **Unstructured**, **LlamaParse**, or **Vision LLMs**) to export clean **Markdown** first.',
        realWorldScenarioTitle: 'Two-Column Pricing Table Scrambled Into Gibberish',
        realWorldScenarioDescription:
          'A naive extractor reads across two PDF columns, merging `"Basic $10"` and `"Pro $50"` into `"Basic Pro $10 $50"`. The LLM confidently quotes the wrong price!',
        mentalModelAnalogy:
          'Chunking raw scrambled PDF text is like chopping rotten vegetables with a nicer knife — if the parser broke the table, retrieval can’t save you.',
        underTheHoodNotes: [
          'Convert PDFs, DOCX, PPTX, and HTML into structured **Markdown** (`# Headings`, `- Lists`, `| Markdown | Tables |`) before chunking.',
          'Strip repeating page headers, footers, and watermarks so they don’t pollute embeddings.',
          'Keep Markdown tables atomic (or attach table headers to every split row group) so columns never lose their labels.'
        ],
        keyTakeaways: [
          'Fix parsing before tuning prompts or vector indexes.',
          'Export to layout-aware Markdown with clean tables.',
          'Use Vision LLMs to transcribe complex charts/diagrams into searchable text.'
        ],
        codeSample: {
          title: 'Clean Markdown Table Preservation',
          description: 'Keep table headers attached when splitting large Markdown tables.',
          language: 'markdown',
          code: `### Pricing Tiers (2026)
| Plan | Monthly USD | Max Seats |
| --- | --- | --- |
| Starter | $19 | 5 |
| Enterprise | $99 | Unlimited |`
        },
        quiz: [
          {
            id: 'q-par-1',
            question: 'Why do naive PDF text extractors often break RAG accuracy on financial or spec documents?',
            options: [
              'PDFs are encrypted with AES',
              'Naive extractors read across multi-column layouts and flatten tables, destroying row-column relationships',
              'Embeddings cannot read numbers',
              'Vector DBs reject Markdown'
            ],
            correctIndex: 1,
            explanation: 'Layout-unaware extraction scrambles columns and tables before chunking even begins.'
          },
          {
            id: 'q-par-2',
            question: 'What intermediate format preserves headings, lists, and tables best for downstream RAG chunking?',
            options: ['Raw binary', 'Clean layout-aware Markdown', 'CSV only', 'Base64'],
            correctIndex: 1,
            explanation: 'Markdown preserves structural hierarchy (#, ##, lists, tables) cleanly for splitters.'
          }
        ],
        badgeReward: 'Layout Extractor',
        playgroundType: 'chunking'
      },
      {
        id: 'fixed-recursive-sentence-chunking',
        title: 'Recursive Structure-Aware Chunking & Overlap Windows',
        subtitle: 'Splitting by headings, paragraphs, and AST nodes instead of arbitrary character counts',
        chapterId: 'ch-chunking',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Fixed-character chunking cuts sentences and code blocks in half. **Recursive splitting** tries structural separators in order (`##` headings -> `\\n\\n` paragraphs -> `. ` sentences), targeting ~256–512 tokens with 10–15% overlap.',
        realWorldScenarioTitle: 'Slicing `"Do NOT"` From `"reboot prod"`',
        realWorldScenarioDescription:
          'A fixed 500-char splitter places `"Do NOT"` at the end of Chunk 1 and `"reboot prod"` at the start of Chunk 2 — causing dangerous partial retrieval!',
        mentalModelAnalogy:
          'Cutting a book by chapters, then paragraphs, then sentences — rather than taking a paper guillotine to every 5 inches.',
        underTheHoodNotes: [
          'Always measure chunk sizes in **tokens** (using your embedding model’s tokenizer), not characters.',
          'For codebases, use **AST-aware chunking** (Tree-sitter) so functions and classes stay intact.',
          'Keep overlap modest (10–15%, e.g. 50 tokens on 400-token chunks) so boundary context survives without bloating index size.'
        ],
        keyTakeaways: [
          'Split along natural boundaries (`##`, `\\n\\n`, sentences) using token counts.',
          'Use AST chunking for source code repositories.',
          'Use 10–15% overlap to preserve cross-boundary sentences.'
        ],
        codeSample: {
          title: 'Markdown-First Recursive Separator Order',
          description: 'Split along headings and paragraphs before falling back to sentences.',
          language: 'python',
          code: `SEPARATORS = ["\\n# ", "\\n## ", "\\n### ", "\\n\\n", "\\n", ". ", " "]
CHUNK_TOKENS = 400
OVERLAP_TOKENS = 50`
        },
        quiz: [
          {
            id: 'q-chk-1',
            question: 'Why is recursive structure-aware splitting better than fixed 500-character slicing?',
            options: [
              'It compresses vectors 10x',
              'It keeps headings, paragraphs, and code blocks intact rather than severing sentences mid-thought',
              'It eliminates embeddings',
              'It skips BM25'
            ],
            correctIndex: 1,
            explanation: 'Respecting structural boundaries preserves semantic coherence inside each chunk.'
          },
          {
            id: 'q-chk-2',
            question: 'What is the purpose of 10–15% chunk overlap?',
            options: [
              'To duplicate the whole database',
              'To preserve continuity when a key idea spans across a chunk boundary',
              'To enable HNSW',
              'To lower temperature'
            ],
            correctIndex: 1,
            explanation: 'A small overlap prevents boundary sentences from losing their context.'
          }
        ],
        badgeReward: 'Chunk Crafter',
        playgroundType: 'chunking'
      },
      {
        id: 'semantic-parent-child-chunking',
        title: 'Parent-Child (Small-to-Big) & Semantic Chunking',
        subtitle: 'Index small 150-token chunks for razor-sharp search; feed 1,000-token parents to the LLM',
        chapterId: 'ch-chunking',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Small chunks (`150` tokens) embed cleanly and match specific questions accurately, while large chunks (`1,000` tokens) give the LLM rich surrounding context. **Parent-Child Retrieval** decouples what you *index* from what you *send to the LLM*!',
        realWorldScenarioTitle: 'Right Sentence Matched, Missing Surrounding Context',
        realWorldScenarioDescription:
          'A 150-token chunk matches `"Refunds require Form B"`, yet the next paragraph (in a different chunk) explains *where* to find Form B. Parent-Child returns the whole parent section automatically!',
        mentalModelAnalogy:
          'Searching a book’s back-of-book **index** (tiny keywords/sentences) to find the page number, then reading the **entire section** on that page.',
        underTheHoodNotes: [
          'Store `parent_id` in every child chunk’s metadata; after retrieving Top-K children, fetch and **deduplicate** their parent sections.',
          'Semantic chunking splits where embedding similarity between adjacent sentences drops sharply — useful for unformatted transcripts without headings, though slower at ingest.',
          'Watch LLM context budget when expanding to parents (e.g., Top-5 unique parents × 800 tokens = 4,000 tokens).'
        ],
        keyTakeaways: [
          'Decouple search chunk size (small: 128–200 tokens) from synthesis context size (large: 600–1200 tokens).',
          'Deduplicate `parent_id`s before sending to the LLM.',
          'Use semantic boundary splitting for unformatted transcripts.'
        ],
        codeSample: {
          title: 'Parent-Child Lookup Flow',
          description: 'Search small child vectors, deduplicate parent IDs, and return full parent sections.',
          language: 'python',
          code: `child_hits = vectordb.search(query_vec, top_k=12)
parent_ids = list(dict.fromkeys(hit.metadata["parent_id"] for hit in child_hits))
parent_docs = docstore.mget(parent_ids[:5]) # Clean, deduped full sections!`
        },
        quiz: [
          {
            id: 'q-pc2-1',
            question: 'What core problem does **Parent-Child (Small-to-Big)** retrieval solve?',
            options: [
              'It removes the need for an LLM',
              'It lets you index small, focused chunks for high search precision while passing larger parent sections to the LLM for complete context',
              'It skips vector indexes',
              'It compresses PDFs'
            ],
            correctIndex: 1,
            explanation: 'Decoupling indexed child chunks from returned parent sections gives both sharp matching and rich context.'
          },
          {
            id: 'q-pc2-2',
            question: 'Why must you deduplicate `parent_id`s after retrieving multiple matching child chunks?',
            options: [
              'So you don’t waste prompt tokens sending the exact same parent section 3 times to the LLM',
              'Because Vector DBs crash',
              'To increase temperature',
              'To disable BM25'
            ],
            correctIndex: 0,
            explanation: 'Multiple child hits from the same section should resolve to one clean copy of the parent.'
          }
        ],
        badgeReward: 'Small-to-Big Architect',
        playgroundType: 'chunking'
      },
      {
        id: 'contextual-retrieval-anth-headers',
        title: 'Contextual Retrieval & Structural Breadcrumb Headers',
        subtitle: 'Fixing orphan chunks like "Revenue grew 18% in Q3" before indexing',
        chapterId: 'ch-chunking',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Standalone chunks lose who/what/when context (`"It grew 18%"`). Prepending structural **Markdown breadcrumbs** (`[Acme Corp 2025 10-K > Q3 Results]`) or generating a 1-sentence **Contextual Retrieval** prefix at ingest time slashes retrieval failures dramatically.',
        realWorldScenarioTitle: 'The Orphan Chunk From 12 Different Annual Reports',
        realWorldScenarioDescription:
          'Searching `"What was Acme’s Q3 growth?"` misses `"Revenue grew 18% in Q3"` because neither `"Acme"` nor `"2025"` appeared inside that paragraph chunk!',
        mentalModelAnalogy:
          'Writing `[Acme Corp | 2025 10-K | Q3]` on the top of every index card before filing it in the cabinet.',
        underTheHoodNotes: [
          'Free win: prepend `[Document Title > H1 > H2]` breadcrumbs to every chunk before embedding AND BM25 indexing.',
          'Anthropic’s **Contextual Retrieval**: send the full doc (cached via Prefix Prompt Caching!) + each chunk to a fast LLM to generate a 50-token situational summary prepended to the chunk.',
          'Combining Contextual Embeddings + Contextual BM25 + Reranking reduces retrieval failure rates substantially.'
        ],
        keyTakeaways: [
          'Never index context-free orphan chunks.',
          'At minimum, prepend `[Doc Title > Heading Path]` breadcrumbs.',
          'Use Prefix Prompt Caching to run LLM Contextual Retrieval cheaply at ingest.'
        ],
        codeSample: {
          title: 'Breadcrumb + Contextualized Chunk',
          description: 'Enrich chunk text before generating embeddings and BM25 tokens.',
          language: 'python',
          code: `enriched_text = (
    f"[Source: {doc.title} | Section: {chunk.heading_path} | Year: {doc.year}]\\n"
    f"{chunk.context_summary}\\n\\n{chunk.raw_text}"
)`
        },
        quiz: [
          {
            id: 'q-cr-1',
            question: 'Why does prepending `[Acme Corp | 2025 10-K | Q3]` to a chunk help BOTH Dense embeddings and BM25?',
            options: [
              'It makes chunks shorter',
              'It injects missing entity, document, and time context directly into the chunk’s vector and lexical tokens',
              'It disables HNSW',
              'It replaces rerankers'
            ],
            correctIndex: 1,
            explanation: 'Orphan chunks lack entity/document terms that users include in queries.'
          },
          {
            id: 'q-cr-2',
            question: 'How do you generate LLM Contextual Retrieval prefixes across a 50-chunk document without paying 50x full-doc input cost?',
            options: [
              'Use temperature 2.0',
              'Use Prefix Prompt Caching on the full document so chunks 2..50 reuse the cached document KV prefix at 50–90% discount',
              'Skip embeddings',
              'Use L2 distance'
            ],
            correctIndex: 1,
            explanation: 'Caching the full document prefix makes per-chunk contextualization very inexpensive.'
          }
        ],
        badgeReward: 'Context Enricher',
        playgroundType: 'chunking'
      },
      {
        id: 'metadata-filtering-acl-tenants',
        title: 'Metadata Pre-Filtering, Multi-Tenancy & Document ACLs',
        subtitle: 'Why post-filtering leaks data or returns 0 results — and how Pre-Filtering wins',
        chapterId: 'ch-chunking',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'In multi-tenant or permissioned enterprise RAG, you MUST filter by `tenant_id`, `allowed_roles`, and `doc_date` **during** vector index search (Pre-Filtering), never after fetching global Top-K in application code.',
        realWorldScenarioTitle: 'Post-Filtering Returns 0 Results for a Small Tenant',
        realWorldScenarioDescription:
          'Querying global `top_k=5` and filtering `tenant_id == "startup_b"` in Python returns 0 results because all 5 global hits belonged to a larger tenant — or risks leaking data if a filter bug slips!',
        mentalModelAnalogy:
          'Post-filtering grabs 5 random books from the whole city library and throws out any you’re not allowed to read (often leaving 0). Pre-filtering only searches inside your locked company shelf.',
        underTheHoodNotes: [
          'Always inject `tenant_id` and `user_roles` from your authenticated server session, never from user/LLM text.',
          '**HNSW Cardinality Trap**: Post-filtering drops recall when an ACL matches only 1% of docs, while naive pre-filtering can break HNSW graph connectivity! Modern engines solve this via **filtered HNSW traversal** (Qdrant’s payload-indexed HNSW) or **iterative scans** (`pgvector >= 0.8.0`: `SET hnsw.iterative_scan = relaxed_order;`).',
          'Create payload/metadata indexes (`GIN` / B-tree in Postgres, payload index in Qdrant) on filter columns.'
        ],
        keyTakeaways: [
          'Always use Vector DB **Pre-Filtering** for `tenant_id` and ACLs, never Python post-filtering.',
          'Enable `hnsw.iterative_scan` in pgvector 0.8+ for selective filtered queries.',
          'Index metadata fields (`tenant_id`, `created_at`, `acl`) properly.'
        ],
        codeSample: {
          title: 'Safe Multi-Tenant Pre-Filtered pgvector Search',
          description: 'Use iterative_scan + WHERE tenant_id + ACL array overlap.',
          language: 'sql',
          code: `SET LOCAL hnsw.iterative_scan = relaxed_order;

SELECT id, content
FROM chunks
WHERE tenant_id = $1
  AND allowed_roles && $2::text[] -- ACL overlap!
ORDER BY embedding <=> $3
LIMIT 10;`
        },
        quiz: [
          {
            id: 'q-acl-1',
            question: 'What happens when you fetch global `top_k=10` from a Vector DB and filter `tenant_id` afterward in Python (Post-Filtering)?',
            options: [
              'Recall improves',
              'Small tenants often get 0 results (because top-10 belonged to other tenants) and you risk security bugs',
              'It runs faster',
              'It updates HNSW'
            ],
            correctIndex: 1,
            explanation: 'Post-filtering starves selective filters and fails to isolate tenant candidates at the index level.'
          },
          {
            id: 'q-acl-2',
            question: 'In `pgvector` 0.8+, which setting prevents selective `WHERE` filters from returning fewer than `LIMIT K` rows on an HNSW index?',
            options: [
              'SET enable_seqscan = off',
              'SET hnsw.iterative_scan = relaxed_order',
              'SET temperature = 0',
              'VACUUM FULL'
            ],
            correctIndex: 1,
            explanation: 'iterative_scan continues traversing the HNSW graph until enough filter-matching rows are collected.'
          }
        ],
        badgeReward: 'ACL Gatekeeper',
        playgroundType: 'chunking'
      }
    ]
  },
  {
    id: 'ch-indexing',
    number: 3,
    title: 'Vector Indexing: HNSW vs IVF-Flat',
    subtitle: 'ANN recall tradeoffs, HNSW tuning, quantization/DiskANN & choosing a Vector DB',
    description:
      'Benchmark ANN vs Exact kNN Recall@K, tune HNSW (M, ef_construction, ef_search), scale past RAM with IVF-PQ & DiskANN, and pick pgvector vs Qdrant vs Pinecone pragmatically.',
    level: 'Intermediate',
    iconName: 'Network',
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-purple-600',
    topics: [
      {
        id: 'ann-vs-exact-knn-recall',
        title: 'Exact kNN vs Approximate Nearest Neighbors (ANN) & Recall@K',
        subtitle: 'Trading 1–2% recall for 100x faster millisecond search',
        chapterId: 'ch-indexing',
        level: 'Beginner',
        estimatedMinutes: 12,
        summary:
          'Exact k-Nearest Neighbors (kNN) compares your query against 100% of vectors — 100% recall, yet $O(N)$ slow at scale. **ANN** indexes (HNSW, IVF, DiskANN) inspect <1% of vectors to hit 97–99% **Recall@K** in single-digit milliseconds.',
        realWorldScenarioTitle: 'Unindexed 2M-Row pgvector Table Hits 1.8s Latency',
        realWorldScenarioDescription:
          'A team ships `pgvector` without creating an HNSW index. At 5,000 rows it took 3ms; at 2,000,000 rows every search pegs CPU at 100% and takes 1.8 seconds!',
        mentalModelAnalogy:
          'Exact kNN checks every single person in a stadium to find your closest twin. ANN walks straight to the right section using signs — 100x faster with 98% accuracy.',
        underTheHoodNotes: [
          'Always measure **Recall@K**: `(ANN_top_K ∩ Exact_kNN_top_K) / K`.',
          'For tiny tables (<10,000 chunks), Exact kNN in RAM takes <5ms and needs zero index memory.',
          'Never tune an ANN index blindly — benchmark latency AND Recall@10 against Exact kNN ground truth.'
        ],
        keyTakeaways: [
          'Use Exact kNN below ~10k vectors; use ANN (HNSW/DiskANN) at larger scale.',
          'Validate ANN speedups using Recall@K against Exact kNN.',
          'Verify `EXPLAIN ANALYZE` in pgvector actually uses the index!'
        ],
        codeSample: {
          title: 'Measuring Recall@10 Against Exact kNN',
          description: 'Verify your ANN index keeps >= 95% recall.',
          language: 'python',
          code: `def recall_at_k(ann_ids: list[str], exact_ids: list[str], k: int = 10) -> float:
    return len(set(ann_ids[:k]) & set(exact_ids[:k])) / k`
        },
        quiz: [
          {
            id: 'q-ann-1',
            question: 'How is **Recall@10** of an ANN vector index measured?',
            options: [
              'By GPU temperature',
              'The fraction of Exact kNN’s true top-10 neighbors that appear in the ANN index’s top-10 results',
              'By disk size in GB',
              'By LLM token count'
            ],
            correctIndex: 1,
            explanation: 'Recall@K compares approximate index results against exact brute-force ground truth.'
          },
          {
            id: 'q-ann-2',
            question: 'When is Exact kNN (no ANN index) actually fine to use?',
            options: [
              'At 100 million vectors',
              'On small datasets (< ~10,000 vectors) where a brute-force scan in RAM already takes a few milliseconds',
              'Never',
              'Only with binary quantization'
            ],
            correctIndex: 1,
            explanation: 'Small datasets scan quickly without index build time or RAM overhead.'
          }
        ],
        badgeReward: 'Recall Benchmarker',
        playgroundType: 'indexing'
      },
      {
        id: 'hnsw-graph-ef-m-tuning',
        title: 'HNSW Internals: M, ef_construction & Query-Time ef_search',
        subtitle: 'Navigating hierarchical small-world highways in <10ms',
        chapterId: 'ch-indexing',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          '**HNSW (Hierarchical Navigable Small World)** builds a multi-layer proximity graph: sparse top layers make long-range jumps, and the dense bottom layer zooms in locally. Tune `M` & `ef_construction` at build time, and `ef_search` dynamically at query time!',
        realWorldScenarioTitle: 'Boosting Recall From 82% to 97% With Zero Re-Indexing',
        realWorldScenarioDescription:
          'Filtered queries only hit 82% recall with default `ef_search=40`. Raising `SET hnsw.ef_search = 120` at query time boosts recall to 97% immediately.',
        mentalModelAnalogy:
          'Flying cross-country via major hub airports (top sparse layer), then taking regional highways, then local streets (`ef_search`) to the exact house.',
        underTheHoodNotes: [
          '`M` (default `16`): max edges per node. Higher `M` (`24`–`32`) improves recall on high-dim data at the cost of more RAM and slower inserts.',
          '`ef_construction` (default `64`–`128`): candidate list size while building the graph. Higher = better graph quality, slower build, ZERO query-time RAM penalty.',
          '`ef_search` (default `40`): candidate beam width at query time. Raise dynamically for high-recall queries!'
        ],
        keyTakeaways: [
          'HNSW is the default go-to ANN index when vectors fit in RAM.',
          'Tune `ef_search` at query time for instant recall vs latency control.',
          'Raise `ef_construction` (`128`–`200`) for better graph quality without adding query RAM.'
        ],
        codeSample: {
          title: 'HNSW Build & Query-Time Tuning',
          description: 'Create an HNSW index and adjust ef_search per transaction.',
          language: 'sql',
          code: `CREATE INDEX chunks_hnsw_idx ON chunks
USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 128);

-- At query time for high-precision queries:
SET LOCAL hnsw.ef_search = 120;`
        },
        quiz: [
          {
            id: 'q-hnsw-1',
            question: 'Which HNSW parameter can be adjusted dynamically at **query time** without rebuilding the index?',
            options: ['M', 'ef_construction', 'ef_search', 'dimensions'],
            correctIndex: 2,
            explanation: 'ef_search controls the query-time search beam width and can be tuned per query.'
          },
          {
            id: 'q-hnsw-2',
            question: 'What does increasing `M` in HNSW trade off?',
            options: [
              'Higher recall and connectivity in exchange for higher RAM usage and slower index builds',
              'Lower RAM usage',
              'Smaller dimensions',
              'Disables cosine similarity'
            ],
            correctIndex: 0,
            explanation: 'M sets the maximum neighbor links per node, increasing both graph memory and recall.'
          }
        ],
        badgeReward: 'Graph Navigator',
        playgroundType: 'indexing'
      },
      {
        id: 'ivfflat-pq-sq-memory-budget',
        title: 'IVF-Flat, Product Quantization (PQ) & DiskANN Memory Scaling',
        subtitle: 'What to do when your HNSW index outgrows RAM',
        chapterId: 'ch-indexing',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'HNSW thrives in RAM; once vectors spill to disk/swap, p99 latency spikes 50x. When RAM is constrained, use **Scalar Quantization (`int8`)**, **IVF-PQ** (k-means centroid buckets + codebook compression), or **DiskANN** (NVMe SSD-native graph).',
        realWorldScenarioTitle: 'HNSW Outgrowing 64GB RAM and Thrashing Swap',
        realWorldScenarioDescription:
          'A growing corpus pushes an unquantized HNSW index past 64GB RAM. Page faults send p99 latency from 12ms to 900ms until `int8` quantization or DiskANN is enabled.',
        mentalModelAnalogy:
          '**IVF** sorts books into 1,000 labeled topic bins (`lists`) and only opens the nearest `nprobe` bins. **PQ** abbreviates each vector into compact codebook IDs.',
        underTheHoodNotes: [
          'In IVF-Flat, NEVER create the index on an empty table — load data first so k-means centroids represent real clusters, and tune `nprobe` at query time.',
          '**DiskANN** (and `pgvectorscale` StreamingDiskANN) keeps a compressed graph in RAM while streaming full vectors from fast NVMe SSDs.',
          'Always budget RAM for HNSW = `num_vectors × (dims × bytes + 8 × M)`.'
        ],
        keyTakeaways: [
          'Keep HNSW hot in RAM; use `int8` / binary quantization to fit 4x–32x more vectors.',
          'Use DiskANN or IVF-PQ when datasets exceed available RAM.',
          'Never train IVF centroids on an empty table.'
        ],
        codeSample: {
          title: 'IVF-Flat Build & nprobe Tuning',
          description: 'Build IVF-Flat after loading data and tune nprobe.',
          language: 'sql',
          code: `-- Build AFTER inserting rows! (lists ≈ sqrt(rows) or rows/1000)
CREATE INDEX ON chunks USING ivfflat (embedding vector_cosine_ops) WITH (lists = 1000);

-- Search nearest 20 centroid buckets at query time:
SET LOCAL ivfflat.probes = 20;`
        },
        quiz: [
          {
            id: 'q-ivf-1',
            question: 'Why should you NEVER create an `IVF-Flat` index on an empty table before inserting vectors?',
            options: [
              'Postgres throws a syntax error',
              'IVF needs existing vectors to compute meaningful k-means cluster centroids (`lists`)',
              'IVF deletes rows',
              'It disables SQL'
            ],
            correctIndex: 1,
            explanation: 'Centroid clustering depends on representative data distribution during index creation.'
          },
          {
            id: 'q-ivf-2',
            question: 'What happens when an HNSW index no longer fits in system RAM and starts swapping to disk?',
            options: [
              'Recall hits 100%',
              'Random graph-hop page faults cause massive p99 latency spikes',
              'Inserts become instant',
              'Dimensions shrink automatically'
            ],
            correctIndex: 1,
            explanation: 'HNSW performs many random memory hops, which are catastrophic on slow swap/disk unless designed for SSD like DiskANN.'
          }
        ],
        badgeReward: 'Memory Architect',
        playgroundType: 'indexing'
      },
      {
        id: 'pgvector-qdrant-pinecone-ops',
        title: 'Vector Store Architecture: pgvector vs Qdrant vs Serverless',
        subtitle: 'Avoiding dual-database sync bugs when Postgres already holds your truth',
        chapterId: 'ch-indexing',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Don’t adopt a second database lightly. **pgvector** (plus `pgvectorscale`) handles millions of vectors inside PostgreSQL with ACID transactions, `JOIN` ACLs, and native `tsvector` hybrid search. Move to **Qdrant / Pinecone / Milvus** at massive scale or specialized multi-vector needs.',
        realWorldScenarioTitle: 'Dual-Write ACL Sync Bugs Between Postgres & Vector DB',
        realWorldScenarioDescription:
          'A team keeps permissions in Postgres and vectors in a separate DB. When a user’s access is revoked in Postgres, stale vector metadata lags behind!',
        mentalModelAnalogy:
          'If your restaurant already has a great walk-in fridge (`Postgres`), adding a vector shelf (`pgvector`) avoids driving across town to a second warehouse for every order.',
        underTheHoodNotes: [
          '`pgvector` wins on: ACID transactions (`ON DELETE CASCADE`), relational `JOIN`s for complex ACLs, and 0 extra infra.',
          '**Qdrant** (Rust) shines for: blazing filtered HNSW, native sparse + dense + ColBERT multi-vector storage, and horizontal sharding.',
          '**Pinecone / Turbopuffer** shine for: zero-ops serverless autoscaling and object-storage-backed multi-tenant namespaces.'
        ],
        keyTakeaways: [
          'Start with `pgvector` if your app already runs PostgreSQL.',
          'Choose Qdrant/Milvus/Pinecone when scaling to 50M+ vectors, heavy ColBERT, or dedicated serverless multi-tenancy.',
          'Avoid split-brain ACLs between transactional DB and Vector DB.'
        ],
        codeSample: {
          title: 'ACID Document + Chunk Schema in pgvector',
          description: 'Automatic cascade delete prevents zombie chunks when docs are deleted.',
          language: 'sql',
          code: `CREATE TABLE documents (id UUID PRIMARY KEY, tenant_id TEXT NOT NULL, title TEXT);
CREATE TABLE chunks (
  id UUID PRIMARY KEY,
  doc_id UUID REFERENCES documents(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  embedding vector(512)
);`
        },
        quiz: [
          {
            id: 'q-vdb-1',
            question: 'What is the biggest operational advantage of using `pgvector` inside your existing PostgreSQL database?',
            options: [
              'It runs without SQL',
              'ACID transactions, `ON DELETE CASCADE`, and relational `JOIN`s for user permissions without dual-write sync bugs',
              'Unlimited free RAM',
              'No index needed'
            ],
            correctIndex: 1,
            explanation: 'Keeping relational ACLs and vector chunks in one ACID database eliminates sync drift.'
          },
          {
            id: 'q-vdb-2',
            question: 'When does a dedicated vector engine (like Qdrant, Milvus, or Pinecone) make strong sense over single-node Postgres?',
            options: [
              'For 500 FAQ rows',
              'At 50M+ vectors, heavy multi-vector ColBERT, or horizontally sharded high-QPS workloads',
              'When you only need exact SQL LIKE',
              'When you have 1 tenant'
            ],
            correctIndex: 1,
            explanation: 'Purpose-built vector databases excel at massive distributed scale and specialized multi-vector indexing.'
          }
        ],
        badgeReward: 'Storage Pragmatist',
        playgroundType: 'indexing'
      }
    ]
  },
  {
    id: 'ch-hybrid',
    number: 4,
    title: 'Hybrid Search (Dense + Sparse) & Reciprocal Rank Fusion',
    subtitle: 'BM25, SPLADE, RRF fusion, query rewriting & incremental sync',
    description:
      'Fix dense search blind spots on exact SKUs and error codes with BM25/SPLADE, merge rankings cleanly via Reciprocal Rank Fusion (RRF), rewrite multi-turn follow-ups, and eliminate zombie chunks.',
    level: 'Intermediate',
    iconName: 'GitMerge',
    color: '#0ea5e9',
    gradient: 'from-sky-500 to-indigo-600',
    topics: [
      {
        id: 'why-dense-vectors-miss-skus',
        title: 'Why Dense Vectors Miss Exact SKUs, Acronyms & Error Codes',
        subtitle: 'Semantic meaning vs exact lexical precision',
        chapterId: 'ch-hybrid',
        level: 'Beginner',
        estimatedMinutes: 12,
        summary:
          'Dense embeddings excel at synonyms and paraphrasing, yet frequently miss exact part numbers (`SKU-9948-B`), error codes (`ERR_0x84F`), and rare proper nouns. **Hybrid Search** combines Dense + Sparse retrieval so neither fails.',
        realWorldScenarioTitle: 'Support Bot Misses Exact Error Code `ERR_0x84F`',
        realWorldScenarioDescription:
          'A customer pastes `ERR_0x84F`. Pure cosine similarity returns generic troubleshooting docs instead of the one doc containing `ERR_0x84F`!',
        mentalModelAnalogy:
          'Dense search understands *vibes* ("big red fruit" -> apple); Sparse search checks the *exact barcode* (`SKU-9948-B`). Production needs both!',
        underTheHoodNotes: [
          'BPE tokenizers split rare alphanumeric codes into awkward subwords, diluting their dense vector representation.',
          'Always evaluate Dense-only vs Sparse-only vs Hybrid on a test set containing both conceptual questions AND exact-code lookups.'
        ],
        keyTakeaways: [
          'Dense vectors = conceptual meaning; Sparse BM25 = exact tokens/IDs/acronyms.',
          'Hybrid Search should be your default baseline for production RAG.'
        ],
        codeSample: {
          title: 'Dense vs Hybrid Failure Example',
          description: 'Conceptual queries vs exact SKU/error lookups.',
          language: 'text',
          code: `Query: "How to fix ERR_CONN_0x84F?" -> Sparse BM25 wins (exact token match)
Query: "How do I recover locked account?" -> Dense Vector wins (synonym match)
Production Solution -> Run BOTH and fuse!`
        },
        quiz: [
          {
            id: 'q-hyb-1',
            question: 'Why do pure dense vector embeddings often perform poorly on exact product SKUs or error codes like `ERR_0x84F`?',
            options: [
              'Embeddings delete numbers',
              'Rare alphanumeric strings lack rich semantic training context and get smoothed out in dense space',
              'Cosine similarity rejects uppercase',
              'HNSW skips numbers'
            ],
            correctIndex: 1,
            explanation: 'Dense embeddings capture semantic neighborhoods, not exact rare lexical tokens.'
          },
          {
            id: 'q-hyb-2',
            question: 'What two retrieval signals does **Hybrid Search** combine?',
            options: [
              'LoRA and DPO',
              'Dense semantic vectors + Sparse lexical/keyword search (BM25 / SPLADE)',
              'L2 and Euclidean',
              'Prompt caching and Batch API'
            ],
            correctIndex: 1,
            explanation: 'Hybrid search combines dense semantic matching with sparse exact-term matching.'
          }
        ],
        badgeReward: 'Hybrid Pioneer',
        playgroundType: 'hybrid'
      },
      {
        id: 'bm25-splade-sparse-vectors',
        title: 'BM25 Inverted Indexes & Learned Sparse Vectors (SPLADE)',
        subtitle: 'IDF rarity, term saturation, and Postgres tsvector vs SPLADE',
        chapterId: 'ch-hybrid',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          '**BM25** improves on naive keyword matching using **IDF** (rare words weigh more than common words), **term-frequency saturation** (repeating a word 50 times doesn’t linearly 50x the score), and **document length normalization**.',
        realWorldScenarioTitle: 'Keyword-Stuffed 20-Page Doc Beats 1-Paragraph Answer',
        realWorldScenarioDescription:
          'Without BM25 length normalization and TF saturation, a long rambling document mentioning `"Docker"` 60 times outranks a crisp 1-paragraph Docker FAQ.',
        mentalModelAnalogy:
          'BM25 is a smart librarian who knows `"ERR_0x84F"` is a huge clue (`high IDF`), `"the"` is noise (`low IDF`), and repeating a word 50 times shouldn’t hijack the ranking.',
        underTheHoodNotes: [
          'In PostgreSQL, `tsvector` + `GIN` index (`ts_rank_cd`) gives built-in lexical search; extensions like `pg_search` (ParadeDB) add true BM25.',
          '**SPLADE** uses a neural encoder to output a sparse vocabulary vector with learned weights and synonym expansion, bridging exact terms and related words.'
        ],
        keyTakeaways: [
          'BM25 prevents keyword stuffing via TF saturation (`k1`) and length normalization (`b`).',
          'Use Postgres `tsvector` + `GIN` (or BM25 in Qdrant/Elasticsearch/ParadeDB) alongside dense vectors.'
        ],
        codeSample: {
          title: 'Postgres FTS (tsvector + GIN) Alongside pgvector',
          description: 'Add a generated tsvector column for fast lexical search in Postgres.',
          language: 'sql',
          code: `ALTER TABLE chunks ADD COLUMN fts tsvector
  GENERATED ALWAYS AS (to_tsvector('english', content)) STORED;

CREATE INDEX chunks_fts_idx ON chunks USING gin (fts);

SELECT id, ts_rank_cd(fts, websearch_to_tsquery('english', $1)) AS kw_score
FROM chunks
WHERE fts @@ websearch_to_tsquery('english', $1)
ORDER BY kw_score DESC LIMIT 20;`
        },
        quiz: [
          {
            id: 'q-bm-1',
            question: 'What two mechanisms prevent long, keyword-stuffed documents from unfairly dominating BM25 rankings?',
            options: [
              'HNSW and PQ',
              'Term-Frequency (TF) saturation and document length normalization',
              'Temperature and top_p',
              'Cosine normalization'
            ],
            correctIndex: 1,
            explanation: 'BM25 caps diminishing returns from repeated words and normalizes by document length.'
          },
          {
            id: 'q-bm-2',
            question: 'How does **SPLADE** differ from classic BM25?',
            options: [
              'SPLADE is a SQL database',
              'SPLADE uses a neural model to produce learned sparse vectors that include weighted synonym expansions',
              'SPLADE only works on images',
              'SPLADE uses 1-bit binary only'
            ],
            correctIndex: 1,
            explanation: 'SPLADE learns term importance and expands relevant synonyms into a sparse vector.'
          }
        ],
        badgeReward: 'Lexical Master',
        playgroundType: 'hybrid'
      },
      {
        id: 'reciprocal-rank-fusion-rrf',
        title: 'Reciprocal Rank Fusion (RRF): Merging Ranked Lists Cleanly',
        subtitle: 'Why `1 / (60 + rank)` beats adding uncalibrated BM25 + Cosine scores',
        chapterId: 'ch-hybrid',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'BM25 scores (`0..50+`) and Cosine similarities (`0..1`) live on incompatible scales. **Reciprocal Rank Fusion (RRF)** ignores raw scores and fuses lists purely by **rank position**: `score = sum(1 / (k + rank))` with `k=60`.',
        realWorldScenarioTitle: 'BM25 Score 32.5 Completely Drowning Out Cosine 0.89',
        realWorldScenarioDescription:
          'Adding raw BM25 + Cosine lets BM25 dominate 98% of the time. Switching to RRF immediately promotes documents that rank well across *both* Dense and Sparse search.',
        mentalModelAnalogy:
          'Instead of adding Olympic figure-skating points (0–6.0) to basketball points (0–120), RRF awards points by **placement** (1st place, 2nd place, 3rd place) in each event.',
        underTheHoodNotes: [
          '`k = 60` is the classic smoothing constant: it keeps #1 from having infinitely more weight than #2 while rewarding consensus across lists.',
          'You can implement RRF in a single PostgreSQL CTE (`FULL OUTER JOIN` on Dense Top-40 and FTS Top-40) or natively in Qdrant/Elasticsearch.',
          'Optional: apply `weight_dense * 1/(60+r_d) + weight_sparse * 1/(60+r_s)` if your domain leans slightly semantic or lexical.'
        ],
        keyTakeaways: [
          'Never add unnormalized BM25 and Cosine scores directly.',
          'Use RRF (`1 / (60 + rank)`) for robust, scale-invariant hybrid fusion.',
          'Retrieve Top-40 from each leg before fusing and reranking.'
        ],
        codeSample: {
          title: 'Reciprocal Rank Fusion in Python',
          description: 'Fuse Dense and Sparse ranked ID lists cleanly.',
          language: 'python',
          code: `from collections import defaultdict

def rrf_fuse(ranked_lists: list[list[str]], k: int = 60) -> list[tuple[str, float]]:
    scores = defaultdict(float)
    for lst in ranked_lists:
        for rank, doc_id in enumerate(lst, start=1):
            scores[doc_id] += 1.0 / (k + rank)
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)`
        },
        quiz: [
          {
            id: 'q-rrf-1',
            question: 'Why does Reciprocal Rank Fusion (RRF) use `1 / (k + rank)` instead of raw similarity scores?',
            options: [
              'Raw scores are always negative',
              'BM25 and Cosine live on incompatible numerical scales; rank-based fusion combines them cleanly without calibration hacks',
              'RRF removes the need for indexes',
              'k=60 is a token limit'
            ],
            correctIndex: 1,
            explanation: 'Rank-based fusion avoids scale mismatches between lexical and dense scorers.'
          },
          {
            id: 'q-rrf-2',
            question: 'In `1 / (60 + rank)`, which document gets the highest RRF score?',
            options: [
              'A document ranked #1 in Dense and #2 in BM25 (high in BOTH lists)',
              'A document ranked #50 in one list only',
              'A document with 0 matches',
              'The longest document'
            ],
            correctIndex: 0,
            explanation: 'Consensus hits appearing near the top of both lists accumulate the highest summed reciprocal rank.'
          }
        ],
        badgeReward: 'Fusion Alchemist',
        playgroundType: 'hybrid'
      },
      {
        id: 'query-rewriting-hyde-decomposition',
        title: 'Query Rewriting, Multi-Query Expansion & HyDE',
        subtitle: 'Fixing ambiguous chat follow-ups ("What about its limit?") before retrieval',
        chapterId: 'ch-hybrid',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Users don’t type standalone search queries in chat — they type `"What about its pricing?"` or `"Compare A vs B"`. **Query Rewriting** resolves pronouns using chat history, **Query Decomposition** splits multi-part questions, and **HyDE** embeds a hypothetical answer to bridge vocabulary gaps.',
        realWorldScenarioTitle: 'Embedding `"What about its memory limit?"` Returns Zero Useful Chunks',
        realWorldScenarioDescription:
          'Because `"its"` refers to `"Redis"` from Turn 1, embedding Turn 2 verbatim fails. A 150ms rewrite turns it into `"What is the memory limit for Azure Managed Redis?"`.',
        mentalModelAnalogy:
          'Before asking a librarian `"How much does it cost?"`, a smart assistant translates `"it"` to `"the 2026 Enterprise plan"` so the librarian knows which shelf to check.',
        underTheHoodNotes: [
          'Always run conversational **Standalone Query Rewriting** before retrieval in multi-turn RAG.',
          'For comparative queries (`"Compare Postgres vs Qdrant"`), decompose into 2 parallel sub-queries and fuse results!',
          '**HyDE (Hypothetical Document Embeddings)** works well when user questions use layman terms while docs use dense jargon — though watch latency/hallucination risk on exact facts.'
        ],
        keyTakeaways: [
          'Rewrite pronoun-heavy follow-up turns into standalone search queries.',
          'Decompose multi-entity comparison questions into parallel sub-queries.',
          'Use a fast small model for query transformation to keep TTFT snappy.'
        ],
        codeSample: {
          title: 'Conversational Query Rewriter',
          description: 'Resolve chat pronouns into a standalone search query.',
          language: 'python',
          code: `standalone_query = fast_llm(
    "Rewrite the latest user message into a standalone search query using chat history. "
    f"History: {last_3_turns}\nLatest: {user_msg}"
)
# "What about its limit?" -> "Azure Service Bus maximum message size limit"`
        },
        quiz: [
          {
            id: 'q-qr-1',
            question: 'Why must multi-turn RAG chatbots rewrite follow-up messages like `"What about its pricing?"` before querying the Vector DB?',
            options: [
              'Vector DBs reject question marks',
              'Without resolving `"its"` from chat history, the query embedding lacks the target entity name',
              'To increase temperature',
              'To skip BM25'
            ],
            correctIndex: 1,
            explanation: 'Vector search is stateless; standalone query rewriting restores missing entity context.'
          },
          {
            id: 'q-qr-2',
            question: 'How does **HyDE** (Hypothetical Document Embeddings) help bridge query-document phrasing gaps?',
            options: [
              'It deletes documents',
              'It asks an LLM to generate a hypothetical answer paragraph and embeds that answer to match document-style phrasing',
              'It disables chunking',
              'It sorts alphabetically'
            ],
            correctIndex: 1,
            explanation: 'Answer-to-document embeddings often align closer in vector space than short question-to-document embeddings.'
          }
        ],
        badgeReward: 'Query Transformer',
        playgroundType: 'hybrid'
      },
      {
        id: 'incremental-sync-dedup-deletes',
        title: 'Incremental Sync, Content Hashing & Eliminating Zombie Chunks',
        subtitle: 'Handling document edits and deletions cleanly in production pipelines',
        chapterId: 'ch-hybrid',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Real knowledge bases change daily. Append-only ingestion leaves **zombie chunks** from deleted or edited files poisoning answers. Track `doc_id` + `sha256` content hashes so edits atomically replace old chunks and deletions purge them.',
        realWorldScenarioTitle: 'Deleted 2023 Policy Still Quoted by Support Bot',
        realWorldScenarioDescription:
          'HR deletes `2023_policy.pdf` from SharePoint, yet the Vector DB never received a delete sync — so the bot keeps quoting obsolete rules!',
        mentalModelAnalogy:
          'If you revise page 12 of a binder, you pull out the old page 12 and snap in the new one — you don’t staple the new page on top while leaving the old page inside.',
        underTheHoodNotes: [
          'Store `content_hash = sha256(bytes)` per `doc_id`; skip unchanged files during nightly syncs to save 90%+ embedding cost.',
          'On update: `BEGIN; DELETE FROM chunks WHERE doc_id = $1; INSERT INTO chunks ...; COMMIT;` so queries never see half-updated docs.',
          'Assign deterministic chunk IDs (`uuid5(doc_id + chunk_index)`) for idempotent upserts.'
        ],
        keyTakeaways: [
          'Never run append-only ingestion in production.',
          'Skip unchanged docs via `sha256` hash checks; replace changed docs atomically.',
          'Propagate source deletions/tombstones to your Vector DB.'
        ],
        codeSample: {
          title: 'Idempotent Hash-Checked Ingestion',
          description: 'Skip unchanged files and atomically replace edited documents.',
          language: 'python',
          code: `new_hash = sha256(doc_bytes)
if sync_ledger.get(doc_id) == new_hash:
    return "SKIP_UNCHANGED"

with db.transaction():
    db.execute("DELETE FROM chunks WHERE doc_id = %s", (doc_id,))
    db.insert_chunks(doc_id, new_chunks, new_embeddings)
    sync_ledger.upsert(doc_id, new_hash)`
        },
        quiz: [
          {
            id: 'q-inc-1',
            question: 'What are "zombie chunks" in a RAG Vector Database?',
            options: [
              'Chunks with 0 tokens',
              'Stale chunks left behind from edited or deleted source documents because ingestion was append-only',
              'Encrypted chunks',
              'Parent chunks'
            ],
            correctIndex: 1,
            explanation: 'Append-only pipelines fail to delete obsolete vectors when source files change or disappear.'
          },
          {
            id: 'q-inc-2',
            question: 'How does storing a `sha256` content hash per `doc_id` optimize scheduled RAG syncs?',
            options: [
              'It shrinks HNSW RAM',
              'Unchanged documents match the stored hash and are skipped completely, saving embedding API cost and time',
              'It replaces BM25',
              'It encrypts queries'
            ],
            correctIndex: 1,
            explanation: 'Content hashing avoids re-chunking and re-embedding files that have not changed.'
          }
        ],
        badgeReward: 'Sync Maintainer',
        playgroundType: 'hybrid'
      }
    ]
  },
  {
    id: 'ch-rerank-eval',
    number: 5,
    title: 'Cross-Encoder Reranking & Retrieval Evaluation (RAGAS)',
    subtitle: 'Two-stage reranking, RAG Triad metrics, citations & semantic caching',
    description:
      'Boost precision with Cross-Encoder rerankers, diagnose failures using the RAG Triad (Context Recall, Precision, Faithfulness), enforce inline `[chunk_id]` citations & abstention, and accelerate FAQs with ACL-scoped Semantic Caching.',
    level: 'Advanced',
    iconName: 'Award',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-emerald-600',
    topics: [
      {
        id: 'bi-encoder-vs-cross-encoder',
        title: 'Bi-Encoders vs Cross-Encoder Rerankers (Two-Stage Retrieval)',
        subtitle: 'Casting a wide Top-50 Hybrid net, then reranking to laser-focused Top-5',
        chapterId: 'ch-rerank-eval',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Bi-encoders embed query and chunks independently (fast for millions, slightly lossy). **Cross-Encoders** (e.g., Cohere Rerank, BGE-Reranker) read `[query, chunk]` together with full cross-attention — reranking Top-50 down to Top-5 in ~80ms for huge precision gains.',
        realWorldScenarioTitle: 'The Right Answer Stuck at Rank #14',
        realWorldScenarioDescription:
          'Top-5 hybrid search misses the exact policy nuance sitting at rank #14. Retrieving Top-50 and running a Cross-Encoder Reranker moves #14 to #1!',
        mentalModelAnalogy:
          'Bi-encoder is scanning book covers in a warehouse in 10ms to grab 50 candidates. Cross-encoder is opening those 50 books side-by-side with the question to pick the top 5.',
        underTheHoodNotes: [
          'Two-stage funnel: **Hybrid (Dense + BM25 + RRF) Top-40..50** -> **Cross-Encoder Reranker Top-5..8** -> **LLM**.',
          'Sending fewer, cleaner Top-5 chunks to the LLM actually *improves* answer accuracy (less noise!) AND cuts LLM input token cost.',
          'Reranker relevance scores (`0.0..1.0`) also give you a calibrated confidence threshold for abstention!'
        ],
        keyTakeaways: [
          'Retrieve wide (30–50) with Hybrid+RRF, then narrow to 5–8 with a Cross-Encoder.',
          'Reranking cuts LLM input tokens while boosting accuracy.',
          'Use reranker scores to filter out irrelevant noise before prompting.'
        ],
        codeSample: {
          title: 'Two-Stage Hybrid + Rerank Pipeline',
          description: 'Retrieve 50 candidates cheaply, then cross-encode to Top 5.',
          language: 'python',
          code: `candidates = hybrid_rrf_search(query, top_k=50)
reranked = reranker.rerank(query=query, documents=candidates, top_n=5)
top_chunks = [r for r in reranked if r.score >= 0.25]`
        },
        quiz: [
          {
            id: 'q-rer-1',
            question: 'Why don’t we run a Cross-Encoder directly across all 1,000,000 chunks in the database?',
            options: [
              'Cross-Encoders are too inaccurate',
              'Cross-Encoders run full transformer attention on every `(query, chunk)` pair, which is too slow for 1M docs — so we run it only on Top-50 candidates',
              'Cross-Encoders only work on SQL',
              'They require 1-bit quantization'
            ],
            correctIndex: 1,
            explanation: 'Cross-attention per pair is $O(N)$ transformer passes, making it ideal as a Stage-2 reranker on 30–50 candidates.'
          },
          {
            id: 'q-rer-2',
            question: 'How can a Cross-Encoder Reranker actually *reduce* your LLM token bill?',
            options: [
              'It compresses BPE tokens',
              'By packing the true evidence into Top-5 chunks, you no longer need to stuff Top-20 noisy chunks into the LLM prompt',
              'It replaces the LLM',
              'It caches images'
            ],
            correctIndex: 1,
            explanation: 'Higher precision in Top-5 lets you send a much smaller, cleaner context to the generator.'
          }
        ],
        badgeReward: 'Precision Reranker',
        playgroundType: 'rerank'
      },
      {
        id: 'ragas-triad-faithfulness-recall',
        title: 'The RAG Triad (RAGAS): Context Recall, Precision & Faithfulness',
        subtitle: 'Pinpointing whether Retrieval failed or the LLM hallucinated',
        chapterId: 'ch-rerank-eval',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'When a RAG answer is wrong, never guess whether to blame the Vector DB or the LLM. The **RAG Triad** evaluates three distinct links: **Context Recall/Precision** (Retriever), **Faithfulness** (Generator vs Context), and **Answer Relevance** (Generator vs Query).',
        realWorldScenarioTitle: '3 Days Tuning Prompts When the Chunk Was Never Retrieved',
        realWorldScenarioDescription:
          'Engineers rewrite the system prompt 10 times trying to fix a wrong answer — until RAGAS Context Recall reveals the target chunk wasn’t even in Top-10!',
        mentalModelAnalogy:
          'If a chef makes a bad soup, check whether the grocery shopper brought the wrong ingredients (**Context Recall**) or the chef ignored the recipe (**Faithfulness**).',
        underTheHoodNotes: [
          '**Evaluate the Retriever in Isolation First**: Measure **Retrieval-Only Metrics** (`Recall@K`, `MRR` Mean Reciprocal Rank, `NDCG@K`) on synthetic Q&A pairs *before* tuning the generator prompt — otherwise you can’t tell a missed chunk from a hallucinating LLM!',
          '**Context Recall & Precision**: Did the retriever fetch all needed facts and rank them at the top (1–3)? (Low -> fix parsing, chunking, hybrid, `ef_search`, reranker).',
          '**Faithfulness**: Is every claim in the LLM’s answer supported by the retrieved chunks? (Low -> tighten grounding prompt, lower temp, add citations).'
        ],
        keyTakeaways: [
          'Benchmark Retrieval alone (`Recall@K`, `MRR`, `NDCG@K`) before tuning prompts.',
          'Measure Retrieval (Context Recall/Precision) separately from Generation (Faithfulness).',
          'Track these metrics in CI whenever changing chunk size, embedding model, or prompt.'
        ],
        codeSample: {
          title: 'Diagnostic Triage Matrix (RAG Triad)',
          description: 'Map failing RAGAS metrics directly to the right engineering fix.',
          language: 'text',
          code: `Low Context Recall    -> Fix parsing, chunking (Parent-Child/Contextual), Hybrid + Rerank
Low Context Precision -> Add Cross-Encoder Reranker or tighten metadata filters
Low Faithfulness      -> Lower temp=0, require [chunk_id] citations, add abstention rule`
        },
        quiz: [
          {
            id: 'q-rag-1',
            question: 'Your RAG system has **Context Recall = 0.45** and **Faithfulness = 0.96**. What should you fix?',
            options: [
              'Lower the LLM temperature',
              'The Retriever (parsing, chunking, hybrid search, or reranking) — the LLM is faithful, but the right chunks aren’t being retrieved!',
              'Switch to LoRA',
              'Increase max_tokens'
            ],
            correctIndex: 1,
            explanation: 'Low Context Recall means the retriever is failing to surface the necessary evidence.'
          },
          {
            id: 'q-rag-2',
            question: 'What does **Faithfulness** measure in RAG evaluation?',
            options: [
              'How fast the database responds',
              'Whether every claim in the generated answer is grounded in the retrieved chunks (no unsupported hallucinations)',
              'How many chunks were indexed',
              'Cosine similarity'
            ],
            correctIndex: 1,
            explanation: 'Faithfulness checks for hallucinations that contradict or go beyond the retrieved context.'
          }
        ],
        badgeReward: 'RAG Diagnostician',
        playgroundType: 'rerank'
      },
      {
        id: 'citations-grounding-abstention',
        title: 'Inline `[chunk_id]` Citations, Verification & Abstention',
        subtitle: 'Making every claim auditable and refusing cleanly when evidence is missing',
        chapterId: 'ch-rerank-eval',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Users trust RAG systems when they can click a footnote to verify the source. Enforce `[chunk_id]` citations via Structured Outputs, verify cited IDs exist in the retrieved set, and abstain cleanly when reranker scores are too low.',
        realWorldScenarioTitle: 'LLM Blending Pretrained Memory Over Retrieved Policy',
        realWorldScenarioDescription:
          'Retrieved chunks don’t mention dental coverage, so the LLM pulls an outdated guess from its training weights and invents `"Yes, dental is covered!"`.',
        mentalModelAnalogy:
          'A courtroom witness who must point to an exact Exhibit Number (`[doc4#c2]`) for every statement — and say `"Not in evidence"` if no exhibit covers it.',
        underTheHoodNotes: [
          'Short-circuit BEFORE calling the LLM if `max(rerank_score) < threshold` — saves money and prevents hallucination!',
          'Use Structured Outputs (`claims: [{statement, chunk_ids}]`) so the backend can map citations directly to clickable source highlights.',
          'Validate on the server that every cited `chunk_id` actually exists in the Top-K passed to the LLM.'
        ],
        keyTakeaways: [
          'Short-circuit with a clean abstention if reranker scores fall below threshold.',
          'Require `[chunk_id]` citations and verify cited IDs on the server.',
          'Explicitly instruct the model to ignore outside knowledge when answering from `<context>`.'
        ],
        codeSample: {
          title: 'Grounded Citation Verification',
          description: 'Abstain early on weak retrieval and verify cited chunk IDs.',
          language: 'python',
          code: `if not top_chunks:
    return {"answer": "I could not find this in the provided documents.", "citations": []}

allowed_ids = {c.id for c in top_chunks}
# Verify every cited chunk_id returned by Structured Output is in allowed_ids!`
        },
        quiz: [
          {
            id: 'q-cit-1',
            question: 'What is the cheapest and safest action when all Cross-Encoder reranker scores for a query fall below your minimum threshold (e.g. `< 0.25`)?',
            options: [
              'Raise temperature to 1.5',
              'Short-circuit without calling the LLM and return a graceful "Not found in documents" abstention',
              'Pass all 50 low-score chunks anyway',
              'Disable citations'
            ],
            correctIndex: 1,
            explanation: 'Skipping generation when retrieval finds no relevant evidence prevents hallucinations and saves LLM cost.'
          },
          {
            id: 'q-cit-2',
            question: 'Why should your backend verify returned `chunk_id` citations against the `allowed_ids` set?',
            options: [
              'To ensure the model didn’t hallucinate a nonexistent chunk ID',
              'To speed up HNSW',
              'To compress JSON',
              'To re-embed the query'
            ],
            correctIndex: 0,
            explanation: 'Server-side verification ensures every displayed footnote points to a real retrieved source.'
          }
        ],
        badgeReward: 'Citation Verifier',
        playgroundType: 'rerank'
      },
      {
        id: 'semantic-cache-agentic-rag',
        title: 'ACL-Scoped Semantic Caching & Agentic RAG Loops',
        subtitle: '15ms FAQ hits + self-corrective retrieval when the first search misses',
        chapterId: 'ch-rerank-eval',
        level: 'Master',
        estimatedMinutes: 15,
        summary:
          'Combine two production powerups: **Semantic Caching** (returning cached answers in 15ms when a query matches cosine `>= 0.96`, strictly scoped by `tenant_id`/ACL!) and **Agentic RAG** (grading retrieved docs and rewriting/retrying up to `max_steps` when initial retrieval is insufficient).',
        realWorldScenarioTitle: 'Cross-Tenant Leak Through a Global Semantic Cache',
        realWorldScenarioDescription:
          'A team caches Q&A pairs globally by query embedding. User B (who lacks HR permission) asks `"What are executive bonuses?"` and hits User A’s cached answer!',
        mentalModelAnalogy:
          'Semantic Cache is a fast express lane (separate lane per tenant badge!). Agentic RAG is a researcher who reads the first 5 articles, notices a gap, and runs a better follow-up search.',
        underTheHoodNotes: [
          '**CRITICAL**: Always partition Semantic Cache keys by `(tenant_id, user_acl_hash)` at `cosine >= 0.96`, and invalidate when source docs update!',
          'In **Agentic RAG** (CRAG / Self-RAG), cap retrieval retries (`max_retrievals = 3`) so the loop never stalls.',
          '**GraphRAG & Knowledge Graph Augmentation**: Standard vector + BM25 search excels at local chunk lookup, yet struggles on *global synthesis* across thousands of docs (e.g., `"Common failure patterns across all Q3 postmortems"`). Pair vector search with entity-relationship graphs (Neo4j / LightRAG / Microsoft GraphRAG) for multi-hop reasoning and global summaries.'
        ],
        keyTakeaways: [
          'Always scope Semantic Caches by `tenant_id` and ACL role hash — never globally across tenants.',
          'Use bounded Agentic RAG loops (Retrieve -> Grade -> Rewrite & Retry) for multi-hop queries.',
          'Pair vector search with **GraphRAG** (entity-relationship graphs) for global corpus-wide synthesis.'
        ],
        codeSample: {
          title: 'ACL-Scoped Semantic Cache Check',
          description: 'Partition semantic cache strictly by tenant & ACL before hitting the LLM.',
          language: 'python',
          code: `cached = semantic_cache.lookup(
    query_vec=q_vec,
    filter={"tenant_id": session.tenant_id, "acl_hash": session.acl_hash},
    min_cosine=0.96,
)
if cached:
    return cached # 15ms, $0 LLM cost!`
        },
        quiz: [
          {
            id: 'q-sc-1',
            question: 'What critical security bug occurs if a Semantic Cache is NOT partitioned by `tenant_id` / user ACLs?',
            options: [
              'HNSW becomes slower',
              'Unauthorized users can receive cached answers generated from restricted documents they do not have permission to read',
              'Embeddings turn into BM25',
              'Rerankers fail'
            ],
            correctIndex: 1,
            explanation: 'A global semantic cache bypasses document ACLs unless partitioned by tenant and permission scope.'
          },
          {
            id: 'q-sc-2',
            question: 'What does an **Agentic RAG** (Self-Corrective) loop do if the first retrieval returns irrelevant chunks?',
            options: [
              'Crashes with 500',
              'Grades relevance, rewrites the query, and performs a bounded follow-up search before generating',
              'Lowers `ef_search` to 1',
              'Disables citations'
            ],
            correctIndex: 1,
            explanation: 'Agentic RAG evaluates retrieved context quality and iterates with refined queries up to a safe cap.'
          }
        ],
        badgeReward: 'RAG Systems Master',
        playgroundType: 'rerank'
      }
    ]
  }
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((chapter) => chapter.topics);
}

export function getTopicById(topicId: string): Topic | undefined {
  return getAllTopics().find((topic) => topic.id === topicId);
}
