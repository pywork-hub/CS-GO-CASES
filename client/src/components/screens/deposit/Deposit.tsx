'use client'

import { PAYMENTS } from '@/base/payments/payments.data'
import Payment from '@/components/parts/payment/Payment'
import Container from '@/components/ui/common/container/Container'
import WalletIcon from '@/components/ui/icons/WalletIcon'
import { useDeposit } from '@/hooks/api/deposit/useDeposit.hook'
import { useTranslate } from '@/store/language/language.store'
import type { FC } from 'react'
import styles from './Deposit.module.scss'
import DepositPick from './pick/DepositPick'
import DepositPromocode from './promocode/DepositPromocode'
import DepositRefill from './refill/DepositRefill'

const Deposit: FC = () => {
	const translate = useTranslate('DEPOSIT')

	const {
		bonus,
		setBonus,
		data,
		setData,
		payment,
		setPayment,
		minimum,
		currency,
		language,
	} = useDeposit()

	return (
		<section className={styles.section}>
			<Container>
				<div className={styles.wrapper}>
					<h1 className={styles.heading}>
						<WalletIcon />
						{translate('heading')}
					</h1>
					<div className={styles.fill}>
						<ul className={styles.payments}>
							{PAYMENTS.map((item) => (
								<Payment
									key={item.id}
									className={styles.payment}
									payment={{
										...item,
										isPicked: item.id === payment.id,
										onClick: () => setPayment(item),
									}}
								/>
							))}
						</ul>
						<div className={styles.box}>
							<DepositPick
								name={payment.name}
								icon={payment.icon}
								translate={translate}
							/>
							<DepositPromocode
								promocode={data.promocode}
								setData={setData}
								setBonus={setBonus}
								translate={translate}
							/>
							<DepositRefill
								bonus={bonus}
								setData={setData}
								amount={data.amount}
								promocode={data.promocode}
								minimum={minimum}
								currency={currency}
								language={language}
								translate={translate}
							/>
						</div>
					</div>
				</div>
			</Container>
		</section>
	)
}

export default Deposit
