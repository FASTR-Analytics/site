import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export default defineConfig({
  site: "https://fastr-analytics.org",
  server: { host: true },
  // /resources/ was a single page before it was split into Videos + External
  // links; keep the old URL working for anything already pointing at it.
  redirects: {
    "/resources": "/resources/videos/",
    "/fr/resources": "/fr/resources/videos/",
    // No Portuguese home page yet: send /pt/ to the Portuguese docs.
    "/pt": "/pt/overview/",
    // Pages removed in the v2 rewrite: projects became products, results
    // packages and scopes; dashboards no longer exist.
    "/user-guide/projects": "/user-guide/products/",
    "/fr/user-guide/projects": "/fr/user-guide/products/",
    "/user-guide/dashboards": "/user-guide/products/",
    "/fr/user-guide/dashboards": "/fr/user-guide/products/",
    "/admin-guide/projects": "/admin-guide/results-packages/",
    "/fr/admin-guide/projects": "/fr/admin-guide/results-packages/",
    // Upstream methodology renumbered coverage estimates when disruption
    // detection became its own chapter (06b).
    "/methodology/06b_coverage_estimates": "/methodology/06c_coverage_estimates/",
    "/fr/methodology/06b_coverage_estimates": "/fr/methodology/06c_coverage_estimates/",
  },
  vite: {
    plugins: [tailwindcss()],
  },
  // Methodology chapters (vendored from fastr-resource-hub) write formulas in
  // LaTeX: $inline$ and $$display$$ blocks. Render them with KaTeX.
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  integrations: [
    starlight({
      title: "FASTR",
      description: "FASTR — analytics for health systems.",
      logo: {
        src: "./src/assets/logo.png",
        replacesTitle: true,
      },
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        fr: { label: "Français", lang: "fr" },
        pt: { label: "Português", lang: "pt" },
      },
      // tailwind.css must stay first: it starts with @import "tailwindcss",
      // which is ignored if any other CSS comes before it in the bundle.
      customCss: ["./src/styles/tailwind.css", "katex/dist/katex.min.css"],
      components: {
        ThemeSelect: "./src/components/EmptyThemeSelect.astro",
        ThemeProvider: "./src/components/ForceLightThemeProvider.astro",
      },
      sidebar: [
        {
          label: "Overview",
          translations: { fr: "Vue d'ensemble", pt: "Visão geral" },
          autogenerate: { directory: "overview" },
        },
        {
          label: "Admin guide",
          translations: { fr: "Guide administrateur", pt: "Guia do administrador" },
          autogenerate: { directory: "admin-guide" },
        },
        {
          label: "User guide",
          translations: { fr: "Guide utilisateur", pt: "Guia do utilizador" },
          autogenerate: { directory: "user-guide" },
        },
        {
          label: "Methodology",
          translations: { fr: "Méthodologie", pt: "Metodologia" },
          autogenerate: { directory: "methodology" },
        },
        {
          label: "Resources",
          translations: { fr: "Ressources", pt: "Recursos" },
          autogenerate: { directory: "resources" },
        },
      ],
    }),
  ],
});
