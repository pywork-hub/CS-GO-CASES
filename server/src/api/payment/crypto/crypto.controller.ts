import { Body, Controller, HttpCode, Post } from '@nestjs/common'
import { CryptoService } from './crypto.service'

@Controller('payment/crypto')
export class CryptoController {
	constructor(private readonly cryptoService: CryptoService) {}

	@HttpCode(200)
	@Post('status')
	async paymentStatus(@Body() order: any) {
		return this.cryptoService.status(order)
	}
}
