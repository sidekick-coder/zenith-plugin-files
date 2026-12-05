<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, PageTitle, PageSubtitle, ZBtn, ZIcon, FormSelect } from '@sidekick-coder/zenith-kit/components'
import { fetcher, useForm, toast } from '@sidekick-coder/zenith-kit/client'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { DriveSchema } from '@sidekick-coder/zenith-plugin-storage/shared'

const loading = ref(false)
const saving = ref(false)

const drives = ref<DriveSchema[]>([])

const schema = validator.create(v => v.object({ default_drive: v.nullable(v.string()), }))

const { handleSubmit, resetForm, values, errorBag } = useForm(schema)

async function loadDrives() {
    const [error, response] = await fetcher.try<DriveSchema[]>('/api/storage/drives')

    if (error) {
        loading.value = false
        return
    }

    drives.value = response
}

async function loadConfig() {
    const [error, response] = await fetcher.try<any>('/api/files/config')

    if (error) {
        loading.value = false
        return
    }

    resetForm({ values: response })

    await new Promise(resolve => setTimeout(resolve, 500))

    loading.value = false
}

async function load() {
    loading.value = true

    await Promise.all([loadDrives(), loadConfig()])

    loading.value = false
}

async function onSucces() {
    saving.value = true

    const [error] = await fetcher.try('/api/files/config', {
        method: 'PUT',
        data: values,
    })

    if (error) {
        saving.value = false
        return
    }

    toast.success($t('Updated successfully'))

    await new Promise(resolve => setTimeout(resolve, 500))

    saving.value = false
}

function onError() {
    for (const [key, value] of Object.entries(errorBag.value)) {
        toast.error(`${key}: ${value}`)
    }
}

const onSubmit = handleSubmit(onSucces, onError)

onMounted(load)
</script>

<template>
    <form @submit="onSubmit">
        <div class="mb-6 flex">
            <div class="flex-1">
                <PageTitle>{{ $t('Files config') }}</PageTitle>
                <PageSubtitle>
                    {{ $t('Configure files plugin') }}
                </PageSubtitle>
            </div>
            <div class="flex justify-end gap-2">
                <z-btn
                    variant="outline"
                    size="icon"
                    :disabled="loading"
                    @click="load"
                >
                    <z-icon
                        name="RotateCcw"
                        :class="{ 'animate-spin': loading }"
                    />
                </z-btn>
                <z-btn
                    type="submit"
                    :loading="saving"
                    :disabled="loading"
                >
                    {{ $t('Save') }}
                </z-btn>
            </div>
        </div>

        <div class="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>
                        {{ $t('General') }}
                    </CardTitle>
                    <CardDescription>
                        {{ $t('General configurations') }}
                    </CardDescription>
                </CardHeader>
                <CardContent class="space-y-4">
                    <FormSelect
                        name="default_drive"
                        label-key="id"
                        value-key="id"
                        :label="$t('Default drive')"
                        :disabled="loading || saving"
                        :options="drives"
                    />
                </CardContent>
            </Card>
        </div>
    </form>
</template>

