import type { EntrySchema } from '#shared/schemas/entrySchema.ts'
import type { EntryMetaSchema } from '#shared/schemas/entryMetaSchema.ts'
import type { UploadSchema } from '#shared/schemas/uploadSchema.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface DatabaseContract {
        files__entries: EntrySchema
        files__entry_metas: EntryMetaSchema
        files__uploads: UploadSchema
    }
}
