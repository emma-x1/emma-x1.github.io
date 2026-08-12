import type { Entry } from '$lib/types';

export const entries: Entry[] = [
	{
		id: 'bitter-lesson',
		title: 'The Bitter Lesson',
		creator: 'Rich Sutton',
		url: 'http://www.incompleteideas.net/IncIdeas/BitterLesson.html',
		type: 'essay',
		tags: ['ai', 'scaling'],
		take: '',
		favorite: true,
		date: '2026-05-01',
		visibility: 'public'
	},
	{
		id: 'machines-of-loving-grace',
		title: 'Machines of Loving Grace',
		creator: 'Dario Amodei',
		url: 'https://darioamodei.com/essay/machines-of-loving-grace',
		type: 'essay',
		tags: ['ai', 'society'],
		take: '',
		date: '2026-05-01',
		visibility: 'public'
	},
	{
		id: 'permanent-underclass',
		title: 'Silicon Valley is Bracing for a Permanent Underclass',
		creator: 'Jasmine Sun',
		type: 'essay',
		tags: ['ai', 'society', 'labour'],
		take: '',
		date: '2026-05-01',
		visibility: 'public'
	}
];
