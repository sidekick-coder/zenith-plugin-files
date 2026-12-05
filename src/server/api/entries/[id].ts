import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, params }) => {
    const id = validator.validate(params.id, v => v.extras.number())

    const entry = await repositories.entries.findByIdOrFail(id)

    acl.authorize('read', 'FileEntries', entry)

    return entry
})
