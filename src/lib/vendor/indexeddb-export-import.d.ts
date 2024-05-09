declare module 'indexeddb-export-import' {
    export function exportToJsonString(
        idbDatabase: IDBDatabase,
        cb: (error: any, jsonString: string | null) => void
    ): void
}
