import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/**
 * Social crawlers need absolute URLs. In CI the GitHub Pages URL is passed as
 * VITE_SITE_URL (see .github/workflows/deploy.yml); locally we fall back to relative.
 */
function socialMeta(): Plugin {
	const site = process.env.VITE_SITE_URL?.replace(/\/$/, "");
	return {
		name: "social-meta",
		transformIndexHtml: () => [
			{
				tag: "meta",
				attrs: {
					property: "og:image",
					content: site ? `${site}/og-image.png` : "./og-image.png",
				},
				injectTo: "head",
			},
			...(site
				? [
						{
							tag: "meta",
							attrs: { property: "og:url", content: `${site}/` },
							injectTo: "head" as const,
						},
						{
							tag: "link",
							attrs: { rel: "canonical", href: `${site}/` },
							injectTo: "head" as const,
						},
					]
				: []),
		],
	};
}

// https://vite.dev/config/
export default defineConfig({
	// Relative base works for both <user>.github.io and <user>.github.io/<repo>
	base: "./",
	plugins: [react(), tailwindcss(), socialMeta()],
	build: { chunkSizeWarningLimit: 600 },
	resolve: {
		alias: { "@": path.resolve(import.meta.dirname, "./src") },
	},
});
