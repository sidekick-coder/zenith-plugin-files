import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, params }) => {
    const fieldId = validator.validate(params.fieldId, v => v.extras.number())
    const id = validator.validate(params.id, v => v.extras.number())
    const entry = await repositories.entries.findByIdOrFail(fieldId)

    acl.authorize('update', 'FileEntries', entry)

    const meta = await repositories.entryMetas.findOneOrFail({
        id,
        entry_id: fieldId,
    })

    await repositories.entryMetas.deleteById(meta.id)

    return { success: true }
})
