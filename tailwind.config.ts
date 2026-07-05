import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				iori: {
					bg: '#0d0d12',
					surface: '#16161f',
					border: '#22222e',
					accent: '#a78bfa',
					green: '#6ee7a0',
					red: '#f87171',
					yellow: '#fbbf24',
					text: '#f0f0f0',
					muted: '#6b6b80',
					dim: '#2a2a38'
				}
			}
		}
	},
	plugins: []
} satisfies Config;
