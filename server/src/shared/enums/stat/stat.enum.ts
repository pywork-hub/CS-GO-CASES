import { registerEnumType } from '@nestjs/graphql'

export enum Stat {
	CASE = 'CASE',
	CONTRACT = 'CONTRACT',
}

registerEnumType(Stat, {
	name: 'Stat',
})
