import mongoose, { Schema, models, model } from 'mongoose'

const EmployeeSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  role: { type: String, default: 'employee' },
}, { timestamps: true })

EmployeeSchema.pre('save', async function(next) {
  // @ts-ignore
  if (!this.isModified('password')) return next()
  // @ts-ignore
  const bcrypt = (await import('bcryptjs')).default
  // @ts-ignore
  this.password = await bcrypt.hash(this.password, 10)
  next()
})

const Employee = models.Employee || model('Employee', EmployeeSchema)
export default Employee
