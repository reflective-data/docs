import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// Reflective Data platform documentation, for the people who use the platform. Published at https://docs.reflectivedata.com
export default defineConfig({
  site: "https://docs.reflectivedata.com",
  integrations: [
    starlight({
      title: "Reflective Data Docs",
      description: "How to use the Reflective Data platform: pipelines, dbt, Explore, notebooks, dashboards, knowledge and the data agent.",
      favicon: "/favicon.svg",
      // The same Tag Manager container as reflectivedata.com
      head: [{ tag: "script", content: "try{if(!localStorage.getItem('starlight-theme'))localStorage.setItem('starlight-theme','light')}catch(e){}" }, { tag: "script", content: "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MHSPRS');" },
        // The "ask the docs" agent: the service and the widget live elsewhere (always the latest version); only the service address and the public Turnstile site key are here
        { tag: "script", content: "window.RD_AGENT={url:'https://rd-site-agent-gnkwcqzp7a-ew.a.run.app',sitekey:'0x4AAAAAAFOWjV5s8BhbtGkI',site:'docs',public:true,shortcut:'/',privacy:'https://reflectivedata.com/privacy-policy/',title:document.title};" },
        { tag: "link", attrs: { rel: "stylesheet", href: "https://rd-site-agent-gnkwcqzp7a-ew.a.run.app/widget/rd-agent.css" } },
        { tag: "script", attrs: { src: "https://rd-site-agent-gnkwcqzp7a-ew.a.run.app/widget/rd-agent.js", defer: true } },
      ],
      components: { Search: "./src/components/Search.astro" },
      customCss: ["@fontsource-variable/inter", "@fontsource-variable/jetbrains-mono", "@fontsource-variable/newsreader/wght.css", "@fontsource-variable/newsreader/wght-italic.css", "./src/styles/custom.css"],
      social: [{ icon: "external", label: "reflectivedata.com", href: "https://reflectivedata.com" }],
      editLink: { baseUrl: "https://github.com/reflective-data/docs/edit/main/" },
      lastUpdated: true,
      sidebar: [
        { label: "Start here", collapsed: true, items: [
          { slug: "index" }, { slug: "getting-started/sign-in" }, { slug: "getting-started/workspace" }, { slug: "getting-started/home" }, { slug: "getting-started/roles" },
        ] },
        { label: "Pipelines", collapsed: true, items: [
          { slug: "pipelines/overview" }, { slug: "pipelines/add-a-pipeline" }, { slug: "pipelines/manage" }, { slug: "pipelines/custom-code" },
        ] },
        { label: "Build (dbt)", collapsed: true, items: [
          { slug: "build/overview" }, { slug: "build/connect" }, { slug: "build/edit-and-run" }, { slug: "build/history" }, { slug: "build/schedules" },
        ] },
        { label: "Explore", collapsed: true, items: [
          { slug: "explore/overview" }, { slug: "explore/query-size" }, { slug: "explore/sql-and-views" },
        ] },
        { label: "Google Analytics", collapsed: true, items: [{ slug: "google-analytics/overview" }] },
        { label: "Notebooks", collapsed: true, items: [{ slug: "notebooks/overview" }] },
        { label: "Dashboards", collapsed: true, items: [{ slug: "dashboards/overview" }] },
        { label: "Knowledge", collapsed: true, items: [{ slug: "knowledge/overview" }] },
        { label: "Agent", collapsed: true, items: [
          { slug: "agent/overview" }, { slug: "agent/guidelines" }, { slug: "agent/charts" }, { slug: "agent/setup" }, { slug: "agent/mcp" },
        ] },
        { label: "CLI & API", collapsed: true, items: [
          { slug: "cli/overview" }, { slug: "cli/commands" }, { slug: "cli/api" },
        ] },
        { label: "Activity & settings", collapsed: true, items: [
          { slug: "activity/overview" }, { slug: "settings/project" }, { slug: "settings/account" },
        ] },
        { label: "Reference", collapsed: true, items: [
          { slug: "reference/permissions" }, { slug: "reference/limits-and-costs" }, { slug: "reference/troubleshooting" },
        ] },
      ],
    }),
  ],
});
