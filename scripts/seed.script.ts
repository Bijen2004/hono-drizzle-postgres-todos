import {reset, seed} from 'drizzle-seed'
import { db, pool } from '../src/db/db.js'
import * as schema from '../src/db/schema.js'

export const seedDb = async ()=>{
    await reset(db, schema)
    await seed(db, schema).refine((funcs)=>({
        usersTable:{
            columns:{
                age:funcs.int({minValue:0,maxValue:120})
            },
            count:10,
            with:{
                todosTable:10
            }
        },
        todosTable:{
            columns:{
                title: funcs.valuesFromArray({
                    values:[
                        'Buy Grocery',
                        'Walk the dog',
                        'Complete this proj',
                        'Learn something today',
                        'Read a book',
                    ]
                }),
                description: funcs.valuesFromArray({
                    values:[
                        'very carefully',
                        'very focused',
                        'very handled',
                        'very consiously',
                    ]
                })
            }
        }
    }))
}

seedDb().then(()=>{
    console.log('Database seed success')
    return pool.end()
}).catch((error)=>{
    console.log(error)
    return pool.end()
})