import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  thumbnail: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
  },
  discountPercentage: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  reviewCount: {
    type: Number,
    required: true
  },
  warrantyInformation: {
    type: String,
    required: true
  },
  shippingInformation: {
    type: String,
    required: true
  }

}, { timestamps: true });

export default mongoose.model("Product", productSchema);