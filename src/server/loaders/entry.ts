import { createLoaderFactory, defineLoader, logger } from '@sidekick-coder/zenith-kit/server'
import { storage } from '@sidekick-coder/zenith-plugin-storage/server'
import type { EntrySchema } from '#shared/schemas/entrySchema.ts'

const metas = defineLoader<EntrySchema>({
    async load(entities) {
        throw new Error('Not implemented yet')
    },
})

const url = defineLoader<EntrySchema>({
    async load(entities) {

        const drives = await storage.drives.findMany()


        for (const entity of entities) {
            const drive = drives.find(d => d.id === entity.drive)

            if (!drive) {
                logger.warn(`drive ${entity.drive} not found for entry ${entity.id}`)
                continue
            }

            const sign = await drive.presign({
                path: entity.filename,
                action: 'read',
            })

            entity.url = sign.url
        }

    },
})


const loaders = {
    metas,
    url 
}

const entryLoader = createLoaderFactory<EntrySchema, typeof loaders>(
    loaders,
)

export default entryLoader
