import { useState } from 'react'
import { createListing, updateListing } from '../services/listingService'
import type { CreateListingRequest, Listing } from '../types/Listing'
import './CreateListingForm.css'

interface CreateListingFormProps {
  onCreated: () => void
  initialData?: Listing
  mode?: 'create' | 'edit'
}

export default function CreateListingForm({
  onCreated,
  initialData,
  mode = 'create'
}: CreateListingFormProps) {
  const [listing, setListing] =
  useState<CreateListingRequest>({
    title: initialData?.title ?? '',
    description: initialData?.description ?? '',
    category: initialData?.category ?? 'Electronics',
    condition: initialData?.condition ?? 'Used',
    price: initialData?.price ?? 0,
    city: initialData?.city ?? '',
    image_url: initialData?.image_url ?? ''
  })
  const [image, setImage] = useState<File | null>(null)

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    const formData = new FormData()

    formData.append('title', listing.title)
    formData.append('description', listing.description)
    formData.append('category', listing.category)
    formData.append('condition', listing.condition)
    formData.append('price', listing.price.toString())
    formData.append('city', listing.city)

    if (image) {
      formData.append('image', image)
    }

    if (mode === 'edit' && initialData) {
      await updateListing(
        initialData.id,
        formData
      )
    } else {
      await createListing(formData)
    }

    onCreated()
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="create-listing-form"
    >
      <input
        placeholder="Title"
        value={listing.title}
        onChange={e =>
          setListing({
            ...listing,
            title: e.target.value
          })
        }
      />

      <textarea
        placeholder="Description"
        value={listing.description}
        onChange={e =>
          setListing({
            ...listing,
            description: e.target.value
          })
        }
      />

      <select
        value={listing.category}
        onChange={e =>
          setListing({
            ...listing,
            category: e.target.value
          })
        }
      >
        <option value="Electronics">
          Electronics
        </option>
        <option value="Vehicles">
          Vehicles
        </option>
        <option value="Home">
          Home
        </option>
        <option value="Sports">
          Sports
        </option>
        <option value="Clothing">
          Clothing
        </option>
      </select>

      <select
        value={listing.condition}
        onChange={e =>
          setListing({
            ...listing,
            condition: e.target.value
          })
        }
      >
        <option value="New">
          New
        </option>
        <option value="Like New">
          Like New
        </option>
        <option value="Good">
          Good
        </option>
        <option value="Used">
          Used
        </option>
      </select>

      <input
        type="number"
        placeholder="Price"
        value={listing.price}
        onChange={e =>
          setListing({
            ...listing,
            price: Number(e.target.value)
          })
        }
      />

      <input
        placeholder="City"
        value={listing.city}
        onChange={e =>
          setListing({
            ...listing,
            city: e.target.value
          })
        }
      />
      <label
  className="drop-zone"
  onDragOver={e => e.preventDefault()}
  onDrop={e => {
    e.preventDefault()

    const file = e.dataTransfer.files[0]

    if (file) {
      setImage(file)
    }
  }}
>
  {image
    ? image.name
    : 'Drag image here or click to select'}
    <input
      type="file"
      accept="image/*"
      hidden
      onChange={e => {
        const file = e.target.files?.[0]

        if (file) {
          setImage(file)
        }
      }}
    />
  </label>

    <button type="submit">
      {mode === 'edit'
        ? 'Save Changes'
        : 'Add Listing'}
    </button>
    </form>
  )
}