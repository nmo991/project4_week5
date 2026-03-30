import express from 'express'
import PCController from '../controllers/controllers.js'

const router = express.Router()

// define routes to get, create, edit, and delete items
router.get('/', PCController.getPCs)
router.get('/:pcId', PCController.getPCById)

router.post('/createpc', PCController.createPC)
router.patch('/:pcId', PCController.updatePC)
router.delete('/:pcId', PCController.deletePC)

export default router