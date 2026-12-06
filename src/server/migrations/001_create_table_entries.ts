import { defineMigration, migrator, logger } from '@sidekick-coder/zenith-kit/server'
import { sql } from 'kysely'

const table = 'files__entries'

const LEGACY_MIGRATION_NAME = '2025_10_01_15_43_create_table_files_table'

export default defineMigration({
    async up(db) {
        const migrations = await migrator.list()

        const legacy = migrations.find((m) => m.name === LEGACY_MIGRATION_NAME)


        if (legacy?.status === 'executed') {
            logger.warn('legacy migration detected, renaming table files to files__entries')

            await db.schema
                .alterTable('files')
                .renameTo(table)
                .execute()

            await db.schema.alterTable(table).dropColumn('origin')
                .execute()

            return
        }

        await db.schema.createTable(table)
            .ifNotExists()
            .addColumn('id', 'integer', col => col.primaryKey().autoIncrement())
            .addColumn('public', 'boolean', col => col.notNull().defaultTo(false))
            .addColumn('drive', 'varchar(80)', col => col.notNull())
            .addColumn('mimetype', 'varchar(255)', col => col.notNull())
            .addColumn('client_name', 'varchar(255)', col => col.notNull())
            .addColumn('filename', 'text', col => col.notNull())
            .addColumn('purpose', 'varchar(255)')
            .addColumn('created_at', 'timestamp', col => col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`))
            .addColumn('updated_at', 'timestamp', col => col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`))
            .addColumn('deleted_at', 'timestamp')
            .execute()
    },
    async down(db) {
        const migrations = await migrator.list()

        const legacy = migrations.find((m) => m.name === LEGACY_MIGRATION_NAME)

        if (legacy?.status === 'executed') {
            logger.warn('legacy migration detected, renaming table files__entries to files')

            return db.schema
                .alterTable(table)
                .renameTo('files')
                .execute()
        }

        await db.schema.dropTable(table).execute()
    }
})

