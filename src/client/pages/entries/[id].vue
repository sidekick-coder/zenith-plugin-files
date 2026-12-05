<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useForm, useRoute, fetcher, toast } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@sidekick-coder/zenith-kit/components'
import { Skeleton } from '@sidekick-coder/zenith-kit/components'
import { PageTitle, PageSubtitle, ZBtn, FormTextField, FormSwitch } from '@sidekick-coder/zenith-kit/components'
import { entrySchema } from '#shared/schemas/entrySchema.ts'
import type { EntrySchema } from '#shared/schemas/entrySchema.ts'

const route = useRoute()
const entryId = computed(() => route.params.id as string)

const entry = ref<EntrySchema>()
const loading = ref(true)
const saving = ref(false)

const { setValues, handleSubmit } = useForm(entrySchema.update)

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<EntrySchema>(`/api/files/entries/${entryId.value}`)

    if (error) {
        console.error('Failed to load entry:', error)
        loading.value = false
        return
    }

    entry.value = response

    setValues(response)

    await new Promise(resolve => setTimeout(resolve, 500))

    loading.value = false
}

const onSubmit = handleSubmit(async (data) => {
    saving.value = true

    const [error] = await fetcher.try(`/api/files/entries/${entryId.value}`, {
        method: 'PATCH',
        data
    })

    if (error) {
        saving.value = false
        return
    }

    await new Promise(resolve => setTimeout(resolve, 500))

    if (entry.value) {
        Object.assign(entry.value, data)
    }

    toast.success($t('Updated successfully'))

    saving.value = false
})

onMounted(load)
</script>

<template>
    <div
        v-if="loading"
        class="flex flex-col space-y-3"
    >
        <Skeleton class="h-[125px] w- rounded-xl" />
        <div class="space-y-2">
            <Skeleton class="h-4 w-[80%]" />
            <Skeleton class="h-4 w-[60%]" />
        </div>
    </div>

    <div
        v-else
        class="flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4"
    >
        <div class="w-full flex items-center justify-between">
            <div>
                <PageTitle>
                    {{ $t('Edit Entry') }}
                </PageTitle>
                <PageSubtitle>
                    {{ $t('Update the entry information below') }}
                </PageSubtitle>
            </div>
        </div>

        <div class="w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>
                        {{ $t('Details') }}
                    </CardTitle>
                    <CardDescription>
                        {{ $t('Entry general information') }}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form
                        class="space-y-4 w-full"
                        @submit.prevent="onSubmit"
                    >
                        <FormTextField
                            name="id"
                            :label="$t('ID')"
                            readonly
                        />

                        <FormTextField
                            name="filename"
                            :label="$t('Filename')"
                            readonly
                        />

                        <FormTextField
                            name="drive"
                            :label="$t('Drive')"
                            readonly
                        />

                        <FormTextField
                            name="mimetype"
                            :label="$t('Mimetype')"
                            readonly
                        />

                        <FormTextField
                            name="client_name"
                            :label="$t('Client name')"
                        />

                        <FormTextField
                            name="purpose"
                            :label="$t('Purpose')"
                        />

                        <FormSwitch
                            name="public"
                            :label="$t('Public')"
                            :hint="$t('If enabled, the entry will be accessible publicly.')"
                        />

                        <div class="flex gap-3 pt-4 justify-end">
                            <z-btn
                                type="submit"
                                :loading="saving"
                            >
                                {{ $t('Save') }}
                            </z-btn>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>

        <div class="w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>
                        {{ $t('Metas') }}
                    </CardTitle>
                    <CardDescription>
                        {{ $t('Entry metadata') }}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p class="text-sm text-muted-foreground">
                        {{ $t('Not implemented yet.') }}
                    </p>
                </CardContent>
            </Card>
        </div>
    </div>
</template>
