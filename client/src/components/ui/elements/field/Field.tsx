import type { IField } from '@/shared/interfaces/elements/field/field.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Field.module.scss'

const Field: FC<IField> = ({ className, icon: Icon, ...rest }) => {
	return (
		<div className={formatClassName([styles.field, className])}>
			{Icon && <Icon className={styles.icon} />}
			<input className={styles.input} {...rest} />
		</div>
	)
}

export default Field
