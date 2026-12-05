import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, params, query }) => {
    const fieldId = validator.validate(params.fieldId, v => v.extras.number())
    const entry = await repositories.entries.findByIdOrFail(fieldId)

    acl.authorize('read', 'FileEntries', entry)

    const payload = validator.validate(query, v => v.intersect([
        v.extras.pagination(),
        v.object({
            name: v.optional(v.string()),
            value: v.optional(v.string()),
        }),
    ]))

    return repositories.entryMetas.paginate({
        ...payload,
        entry_id: fieldId,
        orderBy: 'created_at',
        orderDirection: 'desc',
    })
})
