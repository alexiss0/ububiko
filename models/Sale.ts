import mongoose, { Schema, models, model } from 'mongoose'

const SaleSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  productName: { type: String, required: true },
  qty: { type: Number, required: true },
  pricePerUnit: { type: Number, required: true },
  total: { type: Number, required: true },
  employeeId: { type: Schema.Types.ObjectId, ref: 'Employee' },
  employeeName: { type: String },
  date: { type: Date, default: Date.now },
}, { timestamps: true })

const Sale = models.Sale || model('Sale', SaleSchema)
export default Sale
