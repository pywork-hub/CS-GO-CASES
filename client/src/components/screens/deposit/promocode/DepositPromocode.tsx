import Image from '@/components/ui/common/image/Image'
import Field from '@/components/ui/elements/field/Field'
import Loader from '@/components/ui/elements/loader/Loader'
import { useDepositPromocode } from '@/hooks/api/deposit/useDepositPromocode.hook'
import type { IDepositPromocode } from '@/shared/interfaces/elements/deposit/deposit.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { TicketPercent } from 'lucide-react'
import type { FC } from 'react'
import styles from './DepositPromocode.module.scss'

const DepositPromocode: FC<IDepositPromocode> = ({ translate, ...rest }) => {
	const { promocode, isLoading, isActive, onChange, onSubmit } =
		useDepositPromocode({ ...rest })

	return (
		<div className={styles.promocode}>
			{promocode && (
				<div className={styles.banner}>
					<div className={styles.heading}>{translate('promocode.heading')}</div>
					<span className={styles.bonus}>
						{translate('promocode.bonus', {
							bonus: promocode.bonus,
						})}
					</span>
					<div className={styles.preview}>
						<Image
							src="/storage/deposit/background.png"
							fill
							title={translate('promocode.heading')}
							alt=""
						/>
						<Image
							src="/storage/deposit/bonus.png"
							width={277}
							height={126}
							title={translate('promocode.heading')}
							alt=""
						/>
					</div>
				</div>
			)}
			<form className={styles.form} onSubmit={onSubmit}>
				<Field
					className={styles.field}
					icon={TicketPercent}
					onChange={onChange}
					value={rest.promocode || ''}
					placeholder={translate('promocode.field')}
				/>
				<button
					className={formatClassName([
						styles.button,
						!isActive ? styles.disabled : undefined,
					])}
				>
					{isLoading ? (
						<Loader className={styles.loader} />
					) : (
						translate('promocode.button')
					)}
				</button>
			</form>
		</div>
	)
}

export default DepositPromocode
