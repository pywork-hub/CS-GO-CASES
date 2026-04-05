import type { FC } from 'react'

export type TypePayment = {
	id: number
	name: string
	icon: FC
	isPicked?: boolean
	onClick?: () => void
}
