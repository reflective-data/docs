---
title: Custom pipelines
description: Write your own Python and run it on a schedule.
---

When no connector does what you need, write the pipeline yourself: **Pipelines → + Add pipeline → Custom pipelines**. It sits in the same list as your other pipelines, under **Custom pipelines**. Editors and admins create, edit, run and read logs; viewers see the list and each pipeline's last result.

## The code

Your code is Python 3.14. `main.py` must have a function (called `main`) that takes one argument, the request:

```python
def main(request):
    day = request.args.get("date")
    print("Running for", day)
    return "OK"
```

- Add more files (helpers, schema files) with **+ New file**.
- List the packages you need in `requirements.txt`, one per line, optionally with a version (`requests==2.32.*`). Links, file paths and installer options aren't accepted, and a package must be available ready-built.
- Everything you print or log is in the run's log.
- A run **fails** if the code raises an error or returns a status of 400 or higher.

**Save** keeps a new version and prepares it, which takes a minute or two. **Run now** runs it (saving first if needed). **History** lists earlier versions and can bring one back.

## Parameters

Under **Settings → Parameters**, set the values your function reads from `request.args`. A value can use:

| Write | You get |
|---|---|
| `{{today}}` | Today's date, `2026-12-08` |
| `{{yesterday}}` | Yesterday's date |
| `{{month_start}}` | The first day of this month |
| `{{today:%Y%m%d}}` | A date in the format you give: `20261208` |
| `{{secret.NAME}}` | The secret called `NAME` |

Dates are in UTC.

## Secrets

Keep passwords, tokens and key files out of the code. Under **Settings → Secrets** you can save:

- **Environment variables**, read with `os.environ["NAME"]`.
- **Files**, for example a service account key: save it under the name your code opens (`key.json`), and open it as usual.

Secrets are stored encrypted, given to the code only while it runs, and never shown again.

The code has no access to anything by itself. To write to BigQuery, add `google-cloud-bigquery` to `requirements.txt`, save a service account key as a secret file, and use `bigquery.Client.from_service_account_json("key.json")`.

## Schedule and limits

The schedule works as for other pipelines: daily at a set time, every few hours (optionally at set times), or only by hand, in the time zone you choose. Set the **memory** (up to 4 GB) and the **time limit** (up to one hour). One pipeline runs once at a time.

If a scheduled run fails, the person who created the pipeline gets an email with the end of the log (they can switch this off under [Profile → Notifications](/settings/account/#notifications)).
