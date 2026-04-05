import type { IPayment } from '@/shared/interfaces/elements/payment/payment.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { Check } from 'lucide-react'
import type { FC } from 'react'
import styles from './Payment.module.scss'

const Payment: FC<IPayment> = ({ payment, className }) => {
	return (
		<li
			className={formatClassName([
				styles.payment,
				payment.isPicked ? styles.picked : undefined,
				className,
			])}
		>
			<button className={styles.button} onClick={payment.onClick}>
				<payment.icon />
				<span className={styles.name}>{payment.name}</span>
				{payment.isPicked && (
					<div className={styles.check}>
						<Check />
					</div>
				)}
			</button>
		</li>
	)
}

export default Payment
