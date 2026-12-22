<p align="center">
  <a href="https://regelex.com"><img src="https://assets.regelex.com/film-v1.avif" alt="Regelex: 187,336 EU laws as a galaxy. Pick the AI Act, then see 1,216 consultation responses, 771 amendments, the 523 to 46 vote, the 2026 change to Article 4 and the laws it cites." width="100%"></a>
</p>

<p align="center">
  <a href="https://pypi.org/project/regelex/"><img src="https://img.shields.io/pypi/v/regelex?label=pypi&color=1B45C4&style=for-the-badge&labelColor=0F172A&logo=pypi&logoColor=FFCC00" alt="PyPI"></a>
  <a href="https://www.npmjs.com/package/@regelex/sdk"><img src="https://img.shields.io/npm/v/%40regelex%2Fsdk?label=npm&color=1B45C4&style=for-the-badge&labelColor=0F172A&logo=npm&logoColor=FFCC00" alt="npm"></a>
  <a href="https://github.com/regelex/regelex/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/regelex/regelex/ci.yml?label=tests&style=for-the-badge&labelColor=0F172A&logo=githubactions&logoColor=FFCC00" alt="Tests"></a>
  <a href="https://claude.ai/directory/connectors/regelex"><img src="https://img.shields.io/badge/Claude-directory-D97757?style=for-the-badge&labelColor=0F172A&logo=claude&logoColor=D97757" alt="Regelex in the Claude connectors directory"></a>
  <a href="#use-it-from-claude-cursor-or-chatgpt"><img src="https://img.shields.io/badge/MCP-ready-FFCC00?style=for-the-badge&labelColor=0F172A&logo=modelcontextprotocol&logoColor=FFCC00" alt="MCP server"></a>
  <a href="#api-key"><img src="https://img.shields.io/badge/API_key-optional-1B45C4?style=for-the-badge&labelColor=0F172A" alt="No API key needed to start"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1B45C4?style=for-the-badge&labelColor=0F172A" alt="MIT license"></a>
</p>

<p align="center">
  <b>The EU law API for Python, TypeScript and AI agents.</b><br>
  Legislation, amendments, votes, consultations, case law and national law, as JSON or over MCP.<br>
  Read, compare and cite the GDPR, the AI Act and the rest: by article, by date, in 24 languages.<br>
  <b>No API key needed to start.</b>
</p>

<p align="center">
  <a href="https://regelex.com">Website</a> ·
  <a href="https://regelex.com/developers">API docs</a> ·
  <a href="https://regelex.com/connect">MCP setup</a> ·
  <a href="https://regelex.com/pricing">Pricing</a>
</p>

## Python

```bash
pip install regelex
```

```python
from regelex import Regelex

client = Regelex()

# What did the Digital Omnibus change in Article 4 of the AI Act?
change = client.compare("32024R1689", "art_4", changed_by="32026R1744")

for part in change["diff"]:
    print(part["op"], part["text"])
```

```diff
  Providers and deployers of AI systems shall take measures to
- ensure, to their best extent, a sufficient level
+ support the development
  of AI literacy of their staff
```

Every answer is a typed dictionary, so your editor completes its fields. `AsyncRegelex` has the same methods.

## TypeScript

```bash
npm install @regelex/sdk
```

```ts
import { Regelex } from "@regelex/sdk";

const client = new Regelex();

// GDPR Article 17, in German
const text = await client.getText({
  celex: "32016R0679",
  address: "art_17",
  language: "de",
});
```

Fully typed. No dependencies.

## Use it from Claude, Cursor or ChatGPT

