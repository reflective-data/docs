---
title: Edit, commit and run
description: Working with files, committing to GitHub, and running dbt.
---

## Files

The left side of Build shows your repository's files. You can:

- **Open** a file to edit it in the code editor (with syntax highlighting; the editor follows your light/dark theme).
- **Create** files and folders, **rename** and **delete** them (hover a row to see the buttons).
- **Upload** files or whole folders, either with the upload button or by **dragging them in**. Drop onto a folder to put them there.

Press **Save** (or ⌘S / Ctrl+S) to save a file to your working copy.

## Commit and pull

Your edits live in a working copy until you **commit** them. Write a short message and press **Commit**: the changes go to your GitHub repository. **Pull** brings in changes someone else made. If the same lines changed in both places, Build tells you which files conflict instead of overwriting anything.

## Run dbt

In the **Runs** panel choose a command and press **Run**:

| Command | What it does |
|---|---|
| `build` | Runs models, tests, seeds and snapshots in order. A good default. |
| `run` | Builds the models. |
| `test` | Runs the data tests. |
| `seed` | Loads CSV files from your repo as tables. |
| `compile` | Compiles the SQL without running it. |
| `snapshot` | Runs snapshots. |
| `deps` | Installs the packages listed in `packages.yml`. (Every other command does this first by itself, so you rarely need it.) |
| `parse` | Checks that the whole project reads cleanly (models, YAML, references) without touching BigQuery. A quick way to catch mistakes. |
| `ls` | Lists the models and other resources, optionally only the ones you select. |
| `debug` | Checks the connection to BigQuery and the project's settings. |

`deps`, `parse` and `debug` take no model selection, so the box for it is switched off for them. Only these commands can be started: anything else (such as `dbt run-operation`, `clean`, or free-form arguments) is deliberately not available, so a run can't be pointed anywhere it shouldn't.

- **Models and options** (optional) limits what runs and how. Type a selector such as `my_model+` or `tag:daily` (`--select` is added for you), and optionally:
  - `--full-refresh` rebuilds incremental models from scratch (for example `ga4_events --full-refresh`, or just `--full-refresh` for everything);
  - `--fail-fast` stops at the first failure;
  - `--exclude other_model` leaves something out;
  - `--vars '{start_date: "2025-03-01", end_date: "2025-03-07"}'` sets variables for your models for this run (put the value in quotes, as YAML or JSON; it can be up to 1,000 characters). Variables you don't pass keep the defaults from `dbt_project.yml`.

  Other dbt options aren't allowed, so a run can't be pointed anywhere else. **Full refresh** and **Stop at first failure** are also tick boxes next to the box, so you don't have to type them. The box is forgiving: a long dash typed by your keyboard (some keyboards turn `--` into one, even with spaces around it), a single dash (`-full-refresh`) or `--select` typed anywhere in the box (for example `--full-refresh --select my_model+`) are all understood.
- **Source**: *Working copy* runs your files as they are now, including unsaved-to-GitHub changes; *Committed code* runs a fresh copy of what's on your branch.

The log streams live. **Cancel run** stops it. Past runs are listed with their status, so you can open the log of any of them.

Only one run per project is active at a time.

## Models in Explore

When a run of **committed code** succeeds, Explore refreshes its models, so new or changed models, descriptions, dimensions and metrics appear without anyone doing anything. Runs of the working copy never publish, so unfinished work stays private.
