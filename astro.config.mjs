// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
	site: "https://example.com",
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: "Roboto",
			cssVariable: "--font-roboto",
			formats: ["woff"],
		},
	],
});