<a href="https://claude.ai/directory/connectors/regelex"><img src="https://img.shields.io/badge/Add_to-Claude-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Add to Claude"></a>
<a href="https://cursor.com/en/install-mcp?name=regelex&config=eyJ1cmwiOiJodHRwczovL3JlZ2VsZXguY29tL21jcCJ9"><img src="https://img.shields.io/badge/Add_to-Cursor-000000?style=for-the-badge&logo=cursor&logoColor=white" alt="Add to Cursor"></a>
<a href="https://insiders.vscode.dev/redirect/mcp/install?name=regelex&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fregelex.com%2Fmcp%22%7D"><img src="https://img.shields.io/badge/Add_to-VS_Code-0098FF?style=for-the-badge" alt="Add to VS Code"></a>

```bash
claude mcp add --transport http regelex https://regelex.com/mcp
codex mcp add regelex --url https://regelex.com/mcp
```

Any other MCP client: `https://regelex.com/mcp`. No key, no install.

## Walk through EU law

Every record has an ID, and every ID leads to the next one.

<p align="center"><img src="https://raw.githubusercontent.com/regelex/regelex/main/assets/map.png" alt="An EU law links to its consultation, proposal, amendments, MEPs, votes, national laws, judgments and wording by date" width="100%"></p>

### From a name to the people who voted on it

```python
law = client.resolve("AI Act")["celex"]
act = client.get_act(law, sections="")
print(law, act["procedures"]["stated_on_the_act"][0]["procedure"])

vote = client.search_votes(query="Artificial Intelligence Act")["votes"][0]
roll_call = client.get_vote(vote["vote"])
for group in roll_call["members"]["membership_stats"]["political_groups"]:
    votes = {"favor": 0, "against": 0, **group["counts"]}
    print(f"{group['label']:10} for {votes['favor']:3}   against {votes['against']:2}")
```

```text
32024R1689 2021-0106
ECR        for  38   against  8
NI         for  20   against  7
PPE        for 153   against  1
S&D        for 129   against  0
Verts/ALE  for  58   against  6
ID         for  41   against  1
Renew      for  80   against  2
The Left   for   4   against 21
```

### From one amendment to the final law

```python
for step in client.trace(report="A-9-2023-0188", number=165)["steps"]:
    if step["how"] != "unavailable":
        print(f"{step['step']:31}{step['how']}")
```

```text
amendment as tabled            stated
document amended               stated
amendment of the text adopted  our reading
text adopted                   stated
text adopted                   stated
procedure                      stated
final act                      stated
changes                        stated
```

Every step says whether an official source states it or Regelex worked it out.

### From a judgment to the law it struck down

```python
schrems_ii = client.resolve("ECLI:EU:C:2020:559")["celex"]
kind = "court declares void by preliminary ruling"
for link in client.get_relations(celex=schrems_ii, kind=kind)["links"]:
    print(link["other"]["celex"], link["other"]["title"][:102])
```

```text
32016D1250 Commission Implementing Decision (EU) 2016/1250 of 12 July 2016 pursuant to Directive 95/46/EC of the
```

### From an amending act to every place it changed

```python
omnibus = client.get_relations(celex="32026R1744", kind="changes", direction="out", limit=200)
places = [link["other"]["place"] for link in omnibus["links"] if link["other"]["celex"] == law]
print(len(places), "places in the AI Act")
print(*places[30:35], sep="\n")
```

```text
88 places in the AI Act
article 4
article 40, paragraph 2, unnumbered paragraph
article 42, paragraph 3
article 43, paragraph 3
article 4a
```

### From a directive to 27 countries

```python
nis2 = client.get_transposition("32022L2555")
print(nis2["transposition_deadlines"][0])
print(*(f"{c['country_code']} {c['measure_count']}" for c in nis2["member_states"]))
```

```text
2024-10-17
AT 8 BE 2 BG 1 CY 1 CZ 83 DE 20 DK 10 EE 28 ES 0 FI 14 FR 15 GR 3 HR 2 HU 40 IE 0 IT 1 LT 22 LU 1 LV 2 MT 1 NL 3 PL 7 PT 2 RO 16 SE 13 SI 1 SK 9
```

