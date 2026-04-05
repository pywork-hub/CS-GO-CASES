import { usePromocodeLazyQuery } from '@/__generated__/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo-options.api'
import type { IDepositPromocodeHook } from '@/shared/interfaces/hooks/deposit/deposit.interface'
import type { ChangeEvent, FormEvent } from 'react'

export const useDepositPromocode = ({
	promocode,
	setData,
	setBonus,
}: IDepositPromocodeHook) => {
	const [getPromocode, { data, loading: isLoading }] = usePromocodeLazyQuery({
		...APOLLO_OPTIONS,
	})

	const onChange = ({ target }: ChangeEvent<HTMLInputElement>) =>
		setData((prev) => ({ ...prev, promocode: target.value }))

	const onSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()

		if (
			!promocode ||
			promocode.length < 4 ||
			data?.promocode.code === promocode
		)
			return

		getPromocode({
			variables: {
				code: promocode,
			},
			onCompleted: ({ promocode }) => {
				setData((prev) => ({
					...prev,
					promocode: promocode.code,
				}))
				setBonus(promocode.bonus)
			},
		})
	}

	const isActive = promocode ? promocode.length >= 4 : false

	return {
		promocode: data?.promocode,
		isLoading,
		isActive,
		onChange,
		onSubmit,
	}
}
