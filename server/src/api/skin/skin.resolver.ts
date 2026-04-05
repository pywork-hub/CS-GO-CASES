import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql'
import { UserRole } from 'src/shared/enums/user-role/user-role.enum'
import { Auth } from '../auth/decorators/auth.decorator'
import { CurrentSkin } from './entities/current-skin/current-skin.entity'
import { AddSkinInput } from './input/add-skin.input'
import { SkinService } from './skin.service'

@Resolver()
export class SkinResolver {
	constructor(private readonly skinService: SkinService) {}

	@Query(() => CurrentSkin, { name: 'currentSkin' })
	async getCurrentSkin(@Args('id', { type: () => Int }) id: number) {
		return this.skinService.getCurrentSkin(id)
	}

	@Auth('required', UserRole.ADMIN)
	@Mutation(() => Boolean, { name: 'addSkins' })
	async addSkins(
		@Args('data', { type: () => [AddSkinInput] }) inputs: AddSkinInput[]
	) {
		return this.skinService.addSkins(inputs)
	}

	@Auth('required', UserRole.ADMIN)
	@Mutation(() => Boolean, { name: 'updateSkins' })
	async updateSkins() {
		return this.skinService.updateSkins()
	}
}
