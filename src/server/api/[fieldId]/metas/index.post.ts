import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, params, body }) => {
    const fieldId = validator.validate(params.fieldId, v => v.extras.number())
    const entry = await repositories.entries.findByIdOrFail(fieldId)

    acl.authorize('update', 'FileEntries', entry)

    const payload = validator.validate(body, v => v.object({
        name: v.string(),
        value: v.optional(v.string()),
    }))

    const existing = await repositories.entryMetas.findOne({
        entry_id: fieldId,
        name: payload.name,
    })

    if (existing) {
        await repositories.entryMetas.updateById(existing.id, { value: payload.value })

        return repositories.entryMetas.findByIdOrFail(existing.id)
    }

    return repositories.entryMetas.create({
        entry_id: fieldId,
        name: payload.name,
        value: payload.value,
    })
})
