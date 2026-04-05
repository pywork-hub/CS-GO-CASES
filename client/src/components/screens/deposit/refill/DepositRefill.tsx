import Field from '@/components/ui/elements/field/Field'
import Loader from '@/components/ui/elements/loader/Loader'
import WalletIcon from '@/components/ui/icons/WalletIcon'
import { useDepositRefill } from '@/hooks/api/deposit/useDepositRefill.hook'
import type { IDepositRefill } from '@/shared/interfaces/elements/deposit/deposit.interface'
import { formatAmount } from '@/utils/formats/amount/format-amount.util'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { Coins } from 'lucide-react'
import type { FC } from 'react'
import styles from './DepositRefill.module.scss'

const DepositRefill: FC<IDepositRefill> = ({ translate, ...rest }) => {
	const { currency, minimum, isActive, isLoading, onChange, onSubmit } =
		useDepositRefill({ ...rest })

	return (
		<form className={styles.form} onSubmit={onSubmit}>
			<p className={styles.minimum}>
				{translate('refill.minimum')}{' '}
				<span>{formatAmount(minimum, currency)}</span>
			</p>
			<Field
				className={styles.field}
				icon={Coins}
				value={rest.amount}
				onChange={onChange}
			/>
			<p className={styles.balance}>
				{translate('refill.balance')}{' '}
				<span>
					{formatAmount(
						rest.amount + (rest.amount * rest.bonus) / 100,
						currency
					)}
				</span>
			</p>
			<button
				className={formatClassName([
					styles.button,
					!isActive ? styles.disabled : undefined,
				])}
			>
				{isLoading ? (
					<Loader className={styles.loader} />
				) : (
					<>
						<span>{translate('refill.button')}</span>
						<WalletIcon />
					</>
				)}
			</button>
		</form>
	)
}

export default DepositRefill
