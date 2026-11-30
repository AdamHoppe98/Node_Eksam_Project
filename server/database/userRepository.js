import db from './connection.js'
import { hashPassword, isCorrectPassword } from "../util/passwordUtil.js"


function userError(message, status, cause) {
    const error = new Error(message, { cause });
    error.status = status;
    return error;
}

export async function getUser(username, password) {
    const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username)

    if (!user) {
        throw userError('Wrong username', 404)
    }

    if (!(await isCorrectPassword(password, user.hashedPassword))) {
        throw userError('Wrong password', 401)
    }

    delete user.hashedPassword
    return user
}


export async function createUser(username, password, email) {
    const hashedPassword = await hashPassword(password);
    try {
        return await db
            .prepare('INSERT INTO users (username, email, hashedPassword) VALUES (?, ?, ?) RETURNING id, username, email;')
            .get(username, email, hashedPassword)

    } catch (error) {
        if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            throw userError('An account with that email already exists', 409, error)

        }
        throw userError('Error creating a new user', 500, error)
    }

}