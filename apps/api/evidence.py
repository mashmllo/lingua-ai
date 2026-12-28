"""Local, outcome-level evidence search. No connection to practice decisions."""
import hashlib
import re
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, TypeAdapter


class Record(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True, str_min_length=1)


class Outcome(Record):
    topic: Literal["naming", "conversation", "literacy"]
    measure: str
    direction: Literal["benefit", "unclear", "harm"]
    finding: str


class Study(Record):
    status: Literal["educational"]
    permission: Literal["bibliography-and-original-notes"]
    pmid: str = Field(pattern=r"^[1-9]\d{0,8}$")
    doi: str = Field(pattern=r"^10\.\d{4,9}/[-a-zA-Z0-9._()/]+$")
    date: str = Field(pattern=r"^\d{4}-(0[1-9]|1[0-2])$")
    authors: str
    title: str
    population: str
    design: str
    intervention: str
    limitation: str
    outcomes: list[Outcome] = Field(min_length=1)


def validate(raw):
    studies = TypeAdapter(list[Study]).validate_json(raw)
    if not studies or any(len({getattr(s, k).lower() for s in studies}) != len(studies)
                          for k in ("pmid", "doi")):
        raise ValueError("Expected distinct publications")
    return studies


# Small controlled vocabulary. Match whole phrases before individual words.
ALIASES = {
    "naming": "word finding|finding words|word retrieval|recall words|anomia|naming|names|words|word",
    "conversation": "everyday communication|functional communication|talking|chatting|conversations|conversation|communication|chat",
    "literacy": "literacy|reading|writing|read|write",
    "computer": "computerised|computerized|computer|digital|software",
    "stroke": "stroke|poststroke",
    "therapy": "therapy|treatment|slt",
    "intensive": "intensity|intensive",
    "aphasia": "aphasia|aphasic",
}
IGNORE = set("""a an the what which who does do did can has have was is are were to and of on in
for with following from after about by show shown shows find found improve improves improved improvement
help helps evidence research studies study results outcome outcomes people adults patients everyday
daily life better ability their at get how affect effects effect impact benefits benefit there
tell me us big speech language practice practising trained practiced practised""".split())


def terms(text):
    text = " ".join(re.findall(r"\w+", text.lower()))
    for key, pattern in ALIASES.items():
        text = re.sub(r"\b(" + pattern + r")\b", key, text)
    return set(text.split()) - IGNORE


def index(studies):
    chunks = []
    for study in studies:
        for i, outcome in enumerate(study.outcomes):
            body = " ".join([study.title, study.authors, study.pmid, study.population,
                             study.intervention, study.design, outcome.measure, outcome.finding])
            chunks.append((study, i, outcome, terms(body) | {outcome.topic},
                           set(re.findall(r"\w+", body.lower()))))
    return chunks


VERSION = "v1"
RAW = (Path(__file__).resolve().parents[2] / "data/evidence" / f"{VERSION}.json").read_text(encoding="utf8")
SNAPSHOT = VERSION + "-" + hashlib.sha256(RAW.encode()).hexdigest()[:12]
CHUNKS = index(validate(RAW))


def search(query):
    concepts = terms(query)
    tokens = set(re.findall(r"\w+", query.lower())) - IGNORE
    topics = concepts & {"conversation", "naming", "literacy"}
    ranked = []
    for study, i, outcome, tags, words in CHUNKS:
        if topics and outcome.topic not in topics:
            continue
        # Abstain when a requested qualifier is outside this record's scope.
        if not concepts or not (concepts - topics) <= tags:
            continue
        exact = len(tokens & words)
        score = exact + 2 * len(concepts & tags)
        if not score:
            continue
        # Rerank by direct outcome matches and exact publication identifiers.
        score += 4 * (outcome.topic in topics) + 8 * (study.pmid in tokens)
        ranked.append((score, {
            **study.model_dump(exclude={"status", "permission", "outcomes"}),
            **outcome.model_dump(),
            "id": f"{study.pmid}.{i+1}",
            "url": f"https://pubmed.ncbi.nlm.nih.gov/{study.pmid}/",
            "citation": f"{study.authors} ({study.date[:4]}). {study.title}. doi:{study.doi}",
        }))
    results = [item for _, item in sorted(ranked, key=lambda pair: -pair[0])]
    if not topics <= {item["topic"] for item in results}:
        results = []
    differences = []
    for topic in sorted({item["topic"] for item in results}):
        group = [item for item in results if item["topic"] == topic]
        directions = {item["direction"] for item in group}
        if len(directions) > 1:
            differences.append({
                "topic": topic, "ids": [item["id"] for item in group],
                "label": "Potential conflict" if {"benefit", "harm"} <= directions else "Mixed findings",
            })
    return {"snapshot": SNAPSHOT, "results": results, "differences": differences}
