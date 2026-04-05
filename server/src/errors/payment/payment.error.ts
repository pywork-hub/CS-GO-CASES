import { ForbiddenException } from '@nestjs/common'
import { EnumLanguage } from 'src/shared/enums/language/language.enum'

export const PAYMENT_ERROR = {
	CREATE: () => {
		throw new ForbiddenException({
			[EnumLanguage.RU]:
				'Ошибка при создании платежа.Пожалуйста попробуйте позже.',
			[EnumLanguage.EN]: 'Error creating payment.Please try again later.',
			[EnumLanguage.PT]: 'Erro ao criar pagamento.Tente novamente mais tarde.',
			[EnumLanguage.PL]:
				'Błąd podczas tworzenia płatności.Spróbuj ponownie później.',
			[EnumLanguage.SE]: 'Fel vid skapande av betalning.Försök igen senare.',
			[EnumLanguage.DE]:
				'Fehler beim Erstellen der Zahlung.Bitte versuchen Sie es später erneut.',
			[EnumLanguage.ES]: 'Error al crear el pago.Inténtelo de nuevo más tarde.',
			[EnumLanguage.FR]:
				'Erreur lors de la création du paiement.Veuillez réessayer plus tard.',
			[EnumLanguage.TR]:
				'Ödeme oluşturulurken hata.Lütfen daha sonra tekrar deneyin.',
		})
	},
	FAIL: () => {
		throw new ForbiddenException({
			[EnumLanguage.RU]:
				'Ошибка платежа.Пожалуйста попробуйте позже.Средства не списаны.',
			[EnumLanguage.EN]:
				'Payment error.Please try again later.No funds were deducted.',
			[EnumLanguage.PT]:
				'Erro de pagamento.Tente novamente mais tarde.Nenhum valor foi cobrado.',
			[EnumLanguage.PL]:
				'Błąd płatności.Spróbuj ponownie później.Środki nie zostały pobrane.',
			[EnumLanguage.SE]:
				'Betalningsfel.Försök igen senare.Inga pengar har dragits.',
			[EnumLanguage.DE]:
				'Zahlungsfehler.Bitte versuchen Sie es später erneut.Keine Gelder wurden abgebucht.',
			[EnumLanguage.ES]:
				'Error de pago.Inténtelo de nuevo más tarde.No se ha descontado dinero.',
			[EnumLanguage.FR]:
				'Erreur de paiement.Veuillez réessayer plus tard.Aucun fonds n’a été débité.',
			[EnumLanguage.TR]:
				'Ödeme hatası.Lütfen daha sonra tekrar deneyin.Hiçbir ücret alınmadı.',
		})
	},
}
