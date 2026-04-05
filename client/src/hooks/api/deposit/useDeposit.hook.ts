import { Currency, type PaymentInput } from '@/__generated__/output'
import { PAYMENTS } from '@/base/payments/payments.data'
import type { TypePayment } from '@/shared/types/elements/payment/payment.type'
import { useLanguage } from '@/store/language/language.store'
import { useCurrency } from '@/store/user/user.store'
import { getCurrency } from '@/utils/helpers/currency/currency.util'
import { useState } from 'react'

export const useDeposit = () => {
	const { language } = useLanguage()
	const currency = useCurrency() || getCurrency(language)

	const [payment, setPayment] = useState<TypePayment>(PAYMENTS[0])

	const minimum = currency === Currency.Rub ? 250 : 3

	const [data, setData] = useState<PaymentInput>({
		amount: currency === Currency.Rub ? 1000 : 10,
		promocode: null,
	})

	const [bonus, setBonus] = useState(0)

	return {
		bonus,
		setBonus,
		data,
		setData,
		payment,
		setPayment,
		minimum,
		currency,
		language,
	}
}
