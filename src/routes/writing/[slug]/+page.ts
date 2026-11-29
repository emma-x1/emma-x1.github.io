import { error } from '@sveltejs/kit'
import type { EntryGenerator, PageLoad } from './$types'

export const prerender = true;

export const entries: EntryGenerator = () => {
    const posts = import.meta.glob('../../../posts/*.md');

    return Object.keys(posts).map((path) => ({
        slug: path.split('/').pop()!.replace('.md', '')
    }));
};

export const load: PageLoad = async ({ params }) => {
    try {
        const post = await import(`../../../posts/${params.slug}.md`)

        return {
            content: post.default,
            meta: post.metadata
        }
    } catch {
        error(404, `Could not find ${params.slug}`)
    }
}
