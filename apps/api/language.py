"""Transparent descriptive rules for the café example."""
import re
import unicodedata
from collections import Counter

from pydantic import BaseModel, ConfigDict, Field


class Message(BaseModel):
    model_config = ConfigDict(extra="forbid")
    text: str = Field(min_length=1, max_length=2000)


def normalize(text):
    return unicodedata.normalize("NFKC", text).casefold().replace("’", "'")


def tokens(text):
    return re.findall(r"[\u3400-\u9fff]|[^\W_\u3400-\u9fff]+(?:'[^\W_\u3400-\u9fff]+)*", text)


def describe(original):
    normalized = normalize(original)
    words = tokens(normalized)
    if not words:
        raise ValueError("Enter words")
    counts = Counter(words)
    clauses = [tokens(s) for s in re.split(r"[.!?。！？\n]+", normalized)]
    groups = {
        "tea": r"\btea\b|茶",
        "sugar": r"\bsugar\b|糖",
        "request": r"\b(please|want|order|ordered|like|have|get)\b|请|要",
        "negation": r"\b(no|not|without|don't|never)\b|无|不|没",
        "time or sequence": r"\b(first|then|after|before|finally|later)\b|然后",
    }
    concepts = [name for name, pattern in groups.items() if re.search(pattern, normalized)]
    sugar_free = bool(re.search(r"\b(?:no|without) (?:any )?sugar\b|\bsugar[- ]free\b|无糖|不要糖", normalized))
    reference = {"tea", "no added sugar"}
    matches = reference.intersection(concepts)
    if sugar_free:
        matches.add("no added sugar")
    return {
        "input": original, "normalized": normalized, "version": "cafe-rules/1",
        "token_count": len(words), "unique_count": len(counts),
        "diversity": round(len(counts) / len(words), 3),
        "repeated": {k: v for k, v in counts.items() if v > 1},
        "sentence_lengths": [len(c) for c in clauses if c],
        "pronouns": [w for w in words if w in {"i", "we", "she", "he", "they", "you", "it", "我", "你", "他", "她"}],
        "concepts": concepts, "target_mentions": counts["tea"] + counts["茶"],
        "matched": sorted(matches), "concept_overlap": len(matches) / len(reference),
        "uncertainty": [
            "Pattern matches cannot establish intent, grammar quality or retrieval ability.",
            "Chinese characters count individually. Compare similar samples in the same language.",
        ],
    }
