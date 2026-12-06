import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { config, defineAuthHandler, encrypt } from '@sidekick-coder/zenith-kit/server'
import { BaseException, validator } from '@sidekick-coder/zenith-kit/shared'
import { storage } from '@sidekick-coder/zenith-plugin-storage/server'
import ms from 'ms' 
import { parse as parseSize } from '@tkh44/bytes'
import { uploadSchema } from '#shared/schemas/uploadSchema.ts'
import type { UploadCreateResult } from '#shared/schemas/uploadSchema.ts'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, body }) => {
    const payload = validator.validate(body, uploadSchema.create)

    acl.authorize('create', 'Upload', payload)

    const driveId = payload.drive || config.getOne(['files.default_drive'])

    if (!driveId) {
        throw new BaseException('No storage drive is configured', 500)
    }

    const drive = await storage.drives.findByIdOrFail(driveId)

    const name = payload.name || randomUUID()
    const expires = payload.expires || '15m'
    const size = payload.size || '2mb'

    let filename = `${randomUUID()}${payload.extension}`

    if (payload.prefix) {
        filename = path.join(payload.prefix, filename)
    }

    const presign = await drive.presign({
        path: filename,
        action: 'write',
        expires: expires,
        // mime_types: payload.mime_types,
        // max_size: payload.max_size,
    })

    const upload = await repositories.uploads.create({
        name: name,
        drive: drive.id,
        prefix: payload.prefix,
        extension: payload.extension,
        purpose: payload.purpose,
        public: !!payload.public,
        size: parseSize(size),
        expires_at: new Date(Date.now() + ms(expires)),
    })

    const result: UploadCreateResult = {
        upload,
        upload_url: '',
        commit_url: '',
    }

    result.upload_url = presign.url

    result.commit_url = encrypt.url(`/api/files/uploads/${upload.id}/commit`, {
        expires: '15m',
        data: upload,
    })

    return result
})
