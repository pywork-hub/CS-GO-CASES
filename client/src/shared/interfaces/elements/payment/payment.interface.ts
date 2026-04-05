import type { TypePayment } from '@/shared/types/elements/payment/payment.type'
import type { IClassName } from '../../common/class-name/class-name.interface'

export interface IPayment extends IClassName {
	payment: TypePayment
}