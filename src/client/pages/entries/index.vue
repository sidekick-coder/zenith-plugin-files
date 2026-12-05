<script setup lang="ts">
import { ref } from 'vue'
import { acl, useFetchPagination, defineColumns } from '@sidekick-coder/zenith-kit/client'

import  {
    ZBtn,
    ZIcon,
    ZAlert,
    ZDataTable,
    Image,
    PageTitle,
    PageSubtitle,
} from '@sidekick-coder/zenith-kit/components'
import type { EntrySchema } from '#shared/schemas/entrySchema.ts'


const query = ref({ include: ['metas', 'url'], })

const { items, load } = useFetchPagination<EntrySchema>('/api/files/entries', { query: { with: ['metas', 'url'], } , })

const loading = ref(false)

const columns = defineColumns<EntrySchema>([
    {
        id: 'id',
        label: 'ID',
        field: 'id',
        class: 'w-16',
    },
    {
        id: 'filename',
        label: $t('File'),
        field: 'filename',
    },
    {
        id: 'drive',
        label: $t('Drive'),
        field: 'drive'
    },
    {
        id: 'purpose',
        label: $t('Purpose'),
        field: 'purpose',
    },
    {
        id: 'mimetype',
        label: $t('mimetype'),
        field: 'mimetype'
    },
    { id: 'actions' }
])

async function upload(){
    throw new Error('Function not implemented.')
    
}

async function destroy(id: number) {
    throw new Error('Function not implemented.')
}
</script>
<template>
    <div class="flex mb-5">
        <div class="flex-1">
            <PageTitle>
                {{ $t('Entries') }}
            </PageTitle>
            <PageSubtitle>
                {{ $t('Manage your files and entries.') }}
            </PageSubtitle>
        </div>

        <div class="flex items-center gap-2">
            <z-btn
                variant="outline"
                :disabled="loading"
                :handler="load"
            >
                <z-icon
                    name="RotateCcw"
                />
            </z-btn>
            <z-btn
                :disabled="loading"
                @click="upload"
            >
                {{ $t('Add new') }}
            </z-btn>
        </div>
    </div>

    <z-data-table
        v-model:loading="loading"
        :rows="items"
        :columns="columns"
        :fetch-query="query"
        row-key="id"
    >
        <template #row-filename="{ row }">
            <div class="flex items-center gap-4">
                <Image
                    v-if="row.mimetype.startsWith('image/') && row.url"
                    :src="row.url"
                    class="size-16 object-cover rounded border border-muted-foreground/50"
                />
                <div
                    v-else
                    class="size-16 flex items-center justify-center bg-muted rounded border border-muted-foreground/50"
                >
                    <z-icon
                        name="File"
                        class="size-6 text-muted-foreground"
                    />
                </div>
                <div>
                    <div>{{ row.client_name }}</div>
                    <div class="text-xs text-muted-foreground">
                        {{ row.filename }}
                    </div>
                </div>
            </div>
        </template>

        <template #row-actions="{ row }">
            <div class="flex items-center gap-2 justify-end">                    
                <z-btn
                    variant="ghost"
                    size="sm"
                    :to="`/admin/files/entries/${row.id}`"
                >
                    <z-icon name="Edit" />
                </z-btn>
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

