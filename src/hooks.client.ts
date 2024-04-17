import { db, generateUUID, type PrivacySettings } from '$lib/local-db';

db.privacySettings.get(1).then(async (settings) => {

    const defaultSettings: PrivacySettings = {
        id: 1,
        usageHistory: false,
        surveyData: false,
        uniqueIdentificationCode: false,
        uniqueIdentificationCodeValue: ''
    }
    
    if (settings === undefined) {
        db.privacySettings.put(defaultSettings);
    } else {
        if (settings.uniqueIdentificationCode && settings.uniqueIdentificationCodeValue === '') {
            await generateUUID();
        }
    }
});
