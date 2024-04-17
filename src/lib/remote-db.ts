import type { Generated, ColumnType, JSONColumnType, Selectable } from 'kysely';
import { createKysely } from '@vercel/postgres-kysely'
import { CamelCasePlugin } from 'kysely'
import type { AASE12Assessment, BodyLanguageAssessment, CopingAssessment, ModuleVisit, PositiveThoughtsAssessment, RefusalStrategiesAssessment, ResearchData, TLFBSevenDayDrinks } from './local-db';

interface UserTable {
    uuid: ColumnType<string, string, never>;
    created_at: Generated<Date>;
    modified_at: Generated<Date>;
    sevenDayDrinks: JSONColumnType<TLFBSevenDayDrinks[]>;
    aaseAssessments: JSONColumnType<AASE12Assessment[]>;
    fiveStrategiesAssessments: JSONColumnType<RefusalStrategiesAssessment[]>;
    bodyLanguageAssessments: JSONColumnType<BodyLanguageAssessment[]>;
    positiveThoughtsAssessments: JSONColumnType<PositiveThoughtsAssessment[]>;
    copingAssessments: JSONColumnType<CopingAssessment[]>;
    moduleVisits: JSONColumnType<ModuleVisit[]>;
}

interface Database {
    users: UserTable;
}

export type User = Selectable<UserTable>

export const db = createKysely<Database>({}, {
    plugins: [new CamelCasePlugin()],
})

export async function uploadDB(data: ResearchData, id: string) {
    const result = await db
        .insertInto('users')
        .values({
            uuid: id,
            sevenDayDrinks: JSON.stringify(data.sevenDayDrinks),
            aaseAssessments: JSON.stringify(data.aaseAssessments),
            fiveStrategiesAssessments: JSON.stringify(data.fiveStrategiesAssessments),
            bodyLanguageAssessments: JSON.stringify(data.bodyLanguageAssessments),
            positiveThoughtsAssessments: JSON.stringify(data.positiveThoughtsAssessments),
            copingAssessments: JSON.stringify(data.copingAssessments),
            moduleVisits: JSON.stringify(data.moduleVisits)
        })
        .onConflict((oc) => oc
            .column('uuid')
            .doUpdateSet({
                modified_at: new Date(),
                sevenDayDrinks: JSON.stringify(data.sevenDayDrinks),
                aaseAssessments: JSON.stringify(data.aaseAssessments),
                fiveStrategiesAssessments: JSON.stringify(data.fiveStrategiesAssessments),
                bodyLanguageAssessments: JSON.stringify(data.bodyLanguageAssessments),
                positiveThoughtsAssessments: JSON.stringify(data.positiveThoughtsAssessments),
                copingAssessments: JSON.stringify(data.copingAssessments),
                moduleVisits: JSON.stringify(data.moduleVisits)
            })
        )
        .execute()

    return result;
}

export async function isUUIDInUse(uuid: string) {
    const result = await db
        .selectFrom('users')
        .select('uuid')
        .where('uuid', '=', uuid)
        .execute()

    return result.length > 0;
}
