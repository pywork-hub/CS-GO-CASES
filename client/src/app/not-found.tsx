import NotFound from '@/components/screens/not-found/NotFound'
import {
	COMPANY_NAME,
	NO_INDEX_PAGE,
} from '@/constants/global/global.constants'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: `Страница не найдена - ${COMPANY_NAME}`,
	...NO_INDEX_PAGE,
}

export default function NotFoundPage() {
	return <NotFound />
}
