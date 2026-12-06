<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetcher, useForm } from '@sidekick-coder/zenith-kit/client'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, FormSwitch, FormTextField, ZBtn } from '@sidekick-coder/zenith-kit/components'
import UploadCreatResultCard from './UploadCreatResultCard.vue'
import { uploadSchema } from '#shared/schemas/uploadSchema.ts'
import type { UploadCreateResult, UploadCreateSchema, UploadSchema } from '#shared/schemas/uploadSchema.ts'

const emit = defineEmits<{
    submit: [result: UploadCreateResult]
}>()

const open = defineModel<boolean>('open', { default: false })
const loading = ref(false)
const created = ref<UploadCreateResult>()

const defaults: UploadCreateSchema = {
    purpose: 'file',
    extension: 'png',
    drive: '',
    prefix: '',
    public: false,
    size: '2mb',
    expires: '1h',
}

const { handleSubmit, resetForm, values } = useForm(uploadSchema.create())

async function onSubmit() {
    loading.value = true

    const [error, response] = await fetcher.try<UploadCreateResult>('/api/files/uploads', {
        method: 'POST',
        data: values,
    })

    loading.value = false

    if (error) {
        return
    }

    created.value = response

    emit('submit', response)
}

const submit = handleSubmit(onSubmit)

function show() {
    created.value = undefined
    resetForm({ values: defaults })
    open.value = true
}

onMounted(() => {
    resetForm({ values: defaults })
})

defineExpose({ show })
</script>

<template>
    <Dialog v-model:open="open">
        <DialogTrigger as-child>
            <slot>
                <z-btn>
                    {{ $t('Add new') }}
                </z-btn>
            </slot>
        </DialogTrigger>

        <DialogContent class="max-w-lg">
            <DialogHeader>
                <DialogTitle>
                    {{ $t('Create upload') }}
                </DialogTitle>
                <DialogDescription>
                    {{ $t('Create an upload session for a file') }}
                </DialogDescription>
            </DialogHeader>

            <UploadCreatResultCard
                v-if="created"
                :result="created"
            />

            <form
                v-else
                class="space-y-4 py-2"
                @submit.prevent="submit"
            >
                <FormTextField
                    name="name"
                    :label="$t('Name')"
                    :hint="$t('File name, if not provided, a random name will be generated.')"
                />

                <FormTextField
                    name="prefix"
                    :label="$t('Prefix')"
                    :hint="$t('Optional prefix for the uploaded file, e.g. folder/subfolder.')"
                />

                <FormTextField
                    name="drive"
                    :label="$t('Drive')"
                />

                <FormTextField
                    name="extension"
                    :label="$t('Extension')"
                    :hint="$t('File extension without the dot, e.g. png or jpg.')"
                />

                <FormTextField
                    name="purpose"
                    :label="$t('Purpose')"
                />

                <FormTextField
                    name="size"
                    :label="$t('Size')"
                    :hint="$t('Maximum size of the uploaded file, e.g. 2mb or 50mb.')"
                />

                <FormSwitch
                    name="public"
                    :label="$t('Public')"
                    :hint="$t('If enabled, the uploaded file will be publicly accessible.')"
                />

                <DialogFooter>
                    <z-btn
                        type="submit"
                        class="w-full"
                        :loading="loading"
                    >
                        {{ $t('Create upload') }}
                    </z-btn>
                </DialogFooter>
            </form>
        </DialogContent>
    </Dialog>
</template>
