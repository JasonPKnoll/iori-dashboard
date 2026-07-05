export type App = {
	id: string; // kebab-case, matches the URL path segment
	name: string; // display name, can include Japanese
	description: string; // one line, what the app does
	icon: string; // emoji
	path: string; // URL path e.g. "/jp-drill"
	status: 'active' | 'coming-soon';
};

export const apps: App[] = [
	{
		id: 'jp-drill',
		name: '日本語ドリル',
		description: 'Japanese sentence drill with spaced repetition',
		icon: '🎌',
		path: '/jp-drill',
		status: 'coming-soon'
	},
	{
		id: 'song-drill',
		name: 'Song Drill',
		description: 'Learn Japanese vocabulary through songs',
		icon: '🎵',
		path: '/song-drill',
		status: 'active'
	},
	{
		id: 'rails-drill',
		name: 'Rails Drill',
		description: 'Ruby on Rails fundamentals, hands-on drills',
		icon: '🛤️',
		path: '/rails-drill',
		status: 'coming-soon'
	},
	{
		id: 'arch-drill',
		name: 'Architecture Drill',
		description: 'Software architecture patterns and design practice',
		icon: '🏗️',
		path: '/arch-drill',
		status: 'coming-soon'
	}
];