National measures notified for NIS2. A zero means none is listed, not that no law exists.

### From an AI answer to the truth

```python
quote = "The controller must delete all data within 30 days"
print(client.check_citation("Article 17 GDPR", quote=quote)["quote_check"]["match_kind"])
print(client.check_citation("Article 142 GDPR")["exists"])
```

```text
not_found
False
```

### Every ID and where it leads

| Record | ID looks like | Get it with | Leads to |
|---|---|---|---|
| Name, link or citation | `AI Act Article 4` | `resolve` | the act's CELEX number |
| Act (regulation, directive, decision) | `32024R1689` | `get_act` | versions, articles, its procedure |
| Article, paragraph, annex | `art_4`, `art_6.par_1.pnt_a`, `anx_III` | `get_text` | wording on any date, in 24 languages |
| Amendment to an act | `changed_by="32026R1744"` | `compare` | a word-by-word diff |
| Legislative procedure | `2021/0106(COD)` | `get_procedure` | proposal, amendments, votes, final act |
| Parliament vote | `MTG-PL-2024-03-13-DEC-166051` | `get_vote` | how each MEP voted |
| MEP, Commissioner, lobbyist | `Dragoş Tudorache` | `search_people` | their files, votes and meetings |
| Public consultation | `12527` | `get_consultation` | who answered, and what they said |
| Court judgment | `ECLI:EU:C:2020:559` | `resolve` | the judgment and the law it cites |
| National law | `32022L2555` | `get_transposition` | the national laws behind a directive |
| Anything else | any ID above | `get_relations` | everything linked to it |

A CELEX number reads left to right: `3` legislation, `2024` year, `R` regulation (`L` directive, `D` decision), `1689` number.

## What you can ask

| | Python | TypeScript |
|---|---|---|
| Search EU law by meaning | `search("AI literacy")` | `search({ query })` |
| Read an article on any date | `get_text(celex, address="Article 17", wording_date="2020-01-01")` | `getText({ celex, address, wording_date })` |
| Diff a law since a date | `compare(celex, "Article 5", from_date="2024-08-01")` | `compare({ celex, address, from_date })` |
| Check a citation and quote | `check_citation("Article 17 GDPR", quote=...)` | `checkCitation({ citation, quote })` |
| Turn a name into its number | `resolve("AI Act")["celex"]` | `resolve({ identifier })` |
| Find national laws behind a directive | `get_transposition("32022L2555")` | `getTransposition({ celex })` |
| Follow a proposal, its votes and amendments | `get_procedure("2025/0360(COD)")` | `getProcedure({ reference })` |
| Follow changes to major EU acts | `iter_changes(since="2026-11-01")` | `iterChanges({ since })` |

Procedures are long. `get_procedure(reference, sections="")` returns the short version.

Every read endpoint in the [API docs](https://regelex.com/developers) has a method.

## Questions

**Is there an API for EUR-Lex?** Regelex serves the legal texts published on EUR-Lex as JSON, split into articles, with the versions and amendments we hold. It takes the same CELEX numbers and ECLIs. Regelex is independent of the EU.

**How do I give an AI agent EU law?** Connect the MCP server at `https://regelex.com/mcp`, or use an SDK for RAG. `check_citation` tests whether an article exists and a quote matches, so an agent can catch made-up citations.

**Which laws are in it?** GDPR, AI Act, DSA, DMA, NIS2, DORA, Cyber Resilience Act, Data Act, MiCA, CSRD, EUDR and the rest of EU legislation we hold, plus court judgments, legislative procedures and [national law](https://regelex.com/developers).

**Where does the data come from?** The EU Publications Office, the European Parliament, the Council, the Commission and national gazettes. Each answer names its source.

## API key

Set `REGELEX_API_KEY` for higher limits. [Get a free key](https://regelex.com/account/api).

## License

MIT. Consolidated texts are for reference: the Official Journal is the legal source.
