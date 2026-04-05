import type { Currency } from 'src/shared/enums/currency/currency.enum'

export const MARKET_ENDPOINT = {
	CURRENCY: (currency: Currency) =>
		`https://market.csgo.com/api/v2/change-currency/${currency}?key=${process.env.MARKET_TOKEN}`,
	ORDERS: (names: string[]) =>
		`https://market.csgo.com/api/v2/get-list-items-info?key=${
			process.env.MARKET_TOKEN
		}&${names
			.map((name) => `list_hash_name[]=${encodeURIComponent(name)}`)
			.join('&')}`,

	BID: (name: string) => `https://market.csgo.com/api/v2/bid-ask?key=${
		process.env.MARKET_TOKEN
	}&hash_name=${name}`
}
