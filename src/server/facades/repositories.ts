import { database } from '@sidekick-coder/zenith-kit/server'
import EntryRepository from '#server/repositories/EntryRepository.ts'

const repositories = { entries: new EntryRepository(database) }

export default repositories
