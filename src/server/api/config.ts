import { config, defineAuthHandler } from '@sidekick-coder/zenith-kit/server'

export default defineAuthHandler(async ({ acl }) => {
    acl.authorize('read', 'Config', { key: 'files' })

    const values = config.get('files', {})

    return { default_drive: values.default_drive, }
})
