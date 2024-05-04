import ErrorBase from './error-base'

type ErrorName = 'UNKNOWN_ERROR'

export class DatabaseError extends ErrorBase<ErrorName> {}
