---
title: Knowledge
description: Write down what your numbers mean, in Markdown, where everyone and the agent can read it.
---

**Knowledge** is a shelf of documents for your project, written in **Markdown**: how an "active user" is defined, how revenue is counted, where a dataset comes from, how to read a dashboard. Everyone in the project can read them. **Editors and admins** write and edit them.

The [Agent](/agent/overview/) reads these documents too, so writing a definition down once makes its answers match how your team talks about the numbers.

## What the Agent may read

Some notes aren't meant for AI: drafts, personal reminders, anything that would only confuse an answer. Every document has an **Available to the Agent (and connected AI apps)** tick box, on when you write it and again at the top of the document. Switch it off and the [Agent](/agent/overview/) and any AI app connected over [MCP](/agent/mcp/) can no longer see that document, neither its title nor its text. People in the project still can. Documents hidden from the Agent are marked **hidden from Agent** in the list. Editors and admins can change it at any time.

## Agent guidelines

Every project has one document called **Agent guidelines**, pinned to the top of the list. The Agent reads it in full before every answer. It starts with placeholders: replace them with how your business works. See [Writing Agent guidelines](/agent/guidelines/) for examples.

## Help documents on a tool's page

A document can be offered as help right where people work. When editing it, use **Show as help on** to pick:

- a whole tool: Pipelines, Build, Explore, SQL, Google Analytics, Notebooks, Dashboards or Agent; or
- **one pipeline or dashboard**, so it only shows when that one is open.

On those pages, **Help docs** opens the documents in a side panel, so you can read them without leaving. Documents for the open pipeline or dashboard are listed first. Next to it, **Official docs** opens this documentation in a new tab. Editors and admins can start a new help document from the panel with **+ New help doc**.

A dashboard's own documents show when you open it from **Dashboards**.

## Finding things

The list works like [Dashboards](/dashboards/overview/): **sort** by *last opened*, *recently updated*, *recently created* or *A to Z* (remembered for you), and **search** titles and text.

## Writing a document

Press **+ New document** (editors and admins). Give it a title and write in Markdown; the **Preview** tab shows how it will look, and on wide screens it sits beside the text. Save with the button or ⌘S / Ctrl+S.

You can also **Upload .md** to start from an existing file (the title is taken from its first heading if you haven't typed one), and **Download .md** on any document.

### Markdown you can use

| You type | You get |
|---|---|
| `# Heading`, `## Smaller` | headings |
| `**bold**`, `*italic*`, `` `code` `` | **bold**, *italic*, `code` |
| `- item` or `1. item` | lists |
| `[text](https://…)` | a link (web, email or in-app addresses only) |
| `> note` | a quote |
| a `\|`-separated table with a `---` row | a table |
| a fenced block of three backticks | a code block |
| `![alt](https://…)` | an image (https only) |
| `---` on its own line | a divider |

A document can be up to 200,000 characters, and a project can hold up to 500.

## Good things to write

- **Definitions** of your key metrics and dimensions.
- **Rules**: which traffic to exclude, how time zones are handled, what "revenue" includes.
- **How-tos** for your team's recurring reports.
- **Data notes**: known gaps, when something changed, who owns a source.
