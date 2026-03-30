import express from "express";
import Property from "../models/Property.js";

const router = express.Router();

// GET properties with optional filters
router.get("/", async (req, res) => {
  const { city, type, maxRent } = req.query;
  const filter = {};
  if (city) filter.city = new RegExp(city, "i");
  if (type) filter.type = type;
  if (maxRent) filter.rent = { $lte: Number(maxRent) };

  const properties = await Property.find(filter);
  res.json(properties);
});

// POST add new property
router.post("/", async (req, res) => {
  const newProperty = new Property(req.body);
  await newProperty.save();
  res.json({ message: "Property added successfully!" });
});

export default router;
