import { Field, InputType, Int } from '@nestjs/graphql'
import { Rarity } from 'src/shared/enums/rarity/rarity.enum'

@InputType()
export class AddSkinInput {
	@Field(() => String)
	nameRu: string

	@Field(() => String)
	nameEn: string

	@Field(() => String)
	imagePath: string

	@Field(() => Rarity)
	rarity: Rarity

	@Field(() => Int)
	caseId: number
}
