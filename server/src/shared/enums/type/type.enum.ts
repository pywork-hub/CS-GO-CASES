import { registerEnumType } from '@nestjs/graphql'

export enum Type {
	// Пистолеты
	GLOCK_18 = 'Glock-18',
	USP_S = 'USP-S',
	P2000 = 'P2000',
	DUAL_BERETTAS = 'Dual Berettas',
	P250 = 'P250',
	FIVE_SEVEN = 'Five-SeveN',
	TEC_9 = 'Tec-9',
	CZ75_AUTO = 'CZ75-Auto',
	DESERT_EAGLE = 'Desert Eagle',
	R8_REVOLVER = 'R8 Revolver',

	// Пистолеты-пулеметы
	MP9 = 'MP9',
	MAC_10 = 'MAC-10',
	MP7 = 'MP7',
	MP5_SD = 'MP5-SD',
	UMP_45 = 'UMP-45',
	P90 = 'P90',
	PP_BIZON = 'PP-Bizon',

	// Винтовки
	FAMAS = 'FAMAS',
	GALIL_AR = 'Galil AR',
	M4A4 = 'M4A4',
	M4A1_S = 'M4A1-S',
	AK_47 = 'AK-47',
	AUG = 'AUG',
	SG_553 = 'SG 553',

	// Снайперские винтовки
	AWP = 'AWP',
	SSG_08 = 'SSG 08',
	SCAR_20 = 'SCAR-20',
	G3SG1 = 'G3SG1',

	// Пулеметы
	M249 = 'M249',
	NEGEV = 'Negev',

	// Дробовики
	MAG_7 = 'MAG-7',
	SAWED_OFF = 'Sawed-Off',
	NOVA = 'Nova',
	XM1014 = 'XM1014',

	// Ножи
	BAYONET_KNIFE = '★ Bayonet',
	BOWIE_KNIFE = '★ Bowie Knife',
	BUTTERFLY_KNIFE = '★ Butterfly Knife',
	CLASSIC_KNIFE = '★ Classic Knife',
	FALCHION_KNIFE = '★ Falchion Knife',
	FLIP_KNIFE = '★ Flip Knife',
	GUT_KNIFE = '★ Gut Knife',
	HUNTSMAN_KNIFE = '★ Huntsman Knife',
	KARAMBIT_KNIFE = '★ Karambit',
	KUKRI_KNIFE = '★ Kukri Knife',
	M9_BAYONET_KNIFE = '★ M9 Bayonet',
	NAVAJA_KNIFE = '★ Navaja Knife',
	NOMAD_KNIFE = '★ Nomad Knife',
	PARACORD_KNIFE = '★ Paracord Knife',
	SHADOW_DAGGERS_KNIFE = '★ Shadow Daggers',
	SKELETON_KNIFE = '★ Skeleton Knife',
	STILETTO_KNIFE = '★ Stiletto Knife',
	SURVIVAL_KNIFE = '★ Survival Knife',
	TALON_KNIFE = '★ Talon Knife',
	URSUS_KNIFE = '★ Ursus Knife',

	// Перчатки
	BLOODHOUND_GLOVES = '★ Bloodhound Gloves',
	BROKEN_FANG_GLOVES = '★ Broken Fang Gloves',
	DRIVER_GLOVES = '★ Driver Gloves',
	HAND_WRAPS = '★ Hand Wraps',
	HYDRA_GLOVES = '★ Hydra Gloves',
	MOTO_GLOVES = '★ Moto Gloves',
	SPECIALIST_GLOVES = '★ Specialist Gloves',
	SPORT_GLOVES = '★ Sport Gloves',
}

registerEnumType(Type, {
	name: 'Type',
})
