import express from 'express';
import { createListing, getAllListings, getUserListings, deleteListing } from '../controllers/listingController.js';
import { protect } from '../middleware/auth.js';
import { validateListing, validateUserId, validateListingId, validate } from '../utils/validators.js';

const router = express.Router();

router.post('/', protect, validateListing(), validate, createListing);
router.get('/', getAllListings);
router.get('/user/:userId', protect, validateUserId(), validate, getUserListings);
router.delete('/:id', protect, validateListingId(), validate, deleteListing);

export default router;
