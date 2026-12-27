---
title: "RAG Chunking Strategies & Evaluation Metrics: Recall, Faithfulness & Drift"
category: "RAG"
date: "2026-12-27"
readTime: "8 min read"
excerpt: "Fix hallucinated RAG answers by choosing smarter recursive/semantic chunking, preserving document metadata headers, and measuring Recall@k and Faithfulness automatically."
subdomainUrl: "https://rag.edxpro.in"
tags: ["rag", "chunking", "evaluation", "llm", "ai-engineering"]
---

## The Core Mental Model: Retrieval Quality Sets the Ceiling for Generation

When a **RAG (Retrieval-Augmented Generation)** chatbot gives a vague, outdated, or hallucinated answer, teams instinctively blame the LLM and spend weeks tweaking system prompts or upgrading to a pricier model. Nine times out of ten, the LLM isn't the culprit—**it never received the right paragraph in its context window.**

Every RAG pipeline consists of two separable stages that must be measured independently:
1. **Retrieval (Indexing + Chunking + Search):** Splitting raw PDFs, docs, and Markdown into coherent chunks, attaching context metadata, and surfacing the right top-`k` passages (**Recall@k**).
2. **Generation (Synthesis + Grounding):** Instructing the LLM to answer *strictly* from those retrieved passages without inventing unsupported claims (**Faithfulness** / groundedness) and ensuring the answer actually addresses the user's question (**Answer Relevance**).

If chunking slices a pricing table in half or strips away the section heading above a policy bullet, even the smartest frontier model on earth cannot recover the missing context reliably.

## A Realistic Production Scenario: The Split Refund Policy PDF

Consider an internal HR and customer-support RAG assistant indexed from 300-page PDF handbooks. Originally, the ingestion script used naive fixed-size splitting: `chunk_size=500 characters, overlap=0`.

Support agents reported frustrating hallucinations whenever customers asked about *"international return exceptions."* Checking the retrieved vector chunks exposed the root cause immediately: the heading *"International Orders (EU & UK)"* sat at the bottom of Chunk #41, while the actual rule *"30-day return window does not apply to customs clearance items"* sat orphaned inside Chunk #42 with zero mention of "international" or "EU"! Vector search failed to match Chunk #42 to the user's question—and the LLM filled the gap with a generic invented policy.

Switching to **structure-aware recursive chunking** (splitting by Markdown headers and paragraphs first, targeting ~400–600 tokens with ~15% overlap) and **prepending the parent breadcrumb path** (`Document > Refunds > International Orders`) onto every chunk before embedding lifted Recall@5 dramatically and eliminated hallucinated policy answers.

## Before and After: Naive Character Slicing vs. Contextual Header-Aware Chunking

Notice how injecting document title and section breadcrumbs keeps every chunk self-contained when retrieved in isolation.

```python
# Before: blind fixed slicing cuts sentences & drops parent section headings
def naive_chunks(text: str, size: int = 500) -> list[str]:
    return [text[i : i + size] for i in range(0, len(text), size)]

# After: structure-aware chunking + contextual metadata prefix for embeddings
from dataclasses import dataclass

@dataclass
class Chunk:
    text: str
    metadata: dict

def contextual_chunk(doc_title: str, section_path: str, body: str, max_chars: int = 1800) -> list[Chunk]:
    paragraphs = [p.strip() for p in body.split("\n\n") if p.strip()]
    chunks, buf = [], []

    for para in paragraphs:
        candidate = "\n\n".join(buf + [para])
        if buf and len(candidate) > max_chars:
            prefix = f"[{doc_title} | {section_path}]\n"
            chunks.append(Chunk(text=prefix + "\n\n".join(buf), metadata={"section": section_path}))
            buf = [buf[-1], para]  # Lightweight paragraph overlap preserves continuity
        else:
            buf.append(para)

    if buf:
        prefix = f"[{doc_title} | {section_path}]\n"
        chunks.append(Chunk(text=prefix + "\n\n".join(buf), metadata={"section": section_path}))
    return chunks
```

