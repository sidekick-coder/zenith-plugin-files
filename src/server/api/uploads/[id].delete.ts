import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, params }) => {
    const id = validator.validate(params.id, v => v.extras.number())
    const upload = await repositories.uploads.findByIdOrFail(id)

    acl.authorize('delete', 'FileUploads', upload)

    await repositories.uploads.deleteById(id)

    return { success: true }
})
