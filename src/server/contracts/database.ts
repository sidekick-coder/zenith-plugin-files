import type { EntrySchema } from '#shared/schemas/entrySchema.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface DatabaseContract {
        files__entries: EntrySchema
    }
}
