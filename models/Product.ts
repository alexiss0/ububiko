import mongoose, { Schema, models, model } from 'mongoose'

const DozenSchema = new Schema({
  label: String,
  items: [{ name: String, qty: Number }]
}, { _id: false })

const ProductSchema = new Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  description: String,
  costPerUnit: { type: Number, required: true },
  quantity: { type: Number, default: 0 },
  imageUrl: String,
  dozens: [DozenSchema],
  packetName: { type: String },
  unitsPerPacket: { type: Number },
  pricePerPacket: { type: Number }
}, { timestamps: true })

const Product = models.Product || model('Product', ProductSchema)
export default Product
