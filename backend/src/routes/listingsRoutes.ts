import express from 'express'
import { fetchListings, createListing, getListingById, editListing, removeListing } from '../controllers/listingsController.js'
import { upload } from '../middleware/upload.js'
import { authenticateToken } from '../middleware/authenticateToken.js'

const router = express.Router()

router.get('/',fetchListings)
router.post('/', authenticateToken, upload.single('image'), createListing)
router.get('/:id', getListingById)
router.put('/:id', authenticateToken, upload.single('image'), editListing)
router.delete('/:id', authenticateToken, removeListing)

export default router