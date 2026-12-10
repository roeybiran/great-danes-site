import { defineConfig } from "cf/config";

// Assets-only Worker. `npm run deploy` runs `next build`, then `cf deploy ./out` uploads
// its static output with these settings. Plain `cf deploy` can't find that output.
// Cloudflare Workers Builds runs this on every push to main, and a preview deploy for other branches.
export default defineConfig({
	worker: {
		name: "great-danes",
		compatibilityDate: "2026-12-01",
		domains: ["great-danes.roeybiran.com"],
		assets: {
			notFoundHandling: "404-page",
		},
		observability: {
			enabled: true,
		},
	},
});
