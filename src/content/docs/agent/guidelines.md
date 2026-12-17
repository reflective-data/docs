---
title: Writing Agent guidelines
description: Teach the Agent how your business works, with examples.
---

Each project has a Knowledge document called **Agent guidelines**. The [Agent](/agent/overview/) reads all of it before every answer, and AI apps connected over [MCP](/agent/mcp/) get it when they connect. Editors and admins edit it under **Knowledge**, where it is pinned to the top. It can't be deleted or hidden from the Agent.

Until you change the placeholder text, the Agent ignores it. Only the first 20,000 characters are used, and short, specific rules work better than long ones.

## About your business

```markdown
- We sell kitchen equipment online to households in Estonia, Latvia and Lithuania.
- "B2B" means orders placed with a company registration number.
```

## How you measure things

```markdown
- An "order" is a paid order. Cancelled and fully refunded orders don't count.
- Revenue is net of VAT and discounts, without shipping.
- An "active user" had at least one session with engagement in the last 28 days.
- For traffic questions use the model ga4_sessions; for money use orders.
```

## Your words

```markdown
- "Core range" = products tagged core in the product table.
- "LT" means Lithuania, not "long term".
```

## Rules for answers

```markdown
- Amounts are in EUR. Days follow Europe/Tallinn time.
- If no period is given, use the last 28 full days and say so.
- Leave out internal traffic and orders from @example.com addresses.
- Answer in two or three sentences first, then the table.
```

## Keeping it good

- When an answer is wrong because of a missing rule, add the rule here.
- Longer definitions and how-tos belong in their own [Knowledge](/knowledge/overview/) documents. The Agent reads those when a question calls for them.
- Guidelines can't give the Agent new abilities or more access than the person asking has.