Prepending `[doc_title | section_path]` directly into the embedded text means dense vector search *and* BM25 keyword search immediately know **which document and section** every sentence belongs to—even when a chunk mentions only pronouns like *"this exception"* or *"these items"*.

## Common Pitfalls and Debugging Tips

**1. Tweaking prompts before measuring Recall@k.** Create a small golden evaluation set of 30–50 real user questions paired with the exact document IDs/sections containing the answer. If your retriever fails to return the right chunk inside the top `5` or `10` results, stop touching the system prompt and fix chunking, metadata filtering, or hybrid BM25 + dense reranking first.

**2. Zero overlap cutting critical transitions at chunk boundaries.** Adding roughly **10–15% overlap** (or carrying over the trailing paragraph/sentence) prevents crucial qualifications—like *"unless purchased on clearance"*—from being disconnected from the rule right above it.

**3. Embedding raw noisy HTML, navigation bars, or PDF footers.** Every repeated header, cookie banner, and page number dilutes embedding similarity and wastes context tokens. Strip boilerplate cleanly during ingestion *before* chunking.

**4. Using one global chunk size for completely different content types.** Narrative prose, API reference tables, and code blocks have totally different semantic densities. Keep Markdown tables intact inside a single chunk (never split mid-row!), convert wide tables to key-value sentences when helpful, and index short FAQ pairs individually for razor-sharp matching.

**5. Forgetting stale-document deletion & index drift.** Updating a policy page in Confluence or S3 without deleting its *old* chunk IDs causes your retriever to feed conflicting 2024 and 2026 rules to the LLM simultaneously! Always key chunk records by `(doc_id, content_hash)` and purge superseded chunks atomically on every sync.

## Comparison: Naive RAG Ingestion vs. Production Contextual Chunking + Evals

| Stage | Naive Prototype | Production RAG Pattern | Impact on Quality |
| --- | --- | --- | --- |
| Splitting unit | Fixed character slice | Header & paragraph-aware + overlap | Preserves complete rules & tables |
| Context awareness | Orphaned raw paragraph | `[Doc \| Section]` breadcrumb prefix | Fixes pronoun & heading mismatch |
| Freshness | Append-only re-indexing | Upsert by `doc_id` + delete stale chunks | Eliminates contradictory old answers |
| Testing | Manual "looks good" spot checks | Golden set: `Recall@k` + `Faithfulness` | Catches regressions on every change |
| Failure triage | Blind prompt edits | Separate retrieval vs. generation metrics | Pinpoints root cause in minutes |

## Building a Lightweight RAG Evaluation Loop

You do not need an elaborate MLOps platform to evaluate RAG objectively. Start with a JSONL file containing 40 real questions, expected source chunk IDs, and brief reference answers. On every pull request touching your chunker, embedding model, or reranker, measure three numbers automatically: **`Recall@5`** (did the gold source arrive in the top 5?), **`Faithfulness`** (does every factual claim in the generated answer trace back to retrieved context?), and **`Latency p95`**. Tracking those three metrics turns RAG tuning from frustrating vibes-based guessing into calm, measurable engineering.

## Master RAG Architectures & Evaluation Hands-On

To explore interactive chunking visualizations, embedding vector geometry, hybrid BM25 + dense RRF fusion, cross-encoder reranking, and groundedness eval pipelines, visit the **[RAG Interactive Studio](https://rag.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**What is the best starting chunk size for general documentation RAG?**
For most technical docs and knowledge bases, **300–600 tokens** with roughly **10–15% overlap** (respecting Markdown headings and paragraph boundaries) hits a strong balance between focused vector matching and enough surrounding context for accurate answers.

**Should I use parent-document (small-to-big) retrieval?**
Yes, when high precision and rich context both matter. Index small, laser-focused child chunks (150–250 tokens) for accurate search matching, then pass the larger enclosing parent section (800–1,200 tokens) to the LLM during generation.

**What is the difference between Faithfulness and Answer Relevance?**
**Faithfulness** measures whether the answer sticks strictly to the retrieved context without fabricating unsupported facts. **Answer Relevance** measures whether the answer actually solves what the user asked—a reply can be 100% faithful to retrieved docs yet still miss the user's question entirely.
