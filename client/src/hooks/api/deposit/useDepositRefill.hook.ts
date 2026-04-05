import { useCryptoPaymentMutation } from '@/__generated__/output'
import { APOLLO_FULL_OPTIONS } from '@/api/apollo/options/apollo-options.api'
import { DEPOSIT_ERROR } from '@/notifications/error/deposit/deposit.error'
import type { IDepositRefillHook } from '@/shared/interfaces/hooks/deposit/deposit.interface'
import type { ChangeEvent, FormEvent } from 'react'

export const useDepositRefill = ({
	amount,
	promocode,
	minimum,
	currency,
	language,
	setData,
}: IDepositRefillHook) => {
	const [paymentMutation, { loading: isLoading }] = useCryptoPaymentMutation({
		...APOLLO_FULL_OPTIONS(language),
		onCompleted: ({ cryptoPayment }) => window.open(cryptoPayment, '_blank'),
	})

	const onChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
		const value = Number(target.value)

		if (!isNaN(value)) {
			setData((prev) => ({ ...prev, amount: value }))
		}
	}

	const onSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()

		if (!amount || amount < minimum)
			return DEPOSIT_ERROR.AMOUNT(minimum, language, currency)

		paymentMutation({
			variables: {
				data: {
					amount,
					promocode,
				},
			},
		})
	}

	const isActive = amount >= minimum

	return {
		currency,
		minimum,
		isActive,
		isLoading,
		onChange,
		onSubmit,
	}
}
