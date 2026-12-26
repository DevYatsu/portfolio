import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
	site: "https://yanis-amani.ch",
	output: "static",
	// Canonicals use no trailing slash; the sitemap must emit the same URLs.
	trailingSlash: "never",
	// Cloudflare Pages redirects /fr to /fr/ for fr/index.html, but serves fr.html at /fr.
	build: {
		format: "file",
	},
	compressHTML: true,
	i18n: {
		defaultLocale: "en",
		locales: ["en", "fr"],
		routing: {
			prefixDefaultLocale: false,
		},
	},
	integrations: [
		sitemap({
			// No i18n here: Layout.astro already declares hreflang, with x-default, on every page.
			// Must match the routes Layout.astro marks indexable: homepages and case studies.
			filter: (page) => {
				const url = new URL(page);
				const path = url.pathname.replace(/\/$/, "") || "/";
				return path === "/" || path === "/fr" || /^(\/fr)?\/projects\//.test(path);
			},
		}),
	],
});
