import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
// @ts-expect-error Node types are not installed in this browser-focused project.
import process from 'node:process';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter({ fallback: '404.html' }),
			paths: { base: process.env.BASE_PATH || '' },
			alias: { '$lib': 'src/lib' },
			prerender: { entries: ['*'] }
		})
	]
});
