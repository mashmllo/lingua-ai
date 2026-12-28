"""Stage explicitly permitted local PubMed XML exports for manual review."""
import argparse
import hashlib
import json
import re
from pathlib import Path
from xml.etree import ElementTree as ET


def content(element):
    return " ".join("".join(element.itertext()).split()) if element is not None else ""


def extract(article):
    paper = article.find("MedlineCitation/Article")
    pmid = article.findtext("MedlineCitation/PMID", "")
    if paper is None or not re.fullmatch("[1-9][0-9]{0,8}", pmid):
        raise ValueError("Expected PubMed article metadata")
    authors = []
    for author in paper.findall("AuthorList/Author"):
        authors.append(author.findtext("CollectiveName") or " ".join(filter(None, [
            author.findtext("ForeName"), author.findtext("LastName")])))
    date = paper.find("ArticleDate")
    if date is None:
        date = paper.find("Journal/JournalIssue/PubDate")
    kinds = [content(node) for node in paper.findall("PublicationTypeList/PublicationType")]
    title = content(paper.find("ArticleTitle"))
    if not title or not authors or not content(date):
        raise ValueError("Missing title, author or publication date")
    design = next((k for k in kinds if k.lower() in {
        "randomized controlled trial", "systematic review", "meta-analysis",
        "observational study", "clinical trial"}), "Needs classification")
    sections = {"population": [], "intervention": [], "measure": [], "finding": [], "limitation": []}
    for node in paper.findall("Abstract/AbstractText"):
        label = node.get("Label", node.get("NlmCategory", "")).lower()
        for sentence in re.split(r"(?<=[.!?])\s+", content(node)):
            for key, pattern in {
                "population": r"participant|patient|adult|child|population|recruit",
                "intervention": r"intervention|therapy|treatment|training|procedure",
                "measure": r"measure|outcome|assess|scale|test\b",
                "finding": r"result|finding|conclusion|improved|difference",
                "limitation": r"limitation|uncertain|limited|bias|caution",
            }.items():
                if re.search(pattern, label + " " + sentence, re.I) and sentence:
                    sections[key].append(sentence)
    return {
        "pmid": pmid, "url": f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/",
        "doi": article.findtext("PubmedData/ArticleIdList/ArticleId[@IdType='doi']", ""),
        "date": " ".join(content(part) for part in date),
        "authors": authors, "title": title, "design": design,
        "sections": sections, "missing": [k for k, v in sections.items() if not v],
        "status": "candidate",
    }


def stage(folder: Path):
    # Only local, explicitly cleared files. Never accept source URLs from the UI.
    records = {}
    for path in sorted(folder.glob("*.xml")):
        manifest = json.loads(path.with_suffix(".rights.json").read_text(encoding="utf8"))
        if (manifest.get("permission") != "local-extraction" or
                not str(manifest.get("basis", "")).strip() or path.is_symlink()):
            raise ValueError("Document local extraction rights before importing")
        if path.stat().st_size > 5_000_000:
            raise ValueError("Split large exports before importing")
        raw = path.read_bytes()
        digest = hashlib.sha256(raw).hexdigest()
        if digest != manifest.get("sha256"):
            raise ValueError("Permission record does not match file")
        xml = raw.decode("utf-8-sig")
        if "<!ENTITY" in xml:
            raise ValueError("Entity declarations unsupported")
        root = ET.fromstring(xml)
        if root.tag != "PubmedArticleSet" or not root.findall("PubmedArticle"):
            raise ValueError("Expected a PubmedArticleSet")
        for article in root.findall("PubmedArticle"):
            record = extract(article)
            if record["pmid"] in records:
                raise ValueError("Duplicate PMID")
            records[record["pmid"]] = dict(record, source_sha256=digest, rights=manifest["basis"])
    if not records:
        raise ValueError("No PubMed XML files found")
    return list(records.values())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    candidates = stage(parser.parse_args().folder)
    payload = json.dumps(candidates, ensure_ascii=False, indent=2)
    version = hashlib.sha256(payload.encode()).hexdigest()[:16]
    dest = Path("data/private/candidates") / f"{version}.json"
    dest.parent.mkdir(parents=True, exist_ok=True)
    if not dest.exists():
        with dest.open("x", encoding="utf8") as stream:
            stream.write(payload)
    print(f"{len(candidates)} candidate(s) for review in {dest}")
