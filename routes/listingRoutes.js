import express from "express";
import { createListing, getListingsByUser, deleteListing, updateListing } from "../controllers/listingController.js";

const router = express.Router();

// Create
router.post("/", createListing);

// Get listings by user
router.get("/user/:userId", getListingsByUser);

// Delete
router.delete("/:id", deleteListing);

// Update
router.put("/:id", updateListing);

export default router;
