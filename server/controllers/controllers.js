import { pool } from '../config/database.js'

const getPCs = async (req, res) => {
    try {
        const selectQuery = 'SELECT * FROM pcs ORDER BY id ASC'
        const results = await pool.query(selectQuery)
        res.status(200).json(results.rows)
    } catch (error) {
        res.status(409).json( { error: error.message } )
    }
}

const getPCById = async (req, res) => {
  try {
    const selectQuery = `
      SELECT name, cpu, gpu, ram, storage, pc_case, price
      FROM pcs
      WHERE id=$1
    `
    const itemId = req.params.pcId
    const results = await pool.query(selectQuery, [itemId])
    res.status(200).json(results.rows[0])
  } 
  catch (error) {
    res.status(409).json( { error: error.message } )
  }
}

const createPC = async (req, res) => {
  try {
    const { name, cpu, gpu, ram, storage, pc_case, price } = req.body
    const insertQuery = `
      INSERT INTO pcs (name, cpu, gpu, ram, storage, pc_case, price)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
      `
    const results = await pool.query(insertQuery, [name, cpu, gpu, ram, storage, pc_case, price])
    res.status(201).json(results.rows[0])
  } 
  catch (error) {
    res.status(409).json( { error: error.message } )
  }
}

const updatePC = async (req, res) => {
  try {
    
    const id = parseInt(req.params.pcId)
    const { name, cpu, gpu, ram, storage, pc_case, price } = req.body

    const results = await pool.query(`
    UPDATE pcs SET name = $1, cpu = $2, gpu = $3, ram = $4, storage = $5, pc_case = $6, price = $7 WHERE id = $8 RETURNING *`,
    [name, cpu, gpu, ram, storage, pc_case, price, id]
  )
  
  res.status(200).json(results.rows[0])
  }
  catch (error) {
    res.status(409).json( { error: error.message } )
  }

}   

const deletePC = async (req, res) => {
  try {
    const id = parseInt(req.params.pcId)
    const deleteQuery = 'DELETE FROM pcs WHERE id = $1'
    await pool.query(deleteQuery, [id])
    res.status(204).send()
  } 
  catch (error) {
    res.status(409).json( { error: error.message } )
  }
}

export default { 
    getPCs, 
    createPC, 
    updatePC, 
    deletePC,
    getPCById
}