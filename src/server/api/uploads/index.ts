import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, query }) => {
    const payload = validator.validate(query, v => v.intersect([
        v.extras.pagination(),
        v.object({ purpose: v.optional(v.string()), }),
    ]))

    acl.authorize('list', 'FileUploads')

    return repositories.uploads.paginate({
        ...payload,
        orderBy: 'expires_at',
        orderDirection: 'desc',
    })
})
