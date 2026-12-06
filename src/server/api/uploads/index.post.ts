import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { config, defineAuthHandler, drive, encrypt } from '@sidekick-coder/zenith-kit/server'
import { BaseException, validator } from '@sidekick-coder/zenith-kit/shared'
import { storage } from '@sidekick-coder/zenith-plugin-storage/server'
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

    await storage.drives.findByIdOrFail(driveId)

    const extension = path.extname(payload.client_name)

    let filename = `${randomUUID()}${extension}`

    if (payload.prefix) {
        filename = path.join(payload.prefix, filename)
    }

    const expiresAt = new Date(Date.now() + 15 * 60 * 1000)

    const upload = await repositories.uploads.create({
        purpose: payload.purpose,
        mime_types: payload.mime_types,
        max_size: payload.max_size,
        expires_at: expiresAt as any,
    })

    const result: UploadCreateResult = {
        upload,
        upload_url: '',
        commit_url: '',
    }

    result.upload_url = await drive.use(driveId).uploadUrl(filename, {
        expires: '15m',
        // mime_types: payload.mime_types,
        // max_size: payload.max_size,
    })

    result.commit_url = encrypt.url(`/api/files/uploads/${upload.id}/commit`, {
        expires: '15m',
        data: upload,
    })

    return result
})
