import express from 'express'
import { fetchListings, createListing,
    getListingById, editListing,
    removeListing, getMyListings } 
    from '../controllers/listingsController.js'
import { upload } from '../middleware/upload.js'
import { authenticateToken } from '../middleware/authenticateToken.js'

const router = express.Router()

router.get('/',fetchListings)
router.post('/', authenticateToken, upload.single('image'), createListing)
router.put('/:id', authenticateToken, upload.single('image'), editListing)
router.delete('/:id', authenticateToken, removeListing)
router.get('/my-listings', authenticateToken, getMyListings)
router.get('/:id', getListingById)

export default router