import { json } from '@sveltejs/kit';
import { entries } from '$lib/data/media';

// Explicit: unlike /api/posts (which is only ever reached by a build-time internal
// fetch), this one is emitted as a real file so the feed is linkable. The route is
// named media.json so GitHub Pages serves it with a sane content type.
export const prerender = true;

export function GET() {
	return json(entries.filter((entry) => entry.visibility === 'public'));
}
