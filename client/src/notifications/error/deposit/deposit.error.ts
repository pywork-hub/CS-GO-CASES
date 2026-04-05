import { Currency } from '@/__generated__/output'
import { EnumLanguage } from '@/shared/enums/language/language.enum'
import toast from 'react-hot-toast'

export const DEPOSIT_ERROR = {
	AMOUNT: (minimum: number, language: EnumLanguage, currency: Currency) => {
		const errors = {
			[EnumLanguage.RU]: `Минимальная цена на пополнение ${minimum} ${currency}`,
			[EnumLanguage.EN]: `Minimum deposit amount is ${minimum} ${currency}.`,
			[EnumLanguage.PT]: `O valor mínimo de depósito é ${minimum} ${currency}.`,
			[EnumLanguage.PL]: `Minimalna kwota depozytu wynosi ${minimum} ${currency}.`,
			[EnumLanguage.SE]: `Minsta insättningsbelopp är ${minimum} ${currency}.`,
			[EnumLanguage.DE]: `Der Mindestbetrag für die Einzahlung beträgt ${minimum} ${currency}.`,
			[EnumLanguage.ES]: `El monto mínimo de depósito es ${minimum} ${currency}.`,
			[EnumLanguage.FR]: `Le montant minimum de dépôt est de ${minimum} ${currency}.`,
			[EnumLanguage.TR]: `Minimum depozito miktarı ${minimum} ${currency}.`,
		}
		toast.error(errors[language])
	},
}
