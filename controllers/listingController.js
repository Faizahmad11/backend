import Listing from '../models/Listing.js';

export const createListing = async (req, res, next) => {
  try {
    const { title, price, city, town, location, image, userId } = req.body;

    // Validate required fields
    if (!title || !price || !city || !town || !location || !image || !userId) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if user is authenticated and matches userId
    if (req.user && req.user.id !== userId) {
      return res.status(401).json({ message: 'Not authorized to create listing for this user' });
    }

    // Ensure price is a number
    if (typeof price !== 'number' || price < 0) {
      return res.status(400).json({ message: 'Price must be a positive number' });
    }

    const listing = await Listing.create({
      title,
      price,
      city,
      town,
      location,
      image,
      userId,
    });

    res.status(201).json({
      message: 'Listing created successfully',
      listing,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllListings = async (req, res, next) => {
  try {
    const { city, priceMin, priceMax } = req.query;

    // Build filter object
    const filter = {};
    if (city) {
      filter.city = new RegExp(city, 'i');
    }
    if (priceMin || priceMax) {
      filter.price = {};
      if (priceMin) {
        filter.price.$gte = parseFloat(priceMin);
      }
      if (priceMax) {
        filter.price.$lte = parseFloat(priceMax);
      }
    }

    const listings = await Listing.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      listings,
      count: listings.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserListings = async (req, res, next) => {
  try {
    const { userId } = req.params;

    // Check if user is authenticated and accessing their own listings
    if (req.user && req.user.id !== userId) {
      return res.status(401).json({ message: 'Not authorized to access these listings' });
    }

    const listings = await Listing.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      listings,
      count: listings.length,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteListing = async (req, res, next) => {
  try {
    const { id } = req.params;

    const listing = await Listing.findById(id);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    // Check if user is authorized to delete
    if (req.user && req.user.id !== listing.userId.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this listing' });
    }

    await Listing.findByIdAndDelete(id);

    res.status(200).json({
      message: 'Listing deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
