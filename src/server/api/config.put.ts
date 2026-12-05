import { config, defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineAuthHandler(async (ctx) => {
    ctx.acl.authorize('update', 'Config', { key: 'files' })

    const payload = validator.validate(ctx.body, v => v.object({ default_drive: v.string() }))

    config.set('files.default_drive', payload.default_drive)

    const values = config.get('files')

    return { default_drive: values.default_drive, }
})

