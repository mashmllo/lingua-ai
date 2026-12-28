import hashlib
import json

import pytest
from pydantic import ValidationError

from apps.api import evidence
from apps.api.ingest import stage


def test_outcome_and_concept_search():
    for query in ("chatting", "conversation", "functional communication"):
        result = evidence.search(query)
        assert len(result["results"]) == 3
        assert result["differences"][0]["label"] == "Mixed findings"
        assert {r["topic"] for r in result["results"]} == {"conversation"}
    named = evidence.search("anomia")["results"]
    assert len(named) == 1 and named[0]["direction"] == "benefit"
    assert "30192-9" in named[0]["citation"]
    assert evidence.search("31397288") == evidence.search("Big CACTUS")
    assert len(evidence.search("reading and writing")["results"]) == 1
    assert len(evidence.search("Big CACTUS word finding and conversation")["results"]) == 2


@pytest.mark.parametrize("question", ["", "therapy for autism", "aphasia in children",
                                      "computer therapy for reading", "does LINGUA treat aphasia?"])
def test_scope(question):
    assert evidence.search(question)["results"] == []


def test_review_and_conflict(monkeypatch):
    records = json.loads(evidence.RAW)
    records[0]["status"] = "candidate"
    with pytest.raises(ValidationError):
        evidence.validate(json.dumps(records))
    records[0]["status"] = "educational"
    records[0]["permission"] = "unknown"
    with pytest.raises(ValidationError):
        evidence.validate(json.dumps(records))
    studies = evidence.validate(evidence.RAW)
    studies[0].outcomes[1].direction = "harm"
    monkeypatch.setattr(evidence, "CHUNKS", evidence.index(studies))
    assert evidence.search("talking")["differences"][0]["label"] == "Potential conflict"


def test_local_import(tmp_path):
    source = tmp_path / "example.xml"
    source.write_text("""<PubmedArticleSet><PubmedArticle><MedlineCitation><PMID>123</PMID>
        <Article><ArticleTitle>Fictional <i>example</i></ArticleTitle>
        <AuthorList><Author><LastName>Example</LastName></Author></AuthorList>
        <ArticleDate><Year>2026</Year><Month>01</Month></ArticleDate>
        <PublicationTypeList><PublicationType>Clinical Trial</PublicationType></PublicationTypeList>
        <Abstract><AbstractText Label="Participants">Ten adults.</AbstractText>
        <AbstractText Label="Intervention">A game.</AbstractText>
        <AbstractText Label="Outcome">Example scale.</AbstractText>
        <AbstractText Label="Results">A fictional result.</AbstractText></Abstract>
        </Article></MedlineCitation><PubmedData><ArticleIdList>
        <ArticleId IdType="doi">10.0000/example</ArticleId></ArticleIdList></PubmedData>
        </PubmedArticle></PubmedArticleSet>""", encoding="utf8")
    rights = source.with_suffix(".rights.json")
    manifest = dict(permission="local-extraction", basis="Synthetic test",
                    sha256=hashlib.sha256(source.read_bytes()).hexdigest())
    rights.write_text(json.dumps(dict(manifest, permission="unknown")))
    with pytest.raises(ValueError):
        stage(tmp_path)
    rights.write_text(json.dumps(manifest))
    before = evidence.search("aphasia")
    record, = stage(tmp_path)
    assert record["status"] == "candidate"
    assert record["title"] == "Fictional example"
    assert record["date"] == "2026 01"
    assert record["design"] == "Clinical Trial"
    assert record["missing"] == ["limitation"]
    assert record["doi"] == "10.0000/example"
    assert record["sections"]["finding"] == ["A fictional result."]
    assert evidence.search("aphasia") == before
    source.write_text("changed")
    with pytest.raises(ValueError):
        stage(tmp_path)
