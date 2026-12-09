import { defineConfig } from "cf/config";

// Assets-only Worker: `cf build` and `cf deploy` run `next build` and upload its static
// output with these settings.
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
