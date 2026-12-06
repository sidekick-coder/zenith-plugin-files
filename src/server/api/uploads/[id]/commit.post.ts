import mime from 'mime'
import { defineHandler, encrypt } from '@sidekick-coder/zenith-kit/server'
import { BaseException, validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'
import { uploadSchema } from '#shared/schemas/uploadSchema.ts'

export default defineHandler(async ({ params, body }) => {
    const id = validator.validate(params.id, v => v.extras.number())
    const payload = validator.validate(body, v => v.object({ key: v.string() }))

    const data = validator.validate(encrypt.verifyUrl(payload.key), uploadSchema)

    if (data.id !== id) {
        throw new BaseException('Upload key does not match the upload', 403)
    }

    const upload = await repositories.uploads.findByIdOrFail(id, { expired: false })

    return repositories.entries.create({
        client_name: upload.client_name,
        filename: upload.filename,
        drive: upload.drive,
        purpose: upload.purpose,
        public: upload.public,
        mimetype: mime.getType(data.client_name) || 'application/octet-stream',
    })
})
