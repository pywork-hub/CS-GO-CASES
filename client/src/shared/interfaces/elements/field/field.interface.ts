import type { TypeIcon } from '@/shared/types/common/icon/icon.type'
import type { InputHTMLAttributes } from 'react'

export interface IField extends InputHTMLAttributes<HTMLInputElement> {
	icon?: TypeIcon
}