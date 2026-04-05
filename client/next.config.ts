import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,
	env: {
		ENV: process.env.APP_ENV,
		DOMAIN: process.env.APP_DOMAIN,
		SERVER_URL: process.env.NEST_APP_URL,
		CLIENT_URL: process.env.NEXT_APP_URL,
		GRAPHQL_URL: process.env.GRAPHQL_URL,
	},
	sassOptions: {
		silenceDeprecations: ['legacy-js-api'],
	},
	async rewrites() {
		return [
			{
				source: '/storage/:path*',
				destination: '/images/:path*',
			},
		]
	},
	images: {
		formats: ['image/avif', 'image/webp'],
		remotePatterns: [
			{
				hostname: 'avatars.steamstatic.com',
			},
			{
				hostname: 'community.cloudflare.steamstatic.com',
			},
		],
	},
}

export default nextConfig
