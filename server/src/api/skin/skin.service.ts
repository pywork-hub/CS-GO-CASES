import { Injectable } from '@nestjs/common'
import { Type as PrismaType } from '@prisma/client'
import { CASINO_ERROR } from 'src/errors/casino/casino.error'
import { SKIN_ERROR } from 'src/errors/skin/skin.error'
import { PrismaService } from 'src/prisma/prisma.service'
import { Type } from 'src/shared/enums/type/type.enum'
import { CASE_SELECT } from '../case/selects/case/case.select'
import { MarketService } from '../market/market.service'
import { AddSkinInput } from './input/add-skin.input'
import { CURRENT_SKIN_SELECT } from './selects/current-skin/current-skin.select'
import { SKIN_SELECT } from './selects/skin/skin.select'

@Injectable()
export class SkinService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly marketService: MarketService
	) {}

	async getCurrentSkin(id: number) {
		const skin = await this.prisma.skin.findUnique({
			where: { id },
			select: {
				...CURRENT_SKIN_SELECT,
				cases: {
					where: { isHidden: false },
					orderBy: [
						{ priceRUB: 'asc' },
						{ priceUSD: 'asc' },
						{ priceEUR: 'asc' },
					],
					select: CASE_SELECT,
				},
			},
		})

		if (!skin) {
			return SKIN_ERROR.NOT_FOUND()
		}

		const similarSkins = await this.prisma.skin.findMany({
			where: {
				id: { not: id },
				rarity: skin.rarity,
				type: skin.type,
				isHidden: false,
			},
			select: SKIN_SELECT,
			take: 21,
		})

		const wearOrder = {
			FACTORY_NEW: 4,
			MINIMAL_WEAR: 3,
			FIELD_TESTED: 2,
			WELL_WORN: 1,
			BATTLE_SCARRED: 0,
		}

		const qualities = skin.qualities.reduce(
			(acc, { wear, isStatTrak, priceRUB, priceUSD, priceEUR }) => {
				const existing = acc.find((item) => item.wear === wear)

				if (existing) {
					if (isStatTrak) {
						existing.statTrakPriceRUB = priceRUB
						existing.statTrakPriceUSD = priceUSD
						existing.statTrakPriceEUR = priceEUR
					}
				} else {
					acc.push({
						wear,
						priceRUB,
						priceUSD,
						priceEUR,
						...(isStatTrak
							? {
									statTrakPriceRUB: priceRUB,
									statTrakPriceUSD: priceUSD,
									statTrakPriceEUR: priceEUR,
							  }
							: {}),
					})
				}

				return acc
			},
			[]
		)

		qualities.sort((a, b) => wearOrder[a.wear] - wearOrder[b.wear])

		const { qualities: _, ...rest } = skin

		return {
			...rest,
			qualities,
			similarSkins,
		}
	}

	async addSkins(inputs: AddSkinInput[]) {
		try {
			const skins = await this.marketService.getSkins(
				inputs.map((input) => input.nameEn)
			)

			inputs.map(async (input) => {
				const type = Object.entries(Type).find(([_, value]) =>
					input.nameEn.includes(value)
				)[0] as PrismaType

				const qualities = skins[input.nameEn]

				const existSkin = await this.prisma.skin.findFirst({
					where: {
						nameEn: input.nameEn,
					},
				})

				if (existSkin) {
					console.log('Скин уже есть.')
					return
				}

				return this.prisma.skin.create({
					data: {
						nameRu: input.nameRu,
						nameEn: input.nameEn,
						imagePath: input.imagePath,
						qualities: {
							create: qualities.map((quality) => ({
								priceRUB: quality.priceRUB,
								priceUSD: quality.priceUSD,
								priceEUR: quality.priceEUR,
								wear: quality.wear,
								isStatTrak: quality.isStatTrak,
							})),
						},
						cases: {
							connect: {
								id: input.caseId,
							},
						},
						type,
						rarity: input.rarity,
						isHidden: false,
					},
				})
			})

			return true
		} catch (error) {
			console.log(error)
			return CASINO_ERROR()
		}
	}

	async updateSkins() {
		try {
			console.log('Начало обновления скинов.')

			const skins = await this.prisma.skin.findMany({
				select: {
					nameEn: true,
				},
			})
			console.log(`Найдено ${skins.length} скинов в базе.`)

			const chunkSize = 5
			const updatedData = []

			for (let i = 0; i < skins.length; i += chunkSize) {
				const chunk = skins.slice(i, i + chunkSize)
				console.log(`Обрабатываем скины с ${i + 1} по ${i + chunk.length}...`)

				const updatedQualities = await this.marketService.getSkins(
					chunk.map((skin) => skin.nameEn)
				)

				console.log(
					`Данные для группы из ${chunk.length} скинов успешно получены.`
				)

				chunk.forEach((skin) => {
					const qualities = updatedQualities[skin.nameEn]

					updatedData.push({
						nameEn: skin.nameEn,
						qualities: qualities.map((quality) => ({
							priceRUB: quality.priceRUB,
							priceUSD: quality.priceUSD,
							priceEUR: quality.priceEUR,
							wear: quality.wear,
							isStatTrak: quality.isStatTrak,
						})),
					})
				})
			}

			await Promise.all(
				updatedData.map((data) =>
					this.prisma.skin.update({
						where: { nameEn: data.nameEn },
						data: {
							qualities: {
								deleteMany: {},
								create: data.qualities,
							},
						},
					})
				)
			)

			console.log('Все скины успешно обновлены.')
			return true
		} catch (error) {
			console.error('Ошибка при обновлении скинов:', error)
			return CASINO_ERROR()
		}
	}
}
