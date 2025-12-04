import adapter from '@sveltejs/adapter-node';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Using Node.js adapter for Docker deployment
		adapter: adapter({
			out: 'build'
		})
	}
};

export default config;
