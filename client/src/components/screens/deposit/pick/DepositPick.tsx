import type { IDepositPick } from '@/shared/interfaces/elements/deposit/deposit.interface'
import type { FC } from 'react'
import styles from './DepositPick.module.scss'

const DepositPick: FC<IDepositPick> = ({ name, icon: Icon, translate }) => {
	return (
		<div className={styles.pick}>
			<div className={styles.box}>
				<div className={styles.label}>{translate('pick')}</div>
				<div className={styles.name}>{name}</div>
			</div>
			<Icon />
		</div>
	)
}

export default DepositPick
