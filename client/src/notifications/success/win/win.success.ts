import { EnumLanguage } from '@/shared/enums/language/language.enum'
import toast from 'react-hot-toast'

export const WIN_SUCCESS = {
	SELL: (language: EnumLanguage) => {
		const messages = {
			[EnumLanguage.RU]: 'Предмет успешно продан.',
			[EnumLanguage.EN]: 'Item successfully sold.',
			[EnumLanguage.PT]: 'Item vendido com sucesso.',
			[EnumLanguage.PL]: 'Przedmiot sprzedany pomyślnie.',
			[EnumLanguage.SE]: 'Föremål sålt framgångsrikt.',
			[EnumLanguage.DE]: 'Artikel erfolgreich verkauft.',
			[EnumLanguage.ES]: 'Artículo vendido con éxito.',
			[EnumLanguage.FR]: 'Objet vendu avec succès.',
			[EnumLanguage.TR]: 'Öğe başarıyla satıldı.',
		}
		toast.success(messages[language])
	},
	SELL_ALL: (language: EnumLanguage, price: string) => {
		const messages = {
			[EnumLanguage.RU]: `Продано на сумму ${price}.`,
			[EnumLanguage.EN]: `Sold for the amount of ${price}.`,
			[EnumLanguage.PT]: `Vendido por ${price}.`,
			[EnumLanguage.PL]: `Sprzedano za kwotę ${price}.`,
			[EnumLanguage.SE]: `Såld för ${price}.`,
			[EnumLanguage.DE]: `Verkauft für ${price}.`,
			[EnumLanguage.ES]: `Vendido por ${price}.`,
			[EnumLanguage.FR]: `Vendu pour ${price}.`,
			[EnumLanguage.TR]: `${price} tutarına satıldı.`,
		}
		toast.success(messages[language])
	},
	REQUEST: (language: EnumLanguage) => {
		const messages = {
			[EnumLanguage.RU]:
				'Запрос на вывод успешно отправлен! Ожидайте, скоро мы отправим трейд-запрос на ваш аккаунт Steam.',
			[EnumLanguage.EN]:
				'Your withdrawal request has been successfully sent! We will send you a trade request to your Steam account soon.',
			[EnumLanguage.PT]:
				'Seu pedido de retirada foi enviado com sucesso! Em breve, enviaremos um pedido de troca para sua conta Steam.',
			[EnumLanguage.PL]:
				'Twoje żądanie wypłaty zostało pomyślnie wysłane! Wkrótce wyślemy zapytanie o wymianę na Twoje konto Steam.',
			[EnumLanguage.SE]:
				'Din uttagsbegäran har skickats framgångsrikt! Vi kommer snart att skicka en trade-förfrågan till ditt Steam-konto.',
			[EnumLanguage.DE]:
				'Ihre Auszahlungsanforderung wurde erfolgreich gesendet! Wir werden Ihnen bald eine Handelsanfrage an Ihr Steam-Konto senden.',
			[EnumLanguage.ES]:
				'¡Su solicitud de retiro ha sido enviada correctamente! En breve le enviaremos una solicitud de intercambio a su cuenta de Steam.',
			[EnumLanguage.FR]:
				"Votre demande de retrait a été envoyée avec succès ! Nous enverrons bientôt une demande d'échange sur votre compte Steam.",
			[EnumLanguage.TR]:
				'Çekim talebiniz başarıyla gönderildi! Kısa süre içinde Steam hesabınıza bir takas isteği göndereceğiz.',
		}
		toast.success(messages[language])
	},
}
