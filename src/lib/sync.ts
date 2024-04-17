import { db as local } from './local-db';
import IDBExportImport from 'indexeddb-export-import';

export function exportDB(): Promise<string> {
    return new Promise((resolve, reject) => {
        local.open().then(function() {
            const idbDatabase = local.backendDB();
        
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
    return await local.table(tableName).toArray();
}

export async function uploadLocalDB() {
    const response = await fetch('/api/sync', {
        method: 'POST',
        body: await exportDB(),
        headers: {
            'content-type': 'application/json',
        },
    });
}
