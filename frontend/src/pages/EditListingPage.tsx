import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import CreateListingForm from '../components/CreateListingForm'

import { getListingById } from '../services/listingService'

import type { Listing } from '../types/Listing'

import './CreateListingPage.css'

//As parameter, function which returns promise, but not value.
interface EditListingPageProps {
  onUpdated: () => Promise<void>
}

export default function EditListingPage({
  onUpdated
}: EditListingPageProps) {
  //id  changes when navigate to update page
  const { id } = useParams()
  //Function for page changing
  const navigate = useNavigate()

  const [listing, setListing] =
    useState<Listing | null>(null)
  //Executed on id change. Get listing from database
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

  return (
    <div className="create-page">
      <div className="create-page-card">
        <h1>Edit Listing</h1>

        <CreateListingForm
          initialData={listing}
          mode="edit"
          onCreated={async () => {
            await onUpdated()
            navigate(`/listing/${id}`)
          }}
        />
      </div>
    </div>
  )
}