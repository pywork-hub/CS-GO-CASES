import { NotFoundException } from '@nestjs/common'
import { EnumLanguage } from 'src/shared/enums/language/language.enum'

export const PROMOCODE_ERROR = {
	NOT_FOUND: () => {
		throw new NotFoundException({
			[EnumLanguage.RU]: 'Промокод не найден или акция завершена.',
			[EnumLanguage.EN]: 'Promocode not found or the promotion has ended.',
			[EnumLanguage.PT]: 'Promocode não encontrado ou a promoção terminou.',
			[EnumLanguage.PL]:
				'Kod promocyjny nie znaleziony lub promocja zakończona.',
			[EnumLanguage.SE]:
				'Kampanjkod inte hittad eller kampanjen har avslutats.',
			[EnumLanguage.DE]:
				'Promo-Code nicht gefunden oder die Aktion ist beendet.',
			[EnumLanguage.ES]:
				'Código promocional no encontrado o la promoción ha terminado.',
			[EnumLanguage.FR]:
				'Code promotionnel non trouvé ou la promotion est terminée.',
			[EnumLanguage.TR]: 'Promosyon kodu bulunamadı veya kampanya sona erdi.',
		})
	},
}
