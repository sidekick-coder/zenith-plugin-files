import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, body, params }) => {
    const id = validator.validate(params.id, v => v.extras.number())

    const entry = await repositories.entries.findByIdOrFail(id)

    const payload = validator.validate(body, v => v.object({
        client_name: v.optional(v.string()),
        purpose: v.optional(v.string()),
        public: v.optional(v.boolean()),
    }))

    acl.authorize('update', 'FileEntries', entry)

    await repositories.entries.updateById(id, payload)

    return repositories.entries.findByIdOrFail(id)
})
