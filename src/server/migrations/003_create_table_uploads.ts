import { defineMigration, migrator, logger } from '@sidekick-coder/zenith-kit/server'

const table = 'files__uploads'
const legacyTable = 'file_upload_sessions'
const migration = '2025_10_20_19_22_create_table_file_upload_sessions'

export default defineMigration({
    async up(db) {
        const migrations = await migrator.list()

        const legacy = migrations.find((m) => m.name === migration)

        if (legacy?.status === 'executed') {
            logger.warn(`legacy migration detected, renaming table ${legacyTable} to ${table}`)

            await db.schema
                .alterTable(legacyTable)
                .renameTo(table)
                .execute()

            await db.schema.alterTable(table)
                .dropColumn('mime_types')
                .execute()

            await db.schema.alterTable(table)
                .renameColumn('max_size', 'size')
                .execute()

            await db.schema.alterTable(table)
                .addColumn('name', 'varchar(32)')
                .execute()

            await db.schema.alterTable(table)
                .addColumn('extension', 'varchar(32)')
                .execute()

            await db.schema.alterTable(table)
                .addColumn('prefix', 'varchar(255)')
                .execute()

            await db.schema.alterTable(table)
                .addColumn('public', 'boolean', col => col.notNull().defaultTo(false))
                .execute()

            await db.schema.alterTable(table)
                .addColumn('drive', 'varchar(255)', col => col.notNull().defaultTo('unknown'))
                .execute()

            await db.schema.alterTable(table)
                .addColumn('created_at', 'timestamp')
                .execute()

            await db.schema.alterTable(table)
                .addColumn('updated_at', 'timestamp')
                .execute()

            return
        }

        await db.schema.createTable(table)
            .addIdColumn()
            .addColumn('name', 'varchar(32)', col => col.notNull())
            .addColumn('prefix', 'varchar(255)')
            .addColumn('extension', 'varchar(32)', col => col.notNull())
            .addColumn('size', 'bigint', col => col.notNull())
            .addColumn('public', 'boolean', col => col.notNull().defaultTo(false))
            .addColumn('drive', 'varchar(255)', col => col.notNull())
            .addColumn('purpose', 'varchar(255)', col => col.notNull())
            .addColumn('expires_at', 'timestamp', col => col.notNull())
            .execute()
    },
    async down(db) {
        const migrations = await migrator.list()

        const legacy = migrations.find((m) => m.name === migration)

        if (legacy?.status === 'executed') {
            logger.warn(`legacy migration detected, renaming table ${table} to ${legacyTable}`)

            await db.schema
                .alterTable(table)
                .renameTo(legacyTable)
                .execute()

            await db.schema.alterTable(legacyTable)
                .addColumn('mime_types', 'text', col => col.notNull().defaultTo('*/*'))
                .execute()

            await db.schema.alterTable(legacyTable)
                .renameColumn('size', 'max_size')
                .execute()

            await db.schema.alterTable(legacyTable)
                .dropColumn('name')
                .execute()

            await db.schema.alterTable(legacyTable)
                .dropColumn('prefix')
                .execute()

            await db.schema.alterTable(legacyTable)
                .dropColumn('extension')
                .execute()

            await db.schema.alterTable(legacyTable)
                .dropColumn('public')
                .execute()

            await db.schema.alterTable(legacyTable)
                .dropColumn('drive')
                .execute()

            await db.schema.alterTable(legacyTable)
                .dropColumn('created_at')
                .execute()

            await db.schema.alterTable(legacyTable)
                .dropColumn('updated_at')
                .execute()

            return
        }

        await db.schema.dropTable(table).execute()
    }
})

