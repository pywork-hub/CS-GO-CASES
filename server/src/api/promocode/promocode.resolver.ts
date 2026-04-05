import { Args, Query, Resolver } from '@nestjs/graphql'
import { Promocode } from './entity/promocode.entity'
import { PromocodeService } from './promocode.service'

@Resolver()
export class PromocodeResolver {
	constructor(private readonly promocodeService: PromocodeService) {}

	@Query(() => Promocode, { name: 'promocode' })
	async getPromocode(@Args('code') code: string) {
		return this.promocodeService.getPromocode(code)
	}
}
