import Logo from '@/components/ui/elements/logo/Logo'
import Social from '@/components/ui/elements/social/Social'
import { COMPANY_NAME, EMAIL } from '@/constants/global/global.constants'
import type { IFooterAbout } from '@/shared/interfaces/elements/footer/footer.interface'
import { Mail } from 'lucide-react'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './FooterAbout.module.scss'

const FooterAbout: FC<IFooterAbout> = ({ translate, language }) => {
	return (
		<div className={styles.about}>
			<Logo className={styles.logo} variant="small" />
			<div className={styles.info}>
				<div className={styles.head}>
					<p className={styles.copyright}>© 2025 {COMPANY_NAME}</p>
					<p className={styles.description}>{translate('slogan')}</p>
				</div>
				<div className={styles.social}>
					<p className={styles.placeholder}>{translate('social')}</p>
					<Social language={language} />
				</div>
				<Link className={styles.mail} href={`mailto: ${EMAIL}`}>
					<Mail />
					{EMAIL}
				</Link>
			</div>
		</div>
	)
}

export default FooterAbout
