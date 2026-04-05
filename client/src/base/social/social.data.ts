import TelegramIcon from '@/components/ui/icons/TelegramIcon'
import TikTokIcon from '@/components/ui/icons/TikTokIcon'
import VKIcon from '@/components/ui/icons/VKIcon'
import YoutubeIcon from '@/components/ui/icons/YoutubeIcon'
import { EnumLanguage } from '@/shared/enums/language/language.enum'
import type { ISocialItem } from '@/shared/interfaces/base/social/social.interface'

export const SOCIAL_ITEMS = (language: EnumLanguage): ISocialItem[] => [
	{
		icon: VKIcon,
		href: `https://vk.com/kupidrop`,
	},
	{
		icon: TelegramIcon,
		href: `https://t.me/kupidrop_ru`,
	},
	{
		icon: TikTokIcon,
		href: `https://www.tiktok.com/@kupidrop.ru`,
	},
	{
		icon: YoutubeIcon,
		href: `https://www.youtube.com/@kupidrop_ru`,
	},
]
