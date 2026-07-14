"""Retrieval-augmented generation primitives."""

import re
from typing import Protocol

from app.application.ai.schemas import KnowledgeDocument, RetrievalResult


class VectorStore(Protocol):
    async def upsert(self, document: KnowledgeDocument) -> None: ...

    async def search(self, query: str, *, limit: int = 5, tags: set[str] | None = None) -> list[RetrievalResult]: ...


class LexicalKnowledgeBase:
    def __init__(self) -> None:
        self._documents: dict[str, KnowledgeDocument] = {}

    async def upsert(self, document: KnowledgeDocument) -> None:
        self._documents[document.id] = document

    async def search(self, query: str, *, limit: int = 5, tags: set[str] | None = None) -> list[RetrievalResult]:
        terms = {term.lower() for term in re.findall(r"[a-zA-Z][a-zA-Z0-9_-]{2,}", query)}
        results: list[RetrievalResult] = []
        for document in self._documents.values():
            if tags and document.tags.isdisjoint(tags):
                continue
            haystack = f"{document.title} {document.body}".lower()
            matched = sorted(term for term in terms if term in haystack)
            if not matched:
                continue
            score = len(matched) / max(len(terms), 1)
            results.append(RetrievalResult(document=document, score=score, matched_terms=matched))
        return sorted(results, key=lambda item: item.score, reverse=True)[:limit]


knowledge_base = LexicalKnowledgeBase()

