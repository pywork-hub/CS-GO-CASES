import { Injectable } from '@nestjs/common'
import { CASINO_ERROR } from 'src/errors/casino/casino.error'
import { WIN_ERROR } from 'src/errors/win/win.error'
import { Currency } from 'src/shared/enums/currency/currency.enum'
import { MARKET_ENDPOINT } from './endpoint/market.endpoint'

@Injectable()
export class MarketService {
	async getSkins(names: string[]) {
		const wears = {
			FACTORY_NEW: 'Factory New',
			MINIMAL_WEAR: 'Minimal Wear',
			FIELD_TESTED: 'Field-Tested',
			WELL_WORN: 'Well-Worn',
			BATTLE_SCARRED: 'Battle-Scarred',
		}

		const hashNames = names.flatMap((name) =>
			Object.values(wears).flatMap((wear) => [
				`${name} (${wear})`,
				`StatTrak™ ${name} (${wear})`,
			])
		)

		const items: any[] = []

		const { orders, currency: firstCurrency } = await this.getOrders(hashNames)

		Object.entries(orders).forEach(([key, skin]: [string, any]) => {
			const wear = Object.entries(wears).find(([_, value]) =>
				key.includes(value)
			)?.[0]

			if (!wear) return

			const name = key.replace('StatTrak™ ', '').replace(/\s\(.+\)$/, '')

			const histories = skin.history.slice(0, 10)

			const averagePrice =
				histories.reduce((sum, entry) => sum + entry[1], 0) / histories.length

			items.push({
				key,
				name,
				[`price${firstCurrency}`]: averagePrice,
				wear,
				isStatTrak: key.includes('StatTrak™'),
			})
		})

		const remainingCurrencies = Object.values(Currency).filter(
			(curr) => curr !== firstCurrency
		)

		const availableHashNames = items.map((item) => item.key)

		for (const currency of remainingCurrencies) {
			await this.changeCurrency(currency)

			const data = await this.getOrders(availableHashNames)

			Object.entries(data.orders).forEach(([name, skin]: [string, any]) => {
				const item = items.find((item) => item.key === name)

				if (item) {
					const histories = skin.history.slice(0, 10)

					const averagePrice =
						histories.reduce((sum, entry) => sum + entry[1], 0) /
						histories.length

					item[`price${data.currency}`] = averagePrice
				}
			})
		}

		items.forEach((item) => {
			Object.values(Currency).forEach((curr) => {
				if (!item[`price${curr}`]) {
					console.error(`Ошибка: нет цены для скина ${curr}: ${item.key}`)
					return CASINO_ERROR()
				}
			})
		})

		const groupedSkins = items.reduce((acc, item) => {
			const { name, ...data } = item
			if (!acc[name]) {
				acc[name] = []
			}
			acc[name].push(data)
			return acc
		}, {} as Record<string, any[]>)

		return groupedSkins
	}

	async changeCurrency(currency: Currency) {
		const response = await fetch(MARKET_ENDPOINT.CURRENCY(currency), {
			method: 'GET',
		})

		const result = await response.json()

		return result
	}

	async getOrders(names: string[]) {
		try {
			const response = await fetch(MARKET_ENDPOINT.ORDERS(names), {
				method: 'GET',
			})

			const result = await response.json()

			if (!result.success) return CASINO_ERROR()

			const currency = result.currency

			return {
				currency,
				orders: result.data,
			}
		} catch (error) {
			console.log(error)
			return CASINO_ERROR()
		}
	}

	async getBid(name: string) {
		try {
			const response = await fetch(MARKET_ENDPOINT.BID(name), {
				method: 'GET',
			})

			const result = await response.json()

			if (!result.ask.length) {
				return WIN_ERROR.MARKET_AVAILABLE()
			}
		} catch (error) {
			return WIN_ERROR.MARKET_AVAILABLE()
		}
	}
}
