import { NotFoundException } from '@nestjs/common'
import { EnumLanguage } from 'src/shared/enums/language/language.enum'

export const WIN_ERROR = {
	SELL_AVAILABLE: () => {
		throw new NotFoundException({
			[EnumLanguage.RU]: 'У вас нет доступных предметов.',
			[EnumLanguage.EN]: 'You have no available items.',
			[EnumLanguage.PT]: 'Você não tem itens disponíveis.',
			[EnumLanguage.PL]: 'Nie masz dostępnych przedmiotów.',
			[EnumLanguage.SE]: 'Du har inga tillgängliga objekt.',
			[EnumLanguage.DE]: 'Sie haben keine verfügbaren Gegenstände.',
			[EnumLanguage.ES]: 'No tienes elementos disponibles.',
			[EnumLanguage.FR]: "Vous n'avez pas d'articles disponibles.",
			[EnumLanguage.TR]: 'Mevcut öğeniz yok.',
		})
	},
	REQUEST_AVAILABLE: () => {
		throw new NotFoundException({
			[EnumLanguage.RU]: 'Предмет не доступен для вывода.',
			[EnumLanguage.EN]: 'The item is not available for withdrawal.',
			[EnumLanguage.PT]: 'O item não está disponível para retirada.',
			[EnumLanguage.PL]: 'Przedmiot nie jest dostępny do wypłaty.',
			[EnumLanguage.SE]: 'Objektet är inte tillgängligt för uttag.',
			[EnumLanguage.DE]: 'Der Gegenstand ist nicht für den Abzug verfügbar.',
			[EnumLanguage.ES]: 'El artículo no está disponible para retiro.',
			[EnumLanguage.FR]: "L'article n'est pas disponible pour le retrait.",
			[EnumLanguage.TR]: 'Öğe çekim için mevcut değil.',
		})
	},
	MARKET_AVAILABLE: () => {
		throw new NotFoundException({
			[EnumLanguage.RU]:
				'Предмет временно отсутствует в маркете. Пожалуйста, попробуйте снова чуть позже.',
			[EnumLanguage.EN]:
				'The item is temporarily unavailable in the market. Please try again a little later.',
			[EnumLanguage.PT]:
				'O item está temporariamente ausente no mercado. Por favor, tente novamente mais tarde.',
			[EnumLanguage.PL]:
				'Przedmiot jest tymczasowo niedostępny na rynku. Proszę spróbować ponownie za chwilę.',
			[EnumLanguage.SE]:
				'Objektet är tillfälligt otillgängligt på marknaden. Vänligen försök igen lite senare.',
			[EnumLanguage.DE]:
				'Der Artikel ist vorübergehend nicht im Markt verfügbar. Bitte versuchen Sie es gleich später erneut.',
			[EnumLanguage.ES]:
				'El artículo está temporalmente ausente en el mercado. Por favor, intente de nuevo un poco más tarde.',
			[EnumLanguage.FR]:
				"L'article est temporairement absent du marché. Veuillez réessayer un peu plus tard.",
			[EnumLanguage.TR]:
				'Öğe pazarda geçici olarak mevcut değil. Lütfen birazdan tekrar deneyin.',
		})
	},
}
