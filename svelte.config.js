import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: null,
			precompress: false,
			strict: true
		}),
		prerender: {
			// app cards link to sibling apps (e.g. /jp-drill) served by nginx
			// at other path prefixes — this repo has no knowledge of them.
			handleHttpError: ({ path, referrer, message }) => {
				if (referrer === '/') return;
				throw new Error(message);
			}
		}
	}
};

export default config;
