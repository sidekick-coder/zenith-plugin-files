<script setup lang="ts">
import { ref } from 'vue'
import { acl, fetcher, toast, useFetchPagination, defineColumns } from '@sidekick-coder/zenith-kit/client'
import { PageTitle, PageSubtitle, ZAlert, ZBtn, ZDataTable, ZIcon } from '@sidekick-coder/zenith-kit/components'
import UploadFormDialog from '#client/components/UploadFormDialog.vue'
import type { UploadSchema } from '#shared/schemas/uploadSchema.ts'

const query = ref({})

const { items, load } = useFetchPagination<UploadSchema>('/api/files/uploads', { query: query.value, })

const columns = defineColumns<UploadSchema>([
    {
        id: 'id',
        label: 'ID',
        field: 'id',
        class: 'w-16',
    },
    {
        id: 'purpose',
        label: $t('Purpose'),
        field: 'purpose',
    },
    {
        id: 'mime_types',
        label: $t('Mime'),
        field: 'mime_types',
    },
    {
        id: 'max_size',
        label: $t('Max size'),
        field: 'max_size',
    },
    {
        id: 'expires_at',
        label: $t('Expires at'),
        field: row => $dt(row.expires_at),
    },
    { id: 'actions' }
])

async function destroy(id: number) {
    const [error] = await fetcher.try(`/api/files/uploads/${id}`, { method: 'DELETE', })

    if (error) {
        return
    }

    toast.success($t('Deleted successfully'))

    load()
}
</script>

<template>
    <div class="flex mb-5">
        <div class="flex-1">
            <PageTitle>
                {{ $t('Uploads') }}
            </PageTitle>
            <PageSubtitle>
                {{ $t('Manage upload sessions.') }}
            </PageSubtitle>
        </div>

        <div class="flex items-center gap-2">
            <UploadFormDialog @submit="load" />
            <z-btn
                variant="outline"
                :handler="load"
            >
                <z-icon name="RotateCcw" />
            </z-btn>
        </div>
    </div>

    <z-data-table
        v-model:rows="items"
        :columns="columns"
        :fetch-query="query"
        row-key="id"
    >
        <template #row-actions="{ row }">
            <div class="flex items-center gap-2 justify-end">
                <z-alert
                    v-if="acl.can('delete', row)"
                    :handler="() => destroy(row.id)"
                >
                    <z-btn
                        variant="ghost"
                        size="sm"
                    >
                        <z-icon name="trash" />
                    </z-btn>
                </z-alert>
            </div>
        </template>
    </z-data-table>
</template>
