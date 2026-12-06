import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getListingById, deleteListing } from '../services/listingService'
import type { Listing } from '../types/Listing'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import './ListingDetailsPage.css'

interface ListingDetailsPageProps {
  onDeleted: () => Promise<void>
}

export default function ListingDetailsPage({
  onDeleted
}: ListingDetailsPageProps) {
  const { id } = useParams()
  const navigate = useNavigate()

  const [listing, setListing] =
    useState<Listing | null>(null)

    useEffect(() => {
        const loadListing = async () => {
        const data = await getListingById(
            Number(id)
        )

        setListing(data)
        }

        loadListing()
    }, [id])

    if (!listing) {
        return <p>Loading...</p>
    }

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Delete this listing?'
    )

    if (!confirmed) {
      return
    }

    await deleteListing(listing.id)

    await onDeleted()

    navigate('/')
  }

  const currentUser = JSON.parse(
    localStorage.getItem('user') ?? 'null'
  )

  return (
  <div className="details-page">
    <div className="details-card">
      {listing.image_url && (
        <img
          src={`http://localhost:3001${listing.image_url}`}
          alt={listing.title}
          className="details-image"
        />
      )}
      <div className="details-content">
        <h1>{listing.title}</h1>

        <h2>€{listing.price}</h2>

        <p><strong>City:</strong> {listing.city}</p>
        <p><strong>Category:</strong> {listing.category}</p>
        <p><strong>Condition:</strong> {listing.condition}</p>
        {(currentUser?.id === listing.user_id ||
          currentUser?.role === 'admin') && (
        <div className="details-actions">
          <Link
            to={`/listing/${listing.id}/edit`}
            className="edit-button"
            >
            Edit Listing
          </Link>
          <button
            className="delete-button"
            onClick={handleDelete}
            >
            Delete Listing
          </button>
          </div>
        )}
      </div>

    </div>

    <div className="details-description">
      <h3>Description</h3>
      <p>{listing.description}</p>
    </div>
  </div>
)
}
