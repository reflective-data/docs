---
title: SQL runner and virtual views
description: Write your own SQL, save it as a chart or a view, and what "virtual view" means.
---

## SQL runner

Open it from **SQL** in the sidebar, under Explore. The item is shown to account **admins**, who are the people allowed to run their own SQL.

The **SQL runner** lets you write BigQuery SQL against your project's tables and see the result. You can turn the result into a chart, save it as a chart, or save it as a **virtual view**. The [query size](/explore/query-size/) shows to the left of **Run query** and the project's limit applies.

### Taking the result with you

Above the result, **Copy results** puts the rows on your clipboard, with a header row and tab separated, so they paste straight into Google Sheets or Excel. It copies the rows shown (the query's row limit applies). The download button next to it saves a file instead.

## Saved queries and history

The panel on the right of the SQL page has two tabs, **Saved** and **History**.

### Saved

Your own SQL snippets for the project.

- **Save current** stores what is in the editor under a name you choose.
- Click a saved query to put it in the editor. Nothing runs until you press **Run query**.
- The **⋯** menu renames or deletes a query, or replaces its SQL with what is in the editor (**Update from editor**).
- **Saved queries** at the top of the page hides or shows the panel.

### History

**History** lists the queries you ran on this page, newest first, with when you ran them (the same query run again straight away counts as one entry with a run count). It only shows queries run on the SQL page in the app, for you only, and keeps the latest 300.

- Type in the search box to find one.
- The **▶** button, or **Run again** in the **⋯** menu, puts the query in the editor and runs it. Clicking the query itself only puts it in the editor.
- **Save as a query** keeps it under **Saved**. **Remove from history** forgets one, and **Clear** forgets all of them.

Only you see your saved queries and your history. They are separate from **Save chart**, which saves a result as a chart that others in the project can open.

## Virtual views

A virtual view is a saved SQL query that then shows up in Explore as a table, so you can drag and drop on top of it.

Good to know:

- It is stored **inside Explore only**. Nothing is created in BigQuery and nothing is written to your GitHub repository.
- It's a saved query, not saved data: every time someone uses it, the SQL runs, so it costs data on every use.
- Everyone with access to the project can see it in Explore.
- It stays when Explore refreshes from your dbt code. If a dbt model has the **same name**, the model wins.

:::tip
Use a virtual view to try something out quickly. When it's something your team relies on, make it a **dbt model** in [Build](/build/overview/) instead: it's versioned in GitHub, can be documented and tested, and the [Agent](/agent/overview/) can use it too.
:::
