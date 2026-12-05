import { authGuard, emmitter } from '@sidekick-coder/zenith-kit/client'
import type { DefineComponent } from 'vue'
import { definePlugin } from '@sidekick-coder/zenith-kit/shared'

export default definePlugin(async () => {
    emmitter.on('router:registered', ({ router }) => router.addSource({
        files: import.meta.glob<DefineComponent>('./pages/**/*.vue'),
        strip: ['pages'],
        prefix: '/files',
        layout: 'admin',
        guards: [authGuard]
    }))

    emmitter.on('menu:registered', ({ menu }) => {
        menu.add({
            label: $t('entries'),
            icon: 'lucide:file',
            group: $t('files'),
            layout: 'admin',
            to: '/files/entries',
        })

        menu.add({
            label: $t('uploads'),
            icon: 'lucide:upload',
            group: $t('files'),
            layout: 'admin',
            to: '/files/uploads',
        })

        menu.add({
            label: $t('config'),
            icon: 'settings',
            group: 'files',
            layout: 'admin',
            to: '/files/config',
        })

    })
})

