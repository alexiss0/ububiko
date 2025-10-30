 "use client"
import { LOW_STOCK_THRESHOLD } from '@/lib/utils'
import { motion } from 'framer-motion'
import { formatCurrency } from '@/lib/utils'

export default function ProductCard({ p }: { p: any }){
  const low = p.quantity < LOW_STOCK_THRESHOLD
  return (
    <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="border rounded-lg p-4 bg-white">
      <div className="flex items-start justify-between">
        <div>
          <div className="font-semibold">{p.name}</div>
          <div className="text-sm text-neutral-500">{p.category}</div>
        </div>
        {low && <span className="text-xs px-2 py-1 rounded bg-red-100 text-red-700">Ibikiri bike</span>}
      </div>
      <div className="mt-3 text-sm">Ingano: {p.quantity}</div>
      <div className="mt-1 text-sm">Igiciro ku kintu: {formatCurrency(p.costPerUnit)}</div>
    </motion.div>
  )
}
