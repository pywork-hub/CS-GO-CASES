import type {
	ILanguage,
	ILanguageState,
} from '../../common/language/language.interface'
import type { ITranslate } from '../../common/translate/translate.interface'

export interface IFooterAbout extends ILanguage, ITranslate {}

export interface IFooterNavigation extends ITranslate, ILanguageState {}
