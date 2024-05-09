import { writable } from 'svelte/store'
import type { PrivacySettings } from './utils/database-types'

const defaultSettings: PrivacySettings = {
    id: 1,
    usageHistory: false,
    surveyData: false,
    uniqueIdentificationCode: false,
    uniqueIdentificationCodeValue: ''
}

export const privacySettings = writable<PrivacySettings>(defaultSettings)
