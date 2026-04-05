import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class PaymentInput {
	@Field(() => Int)
	amount: number

	@Field(() => String, { nullable: true })
	promocode?: string
}
