import { fontData } from "astro:assets";
import type { APIRoute } from "astro";
import satori from "satori";
import { html } from "satori-html";

export const GET: APIRoute = async (context) => {
	const roboto = await fetch(
		new URL(fontData["--font-roboto"][0].src[0].url, context.url.origin),
	).then((res) => res.arrayBuffer());
	const markup = html`<div style="color: black;">hello, world</div>`;

	const svg = await satori(markup, {
		width: 1200,
		height: 600,
		fonts: [
			{
				name: "Roboto",
				data: roboto,
				style: "normal",
				weight: 400,
			},
		],
	});

	return new Response(svg, {
		headers: {
			"Content-Type": "image/svg+xml",
		},
	});
};
