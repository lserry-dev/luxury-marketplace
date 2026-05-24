// app/marketplace/page.tsx
import { createClient } from "@/utils/supabase/server"
import Image from 'next/image'

export default async function MarketplacePage() {
  const supabase = await createClient()

  // Fetch items from the database
  const { data: listings, error } = await supabase
    .from('listings')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return <div>Error loading marketplace: {error.message}</div>
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Luxury Marketplace</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {listings?.map((item) => (
          <div key={item.id} className="border p-4 rounded shadow-sm">
            {/* If you have images set up, we'll map the image_url here */}
            <h2 className="font-semibold text-lg">{item.title}</h2>
            <p className="text-gray-600">{item.brand}</p>
            <p className="text-xl font-bold mt-2">${(item.price_cents / 100).toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}