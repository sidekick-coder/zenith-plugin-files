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

            return db.schema
                .alterTable(legacyTable)
                .renameTo(table)
                .execute()
        }

    },
    async down(db) {
        const migrations = await migrator.list()

        const legacy = migrations.find((m) => m.name === migration)

        if (legacy?.status === 'executed') {
            logger.warn(`legacy migration detected, renaming table ${table} to ${legacyTable}`)

            return db.schema
                .alterTable(table)
                .renameTo(legacyTable)
                .execute()
        }

        await db.schema.dropTable(table).execute()
    }
})

