import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidateOutput } from '@sidekick-coder/zenith-kit/shared'

export interface UploadSchema extends ValidateOutput<typeof uploadSchema> { }

export function uploadSchema() {
    return validator.create(v => v.object({
        id: v.number(),
        purpose: v.string(),
        mime_types: v.string(),
        max_size: v.number(),
        expires_at: v.string(),
    }))
}
