import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, params }) => {
    const fieldId = validator.validate(params.fieldId, v => v.extras.number())
    const id = validator.validate(params.id, v => v.extras.number())
    const entry = await repositories.entries.findByIdOrFail(fieldId)

    acl.authorize('read', 'FileEntries', entry)

    return repositories.entryMetas.findOneOrFail({
        id,
        entry_id: fieldId,
    })
})
