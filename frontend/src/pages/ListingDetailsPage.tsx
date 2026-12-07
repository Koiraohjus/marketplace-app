import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getListingById, deleteListing } from '../services/listingService'
import { sendMessage } from '../services/messageService'
import type { Listing } from '../types/Listing'
import { Link, useNavigate } from 'react-router-dom'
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

  const [showMessageForm, setShowMessageForm] =
    useState(false)

  const [message, setMessage] =
    useState('')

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

  const currentUser = JSON.parse(
    localStorage.getItem('user') ?? 'null'
  )

  const handleSendMessage = async () => {
    if (!message.trim()) return

    await sendMessage(
      listing.id,
      listing.user_id,
      message
    )

    setMessage('')
    setShowMessageForm(false)

    alert('Message sent')
  }

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Delete this listing?'
    )

    if (!confirmed) return

    await deleteListing(listing.id)

    await onDeleted()

    navigate('/')
  }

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

        <p>
          <strong>City:</strong>{' '}
          {listing.city}
        </p>

        <p>
          <strong>Category:</strong>{' '}
          {listing.category}
        </p>

        <p>
          <strong>Condition:</strong>{' '}
          {listing.condition}
        </p>

        <div className="details-actions">
          {(currentUser?.id === listing.user_id ||
            currentUser?.role ===
              'admin') ? (
            <>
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
            </>
          ) : (
            currentUser && (
              <button
                className="contact-button"
                onClick={() =>
                  setShowMessageForm(
                    !showMessageForm
                  )
                }
              >
                Contact Seller
              </button>
            )
          )}
        </div>
      </div>
    </div>

    {showMessageForm && (
      <div className="message-form">
        <h3>Contact Seller</h3>

        <textarea
          value={message}
          onChange={e =>
            setMessage(
              e.target.value
            )
          }
          placeholder="Write a message to the seller..."
        />

        <button
          className="send-message-button"
          onClick={handleSendMessage}
        >
          Send Message
        </button>
      </div>
    )}

    <div className="details-description">
      <h3>Description</h3>
      <p>{listing.description}</p>
    </div>
  </div>
)
}