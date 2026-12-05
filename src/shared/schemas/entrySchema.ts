import { validator  } from '@sidekick-coder/zenith-kit/shared'
import type { ValidateOutput } from '@sidekick-coder/zenith-kit/shared'

export interface EntrySchema extends ValidateOutput<typeof entrySchema> { }

export function entrySchema() {
    return validator.create(v => v.object({
        id: v.number(),
        drive: v.string(),
        mimetype: v.string(),
        purpose: v.optional(v.string()),
        client_name: v.string(),
        filename: v.string(),
        public: v.boolean(),

        created_at: v.string(),
        updated_at: v.string(),
        deleted_at: v.optional(v.string()),

        // computed fields
        url: v.optional(v.string()),
        metas: v.optional(v.record(v.string(), v.any())),
    }))
}

entrySchema.update = validator.create(v => v.pick(entrySchema(), ['drive', 'mimetype', 'purpose', 'client_name', 'filename', 'public']))
