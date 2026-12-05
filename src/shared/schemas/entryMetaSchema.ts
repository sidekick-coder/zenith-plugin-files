import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidateOutput } from '@sidekick-coder/zenith-kit/shared'

export interface EntryMetaSchema extends ValidateOutput<typeof entryMetaSchema> { }

export function entryMetaSchema() {
    return validator.create(v => v.object({
        id: v.number(),
        entry_id: v.number(),
        name: v.string(),
        value: v.optional(v.string()),
        created_at: v.string(),
        updated_at: v.string(),
    }))
}

entryMetaSchema.create = validator.create(v => v.object({
    name: v.string(),
    value: v.optional(v.string()),
}))

entryMetaSchema.update = validator.create(v => v.partial(entryMetaSchema.create))
