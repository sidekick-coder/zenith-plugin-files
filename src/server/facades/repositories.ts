import { database } from '@sidekick-coder/zenith-kit/server'
import EntryRepository from '#server/repositories/EntryRepository.ts'
import EntryMetaRepository from '#server/repositories/EntryMetaRepository.ts'
import UploadRepository from '#server/repositories/UploadRepository.ts'

const repositories = {
    entries: new EntryRepository(database),
    entryMetas: new EntryMetaRepository(database),
    uploads: new UploadRepository(database),
}

export default repositories
