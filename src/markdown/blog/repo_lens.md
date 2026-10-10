---
path: /stories/repo-lens/
class: stories
slug: repo-lens
color: rgba(99,102,241,0.18)
cover: /assets/darkmode.jpg
tags:
  - AI/ML
  - Chrome Extension
  - RAG
title: REPO-LENS — Chat with Any GitHub Repo
date: 2026-06-01T00:00:00.000Z
---

## Zero-setup AI chat for any GitHub repository — without leaving GitHub

REPO-LENS is a Chrome extension powered by a fully serverless RAG (Retrieval-Augmented Generation) pipeline. Type a question in the sidebar, and it answers using the actual source code of whatever repository you're viewing — no API keys, no setup, no external tools required.

---

### The Challenge

Reading a new GitHub repository to understand how it works usually means jumping between files, grepping for function names, and slowly building a mental model. For large codebases, this can take hours.

### What I Built

A Chrome MV3 extension that:

1. **Clones the visible repo** into memory client-side
2. **Chunks and embeds** the code using Gemini's `text-embedding-004` model
3. **Stores vectors** in ChromaDB (locally via FastAPI backend)
4. **Retrieves top-K relevant chunks** on query
5. **Generates answers** using Gemini 1.5 Flash with the retrieved context

The whole thing runs as a sidebar inside GitHub — no tab switching.

---

### Tech Stack

- **Extension:** Chrome MV3 · Vanilla JS · HTML/CSS
- **Backend:** Python 3.11 · FastAPI · Uvicorn
- **Embeddings:** Gemini `text-embedding-004`
- **Vector Store:** ChromaDB
- **Generation:** Gemini 1.5 Flash
- **Chunking:** `tree-sitter-languages` (language-aware AST chunking)

### What I Learned

- Building a fully offline, locally-hosted RAG pipeline that works without any cloud services
- Chrome MV3 service worker constraints and message passing patterns
- Semantic chunking vs naive line-split chunking — quality difference is enormous

---

**Status:** Completed · Deployed · GitHub: [REPO-LENS](https://github.com/Swapnil-Ghosh06/REPO-LENS)
