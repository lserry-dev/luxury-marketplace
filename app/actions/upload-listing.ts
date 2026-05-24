'use server'

import { createClient } from "@/utils/supabase/server"

export async function uploadListing(formData: FormData) {
  const supabase = await createClient()
  // FORCE A CONNECTION CHECK
  console.log("DEBUG - Connecting to URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
  const file = formData.get('image') as File
  
  // 1. Upload image to Storage
  const fileExt = file.name.split('.').pop()
  const fileName = `${Math.random()}.${fileExt}`
  
  const { error: uploadError } = await supabase.storage
    .from('listings') // Make sure you have a bucket named 'listings' in Supabase
    .upload(fileName, file)

  if (uploadError) return { success: false, error: uploadError.message }

  // 2. Insert record
  const { error: dbError } = await supabase.from('listings').insert([{
    title: formData.get('title'),
    image_url: fileName, // Store the reference
    price_cents: Number(formData.get('price')) * 100
  }])

  return { success: !dbError, error: dbError?.message }
}