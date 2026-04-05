import { describe, test, expect, beforeEach, vi, afterEach } from 'vitest'
import { getTodosByUserId, insertTodo, insertUser, type NewTodo } from './queries.js'
import { createTestDb, destroyTestDb, type TestDbContext } from '../test/setup-test-db.js'

let ctx: TestDbContext

vi.mock('../db/db.ts', () => ({
    get db() { return ctx.db }
}))

beforeEach(async () => {
    ctx = await createTestDb()
})

afterEach(async () => {
    await destroyTestDb(ctx)
})

describe('insertTodo', () => {
  test('should insert todo into database', async () => {
    const userId = await insertUser('test@test.com','password123')
    const newTodo = {
        userId: userId,
        title: 'Lets have morning coffee',
        description: 'Morning coffee keeps my mind fresh and creative throughout the day'
    } as NewTodo

    const todo = await insertTodo(newTodo)

    expect(todo.id).toBeDefined()
    expect(todo.userId).toBe(newTodo.userId)
  })
})

describe('getUsersById',()=>{
    test('should return todos for a given user id',async()=>{
        const userId = await insertUser('test@test.com','password123')

        const newTodo = {
            userId: userId,
            title: 'Lets have morning coffee 1',
            description: 'Morning coffee keeps my mind fresh and creative throughout the day'
        } as NewTodo

        
        const newTodo2 = {
            userId: userId,
            title: 'Lets have morning coffee 2',
            description: 'Morning coffee keeps my mind fresh and creative throughout the day'
        } as NewTodo

        await insertTodo(newTodo)
        await insertTodo(newTodo2)

        const todos = await getTodosByUserId(userId)
        console.log(todos)
        expect(todos.length).toBe(2)

    })
})