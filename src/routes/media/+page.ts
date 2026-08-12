import { entries } from '$lib/data/media';
import type { EntryType } from '$lib/types';

const TYPE_ORDER: EntryType[] = ['book', 'essay', 'paper', 'film', 'album', 'talk'];

const PLURAL: Record<EntryType, string> = {
	book: 'Books',
	essay: 'Essays',
	paper: 'Papers',
	film: 'Film',
	album: 'Albums',
	talk: 'Talks'
};

export function load() {
	const visible = entries
		.filter((entry) => entry.visibility === 'public')
		.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

	const sections = TYPE_ORDER.map((type) => ({
		type,
		label: PLURAL[type],
		entries: visible.filter((entry) => entry.type === type)
	})).filter((section) => section.entries.length > 0);

	const tags = [...new Set(visible.flatMap((entry) => entry.tags))].sort();

	return { sections, tags, total: visible.length };
}
