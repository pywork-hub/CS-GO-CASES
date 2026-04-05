import '@/assets/styles/global.scss'
import Footer from '@/components/layout/footer/Footer'
import Header from '@/components/layout/header/Header'
import {
	COMPANY_NAME,
	EMAIL,
	WEBSITE_URL,
} from '@/constants/global/global.constants'
import MainProvider from '@/providers/MainProvider'
import { EnumCookie } from '@/shared/enums/cookie/cookie.enum'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { cookies as NextCookies } from 'next/headers'
import Script from 'next/script'
import type { PropsWithChildren } from 'react'

// TODO: CHANGE TO OTHER LANGUAGE
export const metadata: Metadata = {
	title: `Кейсы КС ГО, CS:GO от ${COMPANY_NAME}! Открывай кейсы кс го, кс2 и получай лучшее!`,
	description: `Открывай кейсы кс го по самым выгодным ценам от ${COMPANY_NAME}! Кейсы обновляются каждую неделю!`,
	openGraph: {
		type: 'website',
		url: WEBSITE_URL,
		siteName: COMPANY_NAME,
		emails: EMAIL,
		locale: 'ru_RU',
	},
	metadataBase: new URL(WEBSITE_URL),
	authors: [{ name: COMPANY_NAME, url: WEBSITE_URL }],
	applicationName: COMPANY_NAME,
	icons: [
		{
			rel: 'apple-touch-icon',
			url: '/favicons/apple-touch-icon-72x72.png',
			sizes: '72x72',
		},
		{
			rel: 'apple-touch-icon',
			url: '/favicons/apple-touch-icon-76x76.png',
			sizes: '76x76',
		},
		{
			rel: 'apple-touch-icon',
			url: '/favicons/apple-touch-icon-114x114.png',
			sizes: '114x114',
		},
		{
			rel: 'apple-touch-icon',
			url: '/favicons/apple-touch-icon-120x120.png',
			sizes: '120x120',
		},
		{
			rel: 'apple-touch-icon',
			url: '/favicons/apple-touch-icon-144x144.png',
			sizes: '144x144',
		},
		{
			rel: 'apple-touch-icon',
			url: '/favicons/apple-touch-icon-152x152.png',
			sizes: '152x152',
		},
		{
			rel: 'apple-touch-icon',
			url: '/favicons/apple-touch-icon-180x180.png',
			sizes: '180x180',
		},
		{
			rel: 'icon',
			url: '/favicons/favicon-16x16.png',
			sizes: '16x16',
			type: 'image/png',
		},
		{
			rel: 'icon',
			url: '/favicons/favicon-32x32.png',
			sizes: '32x32',
			type: 'image/png',
		},
		{
			rel: 'icon',
			url: '/favicons/apple-touch-icon-144x144.png',
			sizes: '144x144',
			type: 'image/png',
		},
		{
			rel: 'icon',
			url: '/favicons/android-chrome-192x192.png',
			sizes: '192x192',
			type: 'image/png',
		},
		{
			rel: 'icon',
			url: '/favicons/favicon-194x194.png',
			sizes: '194x194',
			type: 'image/png',
		},
	],
}

const fontGotham = localFont({
	src: [
		{
			path: './fonts/Gotham-Light.woff',
			weight: '300',
		},
		{
			path: './fonts/Gotham-Light.woff2',
			weight: '300',
		},
		{
			path: './fonts/Gotham-Regular.woff',
			weight: '400',
		},
		{
			path: './fonts/Gotham-Regular.woff2',
			weight: '400',
		},
		{
			path: './fonts/Gotham-Bold.woff',
			weight: '700',
		},
		{
			path: './fonts/Gotham-Bold.woff2',
			weight: '700',
		},
		{
			path: './fonts/Gotham-Black.woff',
			weight: '900',
		},
		{
			path: './fonts/Gotham-Black.woff2',
			weight: '900',
		},
	],
	display: 'swap',
	style: 'normal',
	variable: '--font-gotham',
})

export default async function RootLayout({ children }: PropsWithChildren) {
	const cookies = await NextCookies()

	return (
		<html>
			<Script
				strategy="afterInteractive"
				dangerouslySetInnerHTML={{
					__html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
				new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
				j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
				'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
				})(window,document,'script','dataLayer','${process.env.GOOGLE_TAG_MANAGER}');`,
				}}
			/>
			<body className={fontGotham.variable}>
				<noscript
					dangerouslySetInnerHTML={{
						__html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${process.env.GOOGLE_TAG_MANAGER}" height="0" width="0" style="display: none; visibility: hidden;" />`,
					}}
				/>
				<MainProvider isAuthenticated={cookies.has(EnumCookie.REFRESH_TOKEN)}>
					<Header />
					<main>{children}</main>
					<Footer />
				</MainProvider>
			</body>
		</html>
	)
}
