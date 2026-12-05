import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'
import loaders from '#server/facades/loaders.ts'

export default defineHandler(async ({ acl, query: routeQuery }) => {
    const payload = validator.validate(routeQuery, v => v.intersect([
        v.extras.pagination(),
        v.object({ with: v.optional(v.extras.array(v.picklist(loaders.entry.keys)), []) })
    ]))

    acl.authorize('list', 'FileEntries')

    const pagination = await repositories.entries.paginate(payload)

    if (payload.with.length) {
        await loaders.entry.load(pagination.items, payload.with)
    }

    return pagination
})

