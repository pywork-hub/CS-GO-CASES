import type { TypePayment } from '@/shared/types/elements/payment/payment.type'
import type { ITranslate } from '../../common/translate/translate.interface'
import type {
	IDepositPromocodeHook,
	IDepositRefillHook,
} from '../../hooks/deposit/deposit.interface'

export interface IDepositPromocode extends IDepositPromocodeHook, ITranslate {}

export interface IDepositRefill extends IDepositRefillHook, ITranslate {
	bonus: number
}

export interface IDepositPick
	extends Pick<TypePayment, 'name' | 'icon'>,
		ITranslate {}
