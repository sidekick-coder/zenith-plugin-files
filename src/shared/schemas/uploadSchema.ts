import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidateOutput } from '@sidekick-coder/zenith-kit/shared'
import type { StringValue } from 'ms'

export interface UploadSchema extends ValidateOutput<typeof uploadSchema> { }

export interface UploadCreateSchema extends ValidateOutput<typeof create> { }

export interface UploadCreateResult {
    upload_url: string
    commit_url: string
    upload: UploadSchema
}

export function uploadSchema() {
    return validator.create(v => v.object({
        id: v.number(),
        drive: v.string(),

        name: v.string(),
        prefix: v.optional(v.string()),
        size: v.number(),
        extension: v.string(),

        purpose: v.string(),
        public: v.boolean(),

        expires_at: v.union([v.date(), v.string()]),
    }))
}

function create() {
    return validator.create(v =>
        v.object({
            drive: v.optional(v.string()), 

            name: v.optional(v.string()),
            prefix: v.optional(v.string()),
            extension: v.string(),

            purpose: v.string(),
            public: v.optional(v.boolean()),

            expires: v.optional(v.pipe(v.string(), v.transform(v => v as StringValue))),
            size: v.optional(v.string(), '2mb'),
        })
    )
}

uploadSchema.create = () => create()
