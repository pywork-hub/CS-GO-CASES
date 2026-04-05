import type { PaymentInput } from '@/__generated__/output'
import type { Dispatch, SetStateAction } from 'react'
import type { ICurrency } from '../../common/currency/currency.interface'
import type { ILanguage } from '../../common/language/language.interface'

export interface IDepositPromocodeHook extends Omit<PaymentInput, 'amount'> {
	setData: Dispatch<SetStateAction<PaymentInput>>
	setBonus: Dispatch<SetStateAction<number>>
}

export interface IDepositRefillHook extends PaymentInput, ICurrency, ILanguage {
	minimum: number
	setData: Dispatch<SetStateAction<PaymentInput>>
}
