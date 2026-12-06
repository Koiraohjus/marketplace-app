import type { Listing } from '../types/Listing'
import { Link } from 'react-router-dom'
import './ListingsCard.css'

interface ListingCardProps {
  listing: Listing
}

export default function ListingCard({
  listing
}: ListingCardProps) {
  return (
    <Link
    to={`/listing/${listing.id}`}
    className="listing-link">
      <div className="listing-card">
        {listing.image_url && (
        <img
          src={`http://localhost:3001${listing.image_url}`}
          alt={listing.title}
          className="listing-image"
        />
      )}

        <div className="listing-content">
          <h2>{listing.title}</h2>

          <p>Category: {listing.category}</p>

          <p>Condition: {listing.condition}</p>

          <p>{listing.city}</p>

          <h3>€{listing.price}</h3>
        </div>
      </div>
    </Link>
  )
}