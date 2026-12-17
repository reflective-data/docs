---
title: Google Analytics (GA4)
description: Connect GA4 properties and look at traffic, events and pages live.
---

The **GA4** page shows live reports from your Google Analytics 4 properties. Nothing is copied into your warehouse and no dbt models are needed. A project can have several properties.

## What you see

Choose a **property**, a **date range** (the last 30 days unless you change it; ranges end yesterday) and a **device category**. The page shows:

- Total users and sessions per day.
- Users per day for each session default channel group (the eight largest).
- Users by session default channel group, and by session source / medium.
- The top 25 events, with users and event count.
- Key events, with users and event count.
- Top landing pages by users.
- Top visited pages, with users and page views.

Tables show the top 25 rows (channel groups: all of them).

## Connect a property

A project admin does this once.

1. **A service account.** If the project already has a [BigQuery connection](/settings/project/), its service account is shown on the GA4 page and you can use it. Otherwise (or if you prefer a separate one) create a service account in your Google Cloud project, create a **JSON key** for it and paste it on the GA4 page. The key is stored encrypted and is never shown again.
2. **Enable the API.** In the Google Cloud project the service account belongs to, enable the [Google Analytics Data API](https://console.cloud.google.com/apis/library/analyticsdata.googleapis.com).
3. **Give it access.** In Google Analytics go to **Admin → Property access management**, add the service account's email and choose **Viewer**.
4. **Add the property.** Enter its **property ID** (a number, under **Admin → Property details**; not the `G-XXXX` measurement ID) and a name. Access is checked before it is saved.

Add more properties with **Manage properties**. The same service account can be a viewer on as many as you like.

:::note
Google Analytics sometimes refuses a newly created service account with "This email doesn't match a Google Account". Waiting a while and trying again can help.
:::

## Turn it off

If a project doesn't use Google Analytics, an admin can turn the page off: on the GA4 page before any property is connected, or any time under **Project settings → Google Analytics**. It then leaves the sidebar for everyone in the project. Connected properties are kept, so turning it on again brings them back.

## Good to know

- Everyone in the project can see the reports. Only admins can add or remove properties and keys.
- A view is remembered for 10 minutes to stay within Google's request limits. **Refresh** fetches it again.
- Users can't be added up across rows or days: one person can appear in several.
- Google may withhold small counts to protect privacy, or group rare values into "(other)". The page says so when it happens.
