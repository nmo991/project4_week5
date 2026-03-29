import dotenv from 'dotenv'
import pcData from '../data/pc.js'
import { pool } from './database.js'

dotenv.config({ path: '../.env' })

const createPCTable = async () => {
    const createTableQuery = `
        DROP TABLE IF EXISTS pcs;

        CREATE TABLE IF NOT EXISTS pcs (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            cpu VARCHAR(255) NOT NULL,
            gpu VARCHAR(255) NOT NULL,
            ram VARCHAR(255) NOT NULL,
            storage VARCHAR(255) NOT NULL,
            pc_case VARCHAR(255) NOT NULL,
            price VARCHAR(255) NOT NULL
        )
    `

    try {
        const res = await pool.query(createTableQuery)
        console.log('🎉 PCs table created successfully')
    } catch (err) {
        console.error('⚠️ error creating PCs table', err)
    }
}

const seedPCTable = async () => {
    await createPCTable()

    pcData.forEach((pc) => {
        const insertQuery = {
            text: 'INSERT INTO pcs (name, cpu, gpu, ram, storage, pc_case, price) VALUES ($1, $2, $3, $4, $5, $6, $7)'
        }

        const values = [
            pc.name,
            pc.cpu,
            pc.gpu,
            pc.ram,
            pc.storage,
            pc.pc_case,
            pc.price
        ]

        pool.query(insertQuery, values, (err, res) => {
            if (err) {
                console.error('⚠️ error inserting pc', err)
                return
            }

            console.log(`✅ ${pc.name} added successfully`)
        })
    })
}

seedPCTable()
