import { Args, Mutation, Resolver } from '@nestjs/graphql'
import { Auth } from 'src/api/auth/decorators/auth.decorator'
import { CurrentUser } from 'src/api/user/decorator/current-user.decorator'
import { PaymentInput } from '../input/payment.input'
import { CryptoService } from './crypto.service'

@Resolver()
export class CryptoResolver {
	constructor(private readonly cryptoService: CryptoService) {}

	@Auth()
	@Mutation(() => String, { name: 'cryptoPayment' })
	async createCryptoPayment(
		@Args('data') input: PaymentInput,
		@CurrentUser('id') userId: number
	) {
		return this.cryptoService.createPayment(input, userId)
	}
}
