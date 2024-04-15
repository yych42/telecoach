import { db } from './local-db';
import IDBExportImport from 'indexeddb-export-import';

export const exportDB = () => {
    db.open().then(function() {
        const idbDatabase = db.backendDB();
    
        IDBExportImport.exportToJsonString(idbDatabase, function(err: string, jsonString: string) {
            if (err) {
                console.error(err);
            } else {
                console.log('Exported as JSON: ' + jsonString);
            }
            });
        }).catch(function(e) {

        console.error('Could not connect. ' + e);
    });
}
