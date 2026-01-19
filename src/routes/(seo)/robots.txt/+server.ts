import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url }) => {
	const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${url.origin}/sitemap.xml`]
		.filter(Boolean)
		.join('\n');

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8'
		}
	});
};
