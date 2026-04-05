import { registerEnumType } from '@nestjs/graphql'

export enum UserRole {
	ADMIN = 'ADMIN',
	PLAYER = 'PLAYER',
}

registerEnumType(UserRole, {
	name: 'UserRole',
})
