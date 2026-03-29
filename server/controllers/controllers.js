import { pool } from '../config/database.js'

const getPC = async (req, res) => {
    try {
        const selectQuery = 'SELECT * FROM items ORDER BY id ASC'
        const results = await pool.query(selectQuery)
        res.status(200).json(results.rows)
    } catch (error) {
        res.status(409).json( { error: error.message } )
    }
}

const getPCById = async (req, res) => {
  try {
    const selectQuery = `
      SELECT cpu, gpu, ram, storage, pc_case
      FROM items
      WHERE id=$1
    `
    const itemId = req.params.itemId 
    const results = await pool.query(selectQuery, [itemId])
    res.status(200).json(results.rows[0])
  } 
  catch (error) {
    res.status(409).json( { error: error.message } )
  }
}

const createPC = async (req, res) => {
  try {
    const { cpu, gpu, ram, storage, pc_case } = req.body
    const insertQuery = `
      INSERT INTO items (cpu, gpu, ram, storage, pc_case)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `
    const results = await pool.query(insertQuery, [cpu, gpu, ram, storage, pc_case])
    res.status(201).json(results.rows[0])
  } 
  catch (error) {
    res.status(409).json( { error: error.message } )
  }
}

const updatePC = async (req, res) => {
  try {
    
    const id = parseInt(req.params.id)
    const { cpu, gpu, ram, storage, pc_case } = req.body

    const results = await pool.query(`
    UPDATE items SET cpu = $1, gpu = $2, ram = $3, storage = $4, pc_case = $5 WHERE id = $6`,
    [cpu, gpu, ram, storage, pc_case, id]
  )
  
  res.status(200).json(results.rows[0])
  }
  catch (error) {
    res.status(409).json( { error: error.message } )
  }

}   

const deletePC = async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const deleteQuery = 'DELETE FROM items WHERE id = $1'
    await pool.query(deleteQuery, [id])
    res.status(204).send()
  } 
  catch (error) {
    res.status(409).json( { error: error.message } )
  }
}

export default { 
    getPC, 
    createPC, 
    updatePC, 
    deletePC,
    getPCById
}