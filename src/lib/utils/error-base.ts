export default class ErrorBase<T extends string> extends Error {
    name: T
    message: string

    constructor({ name, message }: { name: T, message: string, cause?: any }) {
        super()
        this.name = name
        this.message = message
    }
}
