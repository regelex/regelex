<p align="center">
  <a href="https://regelex.com"><img src="https://raw.githubusercontent.com/regelex/regelex/main/assets/banner.png" alt="Regelex: EU law, one call away" width="100%"></a>
</p>

<p align="center">
  <a href="https://pypi.org/project/regelex/"><img src="https://img.shields.io/pypi/v/regelex?style=for-the-badge&logo=pypi&logoColor=white&label=pypi&color=1B45C4" alt="PyPI"></a>
  <a href="https://www.npmjs.com/package/@regelex/sdk"><img src="https://img.shields.io/npm/v/%40regelex%2Fsdk?style=for-the-badge&logo=npm&logoColor=white&label=npm&color=1B45C4" alt="npm"></a>
  <a href="https://github.com/regelex/regelex/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/regelex/regelex/ci.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=tests" alt="Tests"></a>
  <a href="#use-it-from-claude-cursor-or-chatgpt"><img src="https://img.shields.io/badge/MCP-server-FFCC00?style=for-the-badge&logo=modelcontextprotocol&logoColor=black" alt="MCP server"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0F172A?style=for-the-badge" alt="MIT license"></a>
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

`AsyncRegelex` has the same methods.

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

<a href="https://cursor.com/en/install-mcp?name=regelex&config=eyJ1cmwiOiJodHRwczovL3JlZ2VsZXguY29tL21jcCJ9"><img src="https://img.shields.io/badge/Add_to-Cursor-000000?style=for-the-badge&logo=cursor&logoColor=white" alt="Add to Cursor"></a>
<a href="https://insiders.vscode.dev/redirect/mcp/install?name=regelex&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fregelex.com%2Fmcp%22%7D"><img src="https://img.shields.io/badge/Add_to-VS_Code-0098FF?style=for-the-badge" alt="Add to VS Code"></a>

```bash
claude mcp add --transport http regelex https://regelex.com/mcp
codex mcp add regelex --url https://regelex.com/mcp
```

Any other MCP client: `https://regelex.com/mcp`. No key, no install.

## Find your way around EU law

Every record has an ID, and every ID leads to the next one.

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

From a name to the vote that passed it:

```python
law = client.resolve("AI Act Article 4")
celex, article = law["celex"], law["unit_address"]    # 32024R1689, art_4

text = client.get_text(celex, address=article)["wording"]["text"]

act = client.get_act(celex, sections="")
reference = act["procedures"]["stated_on_the_act"][0]["procedure"]    # 2021-0106
procedure = client.get_procedure(reference, sections="")

vote = client.search_votes(query="Artificial Intelligence Act")["votes"][0]
print(vote["date"], vote["favor"], vote["against"])    # 2024-03-13 523 46
```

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
