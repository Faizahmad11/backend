import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
  },
  city: {
    type: String,
    required: [true, 'Please provide a city'],
  },
  town: {
    type: String,
    required: [true, 'Please provide a town'],
  },
  location: {
    type: String,
    required: [true, 'Please provide a location'],
  },
  image: {
    type: String,
    required: [true, 'Please provide an image'],
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please provide a user ID'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const Listing = mongoose.model('Listing', listingSchema);
export default Listing;
