import ErrorBase from './error-base'

type ErrorName =
    | 'UNKNOWN_ERROR'
    | 'CREATE_ERROR'
    | 'READ_ERROR'
    | 'UPDATE_ERROR'
    | 'DELETE_ERROR'
    | 'EXPORT_ERROR'
    | 'PRIVACY_SETTINGS_ERROR'

export class DatabaseError extends ErrorBase<ErrorName> {}

export class CreateError extends DatabaseError {}
export class ReadError extends DatabaseError {}
export class UpdateError extends DatabaseError {}
export class DeleteError extends DatabaseError {}
export class ExportError extends DatabaseError {}
export class PrivacySettingsError extends DatabaseError {}
