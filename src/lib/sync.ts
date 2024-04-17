import { db, generateUUID } from './local-db';
import IDBExportImport from 'indexeddb-export-import';

export function exportDB(): Promise<string> {
    return new Promise((resolve, reject) => {
        db.open().then(function() {
            const idbDatabase = db.backendDB();
        
            IDBExportImport.exportToJsonString(idbDatabase, function(err: string, jsonString: string) {
                if (err) {
                    console.error(err);
                    reject(err);
                } else {
                    resolve(jsonString);
                }
            });
        }).catch(function(e) {
            console.error('Could not connect. ' + e);
            reject(e);
        });

        setTimeout(function() {
            resolve('Timed out');
        }, 1000);
    });
}

export async function exportTable(tableName: string): Promise<any[]> {
    return await db.table(tableName).toArray();
}

export async function uploadLocalDB() {
    const body = await exportDB();
    let parsed = await JSON.parse(body);

    if (!parsed.privacySettings[0].uniqueIdentificationCode) {
        parsed.privacySettings[0].uniqueIdentificationCodeValue = await generateUUID();
    }

    const response = await fetch('/api/sync', {
        method: 'POST',
        body: JSON.stringify(parsed),
        headers: {
            'content-type': 'application/json',
        },
    });
}
