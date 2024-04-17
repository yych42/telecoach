import { json } from '@sveltejs/kit';
import type { PrivacySettings } from '$lib/local-db';
import type { RequestHandler } from './$types';
import { uploadDB } from '$lib/remote-db';

export const POST: RequestHandler = async ({ request }) => {
    const jsonData = JSON.parse(await request.text());
    const { privacySettings } : { privacySettings: PrivacySettings[] } = jsonData;

    if (!privacySettings[0].usageHistory) {
        jsonData.moduleVisits = [];
    }

    if (!privacySettings[0].surveyData) {
        jsonData.sevenDayDrinks = [];
        jsonData.aaseAssessments = [];
        jsonData.fiveStrategiesAssessments = [];
        jsonData.bodyLanguageAssessments = [];
        jsonData.positiveThoughtsAssessments = [];
        jsonData.copingAssessments = [];
    }

    if (!privacySettings[0].uniqueIdentificationCode) {
        jsonData.privacySettings[0].uniqueIdentificationCodeValue = '';
    }

    const uuid = jsonData.privacySettings[0].uniqueIdentificationCodeValue;

    delete jsonData.privacySettings;
    const result = uploadDB(jsonData, uuid);

    return json(result);
};
