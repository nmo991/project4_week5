import { pool } from '../config/database.js'

const getItemms = async (req, res) => {
    try {
        const selectQuery = 'SELECT * FROM items ORDER BY id ASC'
        const results = await pool.query(selectQuery)
        res.status(200).json(results.rows)
    } catch (error) {
        res.status(409).json( { error: error.message } )
    }
}

const createItem = async (req, res) => {
  try {
    const { name, pricePoint, audience, image, description, submittedBy, submittedOn } = req.body
    const insertQuery = `
      INSERT INTO items (name, pricePoint, audience, image, description, submittedBy, submittedOn)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
      `
    const results = await pool.query(insertQuery, [name, pricePoint, audience, image, description, submittedBy, submittedOn])
    res.status(201).json(results.rows[0])
  } 
  catch (error) {
    res.status(409).json( { error: error.message } )
  }
}

const updateItem = async (req, res) => {
  try {
    
    const id = parseInt(req.params.id)
    const { name, pricePoint, audience, image, description, submittedBy, submittedOn } = req.body

    const results = await pool.query(`
    UPDATE items SET name = $1, pricePoint = $2, audience = $3, image = $4, description = $5, submittedBy = $6, submittedOn = $7 WHERE id = $8`,
    [name, pricePoint, audience, image, description, submittedBy, submittedOn, id]
  )
  
  res.status(200).json(results.rows[0])
  }
  catch (error) {
    res.status(409).json( { error: error.message } )
  }

}   

const deleteItem = async (req, res) => {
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
    getItemms, 
    createItem, 
    updateItem, 
    deleteItem 
}