import { DatabaseRepository2 } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export interface UploadRepositoryQueryOptions {
    id?: number | number[]
    purpose?: string | string[]
}

export default class UploadRepository extends DatabaseRepository2<
    'files__uploads',
    'id',
    UploadRepositoryQueryOptions
> {
    constructor(db: UploadRepository['db']) {
        super(db, 'files__uploads', 'id')
    }

    public query(payload: UploadRepositoryQueryOptions = {}) {
        let qb = super.query(payload)

        const options = validator.validate(payload, v => v.object({
            id: v.optional(v.extras.array(v.number()), []),
            purpose: v.optional(v.extras.array(v.string()), []),
        }))

        if (options.id.length) {
            qb = qb.where('id', 'in', options.id)
        }

        if (options.purpose.length) {
            qb = qb.where('purpose', 'in', options.purpose)
        }

        return qb
    }
}
