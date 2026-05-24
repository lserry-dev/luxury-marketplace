'use client' // Necessary for handling form interactions

import { uploadListing } from "../actions/upload-listing"

export default function SellPage() {
  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">List an Item</h1>
      
      {/* 1. Added encType="multipart/form-data" so the form sends files */}
      <form action={uploadListing as any} encType="multipart/form-data" className="space-y-4">
        
        <input name="title" placeholder="Item Name (e.g. Gucci Bag)" className="w-full border p-2" required />
        <input name="brand" placeholder="Brand" className="w-full border p-2" required />
        
        <select name="condition" className="w-full border p-2">
          <option value="pristine">Pristine</option>
          <option value="excellent">Excellent</option>
          <option value="good">Good</option>
        </select>

        <input name="price" type="number" placeholder="Price ($)" className="w-full border p-2" required />

        {/* 2. Added the file input field */}
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Upload Item Photo</label>
          <input 
            name="image" 
            type="file" 
            accept="image/*" 
            className="w-full border p-2" 
            required 
          />
        </div>
        
        <button type="submit" className="bg-black text-white w-full p-2">
          Submit Listing
        </button>
      </form>
    </div>
  )
}