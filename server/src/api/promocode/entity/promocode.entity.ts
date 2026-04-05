import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class Promocode {
	@Field(() => String)
	code: string

	@Field(() => Int)
	bonus: number
}
