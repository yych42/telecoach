import { db, generateUUID, type PrivacySettings } from '$lib/local-db';

const defaultSettings: PrivacySettings = {
    id: 1,
    usageHistory: true,
    surveyData: true,
    uniqueIdentificationCode: true,
    uniqueIdentificationCodeValue: ''
}

db.privacySettings.put(defaultSettings);
await generateUUID(1);