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
    <div>
      <h1>My Listings</h1>

      {listings.map(listing => (
        <ListingCard
          key={listing.id}
          listing={listing}
        />
      ))}
    </div>
  )
}