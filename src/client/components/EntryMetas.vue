<script setup lang="ts">
import { ref } from 'vue'
import { fetcher, toast, useFetchPagination, defineColumns, defineFormFields } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, DialogForm, ZAlert, ZBtn, ZDataTable, ZIcon } from '@sidekick-coder/zenith-kit/components'
import { entryMetaSchema } from '#shared/schemas/entryMetaSchema.ts'
import type { EntryMetaSchema } from '#shared/schemas/entryMetaSchema.ts'

const props = defineProps<{
    entryId: number | string
}>()

const query = ref({})
const deleting = ref<number[]>([])

const { items, load } = useFetchPagination<EntryMetaSchema>(`/api/files/${props.entryId}/metas`, { query: query.value, })

const columns = defineColumns<EntryMetaSchema>([
    {
        id: 'id',
        label: 'ID',
        field: 'id',
        class: 'w-16',
    },
    {
        id: 'name',
        label: $t('Name'),
        field: 'name',
    },
    {
        id: 'value',
        label: $t('Value'),
        field: 'value',
    },
    { id: 'actions' }
])

const fields = defineFormFields({
    name: {
        component: 'text-field',
        label: $t('Name'),
    },
    value: {
        component: 'textarea',
        label: $t('Value'),
    },
})

async function destroy(id: number) {
    deleting.value.push(id)

    const [error] = await fetcher.try(`/api/files/${props.entryId}/metas/${id}`, { method: 'DELETE', })

    deleting.value = deleting.value.filter(item => item !== id)

    if (error) {
        return
    }

    toast.success($t('Deleted successfully'))

    load()
}
</script>

<template>
    <Card>
        <CardHeader class="flex">
            <div class="flex-1">
                <CardTitle>
                    {{ $t('Metas') }}
                </CardTitle>
                <CardDescription>
                    {{ $t('Key-value pairs associated with the entry') }}
                </CardDescription>
            </div>

            <div class="flex items-center gap-2">
                <z-btn
                    variant="outline"
                    size="icon"
                    @click="load"
                >
                    <z-icon name="RotateCcw" />
                </z-btn>
                <DialogForm
                    :schema="entryMetaSchema.create"
                    :fields="fields"
                    :fetch="`/api/files/${entryId}/metas`"
                    :title="$t('Add new meta')"
                    :description="$t('Fill in the details below to add a new meta')"
                    @submit="load"
                >
                    <z-btn>
                        {{ $t('Add new') }}
                    </z-btn>
                </DialogForm>
            </div>
        </CardHeader>
        <CardContent>
            <z-data-table
                v-model:rows="items"
                :columns="columns"
                :fetch-query="query"
                row-key="id"
            >
                <template #row-actions="{ row }">
                    <div class="flex items-center gap-2 justify-end">
                        <DialogForm
                            :schema="entryMetaSchema.update"
                            :fields="{
                                ...fields,
                                name: {
                                    ...fields.name,
                                    disabled: true,
                                },
                            }"
                            :values="row"
                            :fetch="`/api/files/${entryId}/metas/${row.id}`"
                            method="PUT"
                            :title="$t('Edit meta')"
                            :description="$t('Fill in the details below to edit the meta')"
                            @submit="load"
                        >
                            <z-btn
                                variant="ghost"
                                size="sm"
                            >
                                <z-icon name="Edit" />
                            </z-btn>
                        </DialogForm>
                        <z-alert
                            :loading="deleting.includes(row.id)"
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
        </CardContent>
    </Card>
</template>
