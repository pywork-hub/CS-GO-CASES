import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { PromocodeService } from 'src/api/promocode/promocode.service'
import { UserService } from 'src/api/user/user.service'
import { CASINO_ERROR } from 'src/errors/casino/casino.error'
import { PAYMENT_ERROR } from 'src/errors/payment/payment.error'
import { PrismaService } from 'src/prisma/prisma.service'
import { PAYMENT_ENDPOINT } from '../endpoint/payment.endpoint'
import type { PaymentInput } from '../input/payment.input'

@Injectable()
export class CryptoService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly jwtService: JwtService,
		private readonly promocodeService: PromocodeService,
		private readonly userService: UserService
	) {}

	async createPayment(input: PaymentInput, userId: number) {
		return this.prisma.$transaction(async (transaction) => {
			let bonus = 0

			if (input.promocode) {
				const promocode = await this.promocodeService.getPromocode(
					input.promocode
				)

				bonus = promocode.bonus
			}

			const { currency } = await transaction.user.findUnique({
				where: { id: userId },
				select: { currency: true },
			})

			try {
				const response = await this.request(
					PAYMENT_ENDPOINT.CRYPTO.CREATE_PAYMENT,
					{
						amount: parseFloat(input.amount.toFixed(2)),
						order_id: `${userId}-${bonus}${
							input.promocode ? `-${input.promocode}` : ''
						}`,
						shop_id: process.env.PAYMENT_CRYPTO_ID,
						currency,
					}
				)

				return response.result.link
			} catch {
				return PAYMENT_ERROR.CREATE()
			}
		})
	}

	async status(order: any) {
		if (order.status !== 'success') {
			return PAYMENT_ERROR.FAIL()
		}

		let payment
		try {
			const result = await this.jwtService.verifyAsync(order.token, {
				secret: process.env.PAYMENT_CRYPTO_SECRET,
			})

			const response = await this.request(PAYMENT_ENDPOINT.CRYPTO.GET_PAYMENT, {
				uuids: [result.id],
			})

			payment = response.result[0]
		} catch {
			return PAYMENT_ERROR.FAIL()
		}

		let { userId, bonus, code } = await this.parseInfo(order.order_id)

		let total = payment.amount_in_fiat

		if (code) {
			const promocode = await this.promocodeService.usePromocode(code)

			if (promocode) {
				bonus = promocode.bonus
			}
		}

		total = total + (total * bonus) / 100

		await this.userService.updateBalance(userId, total, 'increment')
	}

	async parseInfo(value: string) {
		const regex = /^(\d+)-(\w+)(?:-(\w+))?$/
		const match = value.match(regex)

		const userId = Number(match[1])
		let bonus = Number(match[2])
		const code = match[3] || null

		return { userId, bonus, code }
	}

	async request(url: string, body: object) {
		const response = await fetch(url, {
			method: 'POST',
			headers: {
				Authorization: `Token ${process.env.PAYMENT_CRYPTO_TOKEN}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(body),
		})

		if (!response.ok) return CASINO_ERROR()

		return response.json()
	}
}
