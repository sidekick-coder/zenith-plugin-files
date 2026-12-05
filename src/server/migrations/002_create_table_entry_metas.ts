import { defineMigration, migrator, logger } from '@sidekick-coder/zenith-kit/server'

const table = 'files__entry_metas'
const legacyTable = 'file_metas'
const migration = '2025_10_01_15_44_create_table_file_metas'

export default defineMigration({
    async up(db) {
        const migrations = await migrator.list()

        const legacy = migrations.find((m) => m.name === migration)

        if (legacy?.status === 'executed') {
            logger.warn(`legacy migration detected, renaming table ${legacyTable} to ${table}`)

            await db.schema.alterTable(legacyTable)
                .renameColumn('file_id', 'entry_id')
                .execute()

            await db.schema.alterTable(legacyTable)
                .dropColumn('deleted_at')
                .execute()

            await db.schema
                .alterTable(legacyTable)
                .renameTo(table)
                .execute()

            return
        }

        await db.schema.createTable(table)
            .addIdColumn()
            .addColumn('entry_id', 'integer', col => col.notNull()
                .references('files__entries.id')
                .onDelete('cascade')
            )
            .addColumn('name', 'varchar(255)', col => col.notNull())
            .addColumn('value', 'text')
            .addColumn('created_at', 'timestamp')
            .addColumn('updated_at', 'timestamp')
            .execute()

    },
    async down(db) {
        const migrations = await migrator.list()

        const legacy = migrations.find((m) => m.name === migration)

        if (legacy?.status === 'executed') {
            logger.warn(`legacy migration detected, renaming table ${table} to ${legacyTable}`)

            await db.schema
                .alterTable(table)
                .renameColumn('entry_id', 'file_id')
                .execute()

            await db.schema
                .alterTable(table)
                .addColumn('deleted_at', 'timestamp')
                .execute()

            await db.schema
                .alterTable(table)
                .renameTo(legacyTable)
                .execute()

            return
        }

        await db.schema.dropTable(table).execute()
    }
})

