import { DatabaseRepository2 } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export interface EntryMetaRepositoryQueryOptions {
    id?: number | number[]
    entry_id?: number | number[]
    name?: string | string[]
    value?: string | string[]
}

export default class EntryMetaRepository extends DatabaseRepository2<
    'files__entry_metas',
    'id',
    EntryMetaRepositoryQueryOptions
> {
    public autoCreatedAt = true
    public autoUpdatedAt = true

    constructor(db: EntryMetaRepository['db']) {
        super(db, 'files__entry_metas', 'id')
    }

    public query(payload: EntryMetaRepositoryQueryOptions = {}) {
        let qb = super.query(payload)

        const options = validator.validate(payload, v => v.object({
            id: v.optional(v.extras.array(v.number()), []),
            entry_id: v.optional(v.extras.array(v.number()), []),
            name: v.optional(v.extras.array(v.string()), []),
            value: v.optional(v.extras.array(v.string()), []),
        }))

        if (options.id.length) {
            qb = qb.where('id', 'in', options.id)
        }

        if (options.entry_id.length) {
            qb = qb.where('entry_id', 'in', options.entry_id)
        }

        if (options.name.length) {
            qb = qb.where('name', 'in', options.name)
        }

        if (options.value.length) {
            qb = qb.where('value', 'in', options.value)
        }

        return qb
    }
}
