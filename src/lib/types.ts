export type Tag = string;

/** Where an entry can be seen. Widens the old boolean `published` on posts. */
export type Visibility = 'public' | 'gated' | 'private';

export type Post = {
	title: string;
	slug: string;
	description: string;
	date: string;
	categories: Tag[];
	published: boolean;
};

export type EntryType = 'book' | 'essay' | 'paper' | 'film' | 'album' | 'talk';

export type Entry = {
	id: string;
	title: string;
	creator?: string;
	url?: string;
	type: EntryType;
	tags: Tag[];
	take?: string;
	favorite?: boolean;
	date?: string;
	visibility: Visibility;
};
