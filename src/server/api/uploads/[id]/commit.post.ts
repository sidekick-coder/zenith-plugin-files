import path from 'node:path'
import mime from 'mime'
import { defineHandler, encrypt } from '@sidekick-coder/zenith-kit/server'
import { BaseException, validator } from '@sidekick-coder/zenith-kit/shared'
import repositories from '#server/facades/repositories.ts'
import { uploadSchema } from '#shared/schemas/uploadSchema.ts'

export default defineHandler(async ({ params, query }) => {
    const id = validator.validate(params.id, v => v.extras.number())
    const key = validator.validate(query.key, v => v.string())
    const data = encrypt.verifyUrl(key)

    if (data.id !== id) {
        throw new BaseException('Upload key does not match the upload', 403)
    }

    const upload = await repositories.uploads.findByIdOrFail(id, { expired: false })

    const clientName = path.format({
        name: upload.name,
        ext: `.${upload.extension}`
    })

    const filename = path.format({
        dir: upload.prefix || '',
        name: upload.id.toString(),
        ext: `.${upload.extension}`
    })

    const mimetype = mime.getType(filename) || 'application/octet-stream'

    return repositories.entries.create({
        client_name: clientName,
        filename: filename,
        drive: upload.drive,
        purpose: upload.purpose,
        public: !!upload.public,
        mimetype: mimetype
    })
})
