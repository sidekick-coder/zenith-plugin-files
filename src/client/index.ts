import { authGuard, emmitter } from '@sidekick-coder/zenith-kit/client'
import type { DefineComponent } from 'vue'
import { h } from 'vue'
import { definePlugin } from '@sidekick-coder/zenith-kit/shared'
import Root from './Root.vue'

const files = import.meta.glob<DefineComponent>('./pages/**/*.vue', { eager: true })
const pages: Record<string, any> = {}

for (const [path, mod] of Object.entries(files)) {
    pages[path] = h(Root, {}, { default: () => h(mod.default) })
}

export default definePlugin(async () => {
    emmitter.on('router:registered', ({ router }) => router.addSource({
        files: pages,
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

