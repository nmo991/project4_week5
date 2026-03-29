import express from 'express'
import ItemsController from '../controllers/controllers.js'

const router = express.Router()

// define routes to get, create, edit, and delete items
router.get('/', ItemsController.getItemms)
router.get('/:id', ItemsController.getItemById)

router.post('/', ItemsController.createItem)
router.patch('/:id', ItemsController.updateItem)
router.delete('/:id', ItemsController.deleteItem)

export default router