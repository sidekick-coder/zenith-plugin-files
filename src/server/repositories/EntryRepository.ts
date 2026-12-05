import { DatabaseRepository2, MetadataQueryService } from '@sidekick-coder/zenith-kit/server'
import type { MetadataQueryPayload } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export interface FileRepositoryQueryOptions {
    id?: number | number[]
    search?: string
    purpose?: string[]
    filename?: string | string[]
    client_name?: string[]
    metas?: MetadataQueryPayload
}

export default class EntryRepository extends DatabaseRepository2<
    'files__entries',
    'id',
    FileRepositoryQueryOptions
> {
    constructor(db: EntryRepository['db']) {
        super(db, 'files__entries', 'id')
    }

    public serialize(entry: any) {
        entry.public = !!entry.public

        return entry
    }

    public query(payload: FileRepositoryQueryOptions = {}) {
        let qb = super.query(payload as any)

        const options = validator.validate(payload, v => v.object({
            id: v.optional(v.extras.array(v.number()), []),
            search: v.optional(v.string()),
            purpose: v.optional(v.extras.array(v.string()), []),
            filename: v.optional(v.extras.array(v.string()), []),
            client_name: v.optional(v.extras.array(v.string()), []),
            metas: v.optional(v.any()),
        }))

        if (options.id.length) {
            qb = qb.where('id', 'in', options.id)
        }

        if (options?.search) {
            qb = qb.where('client_name', 'like', `%${options.search}%`)
        }

        if (options.purpose.length) {
            qb = qb.where('purpose', 'in', options.purpose)
        }

        if (options.client_name.length) {
            qb = qb.where('client_name', 'in', options.client_name)
        }

        if (options.filename.length) {
            qb = qb.where('filename', 'in', options.filename)
        }

        // if (options?.metas) {
        //     const metasQueryService = new MetadataQueryService(options.metas, 'file_metas', 'file_id')
        //
        //     qb = metasQueryService.apply(qb)
        // }

        return qb
    }

    public async softDeleteById(id: number) {
        await this.updateById(id, { deleted_at: new Date() } as any)
    }
}

