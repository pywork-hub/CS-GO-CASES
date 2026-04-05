import type { Currency } from '@/__generated__/output'

export const formatAmount = (value: number, currency: Currency) => {
	const formattedValue = value % 1 === 0 ? value.toFixed(0) : value.toFixed(2)

	return `${formattedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${currency}`
}
