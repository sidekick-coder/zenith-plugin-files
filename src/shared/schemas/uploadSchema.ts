import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidateOutput } from '@sidekick-coder/zenith-kit/shared'

export interface UploadSchema extends ValidateOutput<typeof uploadSchema> { }

export interface UploadCreateResult {
    upload_url: string 
    commit_url: string 
    upload: UploadSchema
}

export function uploadSchema() {
    return validator.create(v => v.object({
        id: v.number(),
        purpose: v.string(),
        public: v.boolean(),
        mime_types: v.string(),
        max_size: v.number(),
        expires_at: v.union([v.date(), v.string()]),
        filename: v.optional(v.string()),
        drive: v.optional(v.string()),
        client_name: v.optional(v.string()),
    }))
}

uploadSchema.create = validator.create(v => v.object({
    purpose: v.string(),
    client_name: v.string(),
    drive: v.optional(v.string()),
    prefix: v.optional(v.string()),
    public: v.optional(v.boolean(), false),
    mime_types: v.optional(v.string(), '*/*'),
    max_size: v.optional(v.number(), 50 * 1024 * 1024),
}))
