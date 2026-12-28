# Local evidence workflow

The [starter snapshot](../data/evidence/v1.json) contains bibliographic metadata and original educational notes based on three PubMed abstracts. Dates are publication months. Authors use abbreviated citations. The notes have not undergone independent clinical appraisal. No publisher PDFs or abstracts are bundled.

## Stage an export

Use only local PubMed XML exports you have permission to process. This workflow discovers files on disk. It does not crawl journals or infer permission from public access. Keep all input under ignored `data/raw/`. For each `study.xml`, supply `study.rights.json` with these fields.

| Field | Value |
| --- | --- |
| permission | `local-extraction` |
| basis | The actual licence or permission covering local extraction |
| sha256 | Lowercase SHA-256 of the exact XML file |

Use PowerShell to calculate the digest and run the importer from the repository root.

```powershell
(Get-FileHash data/raw/study.xml -Algorithm SHA256).Hash.ToLowerInvariant()
.venv312/Scripts/python.exe -m apps.api.ingest data/raw
```

The importer checks the declaration and digest. It cannot validate the legal basis. Use UTF-8 PubmedArticleSet files up to 5 MB each. The command rejects duplicate PMIDs, missing publication metadata and mismatched permissions. It writes a content-addressed candidate file under ignored `data/private/candidates/`. Candidates can contain source sentences. Keep them private and follow the source retention terms.

## Review and version

1. Compare the candidate against the original. Check titles, authors, publication dates, identifiers, study design, groups, time points, outcomes, limitations, corrections and retractions. Heuristics can misassign a sentence or miss fields. An empty limitation field does not mean there are no limitations.
2. Keep the existing snapshot unchanged. Prepare a new numbered JSON file following the existing schema. Include only cleared metadata and original paraphrases. Separate each measured outcome and record its direction. Never copy candidate abstracts into the repository.
3. Validate a proposed v2 before selecting it.

```powershell
.venv312/Scripts/python.exe -c "from apps.api.evidence import validate; from pathlib import Path; print(len(validate(Path('data/evidence/v2.json').read_bytes())))"
```

4. After review, explicitly update `VERSION` in `apps/api/evidence.py`, update snapshot-specific tests and run the suites in [development](development.md). Restart FastAPI. Track the snapshot and selection together in Git. Reverting the selection restores the prior collection. The displayed snapshot includes a short content digest.

The API receives a query through POST and returns matching outcome cards with citations, differences and a version. It does not save searches. The index is local, rebuilt at startup and disconnected from all Coach decisions. The mixed-findings check compares broad outcome topics. It cannot determine whether different populations, comparators or measurement tools make studies directly comparable.
