import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma/prisma.service'
import { PROMOCODE_ERROR } from '../../errors/promocode/promocode.error'
import { PROMOCODE_SELECT } from './select/promocode.select'

@Injectable()
export class PromocodeService {
	constructor(private readonly prisma: PrismaService) {}

	async getPromocode(code: string) {
		const promocode = await this.prisma.promocode.findUnique({
			where: {
				code,
			},
			select: PROMOCODE_SELECT,
		})

		if (!promocode || promocode.count <= 0) {
			return PROMOCODE_ERROR.NOT_FOUND()
		}

		return {
			code: promocode.code,
			bonus: promocode.bonus,
		}
	}

	async usePromocode(code: string) {
		const promocode = await this.prisma.promocode.findUnique({
			where: {
				code,
			},
			select: PROMOCODE_SELECT,
		})

		if (!promocode || promocode.count <= 0) {
			return false
		}

		return this.prisma.promocode.update({
			where: { code },
			data: { count: { decrement: 1 } },
			select: { bonus: true },
		})
	}
}
