import { useEffect, useState } from 'react'
import { getMyListings } from '../services/listingService'
import type { Listing } from '../types/Listing'
import ListingCard from '../components/ListingCard'

export default function MyListingsPage() {
  const [listings, setListings] =
    useState<Listing[]>([])

  useEffect(() => {
    const loadListings = async () => {
      const data =
        await getMyListings()

      setListings(data)
    }

    loadListings()
  }, [])

  return (
    <div className="page-container">
      <h1>My Listings</h1>

      <div className="listings-grid">
        {listings.map(listing => (
          <ListingCard
            key={listing.id}
            listing={listing}
          />
        ))}
      </div>
    </div>
  )
}