import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  title: String,
  city: String,
  area: String,
  type: String,
  rent: Number,
  description: String,
  address: String,
  contact: String,
  image: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Property", propertySchema);
