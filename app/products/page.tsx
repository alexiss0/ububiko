import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import Product from '@/models/Product'
import { dbConnect } from '@/lib/db'
import ProductCard from '@/components/ProductCard'
import { getSession, requireRole } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
export const metadata = {
  title: 'Ibicuruzwa',
  description: 'Reba, ongeraho, usibe ibicuruzwa kandi ukurikirane ingano n’ibikiri bike.'
} as const
import Script from 'next/script'

export default async function ProductsPage(){
  const session = await getSession()
  if (!session) return <div className="p-4">Unauthorized</div>
  await dbConnect()
  const products = await Product.find().sort({ createdAt: -1 }).lean()
  const safeProducts = products.map((p: any) => ({
    _id: String(p._id),
    name: p.name,
    category: p.category,
    description: p.description || '',
    costPerUnit: Number(p.costPerUnit || 0),
    quantity: Number(p.quantity || 0),
    imageUrl: p.imageUrl || '',
  }))
  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto flex gap-6 px-4">
        <Sidebar />
        <main className="flex-1 py-6 space-y-6">
          <Script id="ld-products" type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              itemListElement: safeProducts.map((p: any, i: number) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: p.name,
                url: `https://boutique.vercel.app/products#${p._id}`,
              }))
            })}
          </Script>
          <Script id="ld-breadcrumb" type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Urubuga', item: 'https://boutique.vercel.app/dashboard' },
                { '@type': 'ListItem', position: 2, name: 'Ibicuruzwa', item: 'https://boutique.vercel.app/products' }
              ]
            })}
          </Script>
          <div className="flex items-center justify-between">
            <div className="text-xl font-semibold">Products</div>
            {requireRole(session, 'admin') && (
              <form action={async(formData)=>{
                'use server'
                const getNum = (v: any, d = 0) => {
                  const n = Number(v)
                  return Number.isFinite(n) ? n : d
                }
                const name = String(formData.get('name')||'').trim()
                const category = String(formData.get('category')||'').trim()
                const description = String(formData.get('description')||'').trim()
                const costPerUnit = getNum(formData.get('costPerUnit'), 0)
                const quantity = getNum(formData.get('quantity'), 0)
                if (!name || !category) return
                await dbConnect()
                await (await import('@/models/Product')).default.create({ name, category, description, costPerUnit, quantity })
              }} className="flex gap-2">
                <input name="name" placeholder="Name" className="border rounded px-2 py-1" required/>
                <input name="category" placeholder="Category" className="border rounded px-2 py-1" required/>
                <input name="costPerUnit" type="number" step="0.01" min="0" placeholder="Cost" className="border rounded px-2 py-1" required/>
                <input name="quantity" type="number" step="1" min="0" placeholder="Qty" className="border rounded px-2 py-1" required/>
                <button formAction={async(formData)=>{
                  'use server'
                  const getNum = (v: any, d = 0) => {
                    const n = Number(v)
                    return Number.isFinite(n) ? n : d
                  }
                  const name = String(formData.get('name')||'').trim()
                  const category = String(formData.get('category')||'').trim()
                  const description = String(formData.get('description')||'').trim()
                  const costPerUnit = getNum(formData.get('costPerUnit'), 0)
                  const quantity = getNum(formData.get('quantity'), 0)
                  if (!name || !category) return
                  await dbConnect()
                  await (await import('@/models/Product')).default.create({ name, category, description, costPerUnit, quantity })
                  revalidatePath('/products')
                  revalidatePath('/dashboard')
                  redirect('/products')
                }} className="px-3 rounded bg-brand text-white">Add</button>
              </form>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {safeProducts.map((p:any)=> (
              <div key={p._id} className="space-y-2">
                <ProductCard p={p} />
                {requireRole(session, 'admin') && (
                  <form action={async()=>{
                    'use server'
                    await dbConnect()
                    await (await import('@/models/Product')).default.findByIdAndDelete(p._id)
                    revalidatePath('/products')
                    revalidatePath('/dashboard')
                    redirect('/products')
                  }}>
                    <button className="w-full py-1 rounded bg-red-500 text-white">Delete</button>
                  </form>
                )}
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
