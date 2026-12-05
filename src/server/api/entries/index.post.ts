import path from 'node:path'
import { randomUUID } from 'node:crypto'
import mime from 'mime'
import { defineAuthHandler, config } from '@sidekick-coder/zenith-kit/server'
import { BaseException, validator } from '@sidekick-coder/zenith-kit/shared'
import { storage } from '@sidekick-coder/zenith-plugin-storage/server'
import repositories from '#server/facades/repositories.ts'

export default defineAuthHandler(async ({ acl, query, request }) => {
    const payload = validator.validate(query, v => v.object({
        client_name: v.string(),
        drive: v.optional(v.string()),
        purpose: v.optional(v.string()),
        public: v.optional(v.extras.boolean(), false),
    }))

    acl.authorize('create', 'FileEntries', payload)

    const driveId = payload.drive || config.getOne(['files.default_drive'])

    if (!driveId) {
        throw new BaseException('No storage drive is configured', 500)
    }

    const drive = await storage.drives.findByIdOrFail(driveId)

    if (request.readableEnded || request.destroyed) {
        throw new BaseException('Request body is required for upload', 400)
    }

    const filename = `${randomUUID()}${path.extname(payload.client_name)}`

    await drive.writeStream(filename, request as any)

    return repositories.entries.create({
        client_name: payload.client_name,
        filename,
        drive: driveId,
        purpose: payload.purpose,
        public: payload.public,
        mimetype: mime.getType(payload.client_name) || 'application/octet-stream',
    })
})
