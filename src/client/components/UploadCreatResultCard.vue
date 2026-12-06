<script setup lang="ts">
import { ref } from 'vue'
import { toast } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, ZBtn, ZIcon } from '@sidekick-coder/zenith-kit/components'
import type { UploadCreateResult } from '#shared/schemas/uploadSchema.ts'

defineProps<{
    result: UploadCreateResult
}>()

const copied = ref<string>()

async function copy(value: string, name: string) {
    await navigator.clipboard.writeText(value)
    copied.value = name
    toast.success($t('Copied successfully'))

    setTimeout(() => {
        if (copied.value === name) {
            copied.value = undefined
        }
    }, 1500)
}
</script>

<template>
    <Card>
        <CardHeader>
            <CardTitle>
                {{ $t('Upload created') }}
            </CardTitle>
            <CardDescription>
                {{ $t('Use the upload URL to upload the file, then call the commit URL.') }}
            </CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
            <div class="space-y-1">
                <div class="text-sm font-medium">
                    {{ $t('Upload URL') }}
                </div>
                <div class="flex items-center gap-2">
                    <code class="min-w-0 flex-1 rounded bg-muted px-2 py-1 text-xs max-w-sm break-all">
                        {{ result.upload_url }}
                    </code>
                    <z-btn
                        variant="outline"
                        size="icon"
                        @click="copy(result.upload_url, 'upload')"
                    >
                        <z-icon :name="copied === 'upload' ? 'Check' : 'Copy'" />
                    </z-btn>
                </div>
            </div>

            <div class="space-y-1">
                <div class="text-sm font-medium">
                    {{ $t('Commit URL') }}
                </div>
                <div class="flex items-center gap-2">
                    <code class="min-w-0 flex-1 rounded bg-muted px-2 py-1 text-xs max-w-sm break-all">
                        {{ result.commit_url }}
                    </code>
                    <z-btn
                        variant="outline"
                        size="icon"
                        @click="copy(result.commit_url, 'commit')"
                    >
                        <z-icon :name="copied === 'commit' ? 'Check' : 'Copy'" />
                    </z-btn>
                </div>
            </div>

            <div class="grid gap-2 text-sm sm:grid-cols-2">
                <div>
                    <span class="text-muted-foreground">{{ $t('ID') }}:</span>
                    {{ result.upload.id }}
                </div>
                <div>
                    <span class="text-muted-foreground">{{ $t('Purpose') }}:</span>
                    {{ result.upload.purpose }}
                </div>
                <div>
                    <span class="text-muted-foreground">{{ $t('MIME types') }}:</span>
                    {{ result.upload.mime_types }}
                </div>
                <div>
                    <span class="text-muted-foreground">{{ $t('Expires at') }}:</span>
                    {{ $dt(result.upload.expires_at) }}
                </div>
            </div>
        </CardContent>
    </Card>
</template>
