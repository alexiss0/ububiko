import { Schema, models, model } from 'mongoose'

const CreditSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  productName: { type: String, required: true },
  qty: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  total: { type: Number, required: true },
  debtorName: { type: String, required: true },
  debtorPhone: { type: String },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ['idakishyuwe','yishyuwe'], default: 'idakishyuwe' },
  employeeId: { type: Schema.Types.ObjectId, ref: 'Employee' },
  employeeName: { type: String },
}, { timestamps: true })

const Credit = models.Credit || model('Credit', CreditSchema)
export default Credit
