import { DatabaseSync } from 'node:sqlite'

const db = new DatabaseSync("mealo.db")

export default db;