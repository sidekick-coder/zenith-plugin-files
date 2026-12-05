import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { repositories as storageRepositories } from '@sidekick-coder/zenith-plugin-storage/server'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, params }) => {
    const id = validator.validate(params.id, v => v.extras.number())

    const entry = await repositories.entries.findByIdOrFail(id)

    acl.authorize('delete', 'FileEntries', entry)

    const drive = await storageRepositories.drives.findById(entry.drive)

    if (drive) {
        await drive.remove(entry.filename)
    }

    await repositories.entries.softDeleteById(id)

    return { success: true }
})
